"""Gera as imagens das trilhas a partir das apostilas em PDF.

Uso (na pasta do projeto):
    python ferramentas/gerar_conteudo.py

O que faz:
  1. Lê docs/js/conteudo/trilhas.js.
  2. Copia cada apostila de APOSTILAS/ para docs/assets/apostilas/<id-da-trilha>.pdf.
  3. Localiza a "ancora" de cada passo no PDF e associa ao passo as imagens que aparecem
     entre a âncora dele e a do passo seguinte (ou a "ancoraFim").
  4. Salva as imagens em docs/assets/img/ (WebP, sem duplicatas) e escreve
     docs/js/conteudo/imagens.js.

Rode novamente sempre que uma apostila for atualizada ou um passo mudar de âncora.
Requer: pypdfium2 e Pillow.
"""
import hashlib
import json
import shutil
import sys
from pathlib import Path

import pypdfium2 as pdfium
import pypdfium2.raw as pdfium_c

RAIZ = Path(__file__).resolve().parent.parent
APOSTILAS = RAIZ / "APOSTILAS"
SITE = RAIZ / "docs"
TRILHAS_JS = SITE / "js" / "conteudo" / "trilhas.js"
SAIDA_JS = SITE / "js" / "conteudo" / "imagens.js"
DIR_IMG = SITE / "assets" / "img"
DIR_PDF = SITE / "assets" / "apostilas"
LARGURA_MAX = 1400
LADO_MINIMO = 150


def ler_trilhas():
    texto = TRILHAS_JS.read_text(encoding="utf-8")
    inicio = texto.index("=", texto.index("window.SC_TRILHAS")) + 1
    fim = texto.rstrip().rstrip(";")
    return json.loads(fim[inicio:])


def localizar(pdf, texto, pagina_inicial, depois_de):
    for indice in range(pagina_inicial, len(pdf)):
        pagina_texto = pdf[indice].get_textpage()
        busca = pagina_texto.search(texto, match_case=True)
        while True:
            ocorrencia = busca.get_next()
            if not ocorrencia:
                break
            topo = pagina_texto.get_charbox(ocorrencia[0])[3]
            chave = (indice, -topo)
            if chave > depois_de:
                return chave
    return None


def imagens_do_pdf(pdf, pagina_inicial):
    for indice in range(pagina_inicial, len(pdf)):
        pagina = pdf[indice]
        for objeto in pagina.get_objects(filter=[pdfium_c.FPDF_PAGEOBJ_IMAGE], max_depth=4):
            try:
                topo = objeto.get_bounds()[3]
                imagem = objeto.get_bitmap(render=False).to_pil()
            except Exception:
                continue
            if min(imagem.size) < LADO_MINIMO:
                continue
            yield (indice, -topo), imagem


def salvar(imagem):
    imagem = imagem.convert("RGB")
    if imagem.width > LARGURA_MAX:
        imagem = imagem.resize((LARGURA_MAX, round(imagem.height * LARGURA_MAX / imagem.width)))
    nome = hashlib.md5(imagem.tobytes()).hexdigest()[:12] + ".webp"
    destino = DIR_IMG / nome
    if not destino.exists():
        imagem.save(destino, "WEBP", quality=80, method=6)
    return {"src": "assets/img/" + nome, "w": imagem.width, "h": imagem.height}


def processar(trilha, avisos):
    apostila = trilha.get("apostila")
    if not apostila:
        return {}
    origem = APOSTILAS / apostila["fonte"]
    if not origem.exists():
        avisos.append(f"[{trilha['id']}] apostila não encontrada: {origem.name}")
        return {}
    shutil.copyfile(origem, SITE / apostila["arquivo"])
    pdf = pdfium.PdfDocument(str(origem))
    pagina_inicial = max(0, int(trilha.get("inicioBusca", 1)) - 1)

    marcos = []
    posicao = (pagina_inicial, float("-inf"))
    for passo in trilha["passos"]:
        if not passo.get("ancora"):
            continue
        chave = localizar(pdf, passo["ancora"], pagina_inicial, posicao)
        if not chave:
            avisos.append(f"[{trilha['id']}] âncora não encontrada: \"{passo['ancora']}\" (passo {passo['id']})")
            continue
        fim = None
        if passo.get("ancoraFim"):
            fim = localizar(pdf, passo["ancoraFim"], pagina_inicial, chave)
            if not fim:
                avisos.append(f"[{trilha['id']}] ancoraFim não encontrada: \"{passo['ancoraFim']}\"")
        marcos.append((chave, fim, passo["id"]))
        posicao = chave

    resultado = {}
    if not marcos:
        return resultado
    for chave_img, imagem in imagens_do_pdf(pdf, pagina_inicial):
        dono = None
        for i, (chave, fim, passo_id) in enumerate(marcos):
            proximo = marcos[i + 1][0] if i + 1 < len(marcos) else None
            limite = min(x for x in (fim, proximo) if x) if (fim or proximo) else None
            if chave_img > chave and (limite is None or chave_img < limite):
                dono = passo_id
                break
        if dono:
            lista = resultado.setdefault(dono, [])
            item = salvar(imagem)
            if item["src"] not in [x["src"] for x in lista]:
                lista.append(item)
    pdf.close()
    return resultado


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    DIR_IMG.mkdir(parents=True, exist_ok=True)
    DIR_PDF.mkdir(parents=True, exist_ok=True)
    trilhas = ler_trilhas()
    avisos = []
    manifesto = {}
    for trilha in trilhas:
        imagens = processar(trilha, avisos)
        if imagens:
            manifesto[trilha["id"]] = imagens
        total = sum(len(v) for v in imagens.values())
        print(f"{trilha['id']:<22} {total:>3} imagens em {len(imagens)} passos")
    usadas = {i["src"].split("/")[-1] for t in manifesto.values() for p in t.values() for i in p}
    for arquivo in DIR_IMG.glob("*.webp"):
        if arquivo.name not in usadas:
            arquivo.unlink()
    SAIDA_JS.write_text(
        "/* Gerado por ferramentas/gerar_conteudo.py — não edite à mão. */\n"
        "window.SC_IMAGENS = " + json.dumps(manifesto, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    tamanho = sum(f.stat().st_size for f in DIR_IMG.glob("*.webp")) / 1024 / 1024
    print(f"\n{len(usadas)} imagens ({tamanho:.1f} MB) em {DIR_IMG.relative_to(RAIZ)}")
    for aviso in avisos:
        print("AVISO:", aviso)


if __name__ == "__main__":
    main()

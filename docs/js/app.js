/* Aplicação: estrutura da página, rotas, carga de arquivo, busca e tour. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;
  const C = window.SC_CONFIG;
  let limpezas = [];
  let rotaAtual = null;

  const NAV = [
    { id: "painel", rotulo: "Painel", icone: "painel", tour: "nav-painel" },
    { id: "empresas", rotulo: "Empresas", icone: "empresas", tour: "nav-empresas", ativo: ["empresa"] },
    { id: "guias", rotulo: "Implantação guiada", icone: "trilhas", tour: "nav-guias", ativo: ["guia", "trilha", "trilhas"] },
    { id: "pendencias", rotulo: "O que falta", icone: "plano", tour: "nav-pendencias", ativo: ["plano", "resumo"] }
  ];

  const TOUR_INICIO = [
    { titulo: "Bem-vindo ao Sentinela Cliente", texto: "Aqui você acompanha a implantação do Domínio em todas as empresas do escritório, com o passo a passo de cada etapa." },
    { alvo: '[data-tour="soltar"]', titulo: "Comece pelo arquivo", texto: "Arraste o Relatório de Implementação exportado do Domínio ou clique para selecionar. Sem o arquivo, use a demonstração para conhecer o painel." },
    { alvo: '[data-tour="nav-guias"]', titulo: "Implantação guiada", texto: "Mesmo sem arquivo, o passo a passo de cada rotina está disponível. O Simples Nacional, por exemplo, tem cinco passos." },
    { alvo: '[data-tour="busca"]', titulo: "Como faço?", texto: "Pesquise uma rotina ou uma mensagem de erro e vá direto ao passo certo. Atalho: Ctrl + K." }
  ];

  function lerRota() {
    const h = location.hash.replace(/^#\/?/, "");
    const [caminho, qs] = h.split("?");
    const partes = caminho.split("/").filter(Boolean).map(decodeURIComponent);
    return { nome: partes[0] || "", params: partes.slice(1), query: new URLSearchParams(qs || "") };
  }

  function estrutura() {
    document.getElementById("app").innerHTML = `
      <a class="pular" href="#conteudo">Pular para o conteúdo</a>
      <aside class="lateral" id="lateral">
        <a class="lateral__marca" href="#/inicio">
          <span class="lateral__logo" data-logo></span>
          <span class="lateral__produto">${esc(C.produto)}</span>
          <span class="lateral__sub">Acompanhamento de implantação</span>
        </a>
        <nav class="lateral__nav" aria-label="Principal">
          ${NAV.map((n) => `<a href="#/${n.id}" data-nav="${n.id}" data-tour="${n.tour}">${SC.icone(n.icone)}<span>${esc(n.rotulo)}</span></a>`).join("")}
        </nav>
        <div class="lateral__rodape">
          <button class="lateral__carregar" data-acao="carregar">${SC.icone("upload")}<span>Carregar arquivo</span></button>
          <a class="lateral__dados" href="#/dados" data-nav-sec="dados">${SC.icone("dados")}<span>Dados e privacidade</span></a>
          <p>${SC.icone("escudo")}<span>Dados processados só neste navegador</span></p>
          <p class="lateral__versao">${esc(C.marca)} · v${esc(C.versao)}</p>
        </div>
      </aside>
      <div class="principal">
        ${C.validacao && C.validacao.ativa ? `<div class="faixa-validacao" role="note">${SC.icone("atencao")}<span>${esc(C.validacao.texto)}</span></div>` : ""}
        <header class="topo" id="topo"></header>
        <main id="conteudo" class="conteudo" tabindex="-1"></main>
      </div>
      <div class="soltar-global" id="soltar-global"><div>${SC.icone("upload")}<strong>Solte o arquivo para carregar</strong><span>Excel ou CSV do Relatório de Implementação</span></div></div>
      <div class="carregando" id="carregando" hidden><div class="carregando__caixa"><span class="girador"></span><span id="carregando-texto">Lendo arquivo…</span></div></div>
      <input type="file" id="arquivo" accept=".xls,.xlsx,.csv,.txt,.htm,.html" hidden/>`;
    aplicarLogo(document);
  }

  function aplicarLogo(raiz) {
    raiz.querySelectorAll("[data-logo]").forEach((el) => {
      el.innerHTML = C.logo ? `<img src="${esc(C.logo)}" alt="Thomson Reuters"/>` : `<span class="logo-texto">Thomson Reuters</span>`;
    });
  }

  function atualizarTopo() {
    const E = SC.estado;
    const D = E.dados;
    const topo = document.getElementById("topo");
    topo.innerHTML = `
      <button class="topo__menu" data-acao="menu" aria-label="Abrir menu">${SC.icone("caminho")}</button>
      ${D ? `<div class="topo__arquivo" data-tour="arquivo">
          <span class="topo__escr">${esc(D.escritorio || "Escritório")}</span>
          <span class="topo__meta">${D.demo ? `<span class="tag tag--demo">Demonstração</span><button class="link link--p" data-acao="sair-demo">sair</button>` : ""}${esc(D.arquivo.nome)} · ${SC.num(D.empresas.length)} empresas · ${SC.dataHora(D.arquivo.carregadoEm)}</span>
        </div>` : `<div class="topo__arquivo"><span class="topo__escr">Nenhum arquivo carregado</span><span class="topo__meta">Carregue o relatório ou veja a demonstração</span></div>`}
      <div class="topo__acoes">
        <button class="topo__busca" data-acao="busca" data-tour="busca">${SC.icone("busca")}<span>Como faço?</span><kbd>Ctrl K</kbd></button>
        <button class="btn btn--fantasma btn--p" data-acao="tour" title="Tour guiado">${SC.icone("tour")}<span>Tour</span></button>
        ${C.repositorio ? `<a class="btn btn--fantasma btn--p" href="${esc(linkRetorno())}" target="_blank" rel="noopener" title="Reportar um problema ou sugerir uma melhoria nesta tela">${SC.icone("pergunta")}<span>Reportar</span></a>` : ""}
      </div>`;
  }

  /* Abre o formulário de retorno no GitHub com a tela atual preenchida. Não envia nomes de empresas. */
  function linkRetorno() {
    const r = lerRota();
    const D = SC.estado.dados;
    const tela = SC.telas[r.nome];
    const titulo = tela && tela.titulo ? tela.titulo : r.nome || "Início";
    const pagina = `Tela: ${titulo} (${location.hash || "#/"}) · versão ${C.versao} · ${D ? (D.demo ? "demonstração" : "relatório " + (D.versao >= 2 ? "completo" : "básico")) : "sem arquivo"}`;
    const q = new URLSearchParams({ template: r.nome === "guia" || r.nome === "trilha" ? "passo-incorreto.yml" : "regra-painel.yml", pagina });
    return C.repositorio.replace(/\/+$/, "") + "/issues/new?" + q.toString();
  }

  function rotear(manterRolagem) {
    limpezas.forEach((f) => {
      try {
        f();
      } catch (e) {}
    });
    limpezas = [];
    const r = lerRota();
    let nome = r.nome;
    if (!nome) nome = SC.estado.dados ? "painel" : "inicio";
    const tela = SC.telas[nome] || SC.telas.inicio;
    if (!SC.telas[nome]) nome = "inicio";
    const compacto = r.query.get("compacto") === "1";
    document.body.classList.toggle("compacto", compacto);
    document.body.classList.remove("menu-aberto");
    const el = document.getElementById("conteudo");
    try {
      el.innerHTML = `<div class="tela tela--${nome}">${tela.render(r.params, r.query)}</div>`;
      if (tela.depois) tela.depois(el.firstElementChild, r.params, r.query);
    } catch (erro) {
      console.error(erro);
      el.innerHTML = SC.ui.vazio("Algo deu errado ao montar esta tela", String(erro.message || erro), `<a class="btn btn--primario" href="#/inicio">Voltar ao início</a>`);
    }
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const n = NAV.find((x) => x.id === a.dataset.nav);
      const ativo = n.id === nome || (n.ativo || []).includes(nome);
      a.classList.toggle("ativo", ativo);
      ativo ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    document.querySelectorAll("[data-nav-sec]").forEach((a) => a.classList.toggle("ativo", a.dataset.navSec === nome));
    atualizarTopo();
    document.title = (tela.titulo ? tela.titulo + " · " : "") + C.produto;
    const chave = nome + "/" + r.params.join("/");
    if (!manterRolagem && chave !== rotaAtual) {
      window.scrollTo(0, 0);
      el.focus({ preventScroll: true });
    }
    rotaAtual = chave;
  }

  function carregando(sim, texto) {
    const c = document.getElementById("carregando");
    c.hidden = !sim;
    if (texto) document.getElementById("carregando-texto").textContent = texto;
  }

  async function carregarArquivo(arquivo) {
    if (!arquivo) return;
    if (arquivo.size > 60 * 1024 * 1024) return erroCarga("O arquivo tem mais de 60 MB. Confira se é o Relatório de Implementação.");
    carregando(true, "Lendo " + arquivo.name + "…");
    await new Promise((r) => setTimeout(r, 30));
    try {
      const lido = await SC.leitor.lerArquivo(arquivo);
      const r = SC.layout.interpretar(lido.matriz);
      if (!r.empresas.length) throw new Error("O arquivo não tem nenhuma empresa depois do cabeçalho.");
      const dados = {
        demo: false,
        arquivo: { nome: arquivo.name, tamanho: arquivo.size, formato: lido.formato, carregadoEm: new Date().toISOString(), hash: SC.hash(arquivo.name + "|" + JSON.stringify(r.empresas)) },
        escritorio: r.escritorio,
        versao: r.versao,
        colunas: r.colunas,
        empresas: r.empresas,
        avisos: r.avisos
      };
      SC.estado.definirDados(dados);
      carregando(false);
      SC.avisar(`${SC.num(r.empresas.length)} empresas carregadas de ${arquivo.name}.`, "ok");
      if (r.avisos.length) setTimeout(() => SC.avisar(`${r.avisos.length} aviso(s) na leitura. Veja em Dados.`, "info"), 400);
      irPara("#/painel");
      oferecerTour();
    } catch (erro) {
      console.error(erro);
      carregando(false);
      erroCarga(erro.message || String(erro));
    }
  }

  function erroCarga(msg) {
    SC.ui.modal(`<div class="modal__corpo"><h2>${SC.icone("erro")} Não foi possível ler o arquivo</h2><p>${esc(msg)}</p>
      <p class="mudo">Use o Relatório de Implementação exportado do Domínio em Excel (.xls ou .xlsx) ou CSV. A primeira linha deve ter os nomes das colunas, como CODI_EMP.</p>
      <div class="linha-botoes linha-botoes--fim"><a class="btn btn--fantasma" href="#/dados" data-fechar-modal>Ver colunas aceitas</a><button class="btn btn--primario" data-fechar-modal>Entendi</button></div></div>`);
  }

  function escolherArquivo() {
    const inp = document.getElementById("arquivo");
    inp.value = "";
    inp.click();
  }

  function irPara(h) {
    if (location.hash === h) rotear();
    else location.hash = h;
  }

  function oferecerTour() {
    if (SC.armazenar.ler("tourVisto", false)) return;
    SC.armazenar.gravar("tourVisto", true);
    setTimeout(() => SC.tour.iniciar(SC.tour.ROTEIROS.painel), 500);
  }

  function iniciarTour() {
    const r = lerRota();
    const nome = r.nome || (SC.estado.dados ? "painel" : "inicio");
    const tela = SC.telas[nome];
    if (tela && tela.tour && SC.tour.ROTEIROS[tela.tour]) return SC.tour.iniciar(SC.tour.ROTEIROS[tela.tour]);
    if (!SC.estado.dados) {
      if (nome !== "inicio") irPara("#/inicio");
      return setTimeout(() => SC.tour.iniciar(TOUR_INICIO), 60);
    }
    if (nome !== "painel") irPara("#/painel");
    setTimeout(() => SC.tour.iniciar(SC.tour.ROTEIROS.painel), 60);
  }

  /* Busca "Como faço?" */
  function abrirBusca() {
    const m = SC.ui.modal(`<div class="busca">
      <label class="busca__campo">${SC.icone("busca")}<input type="search" id="busca-q" placeholder="Ex.: RBT12, certificado, S-1299, importar XML, empresa…" autocomplete="off"/><kbd>Esc</kbd></label>
      <div class="busca__res" id="busca-res" role="listbox"></div>
    </div>`, "modal--busca");
    const q = m.area.querySelector("#busca-q");
    const res = m.area.querySelector("#busca-res");
    let itens = [];
    let sel = 0;
    const sugestoes = ["importar perfil", "receita bruta", "importar XML", "apuração", "certificado digital", "S-1299", "DCTFWeb", "saldo inicial", "integração"];
    const desenhar = () => {
      const termo = q.value.trim();
      if (!termo) {
        itens = [];
        res.innerHTML = `<div class="busca__sug"><span class="mudo">Buscas comuns</span>${sugestoes.map((s) => `<button class="chip chip--filtro" data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div>`;
        return;
      }
      const empresas = SC.estado.dados
        ? SC.estado.diagnosticos.filter((d) => SC.textoBusca(SC.ui.nome(d.empresa) + " " + d.empresa.codigo).includes(SC.textoBusca(termo))).slice(0, 5)
        : [];
      const passos = SC.conteudo.buscar(termo, 10);
      itens = [
        ...empresas.map((d) => ({ href: "#/empresa/" + d.empresa.codigo, html: `<span class="busca__tipo">${SC.icone("empresas")}</span><div><strong>${esc(SC.ui.nome(d.empresa))}</strong><span>Empresa · cód. ${d.empresa.codigo} · ${SC.pct(d.score)} implantada</span></div>` })),
        ...passos.map((r) =>
          r.tipo === "guia"
            ? { href: `#/guia/${r.g.id}/${r.p.id}`, html: `<span class="busca__tipo busca__tipo--guia">${SC.icone("play")}</span><div><strong>${esc(r.p.titulo)}</strong><span>${esc(r.g.titulo)} · passo ${r.i + 1} de ${r.g.passos.length}</span><em>${esc(r.p.resumo)}</em></div>` }
            : { href: `#/trilha/${r.t.id}/${r.p.id}`, html: `<span class="busca__tipo">${SC.icone("trilhas")}</span><div><strong>${esc(r.p.titulo)}</strong><span>Apostila: ${esc(r.t.titulo)}</span><em>${esc(r.trecho)}</em></div>` }
        )
      ];
      sel = 0;
      res.innerHTML = itens.length
        ? itens.map((it, i) => `<a class="busca__item ${i === sel ? "sel" : ""}" href="${it.href}" role="option" data-i="${i}" data-fechar-modal>${it.html}</a>`).join("")
        : `<div class="busca__vazio">Nada encontrado para "${esc(termo)}". Tente outra palavra ou consulte a <a href="${esc(C.suporte.centralSolucoes)}" target="_blank" rel="noopener">Central de Soluções</a>.</div>`;
      res.querySelectorAll("[data-fechar-modal]").forEach((a) => a.addEventListener("click", m.fechar));
    };
    const marcar = () =>
      res.querySelectorAll(".busca__item").forEach((a, i) => {
        a.classList.toggle("sel", i === sel);
        if (i === sel) a.scrollIntoView({ block: "nearest" });
      });
    q.addEventListener("input", desenhar);
    q.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowDown") (sel = Math.min(itens.length - 1, sel + 1)), marcar(), ev.preventDefault();
      if (ev.key === "ArrowUp") (sel = Math.max(0, sel - 1)), marcar(), ev.preventDefault();
      if (ev.key === "Enter" && itens[sel]) {
        m.fechar();
        location.hash = itens[sel].href;
      }
    });
    res.addEventListener("click", (ev) => {
      const s = ev.target.closest("[data-sug]");
      if (s) {
        q.value = s.dataset.sug;
        desenhar();
        q.focus();
      }
    });
    desenhar();
    setTimeout(() => q.focus(), 20);
  }

  function ladoALado(url) {
    const base = location.href.split("#")[0];
    const w = 560;
    const h = Math.min(window.screen.availHeight, 1000);
    const janela = window.open(base + url, "sentinela-passo", `width=${w},height=${h},left=${window.screen.availWidth - w},top=0`);
    if (!janela) SC.avisar("O navegador bloqueou a nova janela. Permita pop-ups para este endereço.", "erro");
    else SC.avisar("Passo a passo aberto em uma janela estreita. Posicione ao lado do Domínio.", "ok");
  }

  function eventos() {
    window.addEventListener("hashchange", () => rotear());
    document.getElementById("arquivo").addEventListener("change", (ev) => carregarArquivo(ev.target.files[0]));

    document.addEventListener("click", (ev) => {
      const a = ev.target.closest("[data-acao]");
      if (a) {
        const acao = a.dataset.acao;
        if (acao === "carregar") return escolherArquivo();
        if (acao === "demo") {
          SC.estado.definirDados(SC.demo.gerar());
          SC.avisar("Demonstração carregada com empresas fictícias.", "ok");
          irPara("#/painel");
          return oferecerTour();
        }
        if (acao === "sair-demo") {
          SC.estado.dados = null;
          SC.estado.iniciar();
          if (!SC.estado.dados) SC.estado.limparDados();
          return irPara(SC.estado.dados ? "#/painel" : "#/inicio");
        }
        if (acao === "busca") return abrirBusca();
        if (acao === "tour") return iniciarTour();
        if (acao === "menu") return document.body.classList.toggle("menu-aberto");
        if (acao === "lado-a-lado") return ladoALado(a.dataset.url);
      }
      const ir = ev.target.closest("[data-ir]");
      if (ir && !ev.target.closest("a, button, input, select, label")) location.hash = ir.dataset.ir;
      if (document.body.classList.contains("menu-aberto") && !ev.target.closest("#lateral, [data-acao=menu]")) document.body.classList.remove("menu-aberto");
    });

    document.addEventListener("keydown", (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        if (!document.getElementById("modal").classList.contains("aberto")) abrirBusca();
      }
      if (ev.key === "Enter" && ev.target.matches("[data-ir]")) location.hash = ev.target.dataset.ir;
    });

    let profundidade = 0;
    const camada = document.getElementById("soltar-global");
    const temArquivo = (ev) => ev.dataTransfer && Array.from(ev.dataTransfer.types || []).includes("Files");
    window.addEventListener("dragenter", (ev) => {
      if (!temArquivo(ev)) return;
      ev.preventDefault();
      profundidade++;
      camada.classList.add("visivel");
    });
    window.addEventListener("dragover", (ev) => temArquivo(ev) && ev.preventDefault());
    window.addEventListener("dragleave", () => {
      profundidade = Math.max(0, profundidade - 1);
      if (!profundidade) camada.classList.remove("visivel");
    });
    window.addEventListener("drop", (ev) => {
      if (!temArquivo(ev)) return;
      ev.preventDefault();
      profundidade = 0;
      camada.classList.remove("visivel");
      carregarArquivo(ev.dataTransfer.files[0]);
    });
  }

  SC.app = {
    rotear,
    atualizarTopo,
    aplicarLogo,
    escolherArquivo,
    carregarArquivo,
    aoSair: (f) => limpezas.push(f)
  };

  document.addEventListener("DOMContentLoaded", () => {
    estrutura();
    SC.estado.iniciar();
    eventos();
    rotear();
  });
})();

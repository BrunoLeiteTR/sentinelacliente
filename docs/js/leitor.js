/* Leitura de arquivos no navegador: Excel 2.1 a 2003 (.xls), Excel 2007+ (.xlsx), CSV e tabela HTML.
   Nada é enviado para a internet: todo o processamento acontece aqui. */
(function () {
  const SC = (window.SC = window.SC || {});
  const FREESECT = 0xffffffff;
  const ENDOFCHAIN = 0xfffffffe;

  function decodificador(codepage) {
    const mapa = { 1200: "utf-16le", 1252: "windows-1252", 65001: "utf-8", 850: "ibm850", 437: "ibm866", 10000: "macintosh" };
    try {
      return new TextDecoder(mapa[codepage] || "windows-1252");
    } catch (e) {
      return new TextDecoder("windows-1252");
    }
  }
  const UTF16 = new TextDecoder("utf-16le");
  const UTF8 = new TextDecoder("utf-8");

  function valorRK(dv, pos) {
    const bruto = dv.getInt32(pos, true);
    let n;
    if (bruto & 2) {
      n = bruto >> 2;
    } else {
      const tmp = new DataView(new ArrayBuffer(8));
      tmp.setUint32(4, (bruto & 0xfffffffc) >>> 0, true);
      tmp.setUint32(0, 0, true);
      n = tmp.getFloat64(0, true);
    }
    return bruto & 1 ? n / 100 : n;
  }

  /* Leitor sequencial sobre os blocos do SST (registro + CONTINUE), para BIFF8. */
  function leitorBlocos(blocos) {
    let b = 0;
    let o = 0;
    const garantir = () => {
      while (b < blocos.length && o >= blocos[b].length) {
        b++;
        o = 0;
      }
    };
    return {
      fim: () => {
        garantir();
        return b >= blocos.length;
      },
      u8() {
        garantir();
        return blocos[b][o++];
      },
      u16() {
        return this.u8() | (this.u8() << 8);
      },
      u32() {
        return (this.u16() | (this.u16() << 16)) >>> 0;
      },
      pular(n) {
        while (n > 0) {
          garantir();
          if (b >= blocos.length) return;
          const passo = Math.min(n, blocos[b].length - o);
          o += passo;
          n -= passo;
        }
      },
      caracteres(qtd, alto) {
        let s = "";
        while (qtd > 0) {
          if (o >= blocos[b].length) {
            b++;
            o = 0;
            if (b >= blocos.length) break;
            alto = blocos[b][o++] & 1;
          }
          const largura = alto ? 2 : 1;
          const cabe = Math.min(qtd, Math.floor((blocos[b].length - o) / largura));
          const fatia = blocos[b].subarray(o, o + cabe * largura);
          s += alto ? UTF16.decode(fatia) : String.fromCharCode.apply(null, fatia);
          o += cabe * largura;
          qtd -= cabe;
          if (cabe === 0) {
            o = blocos[b].length;
          }
        }
        return s;
      }
    };
  }

  function lerSST(blocos) {
    const r = leitorBlocos(blocos);
    r.u32();
    const unicos = r.u32();
    const lista = [];
    for (let i = 0; i < unicos && !r.fim(); i++) {
      const qtd = r.u16();
      const opcoes = r.u8();
      const alto = opcoes & 1;
      const ext = opcoes & 4;
      const rico = opcoes & 8;
      const runs = rico ? r.u16() : 0;
      const tamExt = ext ? r.u32() : 0;
      lista.push(r.caracteres(qtd, alto));
      r.pular(runs * 4 + tamExt);
    }
    return lista;
  }

  /* Interpreta um fluxo BIFF (2, 3, 4, 5 ou 8) e devolve a primeira planilha como matriz. */
  function lerBIFF(u8) {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const linhas = [];
    const definir = (l, c, v) => {
      if (v === undefined) return;
      (linhas[l] = linhas[l] || [])[c] = v;
    };
    let dec = decodificador(1252);
    let biff8 = false;
    let versao = "BIFF";
    let emPlanilha = false;
    let planilhaLida = false;
    let sst = [];
    let formulaPendente = null;
    let pos = 0;

    const textoBiff8 = (ini, qtd) => {
      const alto = u8[ini] & 1;
      const fatia = u8.subarray(ini + 1, ini + 1 + qtd * (alto ? 2 : 1));
      return alto ? UTF16.decode(fatia) : dec.decode(fatia);
    };

    while (pos + 4 <= u8.length) {
      const tipo = dv.getUint16(pos, true);
      const tam = dv.getUint16(pos + 2, true);
      const ini = pos + 4;
      pos = ini + tam;
      if (pos > u8.length) break;

      if (tipo === 0x0009 || tipo === 0x0209 || tipo === 0x0409 || tipo === 0x0809) {
        let sub = dv.getUint16(ini + 2, true);
        if (tipo === 0x0809) {
          const v = dv.getUint16(ini, true);
          biff8 = v === 0x0600;
          versao = biff8 ? "Excel 97-2003 (BIFF8)" : "Excel 5.0/95 (BIFF5)";
        } else {
          versao = { 0x0009: "Excel 2.1 (BIFF2)", 0x0209: "Excel 3.0 (BIFF3)", 0x0409: "Excel 4.0 (BIFF4)" }[tipo];
        }
        if (sub === 0x0010 && !planilhaLida) emPlanilha = true;
        continue;
      }
      if (tipo === 0x000a) {
        if (emPlanilha) {
          emPlanilha = false;
          planilhaLida = true;
        }
        continue;
      }
      if (tipo === 0x0042 && tam >= 2) {
        dec = decodificador(dv.getUint16(ini, true));
        continue;
      }
      if (tipo === 0x00fc) {
        const blocos = [u8.subarray(ini, ini + tam)];
        while (pos + 4 <= u8.length && dv.getUint16(pos, true) === 0x003c) {
          const t2 = dv.getUint16(pos + 2, true);
          blocos.push(u8.subarray(pos + 4, pos + 4 + t2));
          pos += 4 + t2;
        }
        sst = lerSST(blocos);
        continue;
      }
      if (!emPlanilha) continue;

      const l = dv.getUint16(ini, true);
      const c = dv.getUint16(ini + 2, true);
      switch (tipo) {
        case 0x0002:
          definir(l, c, dv.getUint16(ini + 7, true));
          break;
        case 0x0003:
          definir(l, c, dv.getFloat64(ini + 7, true));
          break;
        case 0x0004:
          definir(l, c, dec.decode(u8.subarray(ini + 8, ini + 8 + u8[ini + 7])));
          break;
        case 0x0005:
          definir(l, c, u8[ini + 8] ? null : !!u8[ini + 7]);
          break;
        case 0x0203:
          definir(l, c, dv.getFloat64(ini + 6, true));
          break;
        case 0x027e:
          definir(l, c, valorRK(dv, ini + 6));
          break;
        case 0x00bd: {
          const qtd = (tam - 6) / 6;
          for (let k = 0; k < qtd; k++) definir(l, c + k, valorRK(dv, ini + 4 + k * 6 + 2));
          break;
        }
        case 0x00fd:
          definir(l, c, sst[dv.getUint32(ini + 6, true)]);
          break;
        case 0x0204:
        case 0x00d6: {
          const qtd = dv.getUint16(ini + 6, true);
          definir(l, c, biff8 ? textoBiff8(ini + 8, qtd) : dec.decode(u8.subarray(ini + 8, ini + 8 + qtd)));
          break;
        }
        case 0x0205:
          definir(l, c, u8[ini + 7] ? null : !!u8[ini + 6]);
          break;
        case 0x0006:
        case 0x0206:
        case 0x0406: {
          const base = tipo === 0x0006 && versao.indexOf("BIFF2") >= 0 ? ini + 7 : ini + 6;
          if (dv.getUint16(base + 6, true) === 0xffff) {
            const tr = u8[base];
            if (tr === 0) formulaPendente = [l, c];
            else if (tr === 1) definir(l, c, !!u8[base + 2]);
          } else {
            definir(l, c, dv.getFloat64(base, true));
          }
          break;
        }
        case 0x0007:
          if (formulaPendente) definir(formulaPendente[0], formulaPendente[1], dec.decode(u8.subarray(ini + 1, ini + 1 + u8[ini])));
          formulaPendente = null;
          break;
        case 0x0207:
          if (formulaPendente) {
            const qtd = dv.getUint16(ini, true);
            definir(formulaPendente[0], formulaPendente[1], biff8 ? textoBiff8(ini + 2, qtd) : dec.decode(u8.subarray(ini + 2, ini + 2 + qtd)));
          }
          formulaPendente = null;
          break;
        default:
          break;
      }
    }
    return { formato: versao, matriz: compactar(linhas) };
  }

  /* Arquivo composto OLE (Excel 97-2003): extrai o fluxo Workbook/Book. */
  function lerCFB(u8) {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const setor = 1 << dv.getUint16(30, true);
    const mini = 1 << dv.getUint16(32, true);
    const qtdFat = dv.getUint32(44, true);
    const inicioDir = dv.getUint32(48, true);
    const corteMini = dv.getUint32(56, true);
    const inicioMiniFat = dv.getUint32(60, true);
    let difat = dv.getUint32(68, true);
    const qtdDifat = dv.getUint32(72, true);
    const desloc = (s) => (s + 1) * setor;

    const setoresFat = [];
    for (let i = 0; i < 109 && setoresFat.length < qtdFat; i++) {
      const v = dv.getUint32(76 + i * 4, true);
      if (v !== FREESECT) setoresFat.push(v);
    }
    for (let k = 0; k < qtdDifat && difat !== ENDOFCHAIN && difat !== FREESECT; k++) {
      const base = desloc(difat);
      for (let j = 0; j < setor / 4 - 1 && setoresFat.length < qtdFat; j++) {
        const v = dv.getUint32(base + j * 4, true);
        if (v !== FREESECT) setoresFat.push(v);
      }
      difat = dv.getUint32(base + setor - 4, true);
    }
    const fat = [];
    setoresFat.forEach((s) => {
      const base = desloc(s);
      for (let j = 0; j < setor / 4; j++) fat.push(dv.getUint32(base + j * 4, true));
    });
    const cadeia = (inicio, tabela) => {
      const lista = [];
      let s = inicio;
      while (s !== ENDOFCHAIN && s !== FREESECT && s < tabela.length && lista.length <= tabela.length) {
        lista.push(s);
        s = tabela[s];
      }
      return lista;
    };
    const lerFluxo = (inicio, tamanho) => {
      const setores = cadeia(inicio, fat);
      const saida = new Uint8Array(setores.length * setor);
      setores.forEach((s, i) => saida.set(u8.subarray(desloc(s), desloc(s) + setor), i * setor));
      return tamanho === undefined ? saida : saida.subarray(0, tamanho);
    };

    const dir = lerFluxo(inicioDir);
    const ddv = new DataView(dir.buffer, dir.byteOffset, dir.byteLength);
    const entradas = [];
    for (let p = 0; p + 128 <= dir.length; p += 128) {
      const tamNome = ddv.getUint16(p + 64, true);
      entradas.push({
        nome: UTF16.decode(dir.subarray(p, p + Math.max(0, tamNome - 2))),
        tipo: dir[p + 66],
        inicio: ddv.getUint32(p + 116, true),
        tamanho: ddv.getUint32(p + 120, true)
      });
    }
    const raiz = entradas.find((e) => e.tipo === 5);
    const alvo = entradas.find((e) => e.tipo === 2 && /^(workbook|book)$/i.test(e.nome));
    if (!alvo) throw new Error("Não encontrei a planilha dentro do arquivo Excel.");
    if (alvo.tamanho >= corteMini || !raiz) return lerFluxo(alvo.inicio, alvo.tamanho);

    const miniFluxo = lerFluxo(raiz.inicio, raiz.tamanho);
    const miniFatBytes = lerFluxo(inicioMiniFat);
    const mdv = new DataView(miniFatBytes.buffer, miniFatBytes.byteOffset, miniFatBytes.byteLength);
    const miniFat = [];
    for (let j = 0; j + 4 <= miniFatBytes.length; j += 4) miniFat.push(mdv.getUint32(j, true));
    const setores = cadeia(alvo.inicio, miniFat);
    const saida = new Uint8Array(setores.length * mini);
    setores.forEach((s, i) => saida.set(miniFluxo.subarray(s * mini, s * mini + mini), i * mini));
    return saida.subarray(0, alvo.tamanho);
  }

  /* XLSX: zip + XML. */
  async function inflar(bytes) {
    if (typeof DecompressionStream === "undefined") throw new Error("Este navegador não lê .xlsx. Salve o arquivo como .xls ou .csv, ou use Chrome/Edge atualizados.");
    const fluxo = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(fluxo).arrayBuffer());
  }

  function indiceZip(u8) {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    let fim = -1;
    for (let p = u8.length - 22; p >= Math.max(0, u8.length - 65557); p--) {
      if (dv.getUint32(p, true) === 0x06054b50) {
        fim = p;
        break;
      }
    }
    if (fim < 0) throw new Error("Arquivo .xlsx corrompido.");
    const qtd = dv.getUint16(fim + 10, true);
    let p = dv.getUint32(fim + 16, true);
    const itens = {};
    for (let i = 0; i < qtd && dv.getUint32(p, true) === 0x02014b50; i++) {
      const metodo = dv.getUint16(p + 10, true);
      const tamComp = dv.getUint32(p + 20, true);
      const tamNome = dv.getUint16(p + 28, true);
      const tamExtra = dv.getUint16(p + 30, true);
      const tamComent = dv.getUint16(p + 32, true);
      const local = dv.getUint32(p + 42, true);
      const nome = UTF8.decode(u8.subarray(p + 46, p + 46 + tamNome));
      itens[nome] = { metodo, tamComp, local };
      p += 46 + tamNome + tamExtra + tamComent;
    }
    return {
      async ler(nome) {
        const it = itens[nome];
        if (!it) return null;
        const n = dv.getUint16(it.local + 26, true);
        const e = dv.getUint16(it.local + 28, true);
        const ini = it.local + 30 + n + e;
        const dados = u8.subarray(ini, ini + it.tamComp);
        const bytes = it.metodo === 0 ? dados : await inflar(dados);
        return UTF8.decode(bytes);
      }
    };
  }

  const colunaIndice = (ref) => {
    const m = /^([A-Z]+)(\d+)$/.exec(ref || "");
    if (!m) return null;
    let c = 0;
    for (const ch of m[1]) c = c * 26 + (ch.charCodeAt(0) - 64);
    return [parseInt(m[2], 10) - 1, c - 1];
  };

  async function lerXLSX(u8) {
    const zip = indiceZip(u8);
    const xml = (t) => new DOMParser().parseFromString(t, "application/xml");
    const livro = xml(await zip.ler("xl/workbook.xml"));
    const primeira = livro.getElementsByTagName("sheet")[0];
    let caminho = "xl/worksheets/sheet1.xml";
    if (primeira) {
      const rid = primeira.getAttribute("r:id") || primeira.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
      const rels = await zip.ler("xl/_rels/workbook.xml.rels");
      if (rels && rid) {
        const rel = Array.from(xml(rels).getElementsByTagName("Relationship")).find((r) => r.getAttribute("Id") === rid);
        if (rel) {
          const alvo = rel.getAttribute("Target");
          caminho = alvo.startsWith("/") ? alvo.slice(1) : "xl/" + alvo.replace(/^\.\//, "");
        }
      }
    }
    const textoSST = await zip.ler("xl/sharedStrings.xml");
    const sst = textoSST
      ? Array.from(xml(textoSST).getElementsByTagName("si")).map((si) =>
          Array.from(si.getElementsByTagName("t"))
            .filter((t) => t.parentNode.nodeName !== "rPh")
            .map((t) => t.textContent)
            .join("")
        )
      : [];
    const planilha = xml(await zip.ler(caminho));
    const linhas = [];
    Array.from(planilha.getElementsByTagName("c")).forEach((cel) => {
      const pos = colunaIndice(cel.getAttribute("r"));
      if (!pos) return;
      const t = cel.getAttribute("t");
      const v = cel.getElementsByTagName("v")[0];
      let valor;
      if (t === "s") valor = v ? sst[parseInt(v.textContent, 10)] : undefined;
      else if (t === "inlineStr") valor = Array.from(cel.getElementsByTagName("t")).map((x) => x.textContent).join("");
      else if (t === "b") valor = v ? v.textContent === "1" : undefined;
      else if (t === "str") valor = v ? v.textContent : undefined;
      else if (t === "e") valor = null;
      else valor = v && v.textContent !== "" ? Number(v.textContent) : undefined;
      if (valor !== undefined) (linhas[pos[0]] = linhas[pos[0]] || [])[pos[1]] = valor;
    });
    return { formato: "Excel 2007+ (.xlsx)", matriz: compactar(linhas) };
  }

  function decodificarTexto(u8) {
    let texto;
    if (u8[0] === 0xff && u8[1] === 0xfe) texto = UTF16.decode(u8.subarray(2));
    else {
      try {
        texto = new TextDecoder("utf-8", { fatal: true }).decode(u8);
      } catch (e) {
        texto = new TextDecoder("windows-1252").decode(u8);
      }
    }
    return texto.replace(/^\ufeff/, "");
  }

  function lerCSV(texto) {
    const primeira = (texto.split(/\r?\n/).find((l) => l.trim()) || "").replace(/"[^"]*"/g, "");
    const delim = [";", "\t", ",", "|"].map((d) => [d, primeira.split(d).length]).sort((a, b) => b[1] - a[1])[0][0];
    const linhas = [];
    let linha = [];
    let campo = "";
    let aspas = false;
    for (let i = 0; i < texto.length; i++) {
      const ch = texto[i];
      if (aspas) {
        if (ch === '"') {
          if (texto[i + 1] === '"') {
            campo += '"';
            i++;
          } else aspas = false;
        } else campo += ch;
      } else if (ch === '"') aspas = true;
      else if (ch === delim) {
        linha.push(campo);
        campo = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && texto[i + 1] === "\n") i++;
        linha.push(campo);
        linhas.push(linha);
        linha = [];
        campo = "";
      } else campo += ch;
    }
    if (campo !== "" || linha.length) {
      linha.push(campo);
      linhas.push(linha);
    }
    return { formato: "CSV (separador \"" + (delim === "\t" ? "tab" : delim) + "\")", matriz: linhas.filter((l) => l.some((v) => String(v).trim() !== "")) };
  }

  function lerHTML(texto) {
    const doc = new DOMParser().parseFromString(texto, "text/html");
    const tabela = doc.querySelector("table");
    if (!tabela) throw new Error("O arquivo não contém uma tabela reconhecível.");
    const matriz = Array.from(tabela.rows).map((r) => Array.from(r.cells).map((c) => c.textContent.trim()));
    return { formato: "Tabela HTML", matriz };
  }

  function compactar(linhas) {
    const saida = [];
    for (let i = 0; i < linhas.length; i++) {
      const l = linhas[i];
      if (!l) continue;
      const nova = [];
      for (let j = 0; j < l.length; j++) nova[j] = l[j] === undefined ? null : l[j];
      if (nova.some((v) => v !== null && v !== "")) saida.push(nova);
    }
    return saida;
  }

  SC.leitor = {
    async lerArquivo(arquivo) {
      const u8 = new Uint8Array(await arquivo.arrayBuffer());
      return this.lerBytes(u8, arquivo.name);
    },
    async lerBytes(u8) {
      if (u8.length < 8) throw new Error("O arquivo está vazio.");
      const assinatura = (u8[0] << 8) | u8[1];
      if (u8[0] === 0xd0 && u8[1] === 0xcf && u8[2] === 0x11 && u8[3] === 0xe0) {
        const r = lerBIFF(lerCFB(u8));
        return r;
      }
      if (u8[0] === 0x50 && u8[1] === 0x4b && u8[2] === 0x03 && u8[3] === 0x04) return lerXLSX(u8);
      if ([0x0900, 0x0902, 0x0904, 0x0908].includes(assinatura)) return lerBIFF(u8);
      const texto = decodificarTexto(u8);
      if (/^\s*</.test(texto)) return lerHTML(texto);
      return lerCSV(texto);
    }
  };
})();

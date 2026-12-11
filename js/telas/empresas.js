/* Lista de empresas com busca e filtros simples. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;
  const POR_PAGINA = 50;

  const SITUACOES = [
    ["", "Todas"],
    ["andamento", "Em andamento"],
    ["naoiniciada", "Não iniciadas"],
    ["implantada", "Implantadas"]
  ];

  function filtrar(f) {
    const termo = SC.textoBusca(f.busca || "").trim();
    const digitos = (f.busca || "").replace(/\D/g, "");
    let lista = SC.estado.diagnosticos.filter((d) => {
      if (f.alerta && !d.alertas.some((a) => a.id === f.alerta)) return false;
      if (f.situacao && d.situacao !== f.situacao) return false;
      if (f.modulo) {
        const j = d.porModulo[f.modulo];
        if (!j || j.status === "na" || j.status === "concluido") return false;
      }
      if (f.regime && (d.perfil.regime === "normal" ? "presumido" : d.perfil.regime) !== f.regime && d.perfil.regime !== f.regime) return false;
      if (termo && !SC.textoBusca(SC.ui.nome(d.empresa) + " " + d.empresa.codigo + " " + (d.empresa.cnpj || "")).includes(termo) && !(digitos.length >= 4 && (d.empresa.cnpj || "").includes(digitos))) return false;
      return true;
    });
    const ord = f.ordem || "progresso";
    lista.sort((a, b) =>
      ord === "nome" ? SC.ui.nome(a.empresa).localeCompare(SC.ui.nome(b.empresa)) : ord === "codigo" ? a.empresa.codigo - b.empresa.codigo : (b.score ?? -1) - (a.score ?? -1) || a.empresa.codigo - b.empresa.codigo
    );
    return lista;
  }

  function tabela(lista, pagina) {
    const R = SC.regras;
    if (!lista.length) return SC.ui.vazio("Nenhuma empresa encontrada", "Mude os filtros ou a busca.", "");
    const ini = (pagina - 1) * POR_PAGINA;
    const pag = lista.slice(ini, ini + POR_PAGINA);
    const paginas = Math.ceil(lista.length / POR_PAGINA);
    return `<div class="tabela-rolagem"><table class="tabela tabela--empresas">
      <thead><tr><th>Empresa</th>${R.MODULOS.map((m) => `<th>${esc(m.titulo)}</th>`).join("")}<th class="num">Progresso</th><th>Próximo passo</th></tr></thead>
      <tbody>${pag
        .map(
          (d) => `<tr class="clicavel" data-ir="#/empresa/${d.empresa.codigo}" tabindex="0">
          <td><div class="emp"><strong>${esc(SC.ui.nome(d.empresa))}</strong><span>${SC.ui.ident(d)} · ${esc(R.ROTULO_REGIME[d.perfil.regime] || "Regime não identificado")}${d.perfil.origemRegime === "inferido" ? " (provável)" : ""}${d.alertas.length ? ` <b class="emp__alerta" title="${esc(d.alertas.map((a) => a.titulo).join("; "))}">${SC.icone("atencao")}</b>` : ""}</span></div></td>
          ${R.MODULOS.map((m) => `<td>${SC.ui.pontos(d.porModulo[m.id])}</td>`).join("")}
          <td class="num col-pct">${d.score === null ? "–" : `<span class="pct pct--${d.situacao}">${SC.pct(d.score)}</span>`}</td>
          <td>${d.proxima ? `<a class="link-passo" href="${SC.ui.hrefGuia(d.proxima.guia, d.proxima.id, d.empresa.codigo)}"><small>${esc(R.ROTULO_MODULO[d.proxima.modulo])}</small>${esc(d.proxima.titulo)}</a>` : d.situacao === "implantada" ? `<span class="status status--ok">${SC.icone("ok")}<span>Implantada</span></span>` : ""}</td>
        </tr>`
        )
        .join("")}</tbody></table></div>
      ${paginas > 1 ? `<div class="paginacao"><button class="btn btn--fantasma btn--p" data-pag="${pagina - 1}" ${pagina === 1 ? "disabled" : ""}>${SC.icone("voltar")}<span>Anterior</span></button><span>Página ${pagina} de ${paginas}</span><button class="btn btn--fantasma btn--p" data-pag="${pagina + 1}" ${pagina === paginas ? "disabled" : ""}><span>Próxima</span>${SC.icone("seta")}</button></div>` : ""}`;
  }

  function exportar(lista) {
    const R = SC.regras;
    const linhas = [["Código", "Empresa", "CNPJ/CPF", "Regime", "Progresso", ...R.MODULOS.map((m) => m.titulo), "Próximo passo", "Alertas"]];
    lista.forEach((d) =>
      linhas.push([
        d.empresa.codigo,
        SC.ui.nome(d.empresa),
        d.doc.texto || "",
        R.ROTULO_REGIME[d.perfil.regime] || "",
        d.score === null ? "" : Math.round(d.score * 100) + "%",
        ...R.MODULOS.map((m) => {
          const j = d.porModulo[m.id];
          return j.status === "na" ? "Não usa" : `${j.ok}/${j.total}`;
        }),
        d.proxima ? R.ROTULO_MODULO[d.proxima.modulo] + ": " + d.proxima.titulo : "",
        d.alertas.map((a) => a.titulo).join("; ")
      ])
    );
    SC.baixar("sentinela-empresas.csv", SC.csv(linhas), "text/csv;charset=utf-8");
  }

  SC.telas.empresas = {
    titulo: "Empresas",
    tour: "empresas",
    render(params, query) {
      const E = SC.estado;
      if (!E.dados) return SC.ui.semDados();
      const f = { busca: query.get("q") || "", situacao: query.get("situacao") || "", modulo: query.get("modulo") || "", ordem: query.get("ordem") || "progresso", alerta: query.get("alerta") || "" };
      return `
        ${SC.ui.cabecalho("Empresas", `${SC.num(E.diagnosticos.length)} empresas no arquivo`, `<button class="btn btn--fantasma" data-acao="exportar-empresas">${SC.icone("baixar")}<span>Exportar</span></button>`)}
        ${f.alerta === "regime" ? `<p class="filtro-alerta">${SC.icone("atencao")}<span>Mostrando empresas com <strong>regime diferente entre Folha e Fiscal</strong>.</span><a class="link link--p" href="#/empresas">Mostrar todas</a></p>` : ""}
        <div class="barra-filtros" data-tour="filtros">
          <label class="campo--busca">${SC.icone("busca")}<input type="search" id="f-busca" placeholder="Buscar por nome, código ou CNPJ" value="${esc(f.busca)}"/></label>
          <div class="segmentos" role="group" aria-label="Situação">${SITUACOES.map(([v, r]) => `<button class="segmento ${f.situacao === v ? "ativo" : ""}" data-sit="${v}">${esc(r)}</button>`).join("")}</div>
          <label class="campo campo--linha"><span>Falta no módulo</span><select id="f-modulo"><option value="">Qualquer</option>${SC.regras.MODULOS.map((m) => `<option value="${m.id}" ${f.modulo === m.id ? "selected" : ""}>${esc(m.titulo)}</option>`).join("")}</select></label>
          <label class="campo campo--linha"><span>Ordenar</span><select id="f-ordem"><option value="progresso" ${f.ordem === "progresso" ? "selected" : ""}>Mais avançadas</option><option value="nome" ${f.ordem === "nome" ? "selected" : ""}>Nome</option><option value="codigo" ${f.ordem === "codigo" ? "selected" : ""}>Código</option></select></label>
        </div>
        <p class="contagem" id="emp-contagem"></p>
        <div class="legenda-pontos"><span><i class="ponto ponto--ok"></i>Feito</span><span><i class="ponto ponto--pendente"></i>A fazer</span><span><i class="ponto ponto--confirmar"></i>A confirmar</span></div>
        <div id="emp-tabela" class="cartao cartao--tabela"></div>`;
    },
    depois(el, params, query) {
      if (!SC.estado.dados) return;
      const f = { busca: query.get("q") || "", situacao: query.get("situacao") || "", modulo: query.get("modulo") || "", ordem: query.get("ordem") || "progresso", alerta: query.get("alerta") || "" };
      let pagina = 1;
      let lista = [];
      const desenhar = () => {
        lista = filtrar(f);
        el.querySelector("#emp-contagem").innerHTML = `<strong>${SC.num(lista.length)}</strong> empresa(s)`;
        el.querySelector("#emp-tabela").innerHTML = tabela(lista, pagina);
      };
      const gravarUrl = () => {
        const q = new URLSearchParams();
        Object.entries(f).forEach(([k, v]) => v && !(k === "ordem" && v === "progresso") && q.set(k === "busca" ? "q" : k, v));
        history.replaceState(null, "", "#/empresas" + (q.toString() ? "?" + q : ""));
      };
      const mudar = () => {
        pagina = 1;
        gravarUrl();
        desenhar();
      };
      let tempo;
      el.querySelector("#f-busca").addEventListener("input", (ev) => {
        clearTimeout(tempo);
        tempo = setTimeout(() => ((f.busca = ev.target.value), mudar()), 150);
      });
      el.querySelector("#f-modulo").addEventListener("change", (ev) => ((f.modulo = ev.target.value), mudar()));
      el.querySelector("#f-ordem").addEventListener("change", (ev) => ((f.ordem = ev.target.value), mudar()));
      el.addEventListener("click", (ev) => {
        const s = ev.target.closest("[data-sit]");
        if (s) {
          f.situacao = s.dataset.sit;
          el.querySelectorAll("[data-sit]").forEach((b) => b.classList.toggle("ativo", b === s));
          return mudar();
        }
        const p = ev.target.closest("[data-pag]");
        if (p) {
          pagina = Number(p.dataset.pag);
          desenhar();
          return el.querySelector("#emp-tabela").scrollIntoView({ block: "start" });
        }
        if (ev.target.closest('[data-acao="exportar-empresas"]')) exportar(lista);
      });
      desenhar();
    }
  };
})();

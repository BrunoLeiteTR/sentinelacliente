/* O que falta: pendências agrupadas por passo, exportação e resumo para imprimir. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;

  function exportar(grupos) {
    const R = SC.regras;
    const linhas = [["Código", "Empresa", "Módulo", "Passo", "Situação", "Detalhe"]];
    grupos.forEach((g) => g.itens.forEach(({ d, x }) => linhas.push([d.empresa.codigo, SC.ui.nome(d.empresa), R.ROTULO_MODULO[x.modulo], x.titulo, R.STATUS[x.status].rotulo, x.motivo])));
    SC.baixar("sentinela-pendencias.csv", SC.csv(linhas), "text/csv;charset=utf-8");
  }

  SC.telas.pendencias = {
    titulo: "O que falta",
    tour: "pendencias",
    render(params, query) {
      const E = SC.estado;
      if (!E.dados) return SC.ui.semDados();
      const R = SC.regras;
      const modulo = query.get("modulo") || "";
      const aberto = query.get("passo") || "";
      const grupos = E.pendenciasPorPasso().filter((g) => !modulo || g.modulo === modulo);
      const total = grupos.reduce((s, g) => s + g.itens.length, 0);
      return `
        ${SC.ui.cabecalho("O que falta", `<strong>${SC.num(total)}</strong> passo(s) em aberto, agrupados por etapa. Abra uma etapa para ver as empresas.`, `<a class="btn btn--fantasma" href="#/resumo">${SC.icone("imprimir")}<span>Resumo para imprimir</span></a><button class="btn btn--fantasma" data-acao="exportar-pend">${SC.icone("baixar")}<span>Exportar</span></button>`)}
        <div class="segmentos segmentos--filtro" role="group" aria-label="Módulo">
          <a class="segmento ${!modulo ? "ativo" : ""}" href="#/pendencias">Todos</a>
          ${R.MODULOS.map((m) => `<a class="segmento ${modulo === m.id ? "ativo" : ""}" href="#/pendencias?modulo=${m.id}">${esc(m.titulo)}</a>`).join("")}
        </div>
        ${grupos.length ? `<div class="pendencias">${grupos
          .map((g) => {
            const guia = SC.conteudo.guia(g.guia);
            const confirmar = g.itens.filter((i) => i.x.status === "confirmar").length;
            return `<details class="pend modulo--${g.modulo}" ${aberto === g.chave ? "open" : ""} data-chave="${esc(g.chave)}">
              <summary>
                <span class="modulo__marca"></span>
                <div class="pend__tit"><strong>${esc(g.titulo)}</strong><span>${esc(R.ROTULO_MODULO[g.modulo])} · ${esc(guia ? guia.titulo : "")}, passo ${g.indice + 1}</span></div>
                <span class="pend__num"><strong>${SC.num(g.itens.length)}</strong> empresa(s)${confirmar ? `<small>${SC.num(confirmar)} a confirmar</small>` : ""}</span>
              </summary>
              <div class="pend__corpo">
                <a class="btn btn--sutil btn--p" href="${SC.ui.hrefGuia(g.guia, g.id)}">${SC.icone("trilhas")}<span>Como fazer</span></a>
                <ul class="pend__lista">${g.itens
                  .slice(0, 300)
                  .map(({ d, x }) => `<li><a href="#/empresa/${d.empresa.codigo}"><strong>${esc(SC.ui.nome(d.empresa))}</strong><span>${SC.ui.ident(d)}</span></a><span class="pend__motivo">${SC.ui.status(x.status, true)}${esc(x.motivo)}</span><a class="link link--p" href="${SC.ui.hrefGuia(g.guia, g.id, d.empresa.codigo)}">Fazer</a></li>`)
                  .join("")}</ul>
              </div>
            </details>`;
          })
          .join("")}</div>` : SC.ui.vazio("Nada em aberto", "Todas as empresas estão com os passos concluídos neste filtro.", "")}`;
    },
    depois(el, params, query) {
      const aberto = query.get("passo");
      if (aberto) {
        const alvo = Array.from(el.querySelectorAll("details[data-chave]")).find((d) => d.dataset.chave === aberto);
        if (alvo) setTimeout(() => alvo.scrollIntoView({ block: "start" }), 30);
      }
      el.addEventListener("click", (ev) => {
        if (ev.target.closest('[data-acao="exportar-pend"]')) {
          const modulo = query.get("modulo") || "";
          exportar(SC.estado.pendenciasPorPasso().filter((g) => !modulo || g.modulo === modulo));
        }
      });
    }
  };
  SC.telas.plano = SC.telas.pendencias;

  function marca() {
    const C = window.SC_CONFIG;
    return `<div class="marca-impressa"><span class="marca-impressa__logo" data-logo></span><span>${esc(C.produto)}</span></div>`;
  }

  function resumoEmpresa(d) {
    const R = SC.regras;
    const e = d.empresa;
    return `
      <div class="resumo__cab">${marca()}
        <div><h1>${esc(SC.ui.nome(e))}</h1><p>Cód. ${e.codigo} · ${esc(R.ROTULO_REGIME[d.perfil.regime] || "Regime não identificado")}</p></div>
        <dl><div><dt>Implantação</dt><dd>${SC.pct(d.score)}</dd></div><div><dt>Gerado em</dt><dd>${SC.dataHora(new Date())}</dd></div></dl>
      </div>
      ${d.jornadas
        .map(
          (j) => `<h2>${esc(R.ROTULO_MODULO[j.modulo])}${j.status === "na" ? "" : ` · ${esc(j.titulo)} (${j.ok}/${j.total})`}</h2>
        ${j.status === "na" ? `<p class="mudo">${esc(j.naMotivo)}</p>` : `<table class="tabela tabela--resumo"><thead><tr><th>Passo</th><th>Situação</th><th>Detalhe</th></tr></thead><tbody>${j.passos.map((x) => `<tr><td>${esc(x.titulo)}</td><td>${esc(R.STATUS[x.status].rotulo)}</td><td>${esc(x.motivo)}</td></tr>`).join("")}</tbody></table>`}`
        )
        .join("")}`;
  }

  function resumoGeral() {
    const E = SC.estado;
    const R = SC.regras;
    const ind = E.indicadores();
    const abertas = E.diagnosticos.filter((d) => d.pendencias.length).sort((a, b) => a.faltam - b.faltam);
    return `
      <div class="resumo__cab">${marca()}
        <div><h1>Resumo da implantação</h1><p>${esc(E.dados.escritorio || "")}</p></div>
        <dl><div><dt>Arquivo</dt><dd>${esc(E.dados.arquivo.nome)}</dd></div><div><dt>Gerado em</dt><dd>${SC.dataHora(new Date())}</dd></div></dl>
      </div>
      <div class="resumo__kpis">
        <div><strong>${SC.num(ind.total)}</strong><span>empresas</span></div>
        <div><strong>${SC.num(ind.implantadas)}</strong><span>implantadas</span></div>
        <div><strong>${SC.num(ind.andamento)}</strong><span>em andamento</span></div>
        <div><strong>${SC.num(ind.naoIniciadas)}</strong><span>não iniciadas</span></div>
      </div>
      <h2>Por módulo</h2>
      <table class="tabela tabela--resumo"><thead><tr><th>Módulo</th><th class="num">Empresas</th><th class="num">Concluídas</th><th class="num">Média</th><th>O que mais falta</th></tr></thead>
      <tbody>${R.MODULOS.map((m) => {
        const x = ind.modulos[m.id];
        return `<tr><td>${esc(m.titulo)}</td><td class="num">${SC.num(x.aplicaveis)}</td><td class="num">${SC.num(x.concluidas)}</td><td class="num">${SC.pct(x.pct)}</td><td>${x.gargalo ? esc(x.gargalo.titulo) + " (" + SC.num(x.gargalo.faltam) + ")" : "–"}</td></tr>`;
      }).join("")}</tbody></table>
      <h2>Empresas com passos em aberto (${SC.num(abertas.length)})</h2>
      <table class="tabela tabela--resumo tabela--pendencias"><thead><tr><th>Empresa</th><th class="num">%</th><th>Em aberto</th></tr></thead>
      <tbody>${abertas
        .map((d) => `<tr><td><strong>${esc(SC.ui.nome(d.empresa))}</strong><br/><span class="mudo">Cód. ${d.empresa.codigo}</span></td><td class="num">${SC.pct(d.score)}</td><td><ul>${d.pendencias.map((x) => `<li>${esc(R.ROTULO_MODULO[x.modulo])}: ${esc(x.titulo)}</li>`).join("")}</ul></td></tr>`)
        .join("")}</tbody></table>`;
  }

  SC.telas.resumo = {
    titulo: "Resumo",
    render(params) {
      const E = SC.estado;
      if (!E.dados) return SC.ui.semDados();
      const d = params[0] ? E.porCodigo.get(Number(params[0])) : null;
      return `
        <div class="resumo__acoes nao-imprimir">
          <a class="btn btn--fantasma" href="${d ? "#/empresa/" + d.empresa.codigo : "#/pendencias"}">${SC.icone("voltar")}<span>Voltar</span></a>
          <button class="btn btn--primario" data-acao="imprimir">${SC.icone("imprimir")}<span>Imprimir ou salvar em PDF</span></button>
        </div>
        <div class="folha-a4">${d ? resumoEmpresa(d) : resumoGeral()}
          <p class="resumo__rodape">Gerado pelo ${esc(window.SC_CONFIG.produto)} a partir do Relatório de Implementação do Domínio. Os dados foram processados apenas neste computador.</p>
        </div>`;
    },
    depois(el) {
      if (!SC.estado.dados) return;
      SC.app.aplicarLogo(el);
      el.querySelector('[data-acao="imprimir"]').onclick = () => window.print();
    }
  };
})();

/* Implantação guiada: biblioteca de guias e reprodutor passo a passo. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;
  const ROTULO_QUADRO = { entenda: "Entenda", nota: "Nota", atencao: "Atenção", importante: "Importante" };

  function contexto(g, query) {
    const E = SC.estado;
    const codigo = query.get("empresa") ? Number(query.get("empresa")) : null;
    const d = codigo !== null && E.dados ? E.porCodigo.get(codigo) || null : null;
    const atividade = query.get("atividade") || (d && d.perfil.atividade) || SC.armazenar.ler("atividadeGuia", null) || "comercio";
    const regimeFolha = (d && d.perfil.regimeFolha) || "caixa";
    const jornada = d ? d.jornadas.find((j) => j.guia === g.id) || null : null;
    return { codigo: d ? codigo : null, d, atividade, regimeFolha, jornada };
  }

  function estadoPasso(g, gp, ctx) {
    if (ctx.jornada) {
      const x = ctx.jornada.passos.find((y) => y.id === gp.id);
      return x ? { status: x.status, origem: x.origem, motivo: x.motivo, chave: x.chave } : { status: "pendente" };
    }
    const feito = SC.estado.passoFeito("guia:" + g.id, gp.id, ctx.codigo);
    return { status: feito ? "ok" : "neutro", origem: feito ? "voce" : null };
  }

  function sufixo(ctx, extra) {
    const q = new URLSearchParams();
    if (ctx.codigo !== null) q.set("empresa", ctx.codigo);
    if (extra && extra.compacto) q.set("compacto", "1");
    const s = q.toString();
    return s ? "?" + s : "";
  }

  function seletorAtividade(g, ctx, passoId) {
    if (!g.atividades) return "";
    const base = `#/guia/${g.id}${passoId ? "/" + passoId : ""}`;
    if (ctx.d)
      return `<p class="guia__atividade">Atividade: <strong>${esc(SC.regras.ROTULO_ATIVIDADE[ctx.atividade])}</strong>${ctx.d.perfil.origemAtividade === "inferido" || !ctx.d.perfil.atividade ? " (provável)" : ""} · <button class="link link--p" data-acao="ajustar-empresa">alterar</button></p>`;
    return `<div class="guia__atividade segmentos" role="group" aria-label="Atividade da empresa">${g.atividades
      .map((a) => `<a class="segmento ${a.id === ctx.atividade ? "ativo" : ""}" href="${base}?atividade=${a.id}" data-atividade="${a.id}">${esc(a.rotulo)}</a>`)
      .join("")}</div>`;
  }

  function linkPdf(t, pagina) {
    if (!t.apostila || !t.apostila.arquivo) return "";
    return `<a class="link link--p" href="${esc(t.apostila.arquivo)}${pagina ? "#page=" + pagina : ""}" target="_blank" rel="noopener">${SC.icone("pdf")}<span>Apostila${pagina ? ", pág. " + pagina : ""}</span></a>`;
  }

  function biblioteca() {
    const E = SC.estado;
    const guias = SC.conteudo.guias();
    const trilhas = SC.conteudo.trilhas();
    const R = SC.regras;
    return `
      ${SC.ui.cabecalho("Implantação guiada", "Escolha a rotina. Cada uma tem poucos passos, com o caminho no sistema e as telas das apostilas oficiais.", `<button class="btn btn--fantasma" data-acao="busca">${SC.icone("busca")}<span>Como faço?</span></button>`)}
      <div class="grade-guias" data-tour="guias-lista">${guias
        .map(
          (g) => `<article class="cartao guia-card guia-card--${g.modulo}">
          <span class="sobretitulo">${esc(R.ROTULO_MODULO[g.modulo])}</span>
          <h2>${esc(g.titulo)}</h2>
          <ol class="guia-card__passos">${g.passos.map((p) => `<li>${esc(p.titulo)}</li>`).join("")}</ol>
          <a class="btn btn--primario" href="#/guia/${g.id}">Começar</a>
        </article>`
        )
        .join("")}</div>
      <section class="cartao apostilas">
        <div class="cartao__cab"><h2 class="cartao__titulo">${SC.icone("trilhas")} Apostilas completas</h2><span class="mudo">Todos os passos das apostilas, para quem quer o detalhe</span></div>
        <ul class="lista-apostilas">${trilhas
          .map((t) => {
            const pr = E.progressoTrilha(t.id, null);
            return `<li><a href="#/trilha/${t.id}"><span class="mini-mod mini-mod--${t.modulo}"></span><strong>${esc(t.titulo)}</strong><span>${t.passos.length} passos${pr.feitos ? ` · ${pr.feitos} concluído(s)` : ""}</span>${SC.icone("seta")}</a></li>`;
          })
          .join("")}</ul>
      </section>`;
  }

  function capa(g, ctx) {
    const R = SC.regras;
    const estados = g.passos.map((gp) => estadoPasso(g, gp, ctx));
    const proximo = g.passos.find((gp, i) => estados[i].status !== "ok") || g.passos[0];
    const feitos = estados.filter((s) => s.status === "ok").length;
    return `
      <nav class="migalha">${ctx.d ? `<a href="#/empresa/${ctx.codigo}">${SC.icone("voltar")}${esc(SC.ui.nome(ctx.d.empresa))}</a>` : `<a href="#/guias">${SC.icone("voltar")}Implantação guiada</a>`}</nav>
      <section class="cartao guia-capa guia-card--${g.modulo}">
        <span class="sobretitulo">${esc(R.ROTULO_MODULO[g.modulo])}${ctx.d ? " · " + esc(SC.ui.nome(ctx.d.empresa)) : ""}</span>
        <h1>${esc(g.titulo)}</h1>
        <p class="guia-capa__resumo">${esc(g.resumo)}</p>
        ${seletorAtividade(g, ctx, null)}
        <ol class="guia-capa__passos">${g.passos
          .map(
            (gp, i) => `<li class="passo--${estados[i].status}"><a href="#/guia/${g.id}/${gp.id}${sufixo(ctx)}"><span class="passo__n">${estados[i].status === "ok" ? SC.icone("ok") : i + 1}</span><div><strong>${esc(gp.titulo)}</strong><span>${esc(gp.resumo)}</span></div></a></li>`
          )
          .join("")}</ol>
        ${g.tenhaEmMaos ? `<div class="antes"><h3>${SC.icone("plano")} Tenha em mãos</h3><ul>${g.tenhaEmMaos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
        <div class="linha-botoes">
          <a class="btn btn--primario btn--g" href="#/guia/${g.id}/${proximo.id}${sufixo(ctx)}">${SC.icone("play")}<span>${feitos ? "Continuar" : "Começar"}</span></a>
          <button class="btn btn--fantasma" data-acao="lado-a-lado" data-url="#/guia/${g.id}/${proximo.id}${sufixo(ctx, { compacto: true })}">${SC.icone("tela")}<span>Abrir ao lado do Domínio</span></button>
        </div>
      </section>`;
  }

  function detalhes(lista) {
    const blocos = lista
      .map(({ trilha: t, passo: p }) => {
        const partes = [];
        partes.push(`<h4>${esc(p.titulo)} <span class="mudo">· ${esc(t.titulo)}</span></h4>`);
        partes.push(`<ol class="detalhe__lista">${p.instrucoes.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`);
        (p.quadros || []).forEach((q) => partes.push(`<p class="detalhe__quadro"><strong>${esc(ROTULO_QUADRO[q.tipo] || "Nota")}:</strong> ${esc(q.texto)}</p>`));
        if (p.tabela) partes.push(`<div class="tabela-rolagem"><table class="tabela tabela--conteudo"><thead><tr>${p.tabela.colunas.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${p.tabela.linhas.map((l) => `<tr>${l.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        if (p.dicasCampo && p.dicasCampo.length) partes.push(`<div class="detalhe__dicas"><strong>${SC.icone("dica")} Dicas de quem já implantou</strong><ul>${p.dicasCampo.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`);
        if (p.erros && p.erros.length) partes.push(`<div class="detalhe__erros"><strong>${SC.icone("erro")} Se aparecer um erro</strong><dl>${p.erros.map((x) => `<dt>${esc(x.sintoma)}</dt><dd>${esc(x.solucao)}</dd>`).join("")}</dl></div>`);
        if (p.perguntas && p.perguntas.length) partes.push(`<div class="detalhe__erros"><strong>${SC.icone("pergunta")} Perguntas frequentes</strong><dl>${p.perguntas.map((x) => `<dt>${esc(x.p)}</dt><dd>${esc(x.r)}</dd>`).join("")}</dl></div>`);
        const links = (p.links || []).map((l) => `<a class="link link--p" href="${esc(l.url)}" target="_blank" rel="noopener">${SC.icone("link")}<span>${esc(l.titulo)}</span></a>`);
        partes.push(`<div class="detalhe__links">${linkPdf(t, p.paginas && p.paginas[0])}<a class="link link--p" href="#/trilha/${t.id}/${p.id}">${SC.icone("trilhas")}<span>Ver na apostila completa</span></a>${links.join("")}</div>`);
        return `<div class="detalhe">${partes.join("")}</div>`;
      })
      .join("");
    return blocos ? `<details class="mais" data-tour="guia-detalhes"><summary>${SC.icone("mais")}<span>Mais detalhes, dicas e erros comuns</span></summary>${blocos}</details>` : "";
  }

  function player(g, gp, ctx, compacto) {
    const R = SC.regras;
    const i = g.passos.indexOf(gp);
    const ant = g.passos[i - 1];
    const prox = g.passos[i + 1];
    const estados = g.passos.map((x) => estadoPasso(g, x, ctx));
    const st = estados[i];
    const suf = sufixo(ctx, { compacto });
    const lista = SC.conteudo.detalhes(gp, ctx);
    const imagens = lista.reduce((acc, x) => acc.concat(x.imagens), []);
    const extra = gp.porAtividade && gp.porAtividade[ctx.atividade];
    const voltar = ctx.d ? `#/empresa/${ctx.codigo}` : `#/guia/${g.id}`;
    const fimHref = ctx.d ? `#/empresa/${ctx.codigo}` : `#/guia/${g.id}`;
    return `
      <div class="guia ${compacto ? "guia--compacto" : ""}">
        <header class="guia__topo">
          <a class="guia__voltar" href="${voltar}">${SC.icone("voltar")}<span>${esc(ctx.d ? SC.ui.nome(ctx.d.empresa) : g.titulo)}</span></a>
          <span class="guia__nome">${esc(g.titulo)}</span>
        </header>
        <ol class="trilho" data-tour="guia-trilho">${g.passos
          .map(
            (x, k) => `<li class="trilho__item trilho__item--${estados[k].status} ${k === i ? "atual" : ""}"><a href="#/guia/${g.id}/${x.id}${suf}"><span class="trilho__n">${estados[k].status === "ok" ? SC.icone("ok") : k + 1}</span><span class="trilho__t">${esc(x.titulo)}</span></a></li>`
          )
          .join("")}</ol>

        <article class="guia__cartao">
          <span class="sobretitulo">Passo ${i + 1} de ${g.passos.length}</span>
          <h1>${esc(gp.titulo)}</h1>
          <p class="guia__resumo">${esc(gp.resumo)}</p>
          ${i === 0 || gp.porAtividade ? seletorAtividade(g, ctx, gp.id) : ""}
          ${ctx.jornada && st.motivo ? `<p class="guia__situacao guia__situacao--${st.status}">${SC.icone(R.STATUS[st.status] ? R.STATUS[st.status].icone : "info")}<span>${esc(st.motivo)}</span></p>` : ""}
          ${gp.caminho ? `<div class="caminho" data-tour="guia-caminho">${SC.icone("caminho")}${gp.caminho.map((c) => `<span>${esc(c)}</span>`).join(`<i>${SC.icone("seta")}</i>`)}</div>` : ""}

          <ol class="instrucoes" data-tour="guia-fazer">${gp.fazer.map((x) => `<li>${esc(x)}</li>`).join("")}${extra ? `<li class="instrucoes__extra">${esc(extra)}</li>` : ""}</ol>
          ${gp.atencao ? `<div class="quadro quadro--atencao">${SC.icone("atencao")}<p>${esc(gp.atencao)}</p></div>` : ""}

          ${imagens.length ? `<div class="telas telas--guia" data-tour="guia-telas">${imagens
            .slice(0, compacto ? 2 : 3)
            .map((im, k) => `<button class="captura" data-ampliar="${k}" aria-label="Ampliar tela ${k + 1}"><img src="${esc(im.src)}" width="${im.w}" height="${im.h}" loading="lazy" alt="Tela ${k + 1}: ${esc(gp.titulo)}"/></button>`)
            .join("")}${imagens.length > (compacto ? 2 : 3) ? `<button class="captura captura--mais" data-ampliar="${compacto ? 2 : 3}">+${imagens.length - (compacto ? 2 : 3)} telas</button>` : ""}</div>` : ""}

          ${detalhes(lista)}

          <footer class="guia__nav" data-tour="guia-nav">
            ${ant ? `<a class="btn btn--fantasma" href="#/guia/${g.id}/${ant.id}${suf}" data-tecla="ant">${SC.icone("voltar")}<span>Anterior</span></a>` : `<span></span>`}
            ${st.status === "ok" && st.origem !== "voce" ? `<span class="feito-arquivo">${SC.icone("ok")}<span>Feito, conforme o arquivo</span></span>` : `<label class="check check--destaque"><input type="checkbox" id="passo-feito" ${st.status === "ok" ? "checked" : ""}/><span>Fiz este passo</span></label>`}
            ${prox ? `<a class="btn btn--primario" href="#/guia/${g.id}/${prox.id}${suf}" data-tecla="prox"><span>Próximo</span>${SC.icone("seta")}</a>` : `<a class="btn btn--primario" href="${fimHref}" data-concluir>${SC.icone("ok")}<span>Concluir</span></a>`}
          </footer>
          ${compacto ? "" : `<p class="guia__ladoalado"><button class="link link--p" data-acao="lado-a-lado" data-url="#/guia/${g.id}/${gp.id}${sufixo(ctx, { compacto: true })}">${SC.icone("tela")}<span>Abrir em janela estreita, ao lado do Domínio</span></button></p>`}
        </article>
      </div>`;
  }

  SC.telas.guias = { titulo: "Implantação guiada", tour: "guias", render: biblioteca };

  SC.telas.guia = {
    titulo: "Implantação guiada",
    render(params, query) {
      const g = SC.conteudo.guia(params[0]);
      if (!g) return biblioteca();
      const ctx = contexto(g, query);
      this.titulo = g.titulo;
      const gp = params[1] ? g.passos.find((x) => x.id === params[1]) : null;
      this.tour = gp ? "guia" : null;
      return gp ? player(g, gp, ctx, query.get("compacto") === "1") : capa(g, ctx);
    },
    depois(el, params, query) {
      const g = SC.conteudo.guia(params[0]);
      if (!g) return;
      const ctx = contexto(g, query);
      const E = SC.estado;
      if (!query.get("empresa") && query.get("atividade")) SC.armazenar.gravar("atividadeGuia", query.get("atividade"));
      el.addEventListener("click", (ev) => {
        if (ev.target.closest('[data-acao="ajustar-empresa"]') && ctx.codigo !== null) SC.ui.ajustes(ctx.codigo, () => SC.app.rotear(true));
      });
      const gp = params[1] ? g.passos.find((x) => x.id === params[1]) : null;
      if (!gp) return;
      const marcar = (feito) => {
        if (ctx.jornada) E.marcarFeito(ctx.codigo, g.modulo + "." + gp.id, feito);
        else E.marcarPasso("guia:" + g.id, gp.id, ctx.codigo, feito);
      };
      const caixa = el.querySelector("#passo-feito");
      if (caixa)
        caixa.addEventListener("change", () => {
          marcar(caixa.checked);
          SC.app.rotear(true);
        });
      const lista = SC.conteudo.detalhes(gp, ctx);
      const imagens = lista.reduce((acc, x) => acc.concat(x.imagens), []);
      el.querySelectorAll("[data-ampliar]").forEach((b) => b.addEventListener("click", () => SC.ui.ampliar(imagens, Number(b.dataset.ampliar))));
      SC.app.aoSair(
        (() => {
          const teclas = (ev) => {
            if (ev.target.closest("input, select, textarea") || ev.ctrlKey || ev.metaKey || ev.altKey || document.querySelector(".tour__balao, #modal.aberto")) return;
            if (ev.key === "ArrowRight") el.querySelector('[data-tecla="prox"]')?.click();
            if (ev.key === "ArrowLeft") el.querySelector('[data-tecla="ant"]')?.click();
          };
          document.addEventListener("keydown", teclas);
          return () => document.removeEventListener("keydown", teclas);
        })()
      );
    }
  };
})();

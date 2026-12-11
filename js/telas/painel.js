/* Painel: visão rápida do escritório e por onde continuar. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;

  SC.telas.painel = {
    titulo: "Painel",
    tour: "painel",
    render() {
      const E = SC.estado;
      if (!E.dados) return SC.ui.semDados();
      const ind = E.indicadores();
      const R = SC.regras;
      const pctImpl = ind.total ? ind.implantadas / ind.total : 0;
      const continuar = E.diagnosticos
        .filter((d) => d.situacao === "andamento" && d.proxima)
        .sort((a, b) => a.faltam - b.faltam || b.score - a.score)
        .slice(0, 6);
      const naoIniciadas = E.diagnosticos.filter((d) => d.situacao === "naoiniciada" && d.proxima).slice(0, 3);
      const lista = continuar.length < 6 ? continuar.concat(naoIniciadas.slice(0, 6 - continuar.length)) : continuar;

      return `
        <section class="destaque" data-tour="resumo">
          <div class="destaque__texto">
            <span class="sobretitulo">Implantação do Domínio</span>
            <h1><strong>${SC.num(ind.implantadas)}</strong> de ${SC.num(ind.total)} empresas implantadas</h1>
            ${SC.graficos.barra(pctImpl, "barra--grossa")}
            <ul class="destaque__numeros">
              <li><a href="#/empresas?situacao=andamento"><strong>${SC.num(ind.andamento)}</strong><span>em andamento</span></a></li>
              <li><a href="#/empresas?situacao=naoiniciada"><strong>${SC.num(ind.naoIniciadas)}</strong><span>não iniciadas</span></a></li>
              <li><a href="#/empresas?situacao=implantada"><strong>${SC.num(ind.implantadas)}</strong><span>implantadas</span></a></li>
            </ul>
          </div>
          <div class="destaque__acoes">
            ${lista[0] ? `<a class="btn btn--primario btn--g" href="#/empresa/${lista[0].empresa.codigo}">${SC.icone("play")}<span>Continuar implantação</span></a>` : ""}
            <a class="btn btn--claro" href="#/pendencias">${SC.icone("plano")}<span>Ver o que falta</span></a>
          </div>
        </section>

        <section class="grade-modulos" data-tour="modulos">
          ${R.MODULOS.map((m) => {
            const x = ind.modulos[m.id];
            if (!x.aplicaveis) return `<article class="cartao modulo modulo--${m.id}"><div class="modulo__topo"><span class="modulo__marca"></span><h2>${esc(m.titulo)}</h2></div><p class="mudo">Nenhuma empresa usa este módulo no arquivo.</p></article>`;
            return `<article class="cartao modulo modulo--${m.id}">
              <div class="modulo__topo"><span class="modulo__marca"></span><h2>${esc(m.titulo)}</h2><span class="modulo__pct">${SC.pct(x.pct)}</span></div>
              ${SC.graficos.barra(x.pct)}
              <p class="modulo__conta"><strong>${SC.num(x.concluidas)}</strong> de ${SC.num(x.aplicaveis)} empresas concluídas</p>
              ${x.gargalo ? `<a class="modulo__gargalo" href="#/pendencias?passo=${encodeURIComponent(x.gargalo.guia + "|" + x.gargalo.id)}"><span>O que mais falta</span><strong>${esc(x.gargalo.titulo)}</strong><em>${SC.num(x.gargalo.faltam)} empresa(s)</em></a>` : `<p class="modulo__ok">${SC.icone("ok")}Tudo concluído</p>`}
              <a class="link" href="#/empresas?modulo=${m.id}">Ver empresas</a>
            </article>`;
          }).join("")}
        </section>

        ${ind.alertas.regime ? `<a class="alerta-painel" href="#/empresas?alerta=regime">${SC.icone("atencao")}<div><strong>${SC.num(ind.alertas.regime)} empresa(s) com regime diferente entre Folha e Fiscal</strong><span>O enquadramento no Simples está diferente nos dois módulos. Isso muda o cálculo do INSS da empresa.</span></div>${SC.icone("seta")}</a>` : ""}

        ${lista.length ? `<section class="cartao" data-tour="continuar">
          <div class="cartao__cab"><h2 class="cartao__titulo">Continue por aqui</h2><span class="mudo">Empresas mais perto de concluir</span></div>
          <ul class="lista-continuar">${lista.map((d) => `
            <li>
              <a class="lista-continuar__emp" href="#/empresa/${d.empresa.codigo}"><strong>${esc(SC.ui.nome(d.empresa))}</strong><span>${SC.ui.ident(d)} · ${esc(R.ROTULO_REGIME[d.perfil.regime] || "Regime não identificado")}</span></a>
              <div class="lista-continuar__mods">${d.jornadas.filter((j) => j.status !== "na").map((j) => `<span class="lista-continuar__mod"><small>${esc(R.ROTULO_MODULO[j.modulo])}</small>${SC.ui.pontos(j)}</span>`).join("")}</div>
              <a class="btn btn--sutil btn--p" href="${SC.ui.hrefGuia(d.proxima.guia, d.proxima.id, d.empresa.codigo)}"><span>${esc(d.proxima.titulo)}</span>${SC.icone("seta")}</a>
            </li>`).join("")}</ul>
        </section>` : ""}

        <section class="atalhos-guias" data-tour="guias">
          <h2 class="subtitulo-sec">Implantação guiada</h2>
          <div class="grade-atalhos">${SC.conteudo.guias().map((g) => `<a class="atalho atalho--${g.modulo}" href="${SC.ui.hrefGuia(g.id)}"><strong>${esc(g.titulo)}</strong><span>${g.passos.length} passos · ${esc(g.resumo)}</span></a>`).join("")}</div>
        </section>`;
    }
  };
})();

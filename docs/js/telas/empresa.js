/* Ficha da empresa: o que falta, em poucos passos por módulo. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;

  function jornada(j, codigo) {
    const R = SC.regras;
    if (j.status === "na")
      return `<section class="cartao jornada jornada--na modulo--${j.modulo}">
        <div class="jornada__cab"><span class="modulo__marca"></span><h2>${esc(R.ROTULO_MODULO[j.modulo])}</h2><span class="mudo">${esc(j.naMotivo)}</span><button class="link" data-acao="ajustar">Esta empresa usa</button></div>
      </section>`;
    return `<section class="cartao jornada modulo--${j.modulo}" data-tour="jornada">
      <div class="jornada__cab">
        <span class="modulo__marca"></span><h2>${esc(R.ROTULO_MODULO[j.modulo])}</h2>
        <a class="jornada__guia" href="${SC.ui.hrefGuia(j.guia, null, codigo)}">${esc(j.titulo)}</a>
        <span class="jornada__conta ${j.status === "concluido" ? "jornada__conta--ok" : ""}">${j.status === "concluido" ? SC.icone("ok") + "Concluído" : `${j.ok} de ${j.total} feitos`}</span>
      </div>
      <ol class="passos">${j.passos
        .map((x, i) => {
          const atual = j.proximo && j.proximo.chave === x.chave;
          return `<li class="passo passo--${x.status} ${atual ? "passo--atual" : ""}">
            <span class="passo__n">${x.status === "ok" ? SC.icone("ok") : i + 1}</span>
            <div class="passo__corpo">
              <strong>${esc(x.titulo)}</strong>
              <span class="passo__motivo">${esc(x.motivo)}</span>
              <div class="passo__acoes">
                ${x.status !== "ok" ? `<a class="btn ${atual ? "btn--primario" : "btn--fantasma"} btn--p" href="${SC.ui.hrefGuia(j.guia, x.id, codigo)}">${atual ? "Fazer agora" : "Como fazer"}</a>` : `<a class="link link--p" href="${SC.ui.hrefGuia(j.guia, x.id, codigo)}">Rever</a>`}
                ${x.status !== "ok" ? `<button class="link link--p" data-feito="${esc(x.chave)}">Já fiz</button>` : x.origem === "voce" ? `<button class="link link--p link--mudo" data-desfazer="${esc(x.chave)}">Desfazer</button>` : ""}
              </div>
            </div>
          </li>`;
        })
        .join("")}</ol>
    </section>`;
  }

  SC.telas.empresa = {
    titulo: "Empresa",
    tour: "empresa",
    render(params) {
      const E = SC.estado;
      if (!E.dados) return SC.ui.semDados();
      const d = E.porCodigo.get(Number(params[0]));
      if (!d) return SC.ui.vazio("Empresa não encontrada", "Ela não está no arquivo carregado.", `<a class="btn btn--primario" href="#/empresas">Ver empresas</a>`);
      const e = d.empresa;
      const R = SC.regras;
      const p = d.perfil;
      this.titulo = SC.ui.nome(e);
      const prox = d.proxima;
      const jProx = prox ? d.porModulo[prox.modulo] : null;
      return `
        <nav class="migalha"><a href="#/empresas">${SC.icone("voltar")}Empresas</a></nav>
        <section class="cartao ficha" data-tour="empresa-resumo">
          <div class="ficha__id">
            <h1>${esc(SC.ui.nome(e))}</h1>
            <div class="chips">
              <span class="chip chip--neutro">Cód. ${e.codigo}</span>
              ${d.doc.texto ? `<span class="chip chip--neutro">${esc(d.doc.tipo || "")} ${esc(d.doc.texto)}</span>` : ""}
              ${d.doc.filial ? `<span class="chip chip--neutro">Filial ${esc(d.doc.filial)}</span>` : ""}
              ${d.centraliza ? `<a class="chip chip--neutro" href="#/empresa/${d.centraliza}" title="Os lançamentos são centralizados nesta empresa">Centraliza na empresa ${d.centraliza}</a>` : ""}
              ${SC.ui.regime(p)}
              ${p.regime === "simples" && p.atividade ? `<span class="chip chip--neutro">${esc(R.ROTULO_ATIVIDADE[p.atividade])}</span>` : ""}
              ${e.porte ? `<span class="chip chip--neutro">${esc(R.ROTULO_PORTE[e.porte])}</span>` : ""}
              <button class="link link--p" data-acao="ajustar" data-tour="empresa-ajustes">${SC.icone("ajustes")}<span>Ajustar</span></button>
            </div>
          </div>
          <div class="ficha__score">${SC.graficos.anel(d.score, { tamanho: 92, rotulo: "Implantação" })}<span>${d.situacao === "implantada" ? "Implantada" : d.faltam ? `Faltam ${d.faltam} passo(s)` : ""}</span></div>
        </section>

        ${d.alertas.map((a) => `<div class="alerta-ficha">${SC.icone("atencao")}<div><strong>${esc(a.titulo)}</strong><p>${esc(a.texto)}</p></div><a class="btn btn--fantasma btn--p" href="${SC.ui.hrefGuia(a.guia, a.passo, e.codigo)}">Como corrigir</a></div>`).join("")}

        ${prox ? `<section class="proximo" data-tour="empresa-proximo">
          <div>
            <span class="sobretitulo">Próximo passo · ${esc(R.ROTULO_MODULO[prox.modulo])}, ${prox.indice + 1} de ${jProx.passos.length}</span>
            <h2>${esc(prox.titulo)}</h2>
            <p>${esc(prox.motivo)}</p>
          </div>
          <a class="btn btn--primario btn--g" href="${SC.ui.hrefGuia(prox.guia, prox.id, e.codigo)}">${SC.icone("play")}<span>Fazer agora</span></a>
        </section>` : d.situacao === "implantada" ? `<section class="proximo proximo--ok">${SC.icone("ok")}<div><h2>Implantação concluída</h2><p>Todos os passos estão feitos. Exporte um novo relatório nos próximos meses para acompanhar.</p></div></section>` : ""}

        <div class="jornadas">${d.jornadas.filter((j) => j.status !== "na").map((j) => jornada(j, e.codigo)).join("")}${d.jornadas.filter((j) => j.status === "na").map((j) => jornada(j, e.codigo)).join("")}</div>

        <div class="linha-botoes linha-botoes--rodape">
          <a class="btn btn--fantasma btn--p" href="#/resumo/${e.codigo}">${SC.icone("imprimir")}<span>Resumo para imprimir</span></a>
        </div>`;
    },
    depois(el, params) {
      const E = SC.estado;
      const codigo = Number(params[0]);
      if (!E.porCodigo.get(codigo)) return;
      el.addEventListener("click", (ev) => {
        if (ev.target.closest('[data-acao="ajustar"]')) return SC.ui.ajustes(codigo, () => SC.app.rotear(true));
        const f = ev.target.closest("[data-feito]");
        if (f) {
          E.marcarFeito(codigo, f.dataset.feito, true);
          SC.avisar("Passo marcado como feito.", "ok");
          return SC.app.rotear(true);
        }
        const u = ev.target.closest("[data-desfazer]");
        if (u) {
          E.marcarFeito(codigo, u.dataset.desfazer, false);
          return SC.app.rotear(true);
        }
      });
    }
  };
})();

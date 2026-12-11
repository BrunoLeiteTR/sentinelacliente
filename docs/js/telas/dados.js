/* Dados: arquivo carregado, avisos, colunas reconhecidas, histórico e privacidade. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;

  SC.telas.dados = {
    titulo: "Dados",
    render() {
      const E = SC.estado;
      const D = E.dados;
      const presentes = new Set(D ? D.colunas : []);
      const hist = E.historico().slice().reverse();
      const grupos = {};
      SC.layout.COLUNAS.forEach((c) => (grupos[c.grupo] = grupos[c.grupo] || []).push(c));
      return `
        ${SC.ui.cabecalho("Dados", "O que foi lido do arquivo e como os dados são guardados.", D ? `<button class="btn btn--secundario" data-acao="carregar">${SC.icone("upload")}<span>Carregar novo arquivo</span></button>` : "")}
        ${D ? `<section class="cartao">
          <h2 class="cartao__titulo">Arquivo em uso</h2>
          <dl class="dados-arquivo dados-arquivo--linha">
            <div><dt>Arquivo</dt><dd>${esc(D.arquivo.nome)}</dd></div>
            <div><dt>Formato</dt><dd>${esc(D.arquivo.formato)}</dd></div>
            <div><dt>Carregado em</dt><dd>${SC.dataHora(D.arquivo.carregadoEm)}</dd></div>
            <div><dt>Escritório</dt><dd>${esc(D.escritorio || "–")}</dd></div>
            <div><dt>Empresas ativas</dt><dd>${SC.num(D.empresas.length)}</dd></div>
            <div><dt>Relatório</dt><dd>${D.versao >= 2 ? "Completo" : "Básico (algumas etapas ficam a confirmar)"}</dd></div>
          </dl>
          ${D.avisos && D.avisos.length ? `<div class="avisos-leitura"><h4>${SC.icone("atencao")} Avisos da leitura</h4><ul>${D.avisos.slice(0, 30).map((a) => `<li>${esc(a)}</li>`).join("")}</ul>${D.avisos.length > 30 ? `<p class="mudo">e mais ${D.avisos.length - 30}.</p>` : ""}</div>` : ""}
        </section>` : SC.ui.semDados()}

        <section class="cartao">
          <div class="cartao__cab"><h2 class="cartao__titulo">Colunas reconhecidas</h2><span class="mudo">Sem diferença entre maiúsculas e acentos</span></div>
          ${Object.entries(grupos).map(([g, cols]) => `
            <h3 class="subtitulo-sec">${esc(g)}</h3>
            <div class="tabela-rolagem"><table class="tabela tabela--dic"><thead><tr><th>Informação</th><th>Nomes aceitos</th><th>Descrição</th>${D ? `<th class="centro">No arquivo</th>` : ""}</tr></thead>
            <tbody>${cols.map((c) => `<tr><td><strong>${esc(c.titulo)}</strong>${c.obrigatoria ? ` <span class="tag tag--alerta">obrigatória</span>` : ""}</td><td><code>${c.nomes.map((n) => esc(n.toUpperCase())).join("</code> <code>")}</code></td><td>${esc(c.desc)}</td>${D ? `<td class="centro">${presentes.has(c.chave) ? SC.ui.status("ok", true) : `<span class="mudo">–</span>`}</td>` : ""}</tr>`).join("")}</tbody></table></div>`).join("")}
        </section>

        ${hist.length ? `<section class="cartao"><h2 class="cartao__titulo">Histórico de cargas</h2>
          <table class="tabela"><thead><tr><th>Quando</th><th>Arquivo</th><th class="num">Empresas</th><th class="num">Implantação média</th><th class="num">Implantadas</th></tr></thead>
          <tbody>${hist.map((h) => `<tr><td>${SC.dataHora(h.quando)}</td><td>${esc(h.arquivo)}</td><td class="num">${SC.num(h.total)}</td><td class="num">${SC.pct(h.media)}</td><td class="num">${SC.num(h.implantadas)}</td></tr>`).join("")}</tbody></table></section>` : ""}

        <section class="cartao cartao--privacidade">
          <h2 class="cartao__titulo">${SC.icone("escudo")} Privacidade</h2>
          <p>O arquivo é lido somente neste navegador. Nada é enviado para servidores. Ficam salvos neste computador: o último arquivo, os ajustes por empresa, os passos marcados e o histórico de cargas.</p>
          <button class="btn btn--perigo" data-acao="apagar-tudo">${SC.icone("lixeira")}<span>Apagar todos os dados deste navegador</span></button>
        </section>`;
    },
    depois(el) {
      const E = SC.estado;
      el.querySelector('[data-acao="apagar-tudo"]').onclick = () => {
        const m = SC.ui.modal(`<div class="modal__corpo"><h2>Apagar todos os dados?</h2><p>Isso remove deste navegador o arquivo carregado, os ajustes, os passos marcados e o histórico. O arquivo original no seu computador não é afetado.</p>
          <div class="linha-botoes linha-botoes--fim"><button class="btn btn--fantasma" data-fechar-modal>Cancelar</button><button class="btn btn--perigo" id="confirmar-apagar">Apagar tudo</button></div></div>`);
        m.area.querySelector("#confirmar-apagar").onclick = () => {
          SC.armazenar.limparTudo();
          E.limparDados();
          m.fechar();
          SC.avisar("Dados apagados deste navegador.", "ok");
          location.hash = "#/inicio";
          SC.app.rotear();
        };
      };
    }
  };
})();

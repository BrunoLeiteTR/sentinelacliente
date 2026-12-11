/* Tela inicial: carga do arquivo, demonstração e orientações. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;

  SC.telas.inicio = {
    titulo: "Início",
    render() {
      const E = SC.estado;
      const C = window.SC_CONFIG;
      const atual = E.dados
        ? `<section class="cartao cartao--destaque inicio__atual">
            <div>
              <span class="sobretitulo">${E.dados.demo ? "Demonstração em uso" : "Arquivo em uso"}</span>
              <h2>${esc(E.dados.escritorio || E.dados.arquivo.nome)}</h2>
              <p class="mudo">${esc(E.dados.arquivo.nome)} · ${SC.num(E.dados.empresas.length)} empresas · carregado em ${SC.dataHora(E.dados.arquivo.carregadoEm)}</p>
            </div>
            <div class="linha-botoes">
              <a class="btn btn--primario" href="#/painel">${SC.icone("painel")}<span>Abrir painel</span></a>
              ${E.dados.demo ? `<button class="btn btn--secundario" data-acao="sair-demo">Sair da demonstração</button>` : ""}
            </div>
          </section>`
        : "";
      return `
        <div class="inicio">
          ${atual}
          <section class="inicio__hero">
            <div class="inicio__texto">
              <span class="sobretitulo">Acompanhamento de implantação</span>
              <h1>Veja o que falta em cada empresa e conclua em poucos passos.</h1>
              <p>Carregue o Relatório de Implementação exportado do Domínio. O painel mostra o próximo passo de cada empresa no Fiscal, na Folha e na Contabilidade.</p>
              <ul class="inicio__beneficios">
                <li>${SC.icone("painel")}<span><strong>Próximo passo</strong> de cada empresa, direto do arquivo</span></li>
                <li>${SC.icone("trilhas")}<span><strong>Implantação guiada</strong>: Simples Nacional em 5 passos</span></li>
                <li>${SC.icone("dica")}<span><strong>Telas das apostilas</strong> e dicas de treinamentos reais</span></li>
              </ul>
            </div>
            <div class="soltar" id="soltar" data-tour="soltar" tabindex="0" role="button" aria-label="Selecionar arquivo">
              <div class="soltar__icone">${SC.icone("upload")}</div>
              <h2>Arraste o arquivo aqui</h2>
              <p>ou</p>
              <button class="btn btn--primario btn--g" data-acao="carregar">Selecionar arquivo</button>
              <p class="soltar__formatos">Excel (.xls, .xlsx) ou CSV</p>
              <div class="soltar__divisor"><span>não tem o arquivo agora?</span></div>
              <button class="btn btn--secundario" data-acao="demo">${SC.icone("play")}<span>Ver demonstração</span></button>
            </div>
          </section>

          <section class="inicio__colunas">
            <div class="cartao">
              <h3 class="cartao__titulo">Como exportar do Domínio</h3>
              <ol class="passos-numerados">${C.exportacao.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
              <a class="link" href="#/guias">Ver a implantação guiada sem arquivo</a>
            </div>
            <div class="cartao">
              <h3 class="cartao__titulo">${SC.icone("escudo")} Seus dados ficam com você</h3>
              <p>O arquivo é lido e processado apenas neste navegador. Nenhuma informação é enviada para servidores, nem para a Thomson Reuters.</p>
              <p class="mudo">O resultado fica salvo neste computador para você continuar de onde parou. Você pode apagar tudo a qualquer momento na tela Dados.</p>
            </div>
            <div class="cartao">
              <h3 class="cartao__titulo">Precisa de ajuda?</h3>
              <p>${esc(C.suporte.horario)}</p>
              <p class="suporte__tel">${C.suporte.telefones.map(esc).join(" · ")}</p>
              <div class="linha-links">
                <a class="link" href="${esc(C.suporte.centralSolucoes)}" target="_blank" rel="noopener">Central de Soluções</a>
                <a class="link" href="${esc(C.suporte.academy)}" target="_blank" rel="noopener">Domínio Academy</a>
              </div>
            </div>
          </section>
        </div>`;
    },
    depois(el) {
      const z = el.querySelector("#soltar");
      z.addEventListener("keydown", (ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), SC.app.escolherArquivo()));
      z.addEventListener("click", (ev) => !ev.target.closest("button") && SC.app.escolherArquivo());
    }
  };
})();

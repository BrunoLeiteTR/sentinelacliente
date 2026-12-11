/* Tour guiado da interface: destaca elementos marcados com data-tour e explica cada área. */
(function () {
  const SC = (window.SC = window.SC || {});
  let ativo = null;

  function fechar(concluido) {
    if (!ativo) return;
    ativo.camada.remove();
    ativo.balao.remove();
    window.removeEventListener("resize", ativo.reposicionar);
    window.removeEventListener("scroll", ativo.reposicionar, true);
    document.removeEventListener("keydown", ativo.teclas);
    const aoFim = ativo.aoFim;
    ativo = null;
    if (aoFim) aoFim(concluido);
  }

  function iniciar(passos, opcoes = {}) {
    fechar(false);
    const visiveis = passos.filter((p) => !p.alvo || document.querySelector(p.alvo));
    if (!visiveis.length) return;
    const camada = document.createElement("div");
    camada.className = "tour__camada";
    const foco = document.createElement("div");
    foco.className = "tour__foco";
    camada.appendChild(foco);
    const balao = document.createElement("div");
    balao.className = "tour__balao";
    balao.setAttribute("role", "dialog");
    balao.setAttribute("aria-modal", "true");
    document.body.append(camada, balao);
    let i = 0;

    const posicionar = () => {
      const p = visiveis[i];
      const alvo = p.alvo ? document.querySelector(p.alvo) : null;
      const margem = 8;
      if (alvo) {
        const r = alvo.getBoundingClientRect();
        Object.assign(foco.style, { display: "block", top: r.top - margem + "px", left: r.left - margem + "px", width: r.width + margem * 2 + "px", height: r.height + margem * 2 + "px" });
        const bw = balao.offsetWidth;
        const bh = balao.offsetHeight;
        let top = r.bottom + 16;
        let left = Math.min(Math.max(16, r.left), window.innerWidth - bw - 16);
        if (top + bh > window.innerHeight - 16) top = r.top - bh - 16;
        if (top < 16) {
          top = Math.min(Math.max(16, r.top), window.innerHeight - bh - 16);
          left = r.right + 16 + bw < window.innerWidth ? r.right + 16 : Math.max(16, r.left - bw - 16);
        }
        Object.assign(balao.style, { top: top + "px", left: left + "px", transform: "none" });
      } else {
        foco.style.display = "none";
        Object.assign(balao.style, { top: "50%", left: "50%", transform: "translate(-50%,-50%)" });
      }
    };

    const mostrar = () => {
      const p = visiveis[i];
      const alvo = p.alvo ? document.querySelector(p.alvo) : null;
      if (alvo) alvo.scrollIntoView({ block: "center", behavior: "auto" });
      balao.innerHTML = `
        <div class="tour__topo"><span class="tour__contador">${i + 1} de ${visiveis.length}</span>
          <button class="tour__x" data-t="fechar" aria-label="Encerrar tour">${SC.icone("fechar")}</button></div>
        <h3 class="tour__titulo">${SC.esc(p.titulo)}</h3>
        <p class="tour__texto">${SC.esc(p.texto)}</p>
        <div class="tour__progresso">${visiveis.map((_, k) => `<i class="${k === i ? "atual" : k < i ? "feito" : ""}"></i>`).join("")}</div>
        <div class="tour__acoes">
          ${i > 0 ? `<button class="btn btn--fantasma" data-t="voltar">Voltar</button>` : `<button class="btn btn--fantasma" data-t="fechar">Pular</button>`}
          <button class="btn btn--primario" data-t="avancar">${i === visiveis.length - 1 ? "Concluir" : "Próximo"}</button>
        </div>`;
      balao.querySelector('[data-t="avancar"]').focus();
      setTimeout(posicionar, alvo ? 260 : 0);
      posicionar();
    };

    balao.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-t]");
      if (!b) return;
      const t = b.dataset.t;
      if (t === "fechar") fechar(false);
      if (t === "voltar" && i > 0) {
        i--;
        mostrar();
      }
      if (t === "avancar") {
        if (i === visiveis.length - 1) fechar(true);
        else {
          i++;
          mostrar();
        }
      }
    });
    camada.addEventListener("click", () => fechar(false));
    const teclas = (ev) => {
      if (ev.key === "Escape") fechar(false);
      if (ev.key === "ArrowRight") balao.querySelector('[data-t="avancar"]').click();
      if (ev.key === "ArrowLeft" && i > 0) {
        i--;
        mostrar();
      }
    };
    const reposicionar = () => requestAnimationFrame(posicionar);
    document.addEventListener("keydown", teclas);
    window.addEventListener("resize", reposicionar);
    window.addEventListener("scroll", reposicionar, true);
    ativo = { camada, balao, teclas, reposicionar, aoFim: opcoes.aoFim };
    mostrar();
  }

  const ROTEIROS = {
    painel: [
      { titulo: "Bem-vindo ao Sentinela Cliente", texto: "Aqui você vê o que falta em cada empresa e segue o passo a passo no Domínio. São só três telas principais." },
      { alvo: '[data-tour="resumo"]', titulo: "Quantas já estão prontas", texto: "Empresas implantadas, em andamento e não iniciadas. Clique em um número para ver a lista." },
      { alvo: '[data-tour="modulos"]', titulo: "Fiscal, Folha e Contábil", texto: "O andamento de cada módulo e o passo que mais falta. Clique nele para ver as empresas." },
      { alvo: '[data-tour="continuar"]', titulo: "Continue por aqui", texto: "As empresas mais perto de concluir, com o próximo passo. Um clique abre o passo a passo." },
      { alvo: '[data-tour="nav-guias"]', titulo: "Implantação guiada", texto: "Cada rotina em poucos passos: o Simples Nacional, por exemplo, é perfil, parâmetros, receita bruta, notas e apuração." },
      { alvo: '[data-tour="nav-pendencias"]', titulo: "O que falta", texto: "Todos os passos em aberto, agrupados. Exporte ou imprima para a equipe e para o seu técnico." },
      { alvo: '[data-tour="busca"]', titulo: "Como faço?", texto: "Pesquise uma rotina ou mensagem de erro (Ctrl + K) e vá direto ao passo certo." }
    ],
    empresa: [
      { alvo: '[data-tour="empresa-proximo"]', titulo: "Próximo passo", texto: "O que fazer agora nesta empresa. \"Fazer agora\" abre o passo a passo." },
      { alvo: '[data-tour="jornada"]', titulo: "Passos por módulo", texto: "Verde já está feito, conforme o arquivo. Se você já fez algo que o arquivo não mostra, clique em \"Já fiz\"." },
      { alvo: '[data-tour="empresa-ajustes"]', titulo: "Ajustar", texto: "Corrija o regime, a atividade ou os módulos usados, se o arquivo não trouxer certo." }
    ],
    guia: [
      { alvo: '[data-tour="guia-trilho"]', titulo: "Os passos", texto: "Poucos passos, na ordem. Clique em qualquer um para ir direto." },
      { alvo: '[data-tour="guia-caminho"]', titulo: "Onde clicar no Domínio", texto: "O menu exato. Deixe o Domínio aberto e siga junto." },
      { alvo: '[data-tour="guia-fazer"]', titulo: "Faça assim", texto: "O essencial do passo, em poucas linhas." },
      { alvo: '[data-tour="guia-telas"]', titulo: "Telas da apostila", texto: "As imagens oficiais. Clique para ampliar." },
      { alvo: '[data-tour="guia-detalhes"]', titulo: "Mais detalhes", texto: "Instruções completas, dicas de quem já implantou e soluções para erros comuns." },
      { alvo: '[data-tour="guia-nav"]', titulo: "Marque e avance", texto: "Marque \"Fiz este passo\" e siga para o próximo. As setas do teclado também funcionam." }
    ],
    empresas: [
      { alvo: '[data-tour="filtros"]', titulo: "Encontre a empresa", texto: "Busque pelo nome ou código e filtre pela situação ou pelo módulo que falta." },
      { alvo: ".legenda-pontos", titulo: "Cada bolinha é um passo", texto: "Verde: feito. Vermelho: a fazer. Azul: o arquivo não mostra, confirme quando concluir." }
    ],
    trilha: [
      { alvo: '[data-tour="trilha-passos"]', titulo: "Passos da trilha", texto: "Siga na ordem. Marque cada passo como concluído para acompanhar o progresso." },
      { alvo: '[data-tour="trilha-caminho"]', titulo: "Caminho no sistema", texto: "O menu exato no Domínio. Deixe o Domínio aberto em outra janela e siga junto." },
      { alvo: '[data-tour="trilha-telas"]', titulo: "Telas da apostila", texto: "As imagens oficiais da apostila. Clique para ampliar." },
      { alvo: '[data-tour="trilha-dicas"]', titulo: "Dicas de quem já implantou", texto: "Cuidados e erros comuns registrados em milhares de treinamentos reais de implantação." },
      { alvo: '[data-tour="trilha-nav"]', titulo: "Avance no seu ritmo", texto: "Use os botões ou as setas do teclado para navegar entre os passos." }
    ]
  };

  SC.tour = { iniciar, fechar, ROTEIROS };
})();

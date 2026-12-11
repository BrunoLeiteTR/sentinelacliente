/* Utilitários gerais. */
(function () {
  const SC = (window.SC = window.SC || {});

  const MAPA_ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  SC.esc = (v) => (v === null || v === undefined ? "" : String(v).replace(/[&<>"']/g, (c) => MAPA_ESC[c]));

  SC.normalizar = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");

  SC.textoBusca = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  SC.slug = (s) => SC.normalizar(s).replace(/_/g, "-").slice(0, 40) || "padrao";

  SC.num = (n, casas = 0) =>
    (n === null || n === undefined || isNaN(n) ? "–" : Number(n).toLocaleString("pt-BR", { maximumFractionDigits: casas, minimumFractionDigits: casas }));

  SC.pct = (v) => (v === null || v === undefined || isNaN(v) ? "–" : Math.round(v * 100) + "%");

  SC.comp = {
    criar: (ano, mes) => ({ ano, mes, i: ano * 12 + (mes - 1) }),
    deIndice: (i) => SC.comp.criar(Math.floor(i / 12), (i % 12) + 1),
    texto: (c) => (c ? String(c.mes).padStart(2, "0") + "/" + c.ano : "–"),
    extenso: (c) => {
      if (!c) return "–";
      const m = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
      return m[c.mes - 1] + " de " + c.ano;
    }
  };

  SC.dataHora = (d) => {
    const x = d instanceof Date ? d : new Date(d);
    return x.toLocaleDateString("pt-BR") + " " + x.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  };
  SC.data = (d) => (d ? (d instanceof Date ? d : new Date(d)).toLocaleDateString("pt-BR") : "–");

  SC.armazenar = {
    ler(chave, padrao) {
      try {
        const v = localStorage.getItem("sc:" + chave);
        return v === null ? padrao : JSON.parse(v);
      } catch (e) {
        return padrao;
      }
    },
    gravar(chave, valor) {
      try {
        localStorage.setItem("sc:" + chave, JSON.stringify(valor));
        return true;
      } catch (e) {
        SC.avisar("Não foi possível salvar neste navegador (armazenamento cheio ou bloqueado).", "erro");
        return false;
      }
    },
    remover(chave) {
      try {
        localStorage.removeItem("sc:" + chave);
      } catch (e) {}
    },
    limparTudo() {
      try {
        Object.keys(localStorage)
          .filter((k) => k.startsWith("sc:"))
          .forEach((k) => localStorage.removeItem(k));
      } catch (e) {}
    }
  };

  SC.hash = (texto) => {
    let h = 2166136261;
    for (let i = 0; i < texto.length; i++) {
      h ^= texto.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  };

  SC.avisar = (mensagem, tipo = "info") => {
    let area = document.getElementById("avisos");
    if (!area) return;
    const el = document.createElement("div");
    el.className = "aviso aviso--" + tipo;
    el.setAttribute("role", tipo === "erro" ? "alert" : "status");
    el.innerHTML = `<span>${SC.esc(mensagem)}</span><button class="aviso__fechar" aria-label="Fechar">×</button>`;
    el.querySelector("button").onclick = () => el.remove();
    area.appendChild(el);
    setTimeout(() => el.classList.add("aviso--saindo"), 5200);
    setTimeout(() => el.remove(), 5600);
  };

  SC.baixar = (nome, conteudo, tipo) => {
    const blob = new Blob([conteudo], { type: tipo });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  SC.csv = (linhas) =>
    "\ufeff" +
    linhas
      .map((l) =>
        l
          .map((v) => {
            const s = v === null || v === undefined ? "" : String(v);
            return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
          })
          .join(";")
      )
      .join("\r\n");

  SC.icone = (nome, classe = "") => {
    const p = SC.ICONES[nome] || "";
    return `<svg class="ic ${classe}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${p}</svg>`;
  };

  SC.ICONES = {
    painel: '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
    empresas: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01"/>',
    plano: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
    trilhas: '<path d="M4 19.5V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2.5z"/><path d="M8 7h6M8 11h6"/>',
    dados: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    upload: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    busca: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    tour: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    ok: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',
    pendente: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/>',
    atencao: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4"/><path d="M12 17h.01"/>',
    manual: '<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><path d="M12 8v4l2.5 2"/>',
    na: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    seta: '<path d="M9 6l6 6-6 6"/>',
    voltar: '<path d="M15 6l-6 6 6 6"/>',
    fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
    baixar: '<path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/>',
    imprimir: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="1"/><path d="M7 14h10v7H7z"/>',
    pdf: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    dica: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    erro: '<path d="M10.3 3.9L2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    pergunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 .3c0 1.7-2.5 2.2-2.5 3.7"/><path d="M12 17h.01"/>',
    caminho: '<path d="M4 6h16M4 12h10M4 18h6"/>',
    lixeira: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>',
    ajustes: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    tela: '<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8M12 17v4"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    escudo: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
    teclado: '<rect x="2" y="6" width="20" height="12" rx="1"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    estrela: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="M7 4l13 8-13 8z"/>'
  };
})();

/* Dados de demonstração (fictícios) no formato do relatório completo. */
(function () {
  const SC = (window.SC = window.SC || {});

  function aleatorio(semente) {
    let s = semente >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const RAMOS = ["Padaria", "Auto Peças", "Clínica", "Transportes", "Comércio de Alimentos", "Construtora", "Consultoria", "Farmácia", "Restaurante", "Mercado", "Oficina Mecânica", "Escola", "Tecnologia", "Distribuidora", "Academia", "Papelaria", "Ótica", "Pet Shop", "Gráfica", "Engenharia"];
  const NOMES = ["Horizonte", "Aurora", "Bela Vista", "Estrela Azul", "Ipê Amarelo", "Jatobá", "Serra Verde", "Primavera", "Sol Nascente", "Rio Claro", "Monte Alto", "Vale do Sol", "Boa Esperança", "Santa Clara", "Nova Era", "Pioneira", "Cristal", "Girassol", "Alvorada", "Paineiras"];
  const SUFIXOS = ["Ltda", "Ltda ME", "Ltda EPP", "S/S"];

  function gerar() {
    const r = aleatorio(20261211);
    const escolher = (lista) => lista[Math.floor(r() * lista.length)];
    const ref = SC.comp.criar(2026, 11);
    const empresas = [];
    const usados = new Set();
    for (let i = 0; i < 48; i++) {
      let nome;
      do nome = `${escolher(RAMOS)} ${escolher(NOMES)} ${escolher(SUFIXOS)}`.toUpperCase();
      while (usados.has(nome));
      usados.add(nome);
      const fase = r();
      const porte = r() < 0.6 ? "me" : r() < 0.6 ? "epp" : "normal";
      const simples = porte !== "normal";
      const servico = /CLÍNICA|CONSULTORIA|TECNOLOGIA|ESCOLA|ACADEMIA|ENGENHARIA/.test(nome);
      const funcionarios = r() < 0.3 ? 0 : Math.floor(1 + r() * r() * 30);
      const contribuintes = r() < 0.6 ? 1 + Math.floor(r() * 2) : 0;
      const temFolha = funcionarios + contribuintes > 0;
      const params = fase > 0.12;
      const notas = params && fase > 0.35;
      const calc = temFolha && fase > 0.3;
      empresas.push({
        codigo: 10 + i * 7,
        nome,
        apelido: null,
        cnpj: null,
        situacaoCadastro: "Ativa",
        modulos: r() < 0.9 ? "CTB | FISC | FOL |" : "CTB | FISC |",
        escritorio: "ESCRITÓRIO CONTÁBIL EXEMPLO LTDA",
        porte,
        certificado: params ? (r() < 0.55 ? "contador" : "empresa") : null,
        funcionarios,
        contribuintes,
        regimeFolha: params ? (r() < 0.85 ? "caixa" : "competencia") : null,
        dctfwebParametros: params && fase > 0.2,
        esocialS1000: params && fase > 0.22,
        esocialS1005: params && fase > 0.25,
        esocialS1020: params && fase > 0.27,
        calculoFolha: calc,
        folhaQtd: null,
        folhaUltimaComp: calc ? SC.comp.deIndice(ref.i - (fase > 0.6 ? 0 : 1)) : null,
        esocialS1299: calc && fase > 0.45,
        esocialAntigo: null,
        snFolha: params ? (simples ? (i % 17 === 5 ? "nao-optante" : servico && i % 3 === 0 ? "anexo-iv" : "anexos-i-iii-v") : "nao-optante") : null,
        matrizFolha: null,
        matrizFiscal: null,
        regimeFiscalCodigo: params ? (simples ? 2 : r() < 0.75 ? 5 : 1) : null,
        snOptante: params ? simples : null,
        regimeTributario: null,
        atividade: null,
        receitaBruta: simples ? params && fase > 0.3 : false,
        entradas: notas ? Math.floor(r() * 200) : 0,
        saidas: notas && !servico ? Math.floor(1 + r() * 600) : 0,
        servicos: notas && servico ? Math.floor(5 + r() * 90) : 0,
        ultimaApuracao: notas && fase > 0.5 ? SC.comp.deIndice(ref.i - (fase > 0.7 ? 0 : 1)) : null,
        apuracaoQtd: null,
        das: null,
        planoContas: fase > 0.1,
        planoOrigem: null,
        saldoInicial: fase > 0.55,
        contabilLancamentos: null,
        integracaoFolha: fase > 0.62,
        integracaoFiscal: fase > 0.6
      });
    }
    const ignorar = new Set(["folhaQtd", "esocialAntigo", "regimeTributario", "atividade", "apuracaoQtd", "das", "contabilLancamentos", "matrizFolha", "matrizFiscal", "planoOrigem", "apelido", "cnpj"]);
    return {
      demo: true,
      arquivo: { nome: "demonstracao.xls", tamanho: 0, formato: "Dados fictícios", carregadoEm: new Date().toISOString(), hash: "demo" },
      escritorio: "Escritório Contábil Exemplo Ltda",
      versao: 2,
      colunas: Object.keys(empresas[0]).filter((k) => !ignorar.has(k)),
      empresas,
      avisos: []
    };
  }

  SC.demo = { gerar };
})();

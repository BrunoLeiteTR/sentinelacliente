/* Implantação guiada: poucos passos por rotina. O detalhe de cada passo vem das trilhas das apostilas (campo base). */
window.SC_GUIAS = [
  {
    id: "simples",
    modulo: "fiscal",
    titulo: "Empresa do Simples Nacional",
    resumo: "Do perfil ao DAS em cinco passos.",
    tenhaEmMaos: [
      "Data de abertura do CNPJ e o mês em que a empresa começa no Domínio",
      "Código de acesso do PGDAS ou certificado digital",
      "Faturamento dos 12 meses anteriores (ou acesso ao PGDAS)",
      "Arquivos XML das notas do período"
    ],
    atividades: [
      { id: "comercio", rotulo: "Comércio ou indústria", trilha: "simples-comercio" },
      { id: "anexo-iii", rotulo: "Serviços (Anexo III)", trilha: "simples-anexo-iii" },
      { id: "fator-r", rotulo: "Serviços com Fator R", trilha: "simples-fator-r" },
      { id: "anexo-iv", rotulo: "Serviços (Anexo IV)", trilha: "simples-anexo-iv" }
    ],
    passos: [
      {
        id: "perfil",
        titulo: "Importar o perfil",
        resumo: "Traz a configuração pronta do Simples para o Fiscal e o Contábil.",
        caminho: ["Controle", "Empresas", "Importação"],
        fazer: [
          "Em Importar dados, escolha \"Conforme o cadastro de perfis de empresas\".",
          "No campo Perfil, pressione F2. Matriz: perfil 1, 7 ou 14. Filial: perfil 2, 8 ou 15.",
          "Clique em Importar e confirme com Sim."
        ],
        atencao: "Faça antes de lançar qualquer nota. O usuário precisa ter acesso ao Fiscal e ao Contábil.",
        base: [{ trilha: "$fiscal", passo: "perfil" }]
      },
      {
        id: "parametros",
        titulo: "Ajustar os parâmetros",
        resumo: "Datas de início, impostos usados e acesso ao PGDAS.",
        caminho: ["Controle", "Parâmetros"],
        fazer: [
          "Personaliza > Geral: em Inicial, o primeiro mês no Domínio; em Início efetivo, a abertura do CNPJ.",
          "Geral > Impostos: exclua os impostos que a empresa não usa (ex.: IPI, se não for indústria).",
          "Federal > Simples Nacional: informe o código de acesso do PGDAS, se tiver.",
          "Clique em Gravar."
        ],
        atencao: "Começando em 01/2026? Crie a vigência a partir de 01/2025 para o sistema considerar a receita bruta acumulada.",
        porAtividade: {
          "fator-r": "Fator R: nos acumuladores de serviço, use a tabela \"Sujeita ao Fator R\" e marque \"Efetuar troca automática entre anexos\".",
          "anexo-iv": "Anexo IV: a CPP não está no DAS. Confira também a parametrização da Folha."
        },
        base: [{ trilha: "$fiscal", passo: "parametros" }]
      },
      {
        id: "receita",
        titulo: "Informar a receita bruta",
        resumo: "Os 12 meses anteriores definem a faixa e a alíquota do Simples.",
        caminho: ["Movimentos", "Outros", "Simples Nacional", "Receita Bruta Acumulada"],
        fazer: [
          "Informe a data de início do cálculo: o primeiro mês em que as notas serão importadas.",
          "Preencha os 12 meses anteriores ou clique em Importar do PGDAS.",
          "Grave. Faça o mesmo em Valor da folha (mesmo menu), com a folha bruta dos 12 meses."
        ],
        atencao: "A data de início aqui deve ser a mesma do campo Inicial dos parâmetros. Isso é feito uma única vez por empresa.",
        base: [
          { trilha: "$fiscal", passo: "rbt12" },
          { trilha: "$fiscal", passo: "valor-folha" }
        ]
      },
      {
        id: "notas",
        titulo: "Importar as notas",
        resumo: "Os XML das notas alimentam a apuração.",
        caminho: ["Utilitários", "Importação", "Importação Padrão"],
        fazer: [
          "Clique em NF-e Arquivo XML.",
          "Em Caminho, clique em [...] e escolha a pasta com os XML.",
          "Clique em Importar. Se houver advertências, abra a aba, clique em Todos e grave."
        ],
        porAtividade: {
          "anexo-iii": "Notas de serviço: use NFS-e Arquivo XML (Abrasf ou Padrão Nacional). Em Configurações > Serviços > Acumuladores, o Anexo III usa 6551, 6552, 6553 e 6560.",
          "fator-r": "Notas de serviço: use NFS-e Arquivo XML (Abrasf ou Padrão Nacional). Em Configurações > Serviços > Acumuladores, confira os acumuladores do anexo.",
          "anexo-iv": "Notas de serviço: use NFS-e Arquivo XML (Abrasf ou Padrão Nacional). Em Configurações > Serviços > Acumuladores, o Anexo IV usa 6554, 6555 e 6556."
        },
        atencao: "O sistema lê XML, não PDF. Importe as notas normais antes das canceladas.",
        base: [{ trilha: "$fiscal", passo: "notas" }]
      },
      {
        id: "apuracao",
        titulo: "Apurar e emitir o DAS",
        resumo: "Calcula o Simples do mês e gera a guia.",
        caminho: ["Movimentos", "Apuração"],
        fazer: [
          "Informe o período e clique em Processa período.",
          "Confira o relatório de apuração.",
          "Clique em Emitir guia, escolha código de acesso ou certificado e selecione Guia."
        ],
        atencao: "Se o DAS não bater com o PGDAS, revise a receita bruta: um primeiro mês errado afeta todos os outros.",
        base: [
          { trilha: "$fiscal", passo: "apuracao" },
          { trilha: "$fiscal", passo: "das" }
        ]
      }
    ]
  },
  {
    id: "presumido",
    modulo: "fiscal",
    titulo: "Lucro Presumido ou Real",
    resumo: "Perfil, parâmetros, notas e apuração.",
    tenhaEmMaos: ["Data de abertura do CNPJ e o mês em que a empresa começa no Domínio", "Certificado digital", "Arquivos XML das notas do período"],
    passos: [
      {
        id: "perfil",
        titulo: "Importar o perfil",
        resumo: "Configuração pronta do regime para o Fiscal e o Contábil.",
        caminho: ["Controle", "Empresas", "Importação"],
        fazer: [
          "Em Importar dados, escolha \"Conforme o cadastro de perfis de empresas\".",
          "No campo Perfil, pressione F2. Presumido: 5, 6, 11, 12, 18 ou 19. Real: 3, 4, 9, 10, 16 ou 17.",
          "Clique em Importar e confirme."
        ],
        atencao: "Filial: use o perfil com \"filial\" no nome.",
        base: [{ trilha: "presumido-real", passo: "perfil" }]
      },
      {
        id: "parametros",
        titulo: "Ajustar os parâmetros",
        resumo: "Impostos usados, datas e informações para os SPEDs.",
        caminho: ["Controle", "Parâmetros"],
        fazer: [
          "Geral: mantenha só os impostos que a empresa usa.",
          "Personaliza: Período inicial = primeiro mês no Domínio; Início efetivo = abertura do CNPJ.",
          "Informativos Federais: EFD-Reinf em ambiente de produção, com o certificado.",
          "Clique em Gravar."
        ],
        atencao: "Lucro Real: confira também IRPJ e CSLL (impostos 17 e 19).",
        base: [
          { trilha: "presumido-real", passo: "parametros" },
          { trilha: "presumido-real", passo: "acumuladores" }
        ]
      },
      {
        id: "notas",
        titulo: "Importar as notas",
        resumo: "Entradas, saídas, serviços e CT-e a partir dos XML.",
        caminho: ["Utilitários", "Importação", "Importação Padrão"],
        fazer: [
          "Escolha o tipo: NF-e, NFS-e (Abrasf ou Padrão Nacional) ou CT-e.",
          "Selecione a pasta dos XML e clique em Importar.",
          "Confira as advertências, clique em Todos e grave."
        ],
        base: [{ trilha: "presumido-real", passo: "notas" }]
      },
      {
        id: "apuracao",
        titulo: "Apurar e emitir as guias",
        resumo: "Calcula os impostos e gera DARF e guias estaduais.",
        caminho: ["Movimentos", "Apuração"],
        fazer: [
          "Informe o período e processe.",
          "Confira os demonstrativos em Relatórios > Impostos.",
          "Emita as guias pela apuração (botão direito no imposto) ou em Relatórios > Guias."
        ],
        base: [
          { trilha: "presumido-real", passo: "apuracao" },
          { trilha: "presumido-real", passo: "guias" }
        ]
      }
    ]
  },
  {
    id: "folha",
    modulo: "folha",
    titulo: "Folha de pagamento",
    resumo: "Da configuração ao fechamento no eSocial em cinco passos.",
    tenhaEmMaos: ["Certificado digital (da empresa ou do contador com procuração)", "Dia em que a empresa paga a folha", "CPF e data de admissão dos empregados"],
    passos: [
      {
        id: "parametros",
        titulo: "Importar o perfil e ajustar parâmetros",
        resumo: "Perfil da Folha, certificado, data de pagamento e DCTFWeb.",
        caminho: ["Controle", "Parâmetros"],
        fazer: [
          "Em Controle > Empresa > Importação, importe o perfil: 101 para Simples, 102 para Presumido ou Real.",
          "Parâmetros > Geral: escolha o certificado (empresa ou contador).",
          "Personaliza > Data de Pagamento: mês seguinte (5º dia útil) ou no próprio mês.",
          "Confira os parâmetros da DCTFWeb e grave."
        ],
        atencao: "Empresas vindas de conversão de dados não precisam importar o perfil.",
        base: [
          { trilha: "folha-1", passo: "perfil" },
          { trilha: "folha-1", passo: "certificado" },
          { trilha: "folha-1", passo: "pagamento" }
        ]
      },
      {
        id: "eventos",
        titulo: "Enviar os eventos iniciais do eSocial",
        resumo: "Empregador (S-1000), estabelecimento (S-1005) e lotação (S-1020).",
        caminho: ["Arquivo", "Serviço"],
        fazer: [
          "Confira os dados do serviço e grave, criando uma vigência com a data atual.",
          "Os eventos S-1000, S-1005 e S-1020 são gerados a partir dos parâmetros e do serviço.",
          "Acompanhe no Painel de Pendências até ficarem como Validados."
        ],
        atencao: "Se a empresa já enviou o S-1000 por outro sistema, marque \"Empresa enviada anteriormente: Sim\" nos parâmetros.",
        base: [
          { trilha: "folha-1", passo: "servico" },
          { trilha: "esocial-competencia", passo: "painel" }
        ]
      },
      {
        id: "colaboradores",
        titulo: "Trazer os colaboradores",
        resumo: "Empregados e sócios importados direto do eSocial.",
        caminho: ["Utilitários", "Importação de dados do eSocial"],
        fazer: [
          "Mude para \"Colaboradores\" e marque \"Importar todas as alterações do cadastro\".",
          "Informe CPF, data de admissão e tipo (empregado, contribuinte ou estagiário) e clique em Iniciar.",
          "Depois, confira os cadastros em Arquivo > Empregados."
        ],
        base: [
          { trilha: "folha-1", passo: "importacao-esocial" },
          { trilha: "folha-1", passo: "funcionarios" }
        ]
      },
      {
        id: "calculo",
        titulo: "Calcular a folha",
        resumo: "Lançamentos do mês e cálculo da folha mensal.",
        caminho: ["Processos", "Cálculo"],
        fazer: [
          "Lance as variáveis do mês em Processos > Lançamento.",
          "Em Processos > Cálculo, escolha a competência. Calcule o adiantamento primeiro, se houver, e depois a folha mensal.",
          "Confira os valores clicando no + ao lado do nome."
        ],
        base: [
          { trilha: "folha-2", passo: "calculo" },
          { trilha: "folha-2", passo: "em-grupo" }
        ]
      },
      {
        id: "fechamento",
        titulo: "Enviar ao eSocial e fechar",
        resumo: "S-1200, S-1210 e o fechamento S-1299.",
        caminho: ["Relatórios", "eSocial", "Eventos periódicos"],
        fazer: [
          "Habilite S-1200 e S-1210 e clique em Enviar. Acompanhe no Painel de Pendências.",
          "Com os dois validados, envie o S-1299 – Fechamento.",
          "Depois do fechamento, transmita a DCTFWeb e emita a guia."
        ],
        atencao: "Prazo: até o dia 15 do mês seguinte.",
        base: [
          { trilha: "$esocial", passo: "envio" },
          { trilha: "$esocial", passo: "fechamento" }
        ]
      }
    ]
  },
  {
    id: "contabil",
    modulo: "contabil",
    titulo: "Contabilidade",
    resumo: "Plano de contas, saldo inicial e integração.",
    tenhaEmMaos: ["Balancete de abertura do sistema anterior", "Data do primeiro lançamento no Domínio"],
    passos: [
      {
        id: "plano",
        titulo: "Parâmetros e plano de contas",
        resumo: "Data de início, validações e vínculo com o plano referencial.",
        caminho: ["Controle", "Parâmetros"],
        fazer: [
          "Geral: Data de início = 31/12 do ano anterior ao primeiro lançamento.",
          "Inclua as contas que faltam em Arquivos > Contas Contábeis.",
          "Vincule as contas novas em Utilitários > Vincular Plano Referencial."
        ],
        base: [
          { trilha: "contabil-basico", passo: "parametros" },
          { trilha: "contabil-basico", passo: "plano" }
        ]
      },
      {
        id: "saldo",
        titulo: "Lançar o saldo inicial",
        resumo: "O balancete de abertura do sistema anterior.",
        caminho: ["Movimentos", "Lançamentos"],
        fazer: [
          "Data: 31/12 do ano anterior ao início. Tipo: Vários Débitos para Vários Créditos.",
          "Lance o Ativo a débito e o Passivo e PL a crédito.",
          "A diferença no rodapé precisa zerar para gravar."
        ],
        atencao: "Empresa aberta este ano? Não há saldo inicial: marque o passo como feito.",
        base: [{ trilha: "contabil-basico", passo: "saldo-inicial" }]
      },
      {
        id: "integracao",
        titulo: "Integrar Folha e Fiscal",
        resumo: "Leva folha e impostos para a contabilidade sem digitação.",
        caminho: ["Movimentos", "Integração Contábil"],
        fazer: [
          "Confira as contas nos acumuladores (Fiscal), nas rubricas (Folha) e nos impostos.",
          "Fiscal: Movimentos > Integração Contábil > Gerar.",
          "Folha: Processos > Integração Contábil, informe as competências e Gerar."
        ],
        base: [{ trilha: "contabil-basico", passo: "integracao" }]
      }
    ]
  },
  {
    id: "cadastro",
    modulo: "geral",
    titulo: "Cadastrar uma empresa nova",
    resumo: "Antes de tudo: cadastro, módulos e certificado.",
    tenhaEmMaos: ["CNPJ da empresa", "Certificado digital, se for usado o da própria empresa"],
    passos: [
      {
        id: "empresa",
        titulo: "Cadastrar a empresa",
        resumo: "Dados da Receita Federal e módulos que a empresa usa.",
        caminho: ["Controle", "Empresas", "Novo"],
        fazer: [
          "Informe o CNPJ e clique em Atualizar Cadastro. Aceite importar os dados da Receita.",
          "Ao gravar, marque os módulos que a empresa vai usar (Folha, Fiscal, Contábil).",
          "Ative a empresa com F8."
        ],
        base: [
          { trilha: "recursos-gerais", passo: "empresa" },
          { trilha: "recursos-gerais", passo: "ativacao" }
        ]
      },
      {
        id: "certificado",
        titulo: "Vincular o certificado digital",
        resumo: "Necessário para eSocial, DCTFWeb, DAS e importações automáticas.",
        caminho: ["Controle", "Empresas", "Certificado Digital"],
        fazer: [
          "Certificado da própria empresa: aba Certificado Digital, no cadastro da empresa.",
          "Certificado do contador (procuração): Controle > Contadores.",
          "No Domínio Web, inclua o certificado também no Gerenciador de Certificados."
        ],
        base: [
          { trilha: "recursos-gerais", passo: "acesso" },
          { trilha: "recursos-gerais", passo: "contador" }
        ]
      }
    ]
  }
];

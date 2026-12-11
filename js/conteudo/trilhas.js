/* Sentinela Cliente — conteúdo das trilhas guiadas.
   Formato: JSON puro após o sinal de igual (o gerador de imagens lê este arquivo).
   Fontes: apostilas oficiais de implantação Domínio, Central de Soluções e base de treinamentos (Super Técnico). */
window.SC_TRILHAS = [
 {
  "id": "recursos-gerais",
  "titulo": "Recursos Gerais",
  "subtitulo": "Cadastros iniciais do sistema",
  "modulo": "geral",
  "resumo": "Acesso, usuários, cadastro da empresa, certificado digital, perfil, contador e sócios. É a base para Folha, Fiscal e Contábil.",
  "apostila": {
   "fonte": "Recursos Gerais - Cadastros Iniciais.pdf",
   "arquivo": "assets/apostilas/recursos-gerais.pdf",
   "versao": "V.2 – 12/2026"
  },
  "inicioBusca": 4,
  "antesDeComecar": [
   "Usuário GERENTE do Domínio (único que cadastra usuários).",
   "CNPJ da empresa e dados do responsável legal.",
   "Certificado digital A1 ou A3 (da empresa ou do contador com procuração)."
  ],
  "passos": [
   {
    "id": "acesso",
    "ancora": "1º Passo",
    "titulo": "Acesso ao sistema",
    "paginas": [
     4,
     5
    ],
    "caminho": [
     "Domínio Web",
     "Gerenciador de Certificados"
    ],
    "objetivo": "Entrar no Domínio (Local ou Web) e deixar o certificado digital disponível para o seu usuário.",
    "instrucoes": [
     "Domínio Local: acesse pelo ícone instalado (pasta Contábil).",
     "Domínio Web: acesse www.dominioweb.com.br.",
     "No Domínio Web, vincule os certificados digitais em Gerenciador de Certificados. Esse procedimento é feito por usuário.",
     "Abra o módulo desejado (Folha, Contábil ou Fiscal) e informe usuário e senha."
    ],
    "dicasCampo": [
     "O certificado precisa estar em dois lugares: no Gerenciador de Certificados (importações automáticas) e no cadastro da empresa ou do contador (envios).",
     "No Domínio Web, a unidade C: do seu computador aparece como \"Client C\" ou M:. Ao procurar o arquivo .pfx, navegue pelo disco local, não pelo servidor.",
     "Prefira certificado A1: o A3 exige o token plugado e a senha a cada envio, o que impede as rotinas automáticas."
    ],
    "erros": [
     {
      "sintoma": "\"Certificado não instalado no computador\" ou certificado não aparece para seleção",
      "solucao": "Inclua o certificado no Gerenciador de Certificados do seu usuário e também no cadastro da empresa ou do contador."
     },
     {
      "sintoma": "Certificados vencidos atrapalham a seleção",
      "solucao": "Remova os certificados vencidos do Windows (certmgr.msc > Pessoal > Certificados) e selecione novamente."
     }
    ],
    "links": [
     {
      "titulo": "Domínio Web",
      "url": "https://www.dominioweb.com.br/"
     }
    ],
    "evidencia": {
     "topico": "Cadastro de certificado digital",
     "treinamentos": 1260
    }
   },
   {
    "id": "usuarios",
    "ancora": "2º Passo",
    "titulo": "Usuários e permissões",
    "paginas": [
     5,
     7
    ],
    "caminho": [
     "Controle",
     "Permissões",
     "Usuários"
    ],
    "objetivo": "Criar um usuário para cada pessoa da equipe, com os acessos corretos.",
    "instrucoes": [
     "Entre com o usuário GERENTE, acesse Controle > Permissões > Usuários e clique em Novo.",
     "Aba Geral: informe o nome, o usuário, a senha e as confirmações.",
     "Em Opções, desmarque \"Não permite alterar relatórios\", \"Não permitir acesso aos novos módulos e menus\" e \"Não permitir acesso às novas empresas cadastradas\".",
     "Aba Acessos: marque os módulos do usuário e, ao lado de cada um, as rotinas permitidas.",
     "Grave o cadastro."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Somente o usuário GERENTE tem acesso a este cadastro."
     }
    ],
    "dicasCampo": [
     "Cada pessoa deve ter o próprio usuário: o nome de usuário fica vinculado aos registros de auditoria e não pode ser alterado depois de gravado (apenas inativado).",
     "Use o GERENTE só para configurações. Não altere os usuários padrão do sistema.",
     "Você pode criar quantos usuários quiser; o limite é de acessos simultâneos, conforme o contratado."
    ],
    "erros": [
     {
      "sintoma": "\"Usuário já logado\"",
      "solucao": "Outro acesso está aberto com o mesmo usuário. Desconecte a sessão anterior em Conexões."
     },
     {
      "sintoma": "E-mail já em uso ao vincular o Onvio",
      "solucao": "O e-mail está ligado a outro usuário. Use outro e-mail ou peça ao suporte para desvincular."
     }
    ],
    "evidencia": {
     "topico": "Cadastro de usuários do sistema",
     "treinamentos": 667
    }
   },
   {
    "id": "empresa",
    "ancora": "3º Passo",
    "titulo": "Cadastro da empresa, certificado e módulos",
    "paginas": [
     7,
     9
    ],
    "caminho": [
     "Controle",
     "Empresas",
     "Novo"
    ],
    "objetivo": "Cadastrar a empresa a partir do CNPJ, vincular o certificado (se for o da própria empresa) e escolher os módulos.",
    "instrucoes": [
     "Acesse Controle > Empresas e clique em Novo.",
     "Na aba Empresa, informe o CNPJ e clique em Atualizar Cadastro.",
     "Quando o sistema perguntar se deseja importar os dados do portal da Receita Federal, clique em Sim.",
     "Aba Certificado Digital: vincule o certificado A1 ou A3 somente se for usado o certificado da própria empresa.",
     "Ao gravar, selecione em quais módulos a empresa será utilizada (botão Módulos)."
    ],
    "dicasCampo": [
     "O código da empresa não pode ser alterado depois de gravado. Se quiser manter a numeração do sistema anterior, ajuste antes de gravar.",
     "Informe inscrições estadual e municipal sem pontos. Se não houver inscrição, deixe em branco.",
     "Preencha o responsável legal (CPF): ele é exigido para SPED e para gerar o DAS.",
     "No quadro societário, os percentuais precisam somar 100%. Sócio com 0% impede a gravação.",
     "Cada filial é uma empresa separada, com código próprio."
    ],
    "erros": [
     {
      "sintoma": "\"O total informado da participação...\" ou pedido de dados do representante legal",
      "solucao": "Complete o quadro societário: todos os sócios, percentuais somando 100% e capital social."
     }
    ],
    "evidencia": {
     "topico": "Cadastro inicial de empresa no sistema",
     "treinamentos": 1390
    }
   },
   {
    "id": "perfil",
    "ancora": "4º Passo",
    "titulo": "Importação de perfil",
    "paginas": [
     9,
     10
    ],
    "caminho": [
     "Controle",
     "Empresas",
     "Importação"
    ],
    "objetivo": "Pré-configurar Folha, Fiscal e Contábil de uma vez, a partir de um perfil pronto.",
    "instrucoes": [
     "Na tela Empresas – Importação, altere o campo Importar Dados para \"Conforme cadastro de perfis de empresas\".",
     "No campo Perfil, pressione F2 e selecione o perfil conforme a tributação da empresa.",
     "Clique em Importar."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Analítico: cria uma conta para cada fornecedor e cliente no plano de contas. Sintético: usa uma conta geral de fornecedores e uma de clientes."
     }
    ],
    "dicasCampo": [
     "Importe o perfil ANTES de gravar qualquer parâmetro ou lançamento. Importar por cima de uma empresa já configurada gera inconsistências.",
     "O usuário precisa ter acesso aos módulos Fiscal e Contábil; sem isso, o perfil é importado só em parte.",
     "Filial usa o perfil com \"filial\" no nome. Nunca importe perfil de matriz em filial, nem o contrário.",
     "Mudou de regime? Não importe outro perfil: crie uma nova vigência nos parâmetros."
    ],
    "erros": [
     {
      "sintoma": "\"Nenhum registro foi importado\"",
      "solucao": "Algum parâmetro foi gravado antes da importação. Exclua os dados da empresa e importe novamente, ou mantenha a configuração manual."
     },
     {
      "sintoma": "Perfil errado importado",
      "solucao": "Exclua os dados da empresa (Controle > Empresas > Excluir Dados) e importe o perfil correto."
     },
     {
      "sintoma": "Módulos não configurados após importar",
      "solucao": "Marque Fiscal e Folha em Controle > Empresas > Módulos antes de importar."
     }
    ],
    "perguntas": [
     {
      "p": "Posso importar perfil em empresa que já tem movimento?",
      "r": "Não. A importação é para empresas novas, sem lançamentos."
     },
     {
      "p": "Preciso importar duas vezes (Folha e Fiscal/Contábil)?",
      "r": "Os perfis únicos importam tudo. Nos demais casos, importe o da Folha separado do Fiscal/Contábil."
     }
    ],
    "evidencia": {
     "topico": "Importação de perfil de empresa",
     "treinamentos": 888
    }
   },
   {
    "id": "ativacao",
    "ancora": "5º Passo",
    "titulo": "Ativação da empresa",
    "paginas": [
     11
    ],
    "caminho": [
     "Tecla F8"
    ],
    "objetivo": "Selecionar a empresa em que você vai trabalhar.",
    "instrucoes": [
     "Pressione F8 ou clique no ícone de troca de empresa e selecione a empresa."
    ],
    "dicasCampo": [
     "O F8 troca de empresa sem fechar as telas abertas e funciona em todos os módulos. Em notebooks, use Fn + F8."
    ]
   },
   {
    "id": "contador",
    "ancora": "6º Passo",
    "titulo": "Cadastro do contador",
    "paginas": [
     11,
     12
    ],
    "caminho": [
     "Controle",
     "Contadores"
    ],
    "objetivo": "Cadastrar o contador que tem a procuração do cliente. O cadastro é usado em eSocial, EFD-Reinf e guias.",
    "instrucoes": [
     "Acesse Controle > Contadores.",
     "Aba Geral: preencha os dados do contador que possui a procuração. É possível cadastrar vários contadores (pessoa física e jurídica).",
     "Aba Certificado Digital: selecione o tipo (A1 ou A3), escolha o arquivo no botão \"...\", informe a senha e grave."
    ],
    "dicasCampo": [
     "Se o escritório usa e-CPF e e-CNPJ, crie dois cadastros de contador (use Copiar registro).",
     "Em Controle > Parâmetros, o tipo de certificado deve combinar com o cadastro: \"Contador\" para procuração, \"Empresa\" para certificado próprio."
    ],
    "erros": [
     {
      "sintoma": "\"CNPJ do certificado diferente do CNPJ da empresa\"",
      "solucao": "Os parâmetros estão como \"Empresa\", mas o certificado é do contador. Mude para \"Contador\" em Controle > Parâmetros."
     }
    ],
    "evidencia": {
     "topico": "Cadastro de certificado digital",
     "treinamentos": 1260
    }
   },
   {
    "id": "socios",
    "ancora": "7º Passo",
    "titulo": "Cadastro de sócios",
    "paginas": [
     13
    ],
    "caminho": [
     "Arquivo",
     "Sócios"
    ],
    "objetivo": "Cadastrar os sócios do quadro societário e o responsável legal.",
    "instrucoes": [
     "Acesse Arquivo > Sócios e cadastre os sócios e o responsável legal."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "Este cadastro não serve para pró-labore. As retiradas de pró-labore são feitas no cadastro de Contribuintes, na Folha."
     }
    ],
    "links": [
     {
      "titulo": "Como cadastrar sócio contribuinte com Pró-labore?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=8382"
     }
    ]
   },
   {
    "id": "menus",
    "ancora": "8º Passo",
    "titulo": "Menus adicionais e teclas de atalho",
    "paginas": [
     14,
     16
    ],
    "caminho": [
     "Menu principal",
     "Ícone DOMÍNIO"
    ],
    "objetivo": "Conhecer os atalhos que agilizam o dia a dia.",
    "instrucoes": [
     "No ícone DOMÍNIO você troca de sistema e pesquisa rotinas por palavra-chave.",
     "No campo de pesquisa, digite a rotina desejada e clique para abri-la.",
     "Os ícones laterais dão acesso à Central de Soluções, ao suporte por chat, à consulta de atendimentos e aos treinamentos."
    ],
    "tabela": {
     "colunas": [
      "Tecla",
      "Função"
     ],
     "linhas": [
      [
       "F2",
       "Lista de itens cadastrados do campo ativo"
      ],
      [
       "F7",
       "Novo cadastro sem sair da tela"
      ],
      [
       "F8",
       "Trocar de empresa"
      ],
      [
       "F9",
       "Registro de atividades"
      ],
      [
       "F12",
       "Calculadora"
      ]
     ]
    },
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Em notebooks, use a tecla Fn junto com a tecla de atalho."
     }
    ]
   }
  ]
 },
 {
  "id": "folha-1",
  "titulo": "Folha I",
  "subtitulo": "Configurações iniciais básicas",
  "modulo": "folha",
  "resumo": "Perfil, parâmetros, importação de funcionários do eSocial, serviço, FAP e conferência dos cadastros.",
  "apostila": {
   "fonte": "Folha I - Configuracoes Iniciais Basicas.pdf",
   "arquivo": "assets/apostilas/folha-1.pdf",
   "versao": "V.1.2 – 11/2026"
  },
  "inicioBusca": 2,
  "antesDeComecar": [
   "Regime tributário da empresa e data de pagamento da folha (5º dia útil ou último dia útil).",
   "Certificado digital configurado (empresa ou contador com procuração).",
   "CPF e data de admissão dos funcionários, para importar do eSocial."
  ],
  "passos": [
   {
    "id": "perfil",
    "ancora": "1º Passo",
    "titulo": "Importação do perfil da Folha",
    "paginas": [
     2,
     3
    ],
    "caminho": [
     "Controle",
     "Empresa",
     "Importação"
    ],
    "objetivo": "Pré-configurar a Folha com parâmetros padrão. Só para empresas não convertidas.",
    "instrucoes": [
     "Acesse Controle > Empresa e localize o campo Perfil para importação de configuração (lado direito).",
     "Clique em Importação.",
     "Simples Nacional: perfil 101. Lucro Presumido ou Lucro Real: perfil 102.",
     "Clique em Importar."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Empresas vindas de CONVERSÃO DE DADOS não precisam deste passo."
     }
    ],
    "dicasCampo": [
     "Use o perfil quando a empresa é nova ou veio de outro escritório ou sistema.",
     "O perfil replica parâmetros; a integração contábil da Folha é ajustada à parte."
    ],
    "evidencia": {
     "topico": "Importação de perfil de empresa",
     "treinamentos": 888
    }
   },
   {
    "id": "ativacao",
    "ancora": "2º Passo",
    "titulo": "Ativação da empresa",
    "paginas": [
     4
    ],
    "caminho": [
     "Tecla F8"
    ],
    "objetivo": "Ativar a empresa que será configurada.",
    "instrucoes": [
     "Use o ícone de troca de empresa ou pressione F8 e selecione a empresa."
    ]
   },
   {
    "id": "certificado",
    "ancora": "Aba Geral: configura",
    "titulo": "Parâmetros: certificado e faseamento",
    "paginas": [
     5,
     6
    ],
    "caminho": [
     "Controle",
     "Parâmetros",
     "Geral / Faseamento"
    ],
    "objetivo": "Definir o certificado usado nos envios e o grupo do eSocial.",
    "instrucoes": [
     "Acesse Controle > Parâmetros. Esta etapa é obrigatória para empresas novas, vindas de outro escritório e de conversão.",
     "Aba Geral: configure o certificado (empresa ou contador).",
     "Aba Faseamento: confira o grupo e a fase da empresa no cronograma do eSocial."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Empresas vindas de conversão já trazem o faseamento preenchido. Não altere."
     }
    ],
    "dicasCampo": [
     "Certificado \"Empresa\": informe o CNPJ transmissor. \"Contador\": pressione F2 e selecione o cadastro do contador com o certificado.",
     "Se a empresa já enviou o S-1000 por outro sistema, marque \"Empresa enviada anteriormente: Sim\" e informe a data de início de uso do banco de dados.",
     "Procuração do FGTS é separada da procuração do eSocial. Crie-a no sistema de procurações e aguarde a ativação."
    ],
    "erros": [
     {
      "sintoma": "\"Não foi encontrado certificado\"",
      "solucao": "Certificado vencido no Windows ou não incluído no Gerenciador de Certificados (Domínio Web). Remova os vencidos e inclua o A1 novamente."
     },
     {
      "sintoma": "\"Certificado com inscrição diferente da configuração\"",
      "solucao": "O parâmetro aponta para o certificado errado. Ajuste o tipo (Empresa ou Contador) e o cadastro selecionado."
     }
    ],
    "evidencia": {
     "topico": "Certificado digital para eSocial",
     "treinamentos": 196
    }
   },
   {
    "id": "classificacao",
    "ancora": "Classificação tributária",
    "titulo": "Parâmetros: classificação tributária e regime",
    "paginas": [
     7,
     8
    ],
    "caminho": [
     "Controle",
     "Parâmetros",
     "Geral / Regime"
    ],
    "objetivo": "Alinhar a classificação tributária e o regime com a situação da empresa na Receita Federal.",
    "instrucoes": [
     "Com o perfil 101, a classificação vem como \"Simples Nacional anexo I a III e V\". Se a empresa for de outro anexo ou classificação, siga a solução específica.",
     "Aba Regime: informe o regime tributário específico, compatível com a classificação da aba Geral."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Empresas de conversão: confira se a classificação está correta antes de prosseguir."
     }
    ],
    "dicasCampo": [
     "Classificação tributária diferente da que está no eSocial gera rejeição nos eventos periódicos. Ajuste e reenvie o S-1000."
    ],
    "links": [
     {
      "titulo": "Como parametrizar empresa Simples Nacional Anexo IV?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=3557"
     },
     {
      "titulo": "Como parametrizar empresa Simples Nacional com Atividades Concomitantes?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=244"
     },
     {
      "titulo": "Como cadastrar empresas MEI?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=8"
     },
     {
      "titulo": "Como parametrizar empresa optante pelo Lucro Real ou Presumido?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4123"
     }
    ]
   },
   {
    "id": "pagamento",
    "ancora": "Cálculo da folha",
    "titulo": "Parâmetros: cálculo e data de pagamento",
    "paginas": [
     9,
     10
    ],
    "caminho": [
     "Controle",
     "Parâmetros",
     "Personaliza",
     "Data de Pagamento"
    ],
    "objetivo": "Definir como a folha é calculada e quando é paga (regime de caixa ou competência).",
    "instrucoes": [
     "Aba Cálculo da folha: com as configurações padrão, nenhuma alteração é necessária.",
     "Aba Personaliza > Data de Pagamento: configure as abas Empregados, Estagiários e Contribuintes conforme a tabela.",
     "Grave os parâmetros."
    ],
    "tabela": {
     "colunas": [
      "Campo (folha mensal)",
      "Caixa – 5º dia útil",
      "Competência – 30/31"
     ],
     "linhas": [
      [
       "Mês do pagamento",
       "1º mês subsequente",
       "No mesmo mês"
      ],
      [
       "Forma de vencimento",
       "Dias úteis",
       "Último dia útil"
      ],
      [
       "Total de dias",
       "5",
       "–"
      ],
      [
       "Antecipar quando cair no sábado",
       "Marcado",
       "–"
      ]
     ]
    },
    "dicasCampo": [
     "A data de pagamento define qual guia de eSocial seguir: regime de caixa (5º dia útil) ou competência (último dia útil).",
     "Regime de caixa: calcule a folha do mês anterior antes da atual, para o IR sair correto."
    ],
    "evidencia": {
     "topico": "Parametrização inicial da empresa",
     "treinamentos": 687
    }
   },
   {
    "id": "importacao-esocial",
    "ancora": "4º Passo",
    "titulo": "Importação de funcionários do eSocial",
    "paginas": [
     11
    ],
    "caminho": [
     "Utilitários",
     "Importação de dados do eSocial"
    ],
    "objetivo": "Trazer os cadastros dos funcionários direto do eSocial.",
    "instrucoes": [
     "Ao gravar os parâmetros, a janela de importação abre. Minimize (não feche), faça o cadastro de serviço e volte.",
     "Acesse Utilitários > Importação de dados do eSocial.",
     "Mude \"Somente serviços e filiais\" para \"Colaboradores\" e marque \"Importar todas as alterações do cadastro\".",
     "Inclua CPF, data de admissão e tipo (Empregado, Contribuinte ou Estagiário) e clique em Iniciar.",
     "Selecione o certificado quando solicitado e aguarde o campo \"Importado\" mudar para \"Sim\"."
    ],
    "dicasCampo": [
     "A importação NÃO traz PIS, RG, nome dos pais, histórico de férias, afastamentos, médias nem folhas calculadas. Complete esses dados no cadastro.",
     "A matrícula eSocial precisa ser exatamente a mesma do portal; matrícula diferente duplica o trabalhador no eSocial.",
     "O portal do eSocial fica lento perto do dia 5 e no horário comercial. Se travar, tente após as 18h."
    ],
    "erros": [
     {
      "sintoma": "\"Serviço inválido\"",
      "solucao": "A vigência do serviço não está compatível. Ajuste em Arquivo > Serviço e crie a vigência correta."
     },
     {
      "sintoma": "\"Data de admissão menor que a primeira vigência do serviço\"",
      "solucao": "Crie a vigência do serviço a partir do mês da admissão mais antiga."
     },
     {
      "sintoma": "\"Não importado\" sem detalhe",
      "solucao": "Geralmente é admissão preliminar (S-2190) sem o S-2200 completo. Complete no sistema anterior ou cadastre manualmente."
     }
    ],
    "links": [
     {
      "titulo": "Como fazer importação de dados do eSocial?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=7686"
     }
    ],
    "evidencia": {
     "topico": "Importação de dados do eSocial",
     "treinamentos": 732
    }
   },
   {
    "id": "servico",
    "ancora": "5º Passo",
    "titulo": "Cadastro de serviço e nova vigência",
    "paginas": [
     12,
     13
    ],
    "caminho": [
     "Arquivo",
     "Serviço"
    ],
    "objetivo": "Definir o local onde os funcionários trabalham; é dele que saem as alíquotas da folha.",
    "instrucoes": [
     "Acesse Arquivo > Serviço e confira os dados e as vigências.",
     "Grave e crie uma vigência com a data atual, para evitar erros nos próximos envios ao eSocial."
    ],
    "erros": [
     {
      "sintoma": "\"Colaborador não calculado: serviço sem código terceiros desmembrado\"",
      "solucao": "Em Arquivo > Serviço, aba eSocial, preencha FPAS e terceiros conforme o CNAE. Crie nova vigência se necessário."
     }
    ]
   },
   {
    "id": "fap",
    "ancora": "6º Passo",
    "titulo": "Atualização da alíquota FAP",
    "paginas": [
     14
    ],
    "caminho": [
     "Arquivo",
     "Filiais",
     "Aba FAP"
    ],
    "objetivo": "Manter o FAP da empresa atualizado.",
    "instrucoes": [
     "Acesse Arquivo > Filiais > aba FAP e atualize a alíquota."
    ]
   },
   {
    "id": "funcionarios",
    "ancora": "7º Passo",
    "titulo": "Conferência do cadastro de funcionários",
    "paginas": [
     14
    ],
    "caminho": [
     "Arquivo",
     "Empregados"
    ],
    "objetivo": "Conferir os campos obrigatórios do eSocial. Se faltar algo, complete e grave como \"Retificação\".",
    "instrucoes": [
     "Abra cada funcionário e confira as abas da tabela abaixo."
    ],
    "tabela": {
     "colunas": [
      "Aba",
      "Campos a conferir"
     ],
     "linhas": [
      [
       "Geral",
       "Matrícula eSocial; Salário; Histórico de férias"
      ],
      [
       "Profissionais / Outros dados",
       "Jornada de trabalho; Horas/mês"
      ],
      [
       "Pessoais / Endereço",
       "Endereço completo; CEP"
      ],
      [
       "Pessoais / Informações pessoais",
       "Dados pessoais completos"
      ],
      [
       "Informações pessoais / Outros dados",
       "Informações complementares, raça/cor, estado civil e escolaridade"
      ]
     ]
    },
    "dicasCampo": [
     "Cargo, jornada e horário precisam ter data de início igual ou anterior à admissão.",
     "Contrato de experiência: use vínculo Celetista com o período de experiência; \"Prazo Determinado\" é só para temporário.",
     "Admissões feitas depois da implantação podem ser importadas do eSocial: basta CPF e data de admissão."
    ],
    "erros": [
     {
      "sintoma": "Cadastro em vermelho no Painel de Pendências após cadastro manual",
      "solucao": "Conflito de eventos. Exclua o cadastro manual e importe do eSocial."
     }
    ],
    "links": [
     {
      "titulo": "Como cadastrar Empregado? S-2200",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=5"
     },
     {
      "titulo": "Como realizar Alteração Salarial Individual?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1"
     },
     {
      "titulo": "Como cadastrar sócio contribuinte com Pró-labore?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=8382"
     },
     {
      "titulo": "RPA: Como cadastrar Autônomo serviço contínuo? S-2300",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=243"
     },
     {
      "titulo": "Como emitir Relatórios Admissionais?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=5136"
     },
     {
      "titulo": "Como emitir relatório de vencimento de férias?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=9737"
     }
    ],
    "evidencia": {
     "topico": "Cadastro de colaborador empregado",
     "treinamentos": 659
    }
   },
   {
    "id": "aquisitivo",
    "ancora": "8º Passo",
    "titulo": "Período aquisitivo dos importados do eSocial",
    "paginas": [
     15
    ],
    "caminho": [
     "Processos",
     "Férias",
     "Períodos Aquisitivos"
    ],
    "objetivo": "Quitar os períodos aquisitivos dos funcionários importados do eSocial.",
    "instrucoes": [
     "Para períodos \"Parcialmente gozados\" que ainda têm saldo, siga o procedimento da apostila (página 15)."
    ],
    "dicasCampo": [
     "A importação do eSocial não traz o histórico de férias; sem esse ajuste, o sistema calcula férias vencidas indevidamente."
    ]
   },
   {
    "id": "atalhos",
    "ancora": "9º Passo",
    "ancoraFim": "Links Uteis",
    "titulo": "Atalhos da Folha",
    "paginas": [
     16
    ],
    "caminho": [
     "Barra de ícones"
    ],
    "objetivo": "Conhecer os ícones e atalhos que agilizam a rotina da Folha.",
    "instrucoes": [
     "Confira os ícones de atalho nas telas ao lado."
    ],
    "tabela": {
     "colunas": [
      "Tecla",
      "Ação"
     ],
     "linhas": [
      [
       "F3",
       "Rubricas de proventos durante o lançamento"
      ],
      [
       "F4",
       "Rubricas de descontos durante o lançamento"
      ],
      [
       "F11",
       "Calculadora de horas"
      ]
     ]
    },
    "links": [
     {
      "titulo": "Central de Soluções — Folha",
      "url": "https://suporte.dominioatendimento.com/central/faces/central-solucoes-resultados.html?moduloSolucao=13&novaPesquisa=1&pagina=1"
     },
     {
      "titulo": "Domínio Academy (capacitação gratuita)",
      "url": "https://suporte.dominioatendimento.com/sgsc/faces/academy.html?modulo=0"
     }
    ]
   }
  ]
 },
 {
  "id": "folha-2",
  "titulo": "Folha II",
  "subtitulo": "Cálculos e lançamentos",
  "modulo": "folha",
  "resumo": "Lançamentos fixos e mensais, cálculo, férias, rescisão, relatórios e rotinas automáticas.",
  "apostila": {
   "fonte": "Folha II - Calculos e Lancamentos.pdf",
   "arquivo": "assets/apostilas/folha-2.pdf",
   "versao": "V.1.2 – 11/2026"
  },
  "inicioBusca": 2,
  "passos": [
   {
    "id": "regras",
    "ancora": "Configurações básicas dos lançamentos",
    "titulo": "Regras gerais dos lançamentos",
    "paginas": [
     2
    ],
    "objetivo": "Entender os campos comuns a todos os lançamentos.",
    "instrucoes": [
     "Em todo lançamento informe: tipo da folha, tipo de lançamento (Fixo ou Mensal), competência e colaborador."
    ],
    "tabela": {
     "colunas": [
      "Tipo",
      "Quando utilizar",
      "Exemplos"
     ],
     "linhas": [
      [
       "FIXO",
       "Lançamentos recorrentes, com valor ou percentual fixo",
       "Pensão, contribuição sindical, vale-refeição, plano de saúde"
      ],
      [
       "MENSAL",
       "Lançamentos variáveis e esporádicos",
       "Horas extras, faltas, atrasos, descontos diversos"
      ]
     ]
    }
   },
   {
    "id": "individual",
    "ancora": "Lançamento individual",
    "titulo": "Lançamento por empregado",
    "paginas": [
     3
    ],
    "caminho": [
     "Processos",
     "Lançamento",
     "Por Empregado"
    ],
    "objetivo": "Lançar rubricas para um colaborador específico.",
    "instrucoes": [
     "Acesse Processos > Lançamento > Por Empregado, selecione o colaborador e lance as rubricas."
    ]
   },
   {
    "id": "por-rubrica",
    "ancora": "Lançamento por rubrica",
    "titulo": "Lançamento por rubrica",
    "paginas": [
     4
    ],
    "caminho": [
     "Processos",
     "Lançamento",
     "Por Rubrica"
    ],
    "objetivo": "Escolher uma rubrica e lançá-la para vários empregados.",
    "instrucoes": [
     "Acesse Processos > Lançamento > Por Rubrica, escolha a rubrica e selecione os empregados."
    ]
   },
   {
    "id": "em-grupo",
    "ancora": "Lançamento em grupo",
    "titulo": "Lançamento em grupo e fila de rubricas",
    "paginas": [
     5,
     8
    ],
    "caminho": [
     "Processos",
     "Lançamento",
     "Em Grupo"
    ],
    "objetivo": "Lançar rubricas em lote, fixas ou mensais, para todos ou para empregados selecionados.",
    "instrucoes": [
     "Acesse Processos > Lançamento > Em Grupo.",
     "Escolha Fixo (recorrente) ou Mensal (variável) e selecione as rubricas e os empregados.",
     "Use o botão Gravar para salvar uma fila de rubricas e não precisar selecioná-las de novo nos próximos meses."
    ]
   },
   {
    "id": "calculo",
    "ancora": "Cálculos",
    "titulo": "Cálculo da folha, férias, rescisão e afastamento",
    "paginas": [
     9
    ],
    "caminho": [
     "Processos",
     "Cálculo"
    ],
    "objetivo": "Processar os lançamentos e gerar líquidos, descontos, encargos e tributos.",
    "instrucoes": [
     "Acesse Processos > Cálculo, escolha a competência e o tipo (Mensal, Adiantamento, 13º etc.).",
     "Calcule o adiantamento primeiro, se houver, e depois a folha mensal.",
     "Confira os valores clicando no + ao lado do nome; a calculadora amarela mostra a memória de cálculo."
    ],
    "dicasCampo": [
     "Regime de caixa: calcule o mês anterior antes do atual, para o IR sair correto.",
     "Não é preciso excluir o cálculo para refazer: o sistema recalcula quem teve alteração. Use \"Realizar Recálculo\" quando a mudança afetar todos.",
     "O botão Empresas calcula várias empresas em lote."
    ],
    "erros": [
     {
      "sintoma": "Funcionário afastado calculando salário integral",
      "solucao": "Lance o afastamento em Processos > Afastamento."
     },
     {
      "sintoma": "Diferença de dias (ex.: 12 x 13)",
      "solucao": "No parâmetro de cálculo, troque \"30 dias fixos\" por \"Competência\" e recalcule."
     }
    ],
    "links": [
     {
      "titulo": "Como calcular Férias?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=96"
     },
     {
      "titulo": "Rescisão: Como calcular rescisão de empregado?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4485"
     },
     {
      "titulo": "Afastamento: Como lançar Afastamento? S-2230",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=88"
     }
    ],
    "evidencia": {
     "topico": "Cálculo de folha mensal",
     "treinamentos": 1039
    }
   },
   {
    "id": "relatorios",
    "ancora": "Menu Relatórios",
    "titulo": "Relatórios da folha",
    "paginas": [
     11
    ],
    "caminho": [
     "Relatórios",
     "Recibos / Folha / Encargos"
    ],
    "objetivo": "Emitir recibos e conferir a folha e os encargos.",
    "instrucoes": [
     "Relatórios > Recibos: Folha (recibo mensal), Férias e Rescisões (TRCT).",
     "Relatórios > Folha > Extrato e Resumo: visão geral da folha processada.",
     "Relatórios de encargos: INSS, INSS Receita Bruta, IRRF, PIS e resumo da empresa."
    ]
   },
   {
    "id": "aviso-misto",
    "ancora": "Configuração do sindicato",
    "titulo": "Sindicato: aviso prévio misto",
    "paginas": [
     12
    ],
    "caminho": [
     "Arquivo",
     "Sindicato",
     "Empregados",
     "Convenção coletiva"
    ],
    "objetivo": "Configurar o aviso misto (30 dias trabalhados + dias da Lei 12.506/2011 indenizados).",
    "instrucoes": [
     "Acesse Arquivo > Sindicato > Empregados > Convenção coletiva e configure todos os sindicatos que têm essa regra."
    ]
   },
   {
    "id": "consignado",
    "ancora": "Como importar empréstimos",
    "titulo": "Crédito do Trabalhador (consignado)",
    "paginas": [
     13,
     14
    ],
    "caminho": [
     "Processos",
     "Empréstimo Consignado",
     "Crédito do Trabalhador – Consulta e Importação via API"
    ],
    "objetivo": "Importar automaticamente os empréstimos consignados para desconto em folha.",
    "instrucoes": [
     "Mensalmente, a partir do dia 21, importe os empréstimos via API com o certificado A1 da empresa ou do contador (procuração ativa).",
     "A rotina automática consulta no dia 26 (competência seguinte) e no dia 02 (contingência).",
     "Consulte o resultado em Processos > Empréstimo consignado > Cadastro de empréstimos."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "Se a rotina estiver agendada para feriado ou fim de semana com o sistema fechado, ela não roda. Ao abrir o sistema, confirme a execução clicando em Sim."
     }
    ]
   },
   {
    "id": "rubricas",
    "ancora": "Rubricas mais utilizadas",
    "titulo": "Rubricas mais utilizadas",
    "paginas": [
     15
    ],
    "caminho": [
     "Arquivo",
     "Rubricas"
    ],
    "objetivo": "Consultar os códigos de rubricas mais usados.",
    "instrucoes": [
     "No cadastro de rubricas, use Editar (F2) e informe a descrição para pesquisar outras rubricas."
    ],
    "tabela": {
     "colunas": [
      "Código",
      "Nome",
      "Unidade"
     ],
     "linhas": [
      [
       "15 / 16 / 17",
       "Insalubridade 10% / 20% / 40%",
       "A"
      ],
      [
       "20",
       "Gratificações",
       "V"
      ],
      [
       "25",
       "Adicional noturno 20%",
       "H"
      ],
      [
       "37",
       "Comissões",
       "V"
      ],
      [
       "40 / 42",
       "Horas faltas / Horas faltas DSR (horista)",
       "H"
      ],
      [
       "48",
       "Vale transporte",
       "V"
      ],
      [
       "149",
       "Periculosidade (30% do salário)",
       "A"
      ],
      [
       "150 / 200 / 205",
       "Horas extras 50% / 100% / 60%",
       "H"
      ],
      [
       "8111",
       "Desconto plano de saúde",
       "D"
      ],
      [
       "222",
       "Desconto plano odontológico",
       "V"
      ],
      [
       "238",
       "Desconto de farmácia",
       "V"
      ],
      [
       "249 / 251",
       "Ajuda de custo com / sem incidência",
       "V"
      ],
      [
       "217",
       "Vale transporte 6%",
       "D"
      ],
      [
       "8069",
       "Atrasos / saídas antecipadas (mensalista)",
       "H"
      ],
      [
       "8792 / 8794",
       "Dias faltas / Dias faltas DSR (mensalista)",
       "D"
      ],
      [
       "203",
       "Contribuição assistencial %",
       "D"
      ],
      [
       "228",
       "Pensão sobre salário mínimo %",
       "D"
      ],
      [
       "9665",
       "Pensão sobre os líquidos % (inclui férias e 13º)",
       "D"
      ]
     ]
    },
    "links": [
     {
      "titulo": "Como copiar cadastro de Rubrica?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=3475"
     },
     {
      "titulo": "Como cadastrar plano de saúde para empregados?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=116"
     }
    ],
    "evidencia": {
     "topico": "Criação e configuração de rubrica",
     "treinamentos": 1162
    }
   },
   {
    "id": "alterar-calculo",
    "ancora": "Dicas adicionais",
    "titulo": "Alterar cálculo e importações",
    "paginas": [
     16
    ],
    "caminho": [
     "Utilitários",
     "Alteração de Cálculo"
    ],
    "objetivo": "Espelhar folhas anteriores vindas de outro sistema quando algum valor não confere.",
    "instrucoes": [
     "Use a rotina Alterar Cálculo apenas para igualar folhas passadas ao sistema anterior."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Não altere INSS, IRRF ou FGTS no mês em que fizer as entregas do eSocial pelo Domínio: os valores podem divergir do cálculo do eSocial."
     }
    ],
    "dicasCampo": [
     "No dia a dia a folha deve bater sem ajuste. Diferenças de centavos são arredondamento entre sistemas."
    ],
    "links": [
     {
      "titulo": "Como importar para a folha lançamentos em Excel?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=6887"
     },
     {
      "titulo": "Como importar lançamentos de arquivo texto (TXT)?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=3373"
     },
     {
      "titulo": "Como importar Médias em arquivo texto?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=8844"
     }
    ]
   }
  ]
 },
 {
  "id": "esocial-caixa",
  "titulo": "eSocial — 1º envio (regime de caixa)",
  "subtitulo": "Pagamento no 5º dia útil",
  "modulo": "folha",
  "resumo": "Fechamento da folha no primeiro envio pela Domínio: S-1200, S-1210 e S-1299, com o identificador da folha anterior.",
  "apostila": {
   "fonte": "eSocial - 1o Envio Regime Caixa.pdf",
   "arquivo": "assets/apostilas/esocial-caixa.pdf",
   "versao": "V.1.2 – 11/2026"
  },
  "inicioBusca": 2,
  "aplicacao": {
   "regimeFolha": "caixa"
  },
  "passos": [
   {
    "id": "entenda",
    "ancora": "Entenda o regime de caixa",
    "titulo": "Entenda o regime de caixa",
    "paginas": [
     2,
     4
    ],
    "objetivo": "No regime de caixa, o pagamento (S-1210) é enviado no mês em que o dinheiro saiu, mas aponta para a folha do mês anterior.",
    "instrucoes": [
     "Acompanhe a história da Maria nas imagens: ela mostra como o eSocial recebe a folha de quem paga no 5º dia útil."
    ],
    "tabela": {
     "colunas": [
      "Evento",
      "O que representa"
     ],
     "linhas": [
      [
       "S-1200",
       "Quando trabalhou. É o holerite: o mês em que o serviço foi feito."
      ],
      [
       "S-1210",
       "Quando pagou. É o recibo: o mês em que o dinheiro saiu do caixa."
      ],
      [
       "perRef + ideDmDev",
       "É o fio: liga o pagamento de um mês à folha do mês anterior."
      ]
     ]
    },
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Prazo: até o dia 15 do mês seguinte. Se cair em fim de semana ou feriado, confira o ajuste no Manual de Orientação do eSocial."
     }
    ]
   },
   {
    "id": "parametros",
    "ancora": "1º Passo",
    "titulo": "Certificado e data de utilização do banco",
    "paginas": [
     4
    ],
    "caminho": [
     "Controle",
     "Parâmetros",
     "e-Social",
     "Configurações de Envio",
     "Geral"
    ],
    "objetivo": "Ajustar o certificado e informar o 1º mês de envio da folha pela Domínio.",
    "instrucoes": [
     "Acesse Controle > Parâmetros > aba e-Social > Configurações de Envio > Geral.",
     "Ajuste o certificado e informe a data de utilização do banco de dados (ex.: 1º envio em 07/2025)."
    ],
    "dicasCampo": [
     "A data de utilização trava os envios de meses anteriores. Se o mês anterior já foi fechado no sistema antigo, comece no mês seguinte."
    ],
    "evidencia": {
     "topico": "Certificado digital para eSocial",
     "treinamentos": 196
    }
   },
   {
    "id": "calculo",
    "ancora": "2º Passo",
    "titulo": "Calcular a folha anterior e a atual",
    "paginas": [
     5
    ],
    "caminho": [
     "Processos",
     "Cálculo"
    ],
    "objetivo": "Calcular a folha do mês anterior e, em seguida, a do mês do envio.",
    "instrucoes": [
     "Calcule a folha do mês anterior (ex.: 06/2025).",
     "Calcule a folha do mês que será enviado (ex.: 07/2025)."
    ],
    "quadros": [
     {
      "tipo": "entenda",
      "texto": "O S-1210 do mês do envio aponta para a folha do mês anterior. Por isso ela precisa estar calculada."
     }
    ],
    "evidencia": {
     "topico": "Cálculo de folha mensal",
     "treinamentos": 1039
    }
   },
   {
    "id": "idedmdev",
    "ancora": "3º Passo",
    "titulo": "Consultar o identificador (ideDmDev) no eSocial",
    "paginas": [
     5
    ],
    "caminho": [
     "Portal eSocial",
     "Folha de pagamento",
     "Gestão da folha"
    ],
    "objetivo": "Copiar o identificador da folha mensal do mês anterior.",
    "instrucoes": [
     "No portal do eSocial, acesse Folha de pagamento > Gestão da folha > mês anterior ao envio pela Domínio.",
     "Siga por Trabalhadores > Remuneração > Ver remuneração e anote o ideDmDev."
    ],
    "quadros": [
     {
      "tipo": "entenda",
      "texto": "O ideDmDev do S-1210 deve ser igual ao do S-1200 do mês anterior. Esse fio liga o pagamento à folha que o eSocial já recebeu."
     }
    ]
   },
   {
    "id": "outro-banco",
    "ancora": "4º Passo",
    "titulo": "Identificador de remuneração de outro banco de dados",
    "paginas": [
     6
    ],
    "caminho": [
     "Utilitários",
     "Identificador de remuneração de outro banco de dados"
    ],
    "objetivo": "Informar no Domínio o identificador copiado do eSocial.",
    "instrucoes": [
     "Clique em Listar.",
     "Informe o tipo de envio S-1200.",
     "Ajuste o líquido, se necessário, conforme a folha do sistema anterior.",
     "No campo IdeDmDev, informe o identificador do mês anterior.",
     "Clique em Gravar."
    ],
    "erros": [
     {
      "sintoma": "S-1210 rejeitado por duplicidade no primeiro mês",
      "solucao": "O identificador no Domínio difere do sistema anterior. Informe o identificador correto nesta rotina e reenvie."
     },
     {
      "sintoma": "\"Demonstrativo não reconhecido\"",
      "solucao": "O regime de caixa exige o demonstrativo do mês anterior. Copie o identificador do eSocial e ajuste antes de reenviar."
     }
    ],
    "evidencia": {
     "topico": "Envio de eventos periódicos",
     "treinamentos": 660
    }
   },
   {
    "id": "envio",
    "ancora": "5º Passo",
    "titulo": "Enviar S-1200 e S-1210 e acompanhar o Painel",
    "paginas": [
     7,
     8
    ],
    "caminho": [
     "Relatórios",
     "eSocial",
     "Eventos periódicos"
    ],
    "objetivo": "Enviar remuneração e pagamento e aguardar a validação. Nos meses seguintes, comece por aqui.",
    "instrucoes": [
     "Habilite o S-1200 e o S-1210 e clique em Enviar.",
     "Acompanhe no Painel de Pendências até todos os eventos serem enviados.",
     "Ordem: S-1200 aceito → S-1210 → S-1299 (só depois dos anteriores)."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "No 1º envio o sistema mostra as rubricas a serem enviadas. Basta marcar \"Sim\"."
     },
     {
      "tipo": "atencao",
      "texto": "Se algum evento for para a aba \"Inválidos\", consulte a correção na Central de Soluções."
     }
    ],
    "dicasCampo": [
     "Na primeira folha pelo Domínio o sistema envia as rubricas automaticamente: confirme com Sim.",
     "O eSocial aceita um evento por CPF por mês. Se já enviou pelo sistema anterior, trate a duplicidade antes de reenviar.",
     "Perto do dia 15 o portal costuma ficar instável. O botão Agente, no Painel de Pendências, mostra quando o portal está instável.",
     "O S-1299 costuma ir para \"Advertências\" mesmo com sucesso: confira a mensagem."
    ],
    "erros": [
     {
      "sintoma": "\"Classificação tributária divergente\"",
      "solucao": "A classificação no Domínio difere da do eSocial. Ajuste classificação e faseamento nos parâmetros e reenvie o S-1000."
     },
     {
      "sintoma": "\"Categoria não compatível\" para contribuinte",
      "solucao": "A categoria do cadastro difere da enviada ao eSocial. Ajuste a vigência do cadastro e reenvie."
     }
    ],
    "links": [
     {
      "titulo": "Central de Soluções — Folha",
      "url": "https://suporte.dominioatendimento.com/central/faces/central-solucoes-resultados.html?moduloSolucao=13&novaPesquisa=1&pagina=1"
     }
    ],
    "evidencia": {
     "topico": "Envio de eventos periódicos",
     "treinamentos": 660
    }
   },
   {
    "id": "fechamento",
    "ancora": "6º Passo",
    "titulo": "Fechamento (S-1299) e conferência",
    "paginas": [
     9
    ],
    "caminho": [
     "Relatórios",
     "eSocial",
     "Eventos periódicos"
    ],
    "objetivo": "Fechar a folha no eSocial e conferir os valores com o e-CAC.",
    "instrucoes": [
     "Depois de validar S-1200 e S-1210, volte em Eventos periódicos e envie o S-1299 – Fechamento.",
     "Confira os demonstrativos de INSS, FGTS e IRRF (Relatórios > eSocial).",
     "Em Processos > Apuração de tributos federais, clique em Apurar: os valores devem bater com o e-CAC."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Após o S-1299, a folha está fechada para emissão da guia."
     }
    ],
    "dicasCampo": [
     "No S-1299 é possível marcar \"Efetuar transmissão imediata da DCTFWeb\": o sistema fecha o eSocial e já transmite a DCTFWeb.",
     "A DARF só pode ser emitida depois da transmissão da DCTFWeb."
    ],
    "evidencia": {
     "topico": "Geração de DARF via DCTFWeb",
     "treinamentos": 330
    }
   }
  ]
 },
 {
  "id": "esocial-competencia",
  "titulo": "eSocial — eventos periódicos (competência)",
  "subtitulo": "Pagamento no último dia útil",
  "modulo": "folha",
  "resumo": "Envio mensal do S-1200, S-1210 e S-1299 para quem paga a folha no mesmo mês.",
  "apostila": {
   "fonte": "eSocial - Regime Competencia.pdf",
   "arquivo": "assets/apostilas/esocial-competencia.pdf",
   "versao": "V.2 – 12/2026"
  },
  "inicioBusca": 2,
  "aplicacao": {
   "regimeFolha": "competencia"
  },
  "passos": [
   {
    "id": "entenda",
    "ancora": "Entenda o regime de compet",
    "titulo": "Entenda o regime de competência",
    "paginas": [
     2,
     4
    ],
    "objetivo": "No regime de competência, o pagamento acontece no mesmo mês da folha: S-1200, S-1210 e S-1299 ficam na mesma competência.",
    "instrucoes": [
     "Acompanhe a história da Maria nas imagens: ela mostra como o eSocial recebe a folha de quem paga no último dia útil."
    ],
    "tabela": {
     "colunas": [
      "Evento",
      "O que representa"
     ],
     "linhas": [
      [
       "S-1200",
       "Quando trabalhou. É o holerite."
      ],
      [
       "S-1210",
       "Quando pagou. Aqui, no mesmo mês da folha."
      ],
      [
       "Mesma competência",
       "O perApur é igual nos dois eventos e há um único fechamento (S-1299)."
      ]
     ]
    },
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Prazo: até o dia 15 do mês seguinte. Exemplo: folha de janeiro, paga em 30/31 de janeiro, vai até 15/02."
     }
    ]
   },
   {
    "id": "envio",
    "ancora": "1º Passo",
    "titulo": "Enviar S-1200 e S-1210",
    "paginas": [
     5
    ],
    "caminho": [
     "Relatórios",
     "eSocial",
     "Eventos periódicos"
    ],
    "objetivo": "Enviar remuneração e pagamento da competência. A folha precisa estar calculada.",
    "instrucoes": [
     "Confirme que a folha do mês está calculada em Processos > Cálculo.",
     "Habilite S-1200 – Remuneração e S-1210 – Pagamentos e clique em Enviar Todos."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "No 1º envio o sistema mostra as rubricas a serem enviadas. Basta marcar \"Sim\"."
     }
    ],
    "dicasCampo": [
     "Na primeira folha pelo Domínio o sistema envia as rubricas automaticamente: confirme com Sim.",
     "O eSocial aceita um evento por CPF por mês. Se já enviou pelo sistema anterior, trate a duplicidade antes de reenviar.",
     "Perto do dia 15 o portal costuma ficar instável. O botão Agente, no Painel de Pendências, mostra quando o portal está instável.",
     "O S-1299 costuma ir para \"Advertências\" mesmo com sucesso: confira a mensagem."
    ],
    "erros": [
     {
      "sintoma": "\"Classificação tributária divergente\"",
      "solucao": "A classificação no Domínio difere da do eSocial. Ajuste classificação e faseamento nos parâmetros e reenvie o S-1000."
     },
     {
      "sintoma": "\"Categoria não compatível\" para contribuinte",
      "solucao": "A categoria do cadastro difere da enviada ao eSocial. Ajuste a vigência do cadastro e reenvie."
     }
    ],
    "evidencia": {
     "topico": "Envio de eventos periódicos",
     "treinamentos": 660
    }
   },
   {
    "id": "painel",
    "ancora": "2º Passo",
    "titulo": "Painel de Pendências",
    "paginas": [
     6
    ],
    "caminho": [
     "Botão Painel de Pendências"
    ],
    "objetivo": "Acompanhar até todos os eventos serem validados.",
    "instrucoes": [
     "Aguarde no Painel de Pendências até todos os eventos serem enviados.",
     "Status esperado: Gerando XML → Processando → Validados."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Se algum evento for para a aba \"Inválidos\", consulte a correção na Central de Soluções."
     }
    ],
    "links": [
     {
      "titulo": "Central de Soluções — Folha",
      "url": "https://suporte.dominioatendimento.com/central/faces/central-solucoes-resultados.html?moduloSolucao=13&novaPesquisa=1&pagina=1"
     }
    ]
   },
   {
    "id": "fechamento",
    "ancora": "3º Passo",
    "titulo": "Fechamento (S-1299)",
    "paginas": [
     7
    ],
    "caminho": [
     "Relatórios",
     "eSocial",
     "Eventos periódicos"
    ],
    "objetivo": "Fechar a folha no eSocial.",
    "instrucoes": [
     "Depois de validar S-1200 e S-1210, envie o S-1299 – Fechamento."
    ],
    "dicasCampo": [
     "Marque \"Efetuar transmissão imediata da DCTFWeb\" para o sistema já transmitir a DCTFWeb após o fechamento."
    ],
    "evidencia": {
     "topico": "Geração de DARF via DCTFWeb",
     "treinamentos": 330
    }
   },
   {
    "id": "conferencia",
    "ancora": "4º Passo",
    "titulo": "Relatórios de conferência",
    "paginas": [
     7
    ],
    "caminho": [
     "Relatórios",
     "eSocial"
    ],
    "objetivo": "Conferir INSS, FGTS, IRRF e a apuração de tributos federais.",
    "instrucoes": [
     "INSS: Relatórios > eSocial > Demonstrativo de INSS.",
     "FGTS: Relatórios > eSocial > Demonstrativo de FGTS.",
     "IRRF: Relatórios > eSocial > Demonstrativo de IRRF.",
     "Processos > Apuração de tributos federais: clique em Apurar. Os valores devem bater com o e-CAC."
    ],
    "erros": [
     {
      "sintoma": "Erro de internet ao gerar a DARF",
      "solucao": "O e-CAC pode estar congestionado. Tente mais tarde ou use a API Integra Contador, se habilitada."
     }
    ]
   },
   {
    "id": "lote",
    "ancora": "5º Passo",
    "titulo": "Envios em lote",
    "paginas": [
     8
    ],
    "caminho": [
     "Filas de processamento"
    ],
    "objetivo": "Processar cálculos, relatórios e envios do eSocial de várias empresas de uma vez.",
    "instrucoes": [
     "Crie filas de processamento para cálculos, emissão de relatórios e envios do eSocial."
    ]
   }
  ]
 },
 {
  "id": "simples-comercio",
  "titulo": "Simples Nacional — Comércio e Indústria",
  "subtitulo": "Fiscal: da configuração ao DAS",
  "modulo": "fiscal",
  "resumo": "Perfil, parâmetros, RBT12, valor da folha, importação de notas, apuração e DAS no módulo Fiscal.",
  "apostila": {
   "fonte": "Simples Nacional - Comercio e Industria.pdf",
   "arquivo": "assets/apostilas/simples-comercio.pdf",
   "versao": "Dezembro 2026"
  },
  "inicioBusca": 3,
  "aplicacao": {
   "regime": "simples",
   "atividade": "comercio"
  },
  "antesDeComecar": [
   "Usuário com acesso aos módulos Fiscal e Contábil.",
   "Data de abertura do CNPJ e data de início dos lançamentos no sistema.",
   "Código de acesso do PGDAS ou certificado digital (empresa ou contador com procuração).",
   "Receita bruta dos últimos 12 meses e valor da folha de salários.",
   "Arquivos XML das notas fiscais."
  ],
  "passos": [
   {
    "id": "perfil",
    "ancora": "1º Passo",
    "titulo": "Importação do perfil da empresa",
    "paginas": [
     4,
     6
    ],
    "caminho": [
     "Controle",
     "Empresas",
     "Importação"
    ],
    "objetivo": "Pré-configurar o Fiscal e o Contábil conforme o regime da empresa.",
    "instrucoes": [
     "Acesse a empresa no Fiscal ou no Contábil (ícone ou F8). Na mensagem, clique em OK e depois em Sim.",
     "Ou acesse Controle > Empresas e clique em Importação.",
     "Altere Importar dados para \"Conforme o cadastro de perfis de empresas\". No campo Perfil, pressione F2.",
     "Escolha Analítico, Sintético ou Mista. Matriz do Simples: perfil 1, 7 ou 14. Filial: perfil 2, 8 ou 15.",
     "Clique em Importar e, na mensagem seguinte, em Sim."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "O usuário precisa ter acesso aos módulos Fiscal e Contábil para evitar erros de importação."
     }
    ],
    "tabela": {
     "colunas": [
      "Tipo",
      "Plano de contas"
     ],
     "linhas": [
      [
       "Analítico",
       "Uma conta para cada fornecedor e cada cliente"
      ],
      [
       "Sintético",
       "Conta geral de fornecedores (10001) e de clientes (10000)"
      ],
      [
       "Mista",
       "Conta por fornecedor; clientes na conta geral (10000)"
      ]
     ]
    },
    "dicasCampo": [
     "Importe o perfil antes de gravar qualquer parâmetro ou lançamento.",
     "Nunca importe perfil de matriz em filial (nem o contrário)."
    ],
    "erros": [
     {
      "sintoma": "\"Empresa não possui parâmetros informados\"",
      "solucao": "O perfil não foi importado. Importe em Controle > Empresas > Importação."
     }
    ],
    "evidencia": {
     "topico": "Importação de perfil de empresa",
     "treinamentos": 888
    }
   },
   {
    "id": "parametros",
    "ancora": "2º Passo",
    "titulo": "Configuração dos parâmetros",
    "paginas": [
     6,
     10
    ],
    "caminho": [
     "Controle",
     "Parâmetros"
    ],
    "objetivo": "Revisar vigência, impostos, opções federais, Simples Nacional, datas e EFD-Reinf.",
    "instrucoes": [
     "Acesse Controle > Parâmetros. A vigência é criada com o mês de abertura do CNPJ; crie nova vigência só se a abertura for anterior a 2008.",
     "Guia Geral > Impostos: exclua os impostos que a empresa não usa (ex.: 2-IPI se não é indústria; 9-Subtri se não vende com ST).",
     "Geral > Federal > Opções > Geral: se houver retenções (26-INSS Retido, 25-CRF, 16-IRRF), marque \"Efetuar o cálculo de Tributos Federais conforme DCTFWeb\".",
     "Federal > Simples Nacional: informe o código de acesso do PGDAS, se houver. Pode deixar todos os anexos selecionados.",
     "Personaliza > Geral: Inicial = início dos lançamentos no sistema; Início efetivo das atividades = abertura do CNPJ.",
     "Com EFD-Reinf: Personaliza > Informativos Federais > SPED, marque Gera EFD-Reinf, ambiente Produção, pasta dos XMLs e o certificado (empresa ou contador).",
     "Clique em Gravar e confirme as mensagens."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Exemplo: lançamentos a partir de 01/2026 → ao criar Nova Vigência, informe 01/2025, para considerar a Receita Bruta Acumulada."
     }
    ],
    "dicasCampo": [
     "Nunca altere uma vigência que já tem apuração: crie uma Nova Vigência a partir da mudança.",
     "A data Inicial (Personaliza) precisa ser a mesma da Receita Bruta Acumulada. Datas diferentes apagam ou distorcem a RBT12.",
     "O Período Atual é atualizado pela apuração. Não altere manualmente.",
     "Quanto menos impostos habilitados, mais rápido é o processamento."
    ],
    "erros": [
     {
      "sintoma": "\"Opção Simples Nacional diferente do módulo Folha\"",
      "solucao": "Há divergência de ME/EPP entre os módulos. Ajuste em Controle > Parâmetros > Federal."
     },
     {
      "sintoma": "\"Período atual deve ser maior ou igual a 07/2007\"",
      "solucao": "A empresa é anterior ao Simples Nacional. Crie nova vigência com data a partir de 07/2007."
     },
     {
      "sintoma": "Sistema não grava e pede para marcar/desmarcar opções",
      "solucao": "Conflito entre vigências: desmarque DCTFWeb, grave e marque de novo."
     }
    ],
    "evidencia": {
     "topico": "Configuração de parâmetros fiscais empresa",
     "treinamentos": 794
    }
   },
   {
    "id": "rbt12",
    "ancora": "3º Passo",
    "titulo": "Receita Bruta Acumulada (RBT12)",
    "paginas": [
     10,
     12
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Receita Bruta Acumulada"
    ],
    "objetivo": "Informar o faturamento dos 12 meses anteriores ao início do cálculo, para a alíquota e a faixa saírem corretas.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Receita Bruta Acumulada.",
     "Informe a data de início do cálculo (o primeiro mês em que as notas serão importadas).",
     "Preencha os 12 meses: manualmente, pelo botão Importar do PGDAS ou por Importar dos Lançamentos (trocas de regime).",
     "Clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Se o valor do PGDAS não for importado, acesse Controle > Parâmetros, crie Nova Vigência para 01/2025, grave e importe de novo."
     }
    ],
    "dicasCampo": [
     "Acesse esta tela uma única vez por empresa, no primeiro mês. Depois o sistema alimenta sozinho com as notas importadas.",
     "A data de início aqui deve ser igual à de Controle > Parâmetros > Personaliza.",
     "Preencha o ano completo, mesmo vindo de outro sistema: isso permite gerar a DEFIS pelo Domínio no ano seguinte.",
     "Matriz e filiais: use a RBT12 individual de cada uma, nunca o extrato consolidado.",
     "Muitas empresas? A importação em lote por PDF do PGDAS é mais rápida que a consulta online uma a uma."
    ],
    "erros": [
     {
      "sintoma": "\"Violação de restrição PRIMARY KEY\"",
      "solucao": "A empresa já tinha RBT12 preenchida. Remova as linhas dessa empresa do arquivo e importe de novo; complete manualmente o que faltar."
     },
     {
      "sintoma": "RBT12 mostra só janeiro, e não os 12 meses",
      "solucao": "O Início Efetivo das Atividades está vazio em Parâmetros > Personaliza. Informe a data de abertura."
     },
     {
      "sintoma": "Valores apagados após alterar a vigência",
      "solucao": "Vigência e Personaliza ficaram com meses diferentes. Alinhe as duas datas."
     },
     {
      "sintoma": "Valor do DAS diferente do PGDAS",
      "solucao": "RBT12 incompleta ou data de início errada. Corrija em Parâmetros > Personaliza e reimporte a RBT12."
     }
    ],
    "perguntas": [
     {
      "p": "Preciso preencher todo mês?",
      "r": "Não. Apenas no primeiro mês; depois o sistema calcula com base nas notas."
     },
     {
      "p": "Posso importar de novo pelo certificado?",
      "r": "Não sobrescreve. Se já preencheu, não acesse mais a tela."
     }
    ],
    "links": [
     {
      "titulo": "Como preencher receita bruta dos últimos 12 meses do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=65"
     },
     {
      "titulo": "Como importar Receita Bruta Acumulada (RBT12) diretamente do PGDAS?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=9725"
     }
    ],
    "evidencia": {
     "topico": "Importação de receita bruta acumulada PGDAS",
     "treinamentos": 574
    }
   },
   {
    "id": "valor-folha",
    "ancora": "4º Passo",
    "titulo": "Valor da folha de salários",
    "paginas": [
     12,
     13
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Valor da folha"
    ],
    "objetivo": "Informar a folha do mês atual e dos 12 meses anteriores.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Valor da folha.",
     "Preencha o mês atual e os 12 anteriores (ou use Importar do PGDAS), marque Conferido e clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "Nos períodos 11/2026 e 12/2026, o PGDAS-D passou a exigir o valor da folha para todos os anexos, não apenas para o Fator R, incluindo o mês da transmissão. Confirme a regra vigente."
     }
    ],
    "dicasCampo": [
     "Informe o valor bruto da folha (sem descontar INSS).",
     "Se a empresa usa Fator R, o valor da folha define o anexo (III ou V) do mês."
    ],
    "links": [
     {
      "titulo": "Como importar Valor da Folha do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4439"
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "notas",
    "ancora": "5º Passo",
    "titulo": "Importação das notas fiscais (NF-e)",
    "paginas": [
     13,
     16
    ],
    "caminho": [
     "Utilitários",
     "Importação",
     "Importação Padrão",
     "NF-e Arquivo XML"
    ],
    "objetivo": "Importar as notas de entrada e saída (modelo 55) a partir dos arquivos XML.",
    "instrucoes": [
     "Acesse Utilitários > Importação > Importação Padrão e clique em NF-e Arquivo XML.",
     "No campo Caminho, clique em [...] e selecione a pasta dos arquivos.",
     "Clique em Importar e acompanhe as 7 etapas de progressão.",
     "Se houver advertências, acesse a aba Advertências, clique em Todos e depois em Gravar."
    ],
    "dicasCampo": [
     "O sistema lê XML, não PDF. Os arquivos podem estar em ZIP, mas sem subpastas.",
     "Importe as notas normais ANTES das canceladas; cada cancelamento é um XML separado.",
     "Advertências precisam ser marcadas (Todos) para gravar. Erros (vermelho) bloqueiam: corrija e importe de novo.",
     "No Domínio Web, a unidade C: do seu computador aparece como M: ou \"Client C\"."
    ],
    "erros": [
     {
      "sintoma": "\"Data inferior ao período inicial\"",
      "solucao": "A nota é anterior ao período inicial dos parâmetros. Ajuste a data inicial em Controle > Parâmetros ou não importe notas anteriores."
     },
     {
      "sintoma": "\"Não foi encontrada vigência para o produto\"",
      "solucao": "O produto foi cadastrado depois da data da nota. Ajuste a data de cadastro em Utilitários > Alterar Produtos e importe de novo."
     },
     {
      "sintoma": "\"CFOP inválido para fornecedor fora do estado\"",
      "solucao": "O fornecedor usou CFOP estadual em operação interestadual. Inclua a conversão de CFOP nas Configurações da importação."
     }
    ],
    "links": [
     {
      "titulo": "Como importar Notas Fiscais do Domínio?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=2095"
     }
    ],
    "evidencia": {
     "topico": "Importação de NF-e por XML",
     "treinamentos": 1690
    }
   },
   {
    "id": "conferencia",
    "ancora": "6º Passo",
    "titulo": "Relatórios de conferência",
    "paginas": [
     16
    ],
    "caminho": [
     "Relatórios",
     "Acompanhamentos"
    ],
    "objetivo": "Conferir os lançamentos importados antes de apurar.",
    "instrucoes": [
     "Resumo por Acumulador.",
     "Saídas.",
     "Notas Não Lançadas.",
     "Demonstrativo de Faturamento > Modelo Simples + CF-e ou Deskjet."
    ],
    "links": [
     {
      "titulo": "Como emitir relatório resumo por acumulador?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1866"
     },
     {
      "titulo": "Como emitir relatório de acompanhamento de Saídas?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1847"
     },
     {
      "titulo": "Como emitir relatório de notas e CF-e não lançadas?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1894"
     },
     {
      "titulo": "Como emitir Demonstrativo de Faturamento?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1404"
     }
    ]
   },
   {
    "id": "apuracao",
    "ancora": "7º Passo",
    "titulo": "Apuração dos impostos",
    "paginas": [
     16,
     18
    ],
    "caminho": [
     "Movimentos",
     "Apuração"
    ],
    "objetivo": "Calcular o Simples Nacional do período.",
    "instrucoes": [
     "Acesse Movimentos > Apuração.",
     "Informe a data inicial e final e clique em Processa período.",
     "Na mensagem final, clique em Sim."
    ],
    "dicasCampo": [
     "Diferença de centavos em relação ao PGDAS é arredondamento: aceite o valor da Receita Federal.",
     "Se o DAS não bate mas o faturamento sim, revise a RBT12: se o primeiro mês estiver errado, todos os outros erram.",
     "Produtos monofásicos são identificados pelo NCM, não pela descrição."
    ],
    "erros": [
     {
      "sintoma": "Anexo errado (III x V) em empresa com Fator R",
      "solucao": "O acumulador está sem a tabela \"Sujeita ao Fator R\". Crie nova vigência no acumulador, troque a tabela e marque a troca automática entre anexos."
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "relatorio",
    "ancora": "8º Passo",
    "titulo": "Relatório de apuração",
    "paginas": [
     18,
     21
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Simples Nacional"
    ],
    "objetivo": "Conferir a memória de cálculo do Simples Nacional.",
    "instrucoes": [
     "Localize o imposto Simples Nacional e clique no valor a recolher.",
     "Clique na calculadora, selecione as opções e clique em OK.",
     "No menu lateral, alterne entre Simples Nacional, Memória de cálculo e Anexo.",
     "Também disponível em Relatórios > Impostos > Simples Nacional."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Confira no relatório o anexo, a seção e a tabela aplicados à atividade."
     },
     {
      "tipo": "nota",
      "texto": "Para fechar relatórios e telas, use a tecla Esc."
     }
    ]
   },
   {
    "id": "das",
    "ancora": "9º Passo",
    "ancoraFim": "10º Passo",
    "titulo": "Emissão do DAS",
    "paginas": [
     21,
     22
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Emitir guia"
    ],
    "objetivo": "Gerar a guia do Simples Nacional direto pelo sistema.",
    "instrucoes": [
     "Na tela da apuração, clique em Emitir guia.",
     "Escolha a forma: Código de Acesso, Certificado da própria empresa ou Certificado por procuração.",
     "No quadro Emitir, selecione Guia.",
     "Clique em Outros Dados e depois em OK.",
     "Clique em OK para ser encaminhado ao Portal do PGDAS."
    ],
    "dicasCampo": [
     "Na primeira emissão de cada empresa, clique em Outros Dados e dê OK, mesmo sem preencher nada.",
     "O código de acesso costuma ser mais rápido que o certificado.",
     "Verificação em duas etapas no Gov.br impede a emissão automática.",
     "Retificar um mês obriga a retificar os seguintes (receita acumulada)."
    ],
    "erros": [
     {
      "sintoma": "\"Valor calculado pelo sistema diferente do PGDAS\"",
      "solucao": "Há notas em acumuladores sem o imposto 44 (Simples). Corrija os acumuladores e reprocesse a apuração."
     },
     {
      "sintoma": "\"Certificado expirado ou sem procuração\"",
      "solucao": "Selecione o certificado correto e confira se ele está no Gerenciador de Certificados."
     },
     {
      "sintoma": "Erro de conexão ou captcha bloqueado",
      "solucao": "Portal instável. Tente mais tarde, use o código de acesso ou o botão Limpar Cookies da tela do DAS."
     }
    ],
    "links": [
     {
      "titulo": "Como configurar Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=6054"
     },
     {
      "titulo": "Perguntas e Respostas Simples Nacional",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4458"
     }
    ],
    "evidencia": {
     "topico": "Emissão e transmissão de guia DAS",
     "treinamentos": 529
    }
   }
  ]
 },
 {
  "id": "simples-anexo-iii",
  "titulo": "Simples Nacional — Serviços Anexo III",
  "subtitulo": "Fiscal: da configuração ao DAS",
  "modulo": "fiscal",
  "resumo": "Perfil, parâmetros, RBT12, valor da folha, importação de notas, apuração e DAS no módulo Fiscal.",
  "apostila": {
   "fonte": "Simples Nacional - Servicos Prestados Anexo III.pdf",
   "arquivo": "assets/apostilas/simples-anexo-iii.pdf",
   "versao": "Dezembro 2026"
  },
  "inicioBusca": 3,
  "aplicacao": {
   "regime": "simples",
   "atividade": "anexo-iii"
  },
  "antesDeComecar": [
   "Usuário com acesso aos módulos Fiscal e Contábil.",
   "Data de abertura do CNPJ e data de início dos lançamentos no sistema.",
   "Código de acesso do PGDAS ou certificado digital (empresa ou contador com procuração).",
   "Receita bruta dos últimos 12 meses e valor da folha de salários.",
   "Arquivos XML das notas fiscais."
  ],
  "passos": [
   {
    "id": "perfil",
    "ancora": "1º Passo",
    "titulo": "Importação do perfil da empresa",
    "paginas": [
     4,
     6
    ],
    "caminho": [
     "Controle",
     "Empresas",
     "Importação"
    ],
    "objetivo": "Pré-configurar o Fiscal e o Contábil conforme o regime da empresa.",
    "instrucoes": [
     "Acesse a empresa no Fiscal ou no Contábil (ícone ou F8). Na mensagem, clique em OK e depois em Sim.",
     "Ou acesse Controle > Empresas e clique em Importação.",
     "Altere Importar dados para \"Conforme o cadastro de perfis de empresas\". No campo Perfil, pressione F2.",
     "Escolha Analítico, Sintético ou Mista. Matriz do Simples: perfil 1, 7 ou 14. Filial: perfil 2, 8 ou 15.",
     "Clique em Importar e, na mensagem seguinte, em Sim."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "O usuário precisa ter acesso aos módulos Fiscal e Contábil para evitar erros de importação."
     }
    ],
    "tabela": {
     "colunas": [
      "Tipo",
      "Plano de contas"
     ],
     "linhas": [
      [
       "Analítico",
       "Uma conta para cada fornecedor e cada cliente"
      ],
      [
       "Sintético",
       "Conta geral de fornecedores (10001) e de clientes (10000)"
      ],
      [
       "Mista",
       "Conta por fornecedor; clientes na conta geral (10000)"
      ]
     ]
    },
    "dicasCampo": [
     "Importe o perfil antes de gravar qualquer parâmetro ou lançamento.",
     "Nunca importe perfil de matriz em filial (nem o contrário)."
    ],
    "erros": [
     {
      "sintoma": "\"Empresa não possui parâmetros informados\"",
      "solucao": "O perfil não foi importado. Importe em Controle > Empresas > Importação."
     }
    ],
    "evidencia": {
     "topico": "Importação de perfil de empresa",
     "treinamentos": 888
    }
   },
   {
    "id": "parametros",
    "ancora": "2º Passo",
    "titulo": "Configuração dos parâmetros",
    "paginas": [
     6,
     10
    ],
    "caminho": [
     "Controle",
     "Parâmetros"
    ],
    "objetivo": "Revisar vigência, impostos, opções federais, Simples Nacional, datas e EFD-Reinf.",
    "instrucoes": [
     "Acesse Controle > Parâmetros. A vigência é criada com o mês de abertura do CNPJ; crie nova vigência só se a abertura for anterior a 2008.",
     "Guia Geral > Impostos: exclua os impostos que a empresa não usa (ex.: 2-IPI se não é indústria; 9-Subtri se não vende com ST).",
     "Geral > Federal > Opções > Geral: se houver retenções (26-INSS Retido, 25-CRF, 16-IRRF), marque \"Efetuar o cálculo de Tributos Federais conforme DCTFWeb\".",
     "Federal > Simples Nacional: informe o código de acesso do PGDAS, se houver. Pode deixar todos os anexos selecionados.",
     "Personaliza > Geral: Inicial = início dos lançamentos no sistema; Início efetivo das atividades = abertura do CNPJ.",
     "Com EFD-Reinf: Personaliza > Informativos Federais > SPED, marque Gera EFD-Reinf, ambiente Produção, pasta dos XMLs e o certificado (empresa ou contador).",
     "Clique em Gravar e confirme as mensagens."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Exemplo: lançamentos a partir de 01/2026 → ao criar Nova Vigência, informe 01/2025, para considerar a Receita Bruta Acumulada."
     }
    ],
    "dicasCampo": [
     "Nunca altere uma vigência que já tem apuração: crie uma Nova Vigência a partir da mudança.",
     "A data Inicial (Personaliza) precisa ser a mesma da Receita Bruta Acumulada. Datas diferentes apagam ou distorcem a RBT12.",
     "O Período Atual é atualizado pela apuração. Não altere manualmente.",
     "Quanto menos impostos habilitados, mais rápido é o processamento."
    ],
    "erros": [
     {
      "sintoma": "\"Opção Simples Nacional diferente do módulo Folha\"",
      "solucao": "Há divergência de ME/EPP entre os módulos. Ajuste em Controle > Parâmetros > Federal."
     },
     {
      "sintoma": "\"Período atual deve ser maior ou igual a 07/2007\"",
      "solucao": "A empresa é anterior ao Simples Nacional. Crie nova vigência com data a partir de 07/2007."
     },
     {
      "sintoma": "Sistema não grava e pede para marcar/desmarcar opções",
      "solucao": "Conflito entre vigências: desmarque DCTFWeb, grave e marque de novo."
     }
    ],
    "evidencia": {
     "topico": "Configuração de parâmetros fiscais empresa",
     "treinamentos": 794
    }
   },
   {
    "id": "rbt12",
    "ancora": "3º Passo",
    "titulo": "Receita Bruta Acumulada (RBT12)",
    "paginas": [
     10,
     12
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Receita Bruta Acumulada"
    ],
    "objetivo": "Informar o faturamento dos 12 meses anteriores ao início do cálculo, para a alíquota e a faixa saírem corretas.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Receita Bruta Acumulada.",
     "Informe a data de início do cálculo (o primeiro mês em que as notas serão importadas).",
     "Preencha os 12 meses: manualmente, pelo botão Importar do PGDAS ou por Importar dos Lançamentos (trocas de regime).",
     "Clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Se o valor do PGDAS não for importado, acesse Controle > Parâmetros, crie Nova Vigência para 01/2025, grave e importe de novo."
     }
    ],
    "dicasCampo": [
     "Acesse esta tela uma única vez por empresa, no primeiro mês. Depois o sistema alimenta sozinho com as notas importadas.",
     "A data de início aqui deve ser igual à de Controle > Parâmetros > Personaliza.",
     "Preencha o ano completo, mesmo vindo de outro sistema: isso permite gerar a DEFIS pelo Domínio no ano seguinte.",
     "Matriz e filiais: use a RBT12 individual de cada uma, nunca o extrato consolidado.",
     "Muitas empresas? A importação em lote por PDF do PGDAS é mais rápida que a consulta online uma a uma."
    ],
    "erros": [
     {
      "sintoma": "\"Violação de restrição PRIMARY KEY\"",
      "solucao": "A empresa já tinha RBT12 preenchida. Remova as linhas dessa empresa do arquivo e importe de novo; complete manualmente o que faltar."
     },
     {
      "sintoma": "RBT12 mostra só janeiro, e não os 12 meses",
      "solucao": "O Início Efetivo das Atividades está vazio em Parâmetros > Personaliza. Informe a data de abertura."
     },
     {
      "sintoma": "Valores apagados após alterar a vigência",
      "solucao": "Vigência e Personaliza ficaram com meses diferentes. Alinhe as duas datas."
     },
     {
      "sintoma": "Valor do DAS diferente do PGDAS",
      "solucao": "RBT12 incompleta ou data de início errada. Corrija em Parâmetros > Personaliza e reimporte a RBT12."
     }
    ],
    "perguntas": [
     {
      "p": "Preciso preencher todo mês?",
      "r": "Não. Apenas no primeiro mês; depois o sistema calcula com base nas notas."
     },
     {
      "p": "Posso importar de novo pelo certificado?",
      "r": "Não sobrescreve. Se já preencheu, não acesse mais a tela."
     }
    ],
    "links": [
     {
      "titulo": "Como preencher receita bruta dos últimos 12 meses do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=65"
     },
     {
      "titulo": "Como importar Receita Bruta Acumulada (RBT12) diretamente do PGDAS?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=9725"
     }
    ],
    "evidencia": {
     "topico": "Importação de receita bruta acumulada PGDAS",
     "treinamentos": 574
    }
   },
   {
    "id": "valor-folha",
    "ancora": "4º Passo",
    "titulo": "Valor da folha de salários",
    "paginas": [
     12,
     13
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Valor da folha"
    ],
    "objetivo": "Informar a folha do mês atual e dos 12 meses anteriores.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Valor da folha.",
     "Preencha o mês atual e os 12 anteriores (ou use Importar do PGDAS), marque Conferido e clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "Nos períodos 11/2026 e 12/2026, o PGDAS-D passou a exigir o valor da folha para todos os anexos, não apenas para o Fator R, incluindo o mês da transmissão. Confirme a regra vigente."
     }
    ],
    "dicasCampo": [
     "Informe o valor bruto da folha (sem descontar INSS).",
     "Se a empresa usa Fator R, o valor da folha define o anexo (III ou V) do mês."
    ],
    "links": [
     {
      "titulo": "Como importar Valor da Folha do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4439"
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "notas",
    "ancora": "5º Passo",
    "titulo": "Importação das notas de serviço (NFS-e)",
    "paginas": [
     13,
     17
    ],
    "caminho": [
     "Utilitários",
     "Importação",
     "Importação Padrão",
     "NFS-e Arquivo XML"
    ],
    "objetivo": "Importar as notas de serviço. O leiaute depende do município: ABRASF, Padrão Nacional ou outros.",
    "instrucoes": [
     "Acesse Utilitários > Importação > Importação Padrão e clique em NFS-e Arquivo XML – Abrasf.",
     "Clique em Configurações > aba Serviços > Acumuladores. O sistema tem um acumulador para cada anexo. Anexo III: 6551, 6552, 6553 e 6560.",
     "Confira as configurações do anexo e clique em Gravar.",
     "Volte à importação, selecione a pasta no campo Caminho e clique em Importar.",
     "Se houver advertências, acesse a aba Advertências, clique em Todos e depois em Gravar.",
     "Se aparecer só uma crítica de Estrutura dizendo que o arquivo não é Abrasf, use NFS-e Arquivo XML – Padrão Nacional (é possível Replicar a configuração Abrasf)."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Se não conseguir importar com esses procedimentos, entre em contato com o Suporte Domínio."
     }
    ],
    "dicasCampo": [
     "Código de serviço novo (LC 116 com 6 dígitos) precisa ser incluído no acumulador da configuração de importação.",
     "Importe as canceladas separadamente, depois das ativas.",
     "Importar o mesmo XML por dois caminhos (prefeitura e Busca NF-e) pode duplicar notas."
    ],
    "erros": [
     {
      "sintoma": "\"Não foi encontrada relação do acumulador para a natureza da operação\"",
      "solucao": "O código de serviço (6 dígitos) não está no acumulador. Inclua em Configuração da importação > Acumuladores > Item de serviço."
     },
     {
      "sintoma": "Notas caem no acumulador \"a verificar\"",
      "solucao": "Há CFOP ou serviço sem acumulador configurado. Gere o relatório filtrado e reclassifique."
     }
    ],
    "links": [
     {
      "titulo": "Como configurar importação NFS-e Padrão Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=10162"
     },
     {
      "titulo": "Qual tipo de importação NFS-e do meu município?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4833"
     },
     {
      "titulo": "Como preencher a guia 'Argumentos'?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4867"
     }
    ],
    "evidencia": {
     "topico": "Importação de NFS-e",
     "treinamentos": 175
    }
   },
   {
    "id": "conferencia",
    "ancora": "6º Passo",
    "titulo": "Relatórios de conferência",
    "paginas": [
     17
    ],
    "caminho": [
     "Relatórios",
     "Acompanhamentos"
    ],
    "objetivo": "Conferir os lançamentos importados antes de apurar.",
    "instrucoes": [
     "Resumo por Acumulador.",
     "Saídas / Serviços.",
     "Notas Não Lançadas.",
     "Demonstrativo de Faturamento > Modelo Simples + CF-e ou Deskjet."
    ],
    "links": [
     {
      "titulo": "Como emitir relatório resumo por acumulador?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1866"
     },
     {
      "titulo": "Como emitir relatório de acompanhamento de Serviços?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=71"
     },
     {
      "titulo": "Como emitir relatório de notas e CF-e não lançadas?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1894"
     },
     {
      "titulo": "Como emitir Demonstrativo de Faturamento?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1404"
     }
    ]
   },
   {
    "id": "apuracao",
    "ancora": "7º Passo",
    "titulo": "Apuração dos impostos",
    "paginas": [
     18,
     19
    ],
    "caminho": [
     "Movimentos",
     "Apuração"
    ],
    "objetivo": "Calcular o Simples Nacional do período.",
    "instrucoes": [
     "Acesse Movimentos > Apuração.",
     "Informe a data inicial e final e clique em Processa período.",
     "Na mensagem final, clique em Sim."
    ],
    "dicasCampo": [
     "Diferença de centavos em relação ao PGDAS é arredondamento: aceite o valor da Receita Federal.",
     "Se o DAS não bate mas o faturamento sim, revise a RBT12: se o primeiro mês estiver errado, todos os outros erram.",
     "Produtos monofásicos são identificados pelo NCM, não pela descrição."
    ],
    "erros": [
     {
      "sintoma": "Anexo errado (III x V) em empresa com Fator R",
      "solucao": "O acumulador está sem a tabela \"Sujeita ao Fator R\". Crie nova vigência no acumulador, troque a tabela e marque a troca automática entre anexos."
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "relatorio",
    "ancora": "8º Passo",
    "titulo": "Relatório de apuração",
    "paginas": [
     19,
     21
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Simples Nacional"
    ],
    "objetivo": "Conferir a memória de cálculo do Simples Nacional.",
    "instrucoes": [
     "Localize o imposto Simples Nacional e clique no valor a recolher.",
     "Clique na calculadora, selecione as opções e clique em OK.",
     "No menu lateral, alterne entre Simples Nacional, Memória de cálculo e Anexo.",
     "Também disponível em Relatórios > Impostos > Simples Nacional."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Confira no relatório o anexo, a seção e a tabela aplicados à atividade."
     },
     {
      "tipo": "nota",
      "texto": "Para fechar relatórios e telas, use a tecla Esc."
     }
    ]
   },
   {
    "id": "das",
    "ancora": "9º Passo",
    "ancoraFim": "10º Passo",
    "titulo": "Emissão do DAS",
    "paginas": [
     22,
     23
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Emitir guia"
    ],
    "objetivo": "Gerar a guia do Simples Nacional direto pelo sistema.",
    "instrucoes": [
     "Na tela da apuração, clique em Emitir guia.",
     "Escolha a forma: Código de Acesso, Certificado da própria empresa ou Certificado por procuração.",
     "No quadro Emitir, selecione Guia.",
     "Clique em Outros Dados e depois em OK.",
     "Clique em OK para ser encaminhado ao Portal do PGDAS."
    ],
    "dicasCampo": [
     "Na primeira emissão de cada empresa, clique em Outros Dados e dê OK, mesmo sem preencher nada.",
     "O código de acesso costuma ser mais rápido que o certificado.",
     "Verificação em duas etapas no Gov.br impede a emissão automática.",
     "Retificar um mês obriga a retificar os seguintes (receita acumulada)."
    ],
    "erros": [
     {
      "sintoma": "\"Valor calculado pelo sistema diferente do PGDAS\"",
      "solucao": "Há notas em acumuladores sem o imposto 44 (Simples). Corrija os acumuladores e reprocesse a apuração."
     },
     {
      "sintoma": "\"Certificado expirado ou sem procuração\"",
      "solucao": "Selecione o certificado correto e confira se ele está no Gerenciador de Certificados."
     },
     {
      "sintoma": "Erro de conexão ou captcha bloqueado",
      "solucao": "Portal instável. Tente mais tarde, use o código de acesso ou o botão Limpar Cookies da tela do DAS."
     }
    ],
    "links": [
     {
      "titulo": "Como configurar Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=6054"
     },
     {
      "titulo": "Perguntas e Respostas Simples Nacional",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4458"
     }
    ],
    "evidencia": {
     "topico": "Emissão e transmissão de guia DAS",
     "treinamentos": 529
    }
   }
  ]
 },
 {
  "id": "simples-anexo-iv",
  "titulo": "Simples Nacional — Serviços Anexo IV",
  "subtitulo": "Fiscal: da configuração ao DAS",
  "modulo": "fiscal",
  "resumo": "Perfil, parâmetros, RBT12, valor da folha, importação de notas, apuração e DAS no módulo Fiscal.",
  "apostila": {
   "fonte": "Simples Nacional - Servicos Prestados Anexo IV.pdf",
   "arquivo": "assets/apostilas/simples-anexo-iv.pdf",
   "versao": "Dezembro 2026"
  },
  "inicioBusca": 3,
  "aplicacao": {
   "regime": "simples",
   "atividade": "anexo-iv"
  },
  "antesDeComecar": [
   "Usuário com acesso aos módulos Fiscal e Contábil.",
   "Data de abertura do CNPJ e data de início dos lançamentos no sistema.",
   "Código de acesso do PGDAS ou certificado digital (empresa ou contador com procuração).",
   "Receita bruta dos últimos 12 meses e valor da folha de salários.",
   "Arquivos XML das notas fiscais."
  ],
  "passos": [
   {
    "id": "perfil",
    "ancora": "1º Passo",
    "titulo": "Importação do perfil da empresa",
    "paginas": [
     4,
     6
    ],
    "caminho": [
     "Controle",
     "Empresas",
     "Importação"
    ],
    "objetivo": "Pré-configurar o Fiscal e o Contábil conforme o regime da empresa.",
    "instrucoes": [
     "Acesse a empresa no Fiscal ou no Contábil (ícone ou F8). Na mensagem, clique em OK e depois em Sim.",
     "Ou acesse Controle > Empresas e clique em Importação.",
     "Altere Importar dados para \"Conforme o cadastro de perfis de empresas\". No campo Perfil, pressione F2.",
     "Escolha Analítico, Sintético ou Mista. Matriz do Simples: perfil 1, 7 ou 14. Filial: perfil 2, 8 ou 15.",
     "Clique em Importar e, na mensagem seguinte, em Sim."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "O usuário precisa ter acesso aos módulos Fiscal e Contábil para evitar erros de importação."
     }
    ],
    "tabela": {
     "colunas": [
      "Tipo",
      "Plano de contas"
     ],
     "linhas": [
      [
       "Analítico",
       "Uma conta para cada fornecedor e cada cliente"
      ],
      [
       "Sintético",
       "Conta geral de fornecedores (10001) e de clientes (10000)"
      ],
      [
       "Mista",
       "Conta por fornecedor; clientes na conta geral (10000)"
      ]
     ]
    },
    "dicasCampo": [
     "Importe o perfil antes de gravar qualquer parâmetro ou lançamento.",
     "Nunca importe perfil de matriz em filial (nem o contrário)."
    ],
    "erros": [
     {
      "sintoma": "\"Empresa não possui parâmetros informados\"",
      "solucao": "O perfil não foi importado. Importe em Controle > Empresas > Importação."
     }
    ],
    "evidencia": {
     "topico": "Importação de perfil de empresa",
     "treinamentos": 888
    }
   },
   {
    "id": "parametros",
    "ancora": "2º Passo",
    "titulo": "Configuração dos parâmetros",
    "paginas": [
     6,
     10
    ],
    "caminho": [
     "Controle",
     "Parâmetros"
    ],
    "objetivo": "Revisar vigência, impostos, opções federais, Simples Nacional, datas e EFD-Reinf.",
    "instrucoes": [
     "Acesse Controle > Parâmetros. A vigência é criada com o mês de abertura do CNPJ; crie nova vigência só se a abertura for anterior a 2008.",
     "Guia Geral > Impostos: exclua os impostos que a empresa não usa (ex.: 2-IPI se não é indústria; 9-Subtri se não vende com ST).",
     "Geral > Federal > Opções > Geral: se houver retenções (26-INSS Retido, 25-CRF, 16-IRRF), marque \"Efetuar o cálculo de Tributos Federais conforme DCTFWeb\".",
     "Federal > Simples Nacional: informe o código de acesso do PGDAS, se houver. Pode deixar todos os anexos selecionados.",
     "Personaliza > Geral: Inicial = início dos lançamentos no sistema; Início efetivo das atividades = abertura do CNPJ.",
     "Com EFD-Reinf: Personaliza > Informativos Federais > SPED, marque Gera EFD-Reinf, ambiente Produção, pasta dos XMLs e o certificado (empresa ou contador).",
     "Clique em Gravar e confirme as mensagens."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Exemplo: lançamentos a partir de 01/2026 → ao criar Nova Vigência, informe 01/2025, para considerar a Receita Bruta Acumulada."
     }
    ],
    "dicasCampo": [
     "Nunca altere uma vigência que já tem apuração: crie uma Nova Vigência a partir da mudança.",
     "A data Inicial (Personaliza) precisa ser a mesma da Receita Bruta Acumulada. Datas diferentes apagam ou distorcem a RBT12.",
     "O Período Atual é atualizado pela apuração. Não altere manualmente.",
     "Quanto menos impostos habilitados, mais rápido é o processamento."
    ],
    "erros": [
     {
      "sintoma": "\"Opção Simples Nacional diferente do módulo Folha\"",
      "solucao": "Há divergência de ME/EPP entre os módulos. Ajuste em Controle > Parâmetros > Federal."
     },
     {
      "sintoma": "\"Período atual deve ser maior ou igual a 07/2007\"",
      "solucao": "A empresa é anterior ao Simples Nacional. Crie nova vigência com data a partir de 07/2007."
     },
     {
      "sintoma": "Sistema não grava e pede para marcar/desmarcar opções",
      "solucao": "Conflito entre vigências: desmarque DCTFWeb, grave e marque de novo."
     }
    ],
    "evidencia": {
     "topico": "Configuração de parâmetros fiscais empresa",
     "treinamentos": 794
    }
   },
   {
    "id": "rbt12",
    "ancora": "3º Passo",
    "titulo": "Receita Bruta Acumulada (RBT12)",
    "paginas": [
     10,
     12
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Receita Bruta Acumulada"
    ],
    "objetivo": "Informar o faturamento dos 12 meses anteriores ao início do cálculo, para a alíquota e a faixa saírem corretas.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Receita Bruta Acumulada.",
     "Informe a data de início do cálculo (o primeiro mês em que as notas serão importadas).",
     "Preencha os 12 meses: manualmente, pelo botão Importar do PGDAS ou por Importar dos Lançamentos (trocas de regime).",
     "Clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Se o valor do PGDAS não for importado, acesse Controle > Parâmetros, crie Nova Vigência para 01/2025, grave e importe de novo."
     }
    ],
    "dicasCampo": [
     "Acesse esta tela uma única vez por empresa, no primeiro mês. Depois o sistema alimenta sozinho com as notas importadas.",
     "A data de início aqui deve ser igual à de Controle > Parâmetros > Personaliza.",
     "Preencha o ano completo, mesmo vindo de outro sistema: isso permite gerar a DEFIS pelo Domínio no ano seguinte.",
     "Matriz e filiais: use a RBT12 individual de cada uma, nunca o extrato consolidado.",
     "Muitas empresas? A importação em lote por PDF do PGDAS é mais rápida que a consulta online uma a uma."
    ],
    "erros": [
     {
      "sintoma": "\"Violação de restrição PRIMARY KEY\"",
      "solucao": "A empresa já tinha RBT12 preenchida. Remova as linhas dessa empresa do arquivo e importe de novo; complete manualmente o que faltar."
     },
     {
      "sintoma": "RBT12 mostra só janeiro, e não os 12 meses",
      "solucao": "O Início Efetivo das Atividades está vazio em Parâmetros > Personaliza. Informe a data de abertura."
     },
     {
      "sintoma": "Valores apagados após alterar a vigência",
      "solucao": "Vigência e Personaliza ficaram com meses diferentes. Alinhe as duas datas."
     },
     {
      "sintoma": "Valor do DAS diferente do PGDAS",
      "solucao": "RBT12 incompleta ou data de início errada. Corrija em Parâmetros > Personaliza e reimporte a RBT12."
     }
    ],
    "perguntas": [
     {
      "p": "Preciso preencher todo mês?",
      "r": "Não. Apenas no primeiro mês; depois o sistema calcula com base nas notas."
     },
     {
      "p": "Posso importar de novo pelo certificado?",
      "r": "Não sobrescreve. Se já preencheu, não acesse mais a tela."
     }
    ],
    "links": [
     {
      "titulo": "Como preencher receita bruta dos últimos 12 meses do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=65"
     },
     {
      "titulo": "Como importar Receita Bruta Acumulada (RBT12) diretamente do PGDAS?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=9725"
     }
    ],
    "evidencia": {
     "topico": "Importação de receita bruta acumulada PGDAS",
     "treinamentos": 574
    }
   },
   {
    "id": "valor-folha",
    "ancora": "4º Passo",
    "titulo": "Valor da folha de salários",
    "paginas": [
     12,
     13
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Valor da folha"
    ],
    "objetivo": "Informar a folha do mês atual e dos 12 meses anteriores.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Valor da folha.",
     "Preencha o mês atual e os 12 anteriores (ou use Importar do PGDAS), marque Conferido e clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "Nos períodos 11/2026 e 12/2026, o PGDAS-D passou a exigir o valor da folha para todos os anexos, não apenas para o Fator R, incluindo o mês da transmissão. Confirme a regra vigente."
     }
    ],
    "dicasCampo": [
     "Informe o valor bruto da folha (sem descontar INSS).",
     "Se a empresa usa Fator R, o valor da folha define o anexo (III ou V) do mês.",
     "No Anexo IV, a CPP não está incluída no DAS: confira a parametrização específica na Folha."
    ],
    "links": [
     {
      "titulo": "Como importar Valor da Folha do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4439"
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "notas",
    "ancora": "5º Passo",
    "titulo": "Importação das notas de serviço (NFS-e)",
    "paginas": [
     13,
     18
    ],
    "caminho": [
     "Utilitários",
     "Importação",
     "Importação Padrão",
     "NFS-e Arquivo XML"
    ],
    "objetivo": "Importar as notas de serviço. O leiaute depende do município: ABRASF, Padrão Nacional ou outros.",
    "instrucoes": [
     "Acesse Utilitários > Importação > Importação Padrão e clique em NFS-e Arquivo XML – Abrasf.",
     "Clique em Configurações > aba Serviços > Acumuladores. O sistema tem um acumulador para cada anexo. Anexo IV: 6554, 6555 e 6556.",
     "Confira as configurações do anexo e clique em Gravar.",
     "Volte à importação, selecione a pasta no campo Caminho e clique em Importar.",
     "Se houver advertências, acesse a aba Advertências, clique em Todos e depois em Gravar.",
     "Se aparecer só uma crítica de Estrutura dizendo que o arquivo não é Abrasf, use NFS-e Arquivo XML – Padrão Nacional (é possível Replicar a configuração Abrasf)."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Se não conseguir importar com esses procedimentos, entre em contato com o Suporte Domínio."
     }
    ],
    "dicasCampo": [
     "Código de serviço novo (LC 116 com 6 dígitos) precisa ser incluído no acumulador da configuração de importação.",
     "Importe as canceladas separadamente, depois das ativas.",
     "Importar o mesmo XML por dois caminhos (prefeitura e Busca NF-e) pode duplicar notas."
    ],
    "erros": [
     {
      "sintoma": "\"Não foi encontrada relação do acumulador para a natureza da operação\"",
      "solucao": "O código de serviço (6 dígitos) não está no acumulador. Inclua em Configuração da importação > Acumuladores > Item de serviço."
     },
     {
      "sintoma": "Notas caem no acumulador \"a verificar\"",
      "solucao": "Há CFOP ou serviço sem acumulador configurado. Gere o relatório filtrado e reclassifique."
     }
    ],
    "links": [
     {
      "titulo": "Como configurar importação NFS-e Padrão Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=10162"
     },
     {
      "titulo": "Qual tipo de importação NFS-e do meu município?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4833"
     },
     {
      "titulo": "Como preencher a guia 'Argumentos'?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4867"
     }
    ],
    "evidencia": {
     "topico": "Importação de NFS-e",
     "treinamentos": 175
    }
   },
   {
    "id": "conferencia",
    "ancora": "6º Passo",
    "titulo": "Relatórios de conferência",
    "paginas": [
     18
    ],
    "caminho": [
     "Relatórios",
     "Acompanhamentos"
    ],
    "objetivo": "Conferir os lançamentos importados antes de apurar.",
    "instrucoes": [
     "Resumo por Acumulador.",
     "Saídas / Serviços.",
     "Notas Não Lançadas.",
     "Demonstrativo de Faturamento > Modelo Simples + CF-e ou Deskjet."
    ],
    "links": [
     {
      "titulo": "Como emitir relatório resumo por acumulador?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1866"
     },
     {
      "titulo": "Como emitir relatório de acompanhamento de Serviços?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=71"
     },
     {
      "titulo": "Como emitir relatório de notas e CF-e não lançadas?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1894"
     },
     {
      "titulo": "Como emitir Demonstrativo de Faturamento?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1404"
     }
    ]
   },
   {
    "id": "apuracao",
    "ancora": "7º Passo",
    "titulo": "Apuração dos impostos",
    "paginas": [
     18,
     19
    ],
    "caminho": [
     "Movimentos",
     "Apuração"
    ],
    "objetivo": "Calcular o Simples Nacional do período.",
    "instrucoes": [
     "Acesse Movimentos > Apuração.",
     "Informe a data inicial e final e clique em Processa período.",
     "Na mensagem final, clique em Sim."
    ],
    "dicasCampo": [
     "Diferença de centavos em relação ao PGDAS é arredondamento: aceite o valor da Receita Federal.",
     "Se o DAS não bate mas o faturamento sim, revise a RBT12: se o primeiro mês estiver errado, todos os outros erram.",
     "Produtos monofásicos são identificados pelo NCM, não pela descrição."
    ],
    "erros": [
     {
      "sintoma": "Anexo errado (III x V) em empresa com Fator R",
      "solucao": "O acumulador está sem a tabela \"Sujeita ao Fator R\". Crie nova vigência no acumulador, troque a tabela e marque a troca automática entre anexos."
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "relatorio",
    "ancora": "8º Passo",
    "titulo": "Relatório de apuração",
    "paginas": [
     20,
     22
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Simples Nacional"
    ],
    "objetivo": "Conferir a memória de cálculo do Simples Nacional.",
    "instrucoes": [
     "Localize o imposto Simples Nacional e clique no valor a recolher.",
     "Clique na calculadora, selecione as opções e clique em OK.",
     "No menu lateral, alterne entre Simples Nacional, Memória de cálculo e Anexo.",
     "Também disponível em Relatórios > Impostos > Simples Nacional."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Confira no relatório o anexo, a seção e a tabela aplicados à atividade."
     },
     {
      "tipo": "nota",
      "texto": "Para fechar relatórios e telas, use a tecla Esc."
     }
    ]
   },
   {
    "id": "das",
    "ancora": "9º Passo",
    "ancoraFim": "10º Passo",
    "titulo": "Emissão do DAS",
    "paginas": [
     23,
     24
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Emitir guia"
    ],
    "objetivo": "Gerar a guia do Simples Nacional direto pelo sistema.",
    "instrucoes": [
     "Na tela da apuração, clique em Emitir guia.",
     "Escolha a forma: Código de Acesso, Certificado da própria empresa ou Certificado por procuração.",
     "No quadro Emitir, selecione Guia.",
     "Clique em Outros Dados e depois em OK.",
     "Clique em OK para ser encaminhado ao Portal do PGDAS."
    ],
    "dicasCampo": [
     "Na primeira emissão de cada empresa, clique em Outros Dados e dê OK, mesmo sem preencher nada.",
     "O código de acesso costuma ser mais rápido que o certificado.",
     "Verificação em duas etapas no Gov.br impede a emissão automática.",
     "Retificar um mês obriga a retificar os seguintes (receita acumulada)."
    ],
    "erros": [
     {
      "sintoma": "\"Valor calculado pelo sistema diferente do PGDAS\"",
      "solucao": "Há notas em acumuladores sem o imposto 44 (Simples). Corrija os acumuladores e reprocesse a apuração."
     },
     {
      "sintoma": "\"Certificado expirado ou sem procuração\"",
      "solucao": "Selecione o certificado correto e confira se ele está no Gerenciador de Certificados."
     },
     {
      "sintoma": "Erro de conexão ou captcha bloqueado",
      "solucao": "Portal instável. Tente mais tarde, use o código de acesso ou o botão Limpar Cookies da tela do DAS."
     }
    ],
    "links": [
     {
      "titulo": "Como configurar Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=6054"
     },
     {
      "titulo": "Perguntas e Respostas Simples Nacional",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4458"
     }
    ],
    "evidencia": {
     "topico": "Emissão e transmissão de guia DAS",
     "treinamentos": 529
    }
   }
  ]
 },
 {
  "id": "simples-fator-r",
  "titulo": "Simples Nacional — Serviços com Fator R",
  "subtitulo": "Fiscal: da configuração ao DAS",
  "modulo": "fiscal",
  "resumo": "Perfil, parâmetros, RBT12, valor da folha, importação de notas, apuração e DAS no módulo Fiscal.",
  "apostila": {
   "fonte": "Simples Nacional - Servicos Fator R.pdf",
   "arquivo": "assets/apostilas/simples-fator-r.pdf",
   "versao": "Dezembro 2026"
  },
  "inicioBusca": 3,
  "aplicacao": {
   "regime": "simples",
   "atividade": "fator-r"
  },
  "antesDeComecar": [
   "Usuário com acesso aos módulos Fiscal e Contábil.",
   "Data de abertura do CNPJ e data de início dos lançamentos no sistema.",
   "Código de acesso do PGDAS ou certificado digital (empresa ou contador com procuração).",
   "Receita bruta dos últimos 12 meses e valor da folha de salários.",
   "Arquivos XML das notas fiscais."
  ],
  "passos": [
   {
    "id": "perfil",
    "ancora": "1º Passo",
    "titulo": "Importação do perfil da empresa",
    "paginas": [
     4,
     6
    ],
    "caminho": [
     "Controle",
     "Empresas",
     "Importação"
    ],
    "objetivo": "Pré-configurar o Fiscal e o Contábil conforme o regime da empresa.",
    "instrucoes": [
     "Acesse a empresa no Fiscal ou no Contábil (ícone ou F8). Na mensagem, clique em OK e depois em Sim.",
     "Ou acesse Controle > Empresas e clique em Importação.",
     "Altere Importar dados para \"Conforme o cadastro de perfis de empresas\". No campo Perfil, pressione F2.",
     "Escolha Analítico, Sintético ou Mista. Matriz do Simples: perfil 1, 7 ou 14. Filial: perfil 2, 8 ou 15.",
     "Clique em Importar e, na mensagem seguinte, em Sim."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "O usuário precisa ter acesso aos módulos Fiscal e Contábil para evitar erros de importação."
     }
    ],
    "tabela": {
     "colunas": [
      "Tipo",
      "Plano de contas"
     ],
     "linhas": [
      [
       "Analítico",
       "Uma conta para cada fornecedor e cada cliente"
      ],
      [
       "Sintético",
       "Conta geral de fornecedores (10001) e de clientes (10000)"
      ],
      [
       "Mista",
       "Conta por fornecedor; clientes na conta geral (10000)"
      ]
     ]
    },
    "dicasCampo": [
     "Importe o perfil antes de gravar qualquer parâmetro ou lançamento.",
     "Nunca importe perfil de matriz em filial (nem o contrário)."
    ],
    "erros": [
     {
      "sintoma": "\"Empresa não possui parâmetros informados\"",
      "solucao": "O perfil não foi importado. Importe em Controle > Empresas > Importação."
     }
    ],
    "evidencia": {
     "topico": "Importação de perfil de empresa",
     "treinamentos": 888
    }
   },
   {
    "id": "parametros",
    "ancora": "2º Passo",
    "titulo": "Configuração dos parâmetros",
    "paginas": [
     6,
     10
    ],
    "caminho": [
     "Controle",
     "Parâmetros"
    ],
    "objetivo": "Revisar vigência, impostos, opções federais, Simples Nacional, datas e EFD-Reinf.",
    "instrucoes": [
     "Acesse Controle > Parâmetros. A vigência é criada com o mês de abertura do CNPJ; crie nova vigência só se a abertura for anterior a 2008.",
     "Guia Geral > Impostos: exclua os impostos que a empresa não usa (ex.: 2-IPI se não é indústria; 9-Subtri se não vende com ST).",
     "Geral > Federal > Opções > Geral: se houver retenções (26-INSS Retido, 25-CRF, 16-IRRF), marque \"Efetuar o cálculo de Tributos Federais conforme DCTFWeb\".",
     "Federal > Simples Nacional: informe o código de acesso do PGDAS, se houver. Pode deixar todos os anexos selecionados.",
     "Personaliza > Geral: Inicial = início dos lançamentos no sistema; Início efetivo das atividades = abertura do CNPJ.",
     "Com EFD-Reinf: Personaliza > Informativos Federais > SPED, marque Gera EFD-Reinf, ambiente Produção, pasta dos XMLs e o certificado (empresa ou contador).",
     "Clique em Gravar e confirme as mensagens."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Exemplo: lançamentos a partir de 01/2026 → ao criar Nova Vigência, informe 01/2025, para considerar a Receita Bruta Acumulada."
     }
    ],
    "dicasCampo": [
     "Nunca altere uma vigência que já tem apuração: crie uma Nova Vigência a partir da mudança.",
     "A data Inicial (Personaliza) precisa ser a mesma da Receita Bruta Acumulada. Datas diferentes apagam ou distorcem a RBT12.",
     "O Período Atual é atualizado pela apuração. Não altere manualmente.",
     "Quanto menos impostos habilitados, mais rápido é o processamento."
    ],
    "erros": [
     {
      "sintoma": "\"Opção Simples Nacional diferente do módulo Folha\"",
      "solucao": "Há divergência de ME/EPP entre os módulos. Ajuste em Controle > Parâmetros > Federal."
     },
     {
      "sintoma": "\"Período atual deve ser maior ou igual a 07/2007\"",
      "solucao": "A empresa é anterior ao Simples Nacional. Crie nova vigência com data a partir de 07/2007."
     },
     {
      "sintoma": "Sistema não grava e pede para marcar/desmarcar opções",
      "solucao": "Conflito entre vigências: desmarque DCTFWeb, grave e marque de novo."
     }
    ],
    "evidencia": {
     "topico": "Configuração de parâmetros fiscais empresa",
     "treinamentos": 794
    }
   },
   {
    "id": "rbt12",
    "ancora": "3º Passo",
    "titulo": "Receita Bruta Acumulada (RBT12)",
    "paginas": [
     10,
     12
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Receita Bruta Acumulada"
    ],
    "objetivo": "Informar o faturamento dos 12 meses anteriores ao início do cálculo, para a alíquota e a faixa saírem corretas.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Receita Bruta Acumulada.",
     "Informe a data de início do cálculo (o primeiro mês em que as notas serão importadas).",
     "Preencha os 12 meses: manualmente, pelo botão Importar do PGDAS ou por Importar dos Lançamentos (trocas de regime).",
     "Clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Se o valor do PGDAS não for importado, acesse Controle > Parâmetros, crie Nova Vigência para 01/2025, grave e importe de novo."
     }
    ],
    "dicasCampo": [
     "Acesse esta tela uma única vez por empresa, no primeiro mês. Depois o sistema alimenta sozinho com as notas importadas.",
     "A data de início aqui deve ser igual à de Controle > Parâmetros > Personaliza.",
     "Preencha o ano completo, mesmo vindo de outro sistema: isso permite gerar a DEFIS pelo Domínio no ano seguinte.",
     "Matriz e filiais: use a RBT12 individual de cada uma, nunca o extrato consolidado.",
     "Muitas empresas? A importação em lote por PDF do PGDAS é mais rápida que a consulta online uma a uma."
    ],
    "erros": [
     {
      "sintoma": "\"Violação de restrição PRIMARY KEY\"",
      "solucao": "A empresa já tinha RBT12 preenchida. Remova as linhas dessa empresa do arquivo e importe de novo; complete manualmente o que faltar."
     },
     {
      "sintoma": "RBT12 mostra só janeiro, e não os 12 meses",
      "solucao": "O Início Efetivo das Atividades está vazio em Parâmetros > Personaliza. Informe a data de abertura."
     },
     {
      "sintoma": "Valores apagados após alterar a vigência",
      "solucao": "Vigência e Personaliza ficaram com meses diferentes. Alinhe as duas datas."
     },
     {
      "sintoma": "Valor do DAS diferente do PGDAS",
      "solucao": "RBT12 incompleta ou data de início errada. Corrija em Parâmetros > Personaliza e reimporte a RBT12."
     }
    ],
    "perguntas": [
     {
      "p": "Preciso preencher todo mês?",
      "r": "Não. Apenas no primeiro mês; depois o sistema calcula com base nas notas."
     },
     {
      "p": "Posso importar de novo pelo certificado?",
      "r": "Não sobrescreve. Se já preencheu, não acesse mais a tela."
     }
    ],
    "links": [
     {
      "titulo": "Como preencher receita bruta dos últimos 12 meses do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=65"
     },
     {
      "titulo": "Como importar Receita Bruta Acumulada (RBT12) diretamente do PGDAS?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=9725"
     }
    ],
    "evidencia": {
     "topico": "Importação de receita bruta acumulada PGDAS",
     "treinamentos": 574
    }
   },
   {
    "id": "valor-folha",
    "ancora": "4º Passo",
    "titulo": "Valor da folha de salários",
    "paginas": [
     12,
     14
    ],
    "caminho": [
     "Movimentos",
     "Outros",
     "Simples Nacional",
     "Valor da folha"
    ],
    "objetivo": "Informar a folha do mês atual e dos 12 meses anteriores.",
    "instrucoes": [
     "Acesse Movimentos > Outros > Simples Nacional > Valor da folha.",
     "Preencha o mês atual e os 12 anteriores (ou use Importar do PGDAS), marque Conferido e clique em Gravar."
    ],
    "quadros": [
     {
      "tipo": "importante",
      "texto": "Nos períodos 11/2026 e 12/2026, o PGDAS-D passou a exigir o valor da folha para todos os anexos, não apenas para o Fator R, incluindo o mês da transmissão. Confirme a regra vigente."
     }
    ],
    "dicasCampo": [
     "Informe o valor bruto da folha (sem descontar INSS).",
     "Se a empresa usa Fator R, o valor da folha define o anexo (III ou V) do mês.",
     "Nos acumuladores de serviço, use a tabela \"Sujeita ao Fator R\" e marque \"Efetuar troca automática entre anexos\": o sistema alterna III e V sozinho."
    ],
    "links": [
     {
      "titulo": "Como importar Valor da Folha do Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4439"
     },
     {
      "titulo": "Como importar Valor da Folha pelas Rotinas Automáticas?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=11020"
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "notas",
    "ancora": "5º Passo",
    "titulo": "Importação das notas de serviço (NFS-e)",
    "paginas": [
     14,
     18
    ],
    "caminho": [
     "Utilitários",
     "Importação",
     "Importação Padrão",
     "NFS-e Arquivo XML"
    ],
    "objetivo": "Importar as notas de serviço. O leiaute depende do município: ABRASF, Padrão Nacional ou outros.",
    "instrucoes": [
     "Acesse Utilitários > Importação > Importação Padrão e clique em NFS-e Arquivo XML – Abrasf.",
     "Clique em Configurações > aba Serviços > Acumuladores. O sistema tem um acumulador para cada anexo. Anexo V: 6557, 6558 e 6559.",
     "Confira as configurações do anexo e clique em Gravar.",
     "Volte à importação, selecione a pasta no campo Caminho e clique em Importar.",
     "Se houver advertências, acesse a aba Advertências, clique em Todos e depois em Gravar.",
     "Se aparecer só uma crítica de Estrutura dizendo que o arquivo não é Abrasf, use NFS-e Arquivo XML – Padrão Nacional (é possível Replicar a configuração Abrasf)."
    ],
    "quadros": [
     {
      "tipo": "atencao",
      "texto": "Se não conseguir importar com esses procedimentos, entre em contato com o Suporte Domínio."
     }
    ],
    "dicasCampo": [
     "Código de serviço novo (LC 116 com 6 dígitos) precisa ser incluído no acumulador da configuração de importação.",
     "Importe as canceladas separadamente, depois das ativas.",
     "Importar o mesmo XML por dois caminhos (prefeitura e Busca NF-e) pode duplicar notas."
    ],
    "erros": [
     {
      "sintoma": "\"Não foi encontrada relação do acumulador para a natureza da operação\"",
      "solucao": "O código de serviço (6 dígitos) não está no acumulador. Inclua em Configuração da importação > Acumuladores > Item de serviço."
     },
     {
      "sintoma": "Notas caem no acumulador \"a verificar\"",
      "solucao": "Há CFOP ou serviço sem acumulador configurado. Gere o relatório filtrado e reclassifique."
     }
    ],
    "links": [
     {
      "titulo": "Como configurar importação NFS-e Padrão Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=10162"
     },
     {
      "titulo": "Qual tipo de importação NFS-e do meu município?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4833"
     },
     {
      "titulo": "Como preencher a guia 'Argumentos'?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4867"
     }
    ],
    "evidencia": {
     "topico": "Importação de NFS-e",
     "treinamentos": 175
    }
   },
   {
    "id": "conferencia",
    "ancora": "6º Passo",
    "titulo": "Relatórios de conferência",
    "paginas": [
     18
    ],
    "caminho": [
     "Relatórios",
     "Acompanhamentos"
    ],
    "objetivo": "Conferir os lançamentos importados antes de apurar.",
    "instrucoes": [
     "Resumo por Acumulador.",
     "Saídas / Serviços.",
     "Notas Não Lançadas.",
     "Demonstrativo de Faturamento > Modelo Simples + CF-e ou Deskjet."
    ],
    "links": [
     {
      "titulo": "Como emitir relatório resumo por acumulador?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1866"
     },
     {
      "titulo": "Como emitir relatório de acompanhamento de Serviços?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=71"
     },
     {
      "titulo": "Como emitir relatório de notas e CF-e não lançadas?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1894"
     },
     {
      "titulo": "Como emitir Demonstrativo de Faturamento?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=1404"
     }
    ]
   },
   {
    "id": "apuracao",
    "ancora": "7º Passo",
    "titulo": "Apuração dos impostos",
    "paginas": [
     18,
     20
    ],
    "caminho": [
     "Movimentos",
     "Apuração"
    ],
    "objetivo": "Calcular o Simples Nacional do período.",
    "instrucoes": [
     "Acesse Movimentos > Apuração.",
     "Informe a data inicial e final e clique em Processa período.",
     "Na mensagem final, clique em Sim."
    ],
    "dicasCampo": [
     "Diferença de centavos em relação ao PGDAS é arredondamento: aceite o valor da Receita Federal.",
     "Se o DAS não bate mas o faturamento sim, revise a RBT12: se o primeiro mês estiver errado, todos os outros erram.",
     "Produtos monofásicos são identificados pelo NCM, não pela descrição."
    ],
    "erros": [
     {
      "sintoma": "Anexo errado (III x V) em empresa com Fator R",
      "solucao": "O acumulador está sem a tabela \"Sujeita ao Fator R\". Crie nova vigência no acumulador, troque a tabela e marque a troca automática entre anexos."
     }
    ],
    "evidencia": {
     "topico": "Apuração de impostos Simples Nacional",
     "treinamentos": 897
    }
   },
   {
    "id": "relatorio",
    "ancora": "8º Passo",
    "titulo": "Relatório de apuração",
    "paginas": [
     20,
     24
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Simples Nacional"
    ],
    "objetivo": "Conferir a memória de cálculo do Simples Nacional.",
    "instrucoes": [
     "Localize o imposto Simples Nacional e clique no valor a recolher.",
     "Clique na calculadora, selecione as opções e clique em OK.",
     "No menu lateral, alterne entre Simples Nacional, Memória de cálculo e Anexo.",
     "Também disponível em Relatórios > Impostos > Simples Nacional."
    ],
    "quadros": [
     {
      "tipo": "nota",
      "texto": "Para empresas com Fator R, confira no relatório o valor do Fator r e o anexo, a seção e a tabela aplicados à atividade."
     },
     {
      "tipo": "nota",
      "texto": "Para fechar relatórios e telas, use a tecla Esc."
     }
    ]
   },
   {
    "id": "das",
    "ancora": "9º Passo",
    "ancoraFim": "10º Passo",
    "titulo": "Emissão do DAS",
    "paginas": [
     24,
     25
    ],
    "caminho": [
     "Movimentos",
     "Apuração",
     "Emitir guia"
    ],
    "objetivo": "Gerar a guia do Simples Nacional direto pelo sistema.",
    "instrucoes": [
     "Na tela da apuração, clique em Emitir guia.",
     "Escolha a forma: Código de Acesso, Certificado da própria empresa ou Certificado por procuração.",
     "No quadro Emitir, selecione Guia.",
     "Clique em Outros Dados e depois em OK.",
     "Clique em OK para ser encaminhado ao Portal do PGDAS."
    ],
    "dicasCampo": [
     "Na primeira emissão de cada empresa, clique em Outros Dados e dê OK, mesmo sem preencher nada.",
     "O código de acesso costuma ser mais rápido que o certificado.",
     "Verificação em duas etapas no Gov.br impede a emissão automática.",
     "Retificar um mês obriga a retificar os seguintes (receita acumulada)."
    ],
    "erros": [
     {
      "sintoma": "\"Valor calculado pelo sistema diferente do PGDAS\"",
      "solucao": "Há notas em acumuladores sem o imposto 44 (Simples). Corrija os acumuladores e reprocesse a apuração."
     },
     {
      "sintoma": "\"Certificado expirado ou sem procuração\"",
      "solucao": "Selecione o certificado correto e confira se ele está no Gerenciador de Certificados."
     },
     {
      "sintoma": "Erro de conexão ou captcha bloqueado",
      "solucao": "Portal instável. Tente mais tarde, use o código de acesso ou o botão Limpar Cookies da tela do DAS."
     }
    ],
    "links": [
     {
      "titulo": "Como configurar Simples Nacional?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=6054"
     },
     {
      "titulo": "Perguntas e Respostas Simples Nacional",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4458"
     },
     {
      "titulo": "Como configurar Simples Nacional com Fator R?",
      "url": "https://suporte.dominioatendimento.com/central/faces/solucao.html?codigo=4434"
     }
    ],
    "evidencia": {
     "topico": "Emissão e transmissão de guia DAS",
     "treinamentos": 529
    }
   }
  ]
 },
 {
  "id": "presumido-real",
  "titulo": "Lucro Presumido e Real — primeiros passos",
  "subtitulo": "Fiscal: roteiro da grade oficial de treinamentos",
  "modulo": "fiscal",
  "resumo": "Roteiro dos treinamentos básicos de Lucro Presumido e Real: perfil, parâmetros, acumuladores, notas, apuração e guias.",
  "apostila": null,
  "origem": "Grade oficial de treinamentos Domínio",
  "aplicacao": {
   "regime": "normal"
  },
  "passos": [
   {
    "id": "perfil",
    "titulo": "Importação do perfil",
    "caminho": [
     "Controle",
     "Empresas",
     "Importação"
    ],
    "objetivo": "Pré-configurar a empresa com o perfil do regime.",
    "instrucoes": [
     "Acesse Controle > Empresas > Importação e escolha \"Conforme cadastro de perfis de empresas\".",
     "Lucro Presumido: perfis 5, 6, 11, 12, 18 e 19.",
     "Lucro Real: perfis 3, 4, 9, 10, 16 e 17.",
     "Filial: use o perfil com \"filial\" no nome."
    ],
    "dicasCampo": [
     "Importe o perfil antes de gravar qualquer parâmetro.",
     "Mudança de regime não pede novo perfil: crie uma nova vigência nos parâmetros."
    ],
    "evidencia": {
     "topico": "Importação de perfil de empresa",
     "treinamentos": 888
    }
   },
   {
    "id": "parametros",
    "titulo": "Parâmetros",
    "caminho": [
     "Controle",
     "Parâmetros"
    ],
    "objetivo": "Revisar configurações gerais, impostos e parâmetros para os SPEDs.",
    "instrucoes": [
     "Aba Geral: mantenha só os impostos que a empresa usa.",
     "Aba Federal: confirme o regime e o fato gerador das retenções.",
     "Aba Personaliza: Período Inicial = primeiro mês no Domínio; Início efetivo = abertura do CNPJ.",
     "Informativos Federais: EFD-Reinf em ambiente oficial e certificado.",
     "Lucro Real: confira os parâmetros de IRPJ e CSLL (impostos 17 e 19)."
    ],
    "dicasCampo": [
     "Nunca altere vigência com apuração feita: crie nova vigência.",
     "O Período Atual é atualizado pela apuração; não altere manualmente."
    ],
    "evidencia": {
     "topico": "Configuração de parâmetros fiscais empresa",
     "treinamentos": 794
    }
   },
   {
    "id": "acumuladores",
    "titulo": "Acumuladores",
    "caminho": [
     "Arquivos",
     "Acumuladores"
    ],
    "objetivo": "Revisar as regras de cada operação: impostos, CFOP e contas contábeis.",
    "instrucoes": [
     "Busque pelo CFOP no campo Nome (o código do acumulador é diferente do CFOP).",
     "Para alterar, clique em Editar e crie uma Nova Vigência.",
     "Aba Impostos: inclua ou exclua impostos. Aba Contabilidade: contas de débito e crédito. Aba CFOP: CFOPs que usam o acumulador."
    ],
    "dicasCampo": [
     "Nunca altere uma vigência antiga do acumulador.",
     "O mesmo fornecedor não pode estar em dois acumuladores diferentes.",
     "Replique acumuladores sempre a partir de uma empresa do mesmo regime."
    ],
    "evidencia": {
     "topico": "Cadastro e manutenção de acumuladores",
     "treinamentos": 1380
    }
   },
   {
    "id": "notas",
    "titulo": "Importação de notas",
    "caminho": [
     "Utilitários",
     "Importação",
     "Importação Padrão"
    ],
    "objetivo": "Importar entradas, saídas, serviços, CT-e e NFC-e.",
    "instrucoes": [
     "Escolha o tipo (NF-e XML, NFS-e Padrão Nacional, NFS-e ABRASF, CT-e XML) e selecione a pasta dos arquivos.",
     "Importe, confira as advertências (Todos) e grave.",
     "Configure regras de exceção por fornecedor, produto e NCM em Configurações."
    ],
    "dicasCampo": [
     "O sistema lê XML, não PDF.",
     "Importe as notas normais antes das canceladas."
    ],
    "evidencia": {
     "topico": "Importação de NF-e por XML",
     "treinamentos": 1690
    }
   },
   {
    "id": "apuracao",
    "titulo": "Apuração",
    "caminho": [
     "Movimentos",
     "Apuração"
    ],
    "objetivo": "Calcular os impostos do período.",
    "instrucoes": [
     "Acesse Movimentos > Apuração, informe o período e processe.",
     "Confira os demonstrativos em Relatórios > Impostos > Demonstrativos."
    ],
    "evidencia": {
     "topico": "Apuração de PIS e COFINS",
     "treinamentos": 650
    }
   },
   {
    "id": "guias",
    "titulo": "Guias federais e estaduais",
    "caminho": [
     "Movimentos",
     "Apuração",
     "Emitir guia"
    ],
    "objetivo": "Emitir DARFs (IRPJ, CSLL, PIS, COFINS) e guias estaduais (GARE/DAE).",
    "instrucoes": [
     "Na apuração, clique com o botão direito sobre o imposto e emita a guia.",
     "Ou acesse Relatórios > Guias."
    ]
   }
  ]
 },
 {
  "id": "contabil-basico",
  "titulo": "Contabilidade — implantação",
  "subtitulo": "Roteiro da grade oficial de treinamentos",
  "modulo": "contabil",
  "resumo": "Parâmetros, plano de contas, saldos iniciais, integração com Folha e Fiscal, extrato bancário, relatórios e zeramento.",
  "apostila": null,
  "origem": "Grade oficial de treinamentos Domínio",
  "passos": [
   {
    "id": "parametros",
    "titulo": "Parâmetros contábeis",
    "caminho": [
     "Controle",
     "Parâmetros"
    ],
    "objetivo": "Definir tipo de contabilidade, validações, natureza das contas, zeramento e demonstrativos.",
    "instrucoes": [
     "Aba Geral: Usar como = Contabilidade Fiscal; Data de início = 31/12 do ano anterior ao primeiro lançamento.",
     "Aba Lançamentos: marque histórico obrigatório e \"Não gravar com diferença débito/crédito\".",
     "Aba Zeramento: inclua as contas de resultado e as contas de destino.",
     "Aba Demonstrativos e Informativos: marque DRE, DMPL/DLPA e ECD/ECF conforme o regime.",
     "Matriz/filial: configure a centralização na aba Opções."
    ],
    "dicasCampo": [
     "Não altere a máscara do plano com lançamentos gravados.",
     "Simples Nacional não é obrigado à ECD: habilite só se a empresa enviar.",
     "Usar o plano de contas padrão do Domínio facilita a integração e o suporte."
    ],
    "erros": [
     {
      "sintoma": "Parâmetro não configurado ao importar nota",
      "solucao": "O usuário não tem acesso ao Contábil. Libere em Controle > Permissões e reimporte o perfil."
     }
    ],
    "evidencia": {
     "topico": "Configuração de parâmetros contábeis",
     "treinamentos": 294
    }
   },
   {
    "id": "plano",
    "titulo": "Plano de contas e plano referencial",
    "caminho": [
     "Arquivos",
     "Contas Contábeis"
    ],
    "objetivo": "Incluir contas e vincular ao plano referencial da Receita Federal (ECD/ECF).",
    "instrucoes": [
     "Inclua contas em Arquivos > Contas Contábeis ou pelo F4 (Ctrl + A inclui a partir da classificação selecionada).",
     "Vincule as contas novas em Utilitários > Vincular Plano Referencial.",
     "Marque \"Ocultar contas vinculadas\" para ver só as pendentes."
    ],
    "dicasCampo": [
     "O plano padrão do Domínio já vem referenciado: vincule só as contas novas ou importadas.",
     "Plano compartilhado: trocar o referencial em uma empresa troca em todas."
    ],
    "evidencia": {
     "topico": "Vinculação de plano referencial",
     "treinamentos": 148
    }
   },
   {
    "id": "saldo-inicial",
    "titulo": "Implantação dos saldos iniciais",
    "caminho": [
     "Movimentos",
     "Lançamentos"
    ],
    "objetivo": "Registrar o balancete de abertura do sistema anterior.",
    "instrucoes": [
     "Data: 31/12 do ano anterior ao início.",
     "Tipo: Vários Débitos para Vários Créditos.",
     "Lance Ativo a débito e Passivo/PL a crédito, com histórico de saldo inicial.",
     "A diferença no rodapé deve zerar; só então o sistema grava.",
     "Alternativas: importar a ECD do sistema anterior ou planilha."
    ],
    "dicasCampo": [
     "Lance apenas Ativo e Passivo; contas de resultado só se precisar de DRE comparativa.",
     "Depreciação acumulada vai a crédito (redutora do ativo)."
    ],
    "erros": [
     {
      "sintoma": "Diferença não zera",
      "solucao": "Confira se a depreciação acumulada foi lançada a crédito e revise linha por linha."
     },
     {
      "sintoma": "\"Conta não existe\" para cliente/fornecedor",
      "solucao": "A data de cadastro da conta é posterior ao saldo inicial. Ajuste em Utilitários > Alterar Data de Cadastro."
     }
    ],
    "evidencia": {
     "topico": "Lançamento de saldo inicial",
     "treinamentos": 399
    }
   },
   {
    "id": "integracao",
    "titulo": "Integração com Folha e Fiscal",
    "caminho": [
     "Processos / Movimentos",
     "Integração Contábil"
    ],
    "objetivo": "Levar folha e impostos para a contabilidade sem digitação.",
    "instrucoes": [
     "Configure as contas nos acumuladores (Fiscal), nas rubricas (Folha) e nos impostos.",
     "Folha: Processos > Integração Contábil, informe as competências e clique em Gerar.",
     "Fiscal: Movimentos > Integração Contábil e clique em Gerar.",
     "Para refazer: Utilitários > Regerar > Lançamentos Contábeis."
    ],
    "dicasCampo": [
     "A Folha não integra sozinha: gere manualmente ou agende uma rotina automática.",
     "Nunca ignore a mensagem de rubricas não configuradas: emita o relatório e corrija antes."
    ],
    "erros": [
     {
      "sintoma": "\"Rubricas/itens não selecionados\"",
      "solucao": "Rubricas novas não vinculadas. Vincule na configuração da integração e gere de novo."
     },
     {
      "sintoma": "\"Não foi enviado nenhum lançamento\"",
      "solucao": "Faltam contas no imposto. Preencha em Arquivos > Impostos > aba Contabilidade."
     }
    ],
    "evidencia": {
     "topico": "Integração contábil automática",
     "treinamentos": 943
    }
   },
   {
    "id": "extrato",
    "titulo": "Extrato bancário e conciliação",
    "caminho": [
     "Utilitários",
     "Importação",
     "Extrato Bancário"
    ],
    "objetivo": "Importar o extrato (OFX, OFC, TXT) e conciliar com os lançamentos.",
    "instrucoes": [
     "Utilitários > Importação > Extrato Bancário: período de até 30 dias, conta do banco (F2) e tipo do arquivo.",
     "Preencha as contrapartidas ou configure as regras de contabilização.",
     "Concilie em Movimentos > Conciliação > Bancária."
    ],
    "dicasCampo": [
     "Se já fez lançamentos manuais contra o banco, importe o extrato sem gerar lançamentos e apenas concilie.",
     "PDF não importa: converta para o modelo Excel ou OFX."
    ],
    "evidencia": {
     "topico": "Importação de extrato bancário",
     "treinamentos": 596
    }
   },
   {
    "id": "relatorios",
    "titulo": "Relatórios e zeramento",
    "caminho": [
     "Relatórios",
     "Balancete / DRE / Razão"
    ],
    "objetivo": "Conferir balancete, DRE, razão e diário e encerrar o exercício.",
    "instrucoes": [
     "Relatórios > Balancete: clique na conta para abrir o razão.",
     "Relatórios > Demonstrativos > DRE.",
     "No razão, marque \"Imprimir número\" para abrir o lançamento pelo lote.",
     "Encerramento: Utilitários > Zeramento."
    ],
    "dicasCampo": [
     "A DRE só fica correta com as contas vinculadas à estrutura.",
     "Saldo final só confere se o saldo inicial estiver correto."
    ],
    "evidencia": {
     "topico": "Emissão de demonstrativos contábeis",
     "treinamentos": 574
    }
   }
  ]
 }
];

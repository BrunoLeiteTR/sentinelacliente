# Sentinela Cliente

Painel em que o escritório contábil acompanha a implantação do Domínio em cada empresa. O cliente carrega o Relatório de Implementação exportado do Domínio. O painel mostra o próximo passo de cada empresa no Fiscal, na Folha e na Contabilidade e abre a implantação guiada daquele passo.

- Funciona no GitHub Pages ou direto do computador (abrindo `docs/index.html`), sem servidor e sem instalação.
- O arquivo é lido só no navegador. Nenhum dado sai do computador do cliente: a página bloqueia qualquer conexão de rede (`connect-src 'none'`).
- Ajustes, passos concluídos e histórico de cargas ficam salvos no navegador (localStorage), separados por escritório.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `docs/` | O site publicado (GitHub Pages: branch principal, pasta `/docs`). |
| `docs/js/` | Leitura do arquivo, regras de diagnóstico, estado e telas. |
| `docs/js/conteudo/` | Implantação guiada (`guias.js`, editado à mão), trilhas das apostilas (`trilhas.js`) e mapa de imagens (`imagens.js`), gerados pelas ferramentas. |
| `docs/assets/` | Apostilas em PDF e telas extraídas (WebP). |
| `APOSTILAS/` | Apostilas oficiais de implantação (fonte das trilhas). |
| `consulta/` | Proposta de consulta SQL (v2), anterior ao BGR completo. Mantida como referência. |
| `ferramentas/` | Scripts que geram o conteúdo das trilhas. |
| `.github/ISSUE_TEMPLATE/` | Formulários de retorno usados pelo botão **Reportar**. |
| `EXTRAÇÃO/` | Arquivos reais de teste. **Fora do Git** (ver `.gitignore`), exceto o `SQL.txt`. |

## Como usar

1. No Domínio, gere o Relatório de Implementação com o BGR completo (Relatório Implantação, desenvolvido pelo Maycon). O BGR não está no repositório; peça ao responsável. O relatório antigo (`EXTRAÇÃO/SQL.txt`) também é aceito, com mais passos a confirmar.
2. Salve o resultado em Excel (.xls ou .xlsx) ou CSV.
3. Abra o painel e arraste o arquivo. Sem arquivo, use **Ver demonstração** (48 empresas fictícias).

Formatos aceitos: Excel 2.1 a 2003 (BIFF2 a BIFF8, o padrão de exportação do Domínio), Excel 2007+ (.xlsx), CSV (`;`, `,` ou tab) e tabela HTML.

## Como o painel decide cada passo

Cada empresa tem até três jornadas curtas. Cada passo da jornada é uma rotina no Domínio, com o detalhe das apostilas por trás.

| Jornada | Passos | De onde vem a informação (BGR completo) |
|---|---|---|
| Simples Nacional | Importar o perfil, Ajustar os parâmetros, Informar a receita bruta, Importar as notas, Apurar e emitir o DAS | `REGIME_EMPRESA`, `RECEITABRUTA`, `TOTAL_ENTRADAS/SAIDAS/SERVICOS`, `ULTIMA_APURACAO` |
| Lucro Presumido ou Real | Importar o perfil, Ajustar os parâmetros, Importar as notas, Apurar e emitir as guias | idem |
| Folha | Perfil e parâmetros, Eventos iniciais do eSocial, Colaboradores, Cálculo, Envio e fechamento | `ORIGEMCERTIFICADO`, `MES_PAGAMENTO_EMPREGADO`, `DCTFWEB_PARAMETROS`, `SIMPLES_NACIONAL`, `ESOCIAL_S1000/S1005/S1020`, `QTD_EMPREGADOS`, `QTD_CONTRIBUINTES`, `CALCULO_FOLHA`, `ESOCIAL_S1299` |
| Contábil | Parâmetros e plano de contas, Saldo inicial, Integração | `ULT_CONTA_N_CLI_FOR`, `ORIGEMPLANODECONTAS`, `DATA_SALDO_INICIAL`. A integração fica "A confirmar": o relatório ainda não traz os lançamentos gerados. |

- **Regime**: `SN_OPTANTE = S` → Simples. Senão, `REGIME_EMPRESA` 1 → Lucro Real, 5 → Lucro Presumido, 8 → Imune do IRPJ (2 = Microempresa, no Simples). Sem parâmetros fiscais, o regime é deduzido pelo porte (`REGIME`: 1 Normal, 2 ME, 3 EPP) e aparece como "provável".
- **Folha x Fiscal**: `SIMPLES_NACIONAL` é o enquadramento nos parâmetros da Folha (1 Não optante, 2 Anexo I, III e V, 3 Anexo IV). Quando diverge de `SN_OPTANTE` numa empresa com folha, o painel mostra um alerta e o passo de parâmetros da Folha fica pendente. O valor 3 também identifica a atividade como Anexo IV.
- **Filiais**: identificadas pelo CNPJ (ordem diferente de 0001). `GERALANCAMENTONAEMPRESAF/E` indicam a empresa em que os lançamentos da Folha e da Escrita são centralizados (Matriz/Filial).
- Com a opção do BGR que oculta razão social e inscrição (LGPD), o painel mostra "Empresa" e o código.
- **Módulos**: `MODULOS_USO` define se a jornada se aplica. A Folha só entra quando há empregados, sócios ou cálculo.
- **Status**: Feito, A fazer, A confirmar (o arquivo não mostra; o cliente marca "Já fiz") e Não se aplica. O percentual conta só os passos aplicáveis.
- Empresas com `STATUS_EMPRESA` inativa são ignoradas.
- A tela **Dados** lista todas as colunas aceitas e quais vieram no arquivo.

Para mudar o texto de um passo, edite `docs/js/conteudo/guias.js`. O campo `base` aponta para os passos das apostilas que fornecem as telas, as dicas e os erros comuns (`$fiscal` escolhe a apostila do Simples pela atividade; `$esocial`, pelo regime da folha).

## Validação pelos técnicos

Esta é uma versão de validação interna. A faixa no topo do painel avisa isso; para tirá-la, mude `validacao.ativa` para `false` no `docs/js/config.js`.

**Como reportar:** use o botão **Reportar**, no topo de qualquer tela. Ele abre um formulário no GitHub já com a tela e a versão. Não inclua nomes, CNPJs nem dados de clientes: use o código da empresa.

**O que validar primeiro:**

1. **Implantação guiada do Simples (5 passos):** caminhos de menu, instruções e telas, nas quatro atividades (comércio, Anexo III, Anexo IV e Fator R).
2. **Folha, passo "Enviar os eventos iniciais do eSocial":** montado a partir de trechos das apostilas, sem uma apostila própria do envio inicial. É o passo com mais chance de imprecisão.
3. **Guias de Lucro Presumido ou Real e de Contabilidade:** têm só texto, sem as telas das apostilas.
4. **Regras do painel:** com uma base real, abra algumas empresas e compare cada passo com o Domínio. Em especial:
   - o regime (Simples, Presumido, Real) e a atividade do Simples;
   - o alerta de regime diferente entre Folha e Fiscal;
   - as filiais e a centralização na matriz;
   - o plano de contas usado de outra empresa.
5. **Linguagem:** se o texto está claro para um cliente que não é técnico.

**Limitações conhecidas** (não precisam ser reportadas):

- Nenhuma empresa chega a 100%: o BGR não mostra se a integração contábil foi gerada, então esse passo fica "A confirmar".
- `ULTIMA_APURACAO` vem preenchida em poucas empresas, então "Apurar e emitir" aparece como pendente em quase todas.
- O BGR não traz a data de geração; o painel mostra a data em que o arquivo foi carregado.
- O que o cliente marca como "Já fiz" fica só naquele navegador.
- Testado no Chrome e no Edge.

## Atualizar o conteúdo das trilhas

Use o Python com `pypdfium2` e `Pillow`:

```
python ferramentas\autor_trilhas.py     # reescreve docs/js/conteudo/trilhas.js
python ferramentas\gerar_conteudo.py    # copia as apostilas e extrai as telas para cada passo
```

O `gerar_conteudo.py` localiza cada passo na apostila pelo campo `ancora` e associa as imagens daquele trecho. Quando uma apostila nova muda os títulos dos passos, ajuste as âncoras no `autor_trilhas.py` e rode os dois scripts de novo.

As dicas de campo e os erros comuns vêm da base de treinamentos de implantação (Super Técnico). Os links da Central de Soluções foram conferidos um a um. O conteúdo não cita outros sistemas, preços, cidades nem clientes.

## Identidade visual

Cores e escala seguem o sistema Thomson Reuters (Saffron): TR Orange `#D64000`, Bold Navy `#011B35` e a escala de cinzas. A fonte é Clario, com Arial como alternativa. O logotipo oficial **não** é recriado. Para usá-lo, coloque o SVG aprovado em `docs/assets/marca/` e informe o caminho em `logo` no `docs/js/config.js`. Sem isso, o painel mostra o nome em texto.

## Publicar no GitHub Pages

1. Envie o repositório para o GitHub (o repositório deve ser privado ou interno da organização).
2. Abra **Settings > Pages**, escolha **Deploy from a branch** e selecione a branch `main` com a pasta `/docs`.
3. Preencha `repositorio` no `docs/js/config.js` com o endereço do repositório para ativar o botão **Reportar**.
4. Antes de enviar, confirme com `git status` que nenhum arquivo de `EXTRAÇÃO/` (além do `SQL.txt`), nenhum `.zip` e nenhum `.bgr` entrou.

**A cada nova versão:** altere `versao` no `docs/js/config.js` e o `?v=` dos arquivos no `docs/index.html` para o mesmo número. Sem isso, quem já abriu o painel pode continuar vendo a versão anterior, guardada em cache.

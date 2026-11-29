# Conselho da Ala Tatuapé

Aplicação React para apresentação dos indicadores da ala ao conselho, com dados de 2024–2026 e planejamento de 2027. Não precisa de backend ou banco de dados: os indicadores estão em um JSON local, gerado a partir dos CSVs fornecidos. Não há nomes nem linhas individuais de jejum no projeto.

## Executar localmente

Requisitos: Node.js 22 ou superior e npm. Python 3 é necessário somente para importar novamente os dados.

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`). No cabeçalho, use **Modo apresentação** para esconder a navegação lateral e **Tela cheia** para ocupar o monitor. Os botões Anterior e Próxima percorrem as seis telas. Em dispositivos pequenos, os gráficos podem ser rolados horizontalmente para manter a legibilidade.

```bash
npm test        # testes das regras de cálculo, sem dependências externas
npm run build   # saída estática em dist/
npm run preview # serve a build localmente
```

## Funcionalidades

| Tela | Recursos |
| --- | --- |
| Metas 2026 | Medidores percentuais ou absolutos, metas atingidas, diferença para cada meta |
| Metas 2027 | Comparação com a base de 2026 em porcentagem ou valor, tabela com diferenças, opção de atualizar apenas o indicador de batismos |
| Batismos mensais | Barras mensais, linha acumulada, meta planejada opcional |
| Por organização | Seleção de anos, organizações e total geral, comparação anual |
| Sacramental | Seleção 2025/2026, média mensal ou reuniões individuais, linhas de referência opcionais |
| Jejum | Participações mensais, média e meta opcionais, frequências exatas e acumuladas de 1 a 12 vezes |

## Arquitetura

```text
src/
  components/
    UI.jsx               # cards, medidores, controles e contêineres
    Charts.jsx           # configuração visual compartilhada de Recharts
  data/
    indicadores.json    # apenas dados necessários à apresentação
    index.js             # ponto de acesso aos dados
  domain/
    indicadores.js       # funções puras: agregações, médias e percentuais
  pages/                 # uma página para cada indicador/visão
  App.jsx                # layout, navegação e rotas
  main.jsx               # inicialização React
  styles.css             # estilos responsivos e para projeção
scripts/
  importar_dados.py      # importação e agregação segura dos CSVs
tests/
  indicadores.test.js    # testes Node.js das regras de cálculo
```

A interface usa React 18, React Router 6 (HashRouter), Recharts 2 e Vite 6. A arquitetura separa dados, regras, componentes visuais e páginas, sem adicionar camadas de infraestrutura desnecessárias. Os controles de cada tela usam estado local (`useState`); não há dependência de uma store global. `HashRouter` e `base: './'` permitem hospedar os arquivos estáticos em um subdiretório sem configurar redirecionamento de rotas.

## Atualizar dados

Os CSVs originais **não** acompanham o projeto. Mantenha-os fora do repositório, principalmente o arquivo nominal de jejum. Execute o script com os caminhos locais dos quatro CSVs:

```bash
npm run dados -- \
  --painel '/caminho/Ala tatuapé - painel.csv' \
  --batismo '/caminho/Ala tatuapé - batismo (1).csv' \
  --sacramental '/caminho/Ala tatuapé - sacramental_dias.csv' \
  --jejum '/caminho/Ala tatuapé - participantes_jejum_2026.csv' \
  --mes-corte 11
```

O importador valida os registros e cria `src/data/indicadores.json`, descartando a linha totalizadora de jejum dos registros individuais e convertendo os dados de jejum em totais mensais e histograma de frequências. O parâmetro `--mes-corte` define o último mês realizado de 2026. Para fechar dezembro, use 12 quando os dados efetivamente estiverem disponíveis. A estrutura dos CSVs deve ser mantida; os rótulos de referência de outubro/novembro e os testes de valores específicos refletem o recorte atual e precisam ser atualizados quando a referência mudar. Para outros anos, ajuste também os filtros e o importador.

## Convenções dos indicadores

- **Painel:** utiliza literalmente a coluna `out_2026`, sem substituir os valores de outubro pelos de séries detalhadas. O indicador de batismos também exibe o valor atualizado separadamente. Há 3 de 8 metas alcançadas na referência de outubro.
- **2027:** compara a meta com os resultados de 2026, e não representa execução de 2027. O valor de batismos pode ser atualizado para novembro (13). A diferença é limitada a zero quando a base supera a meta.
- **Batismos:** os totais de 2024/2025 são consolidados (10/14); 2026 é parcial (13). O total geral de cada ano permanece independente das organizações selecionadas. A meta mensal deriva da diferença entre as metas acumuladas do CSV.
- **Sacramental:** média mensal = soma da presença / reuniões registradas no mês. Média anual = soma da presença / total de reuniões registradas no ano (96,42 em 2025 e 110,74 em 2026). As datas do CSV usam mês/dia/ano. Não há presença zero presumida para datas ausentes.
- **Jejum:** cada 1 representa uma participação no mês, não valor financeiro. São 319 participações, média de 29,00 por mês, 69 pessoas com ao menos uma participação. A frequência acumulada exclui quem nunca participou e inclui todos os que participaram de 1 até o limite selecionado. As metas de jejum são usadas conforme o CSV de painel; não há definição adicional sobre o indicador consolidado de 24 em outubro, que não foi substituído pela média calculada.
- **Dezembro:** os zeros de dezembro dos CSVs de batismo e jejum foram tratados como período futuro (nulo), de acordo com o recorte de novembro; a meta planejada de batismos permanece visível.

## Privacidade e hospedagem

A aplicação não tem autenticação. Embora os dados de jejum estejam agregados, os outros indicadores também são internos. Prefira executar localmente ou publicar em ambiente privado/autenticado; não publique em GitHub Pages público sem autorização. Nunca copie o CSV nominal de jejum para `public/`, `src/` ou o repositório.

## Validação

Os testes automatizados verificam as metas, acumulados, totais por organização, médias por reunião, frequências e ausência de campos individuais no JSON de jejum. A instalação de dependências e o build não foram executados no ambiente de geração porque o registro npm não estava acessível; execute `npm install` e `npm run build` localmente.

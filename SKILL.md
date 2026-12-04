---
name: trilha-training-deck
description: Cria apresentações .pptx no estilo visual "Trilha" (jornada/percurso) para aulas e treinamentos — capas escuras, paleta verde-floresta + dourado + rosé, faixa lateral colorida numerada por dia/módulo, ícones em círculos, linha do tempo com marcos. Use esta skill sempre que o usuário pedir uma apresentação, slide, deck ou PPT para aulas, treinamentos, onboarding, cursos ou workshops — especialmente conteúdo estruturado em dias/módulos/etapas. Dispare esta skill mesmo que o usuário só diga "monta um ppt sobre X" ou "crie uma apresentação para minha aula", sem mencionar "trilha" explicitamente — este template deve ser o ponto de partida default para qualquer deck de treinamento.
---

# Trilha Training Deck

Template visual reutilizável para apresentações de treinamento/aula/onboarding, construído em `pptxgenjs`. Nasceu da apresentação "Trilha de Integração" (onboarding administrativo) e foi generalizado para qualquer conteúdo estruturado em dias, módulos ou etapas.

## Quando usar

- Pedidos de apresentação/deck/PPT para aulas, treinamentos corporativos, onboarding, workshops, cursos (cursos, clientes corporativos).
- Sempre que o conteúdo puder ser organizado em uma sequência (dias, módulos, aulas, etapas, blocos temáticos) — esse é o caso ideal para o motivo visual de "trilha".
- Também funciona para conteúdo não sequencial (ex.: pitch, proposta comercial), usando só os slides de capa/valor/encerramento e pulando a linha do tempo.

Se o usuário já usou esta skill antes nesta conta, trate esta paleta e este layout como a identidade visual padrão dele — não pergunte se ele quer "algo diferente" a menos que ele peça explicitamente um visual distinto.

## Visão geral do sistema visual

**Motivo central:** uma trilha/percurso — cada etapa é um "marco" numerado. Isso se expressa de duas formas:
1. Um slide de linha do tempo (visão geral) com círculos numerados ligados por uma linha tracejada.
2. Slides individuais por dia/módulo com uma **faixa lateral colorida** contendo o número grande e um ícone em círculo.

**Paleta de cores** (usar sempre estes hex, não `#`):
| Papel | Hex | Uso |
|---|---|---|
| Forest (primária) | `1F3D2E` | fundo de capa/encerramento, faixa lateral (rotação 1) |
| Forest Deep | `15291D` | títulos e texto de destaque sobre fundo claro |
| Gold (acento) | `C4924A` | faixa lateral (rotação 2), destaques, aspas/CTA |
| Rose (acento secundário) | `B4707A` | faixa lateral (rotação 3), variedade nos ícones |
| White | `FFFFFF` | texto sobre fundo escuro, ícones |
| Off-white (cards) | `F7F5EF` | fundo de cards claros |
| Card tint | `EFEAE0` | fundo do card "atividade prática" / destaque |
| Ink | `2A2620` | corpo de texto |
| Ink soft | `746C5D` | subtítulos, legendas |

As cores de faixa lateral/marcadores giram em ciclo de 3: `forest → gold → rose → forest → gold → ...` conforme o número de dias/módulos. Nunca usar as três com peso igual na mesma tela — a cor do slide atual deve dominar.

**Tipografia (sempre fontes seguras, nunca customizadas em pptx):**
- Títulos/display: `Cambria` (serif, negrito)
- Corpo/legendas: `Calibri`
- Tamanhos: título de slide 30-40pt bold · número grande de módulo 90-100pt bold · corpo 12.5-14.5pt · rótulos/eyebrows 9-11pt com `charSpacing: 2-4` maiúsculo.

**Regras de layout (herdadas da skill `pptx`, sempre válidas aqui):**
- Nunca usar linha/stripe decorativa sob o título ou nas bordas de cards.
- Nunca fundo bege/creme "default" — fundo claro é sempre branco puro `FFFFFF`; fundo escuro é sempre `1F3D2E`.
- Layout16:9 (`pres.layout = 'LAYOUT_WIDE'`, 13.33 × 7.5in), margens mínimas de 0.5in.
- Cada slide precisa de pelo menos um elemento visual (ícone, forma, linha do tempo) — nunca título + bullets puro.

## Receitas de slide (copiar e adaptar)

O arquivo `assets/example_trilha_deck.js` é uma implementação completa e funcional (a apresentação "Trilha de Integração" original, com 5 dias) — use-a como ponto de partida real, copiando e editando os dados em vez de escrever do zero. Contém as seguintes receitas de slide, todas reutilizáveis:

1. **Capa** (fundo forest, pontinhos dourados decorativos, eyebrow + título Cambria grande + subtítulo + rodapé).
2. **Linha do tempo / visão geral** — N círculos numerados sobre linha tracejada, com rótulo abaixo de cada um. Ajustar `days` (ou renomear para `modules`) e recalcular `span/(n-1)` para distribuir os marcos.
3. **3 colunas de valor** (cards com ícone em círculo + título + texto curto) — bom para "por que isso importa" ou "o que você vai aprender".
4. **Slide de dia/módulo** — faixa lateral colorida (36% da largura) com número grande + ícone; coluna direita com tema, objetivo, card de "atividade prática" com tint, e lista de bullets "no dia". Duplicar por módulo, variando `color` no ciclo de 3 e trocando o conteúdo.
5. **Linhas de apoio** (cards horizontais com ícone circular à esquerda + título + texto) — bom para "quem te apoia" ou "papéis envolvidos".
6. **Grid 2x2 de dicas** — cards menores com ícone + texto curto.
7. **Encerramento** (fundo forest, ícone grande em círculo claro, citação em itálico Cambria, chamada final em gold).

Ao adaptar para um novo conteúdo (ex.: uma aula sobre um tema de IA), mantenha a estrutura dos slides 1, 2 e do último; troque livremente os slides do meio (3, 5, 6) por quantos módulos/tópicos fizerem sentido — nem toda aula precisa das 7 receitas.

## Ícones

Ícones são gerados como PNG via `react-icons` (conjunto Feather, `react-icons/fi` — traço fino, combina com o estilo). Use o script `scripts/gen_icons.js`:

```bash
npm install -g pptxgenjs react-icons react react-dom sharp
node scripts/gen_icons.js
```

Edite os objetos `icons` (nome amigável → nome do componente Feather, ex. `FiHome`) e `colors` (nome → hex) no topo do script conforme os ícones necessários para o novo conteúdo. Cada ícone é exportado em todas as cores da paleta (`icons/<nome>_<cor>.png`), prontos para `s.addImage({ path: 'icons/home_white.png', ... })`.

Ícones Feather úteis para temas de IA/tecnologia : `FiCpu`, `FiZap`, `FiDatabase`, `FiTrendingUp`, `FiShield`, `FiBookOpen`, `FiMessageSquare`, `FiBarChart2`, `FiLayers`, `FiCode`.

## Fluxo de construção

1. Levantar o conteúdo com o usuário: título do treinamento, número de módulos/dias, tema + objetivo + atividade/destaque de cada um (a mesma estrutura tema/objetivo/prática da Trilha de Integração funciona bem para qualquer aula: tema = o que vamos ver, objetivo = o que a pessoa sai sabendo, prática = exercício/demonstração).
2. Copiar `assets/example_trilha_deck.js` para a pasta de trabalho e editar os dados (arrays `dayData`/`cols`/`rows`/`tips`) e textos de capa/encerramento.
3. Gerar os ícones necessários com `gen_icons.js`.
4. Rodar o script (`node build.js`) para produzir o `.pptx`.
5. **QA obrigatório** (nunca pular):
   ```bash
   python /mnt/skills/public/pptx/scripts/office/validate.py deck.pptx
   python /mnt/skills/public/pptx/scripts/office/soffice.py --headless --convert-to pdf deck.pptx
   pdftoppm -jpeg -r 130 deck.pdf slide
   ```
   Depois `view` em **cada** slide gerado (ou usar `scripts/thumbnail.py deck.pptx` do skill `pptx` para uma grade geral primeiro, e abrir individualmente os que tiverem mais texto). Checar overflow de texto — principalmente títulos de módulo mais longos que podem quebrar em 2 linhas — e rodar `markitdown deck.pptx` para conferir conteúdo e placeholders esquecidos.
6. Copiar o `.pptx` final para `/mnt/user-data/outputs/` e usar `present_files`.

## Personalização por cliente

Se um treinamento pedir uma identidade visual diferente da paleta padrão (ex.: cliente com marca própria), troque apenas os valores no objeto `C` (paleta) no topo do script — a estrutura de layout permanece a mesma. Nunca decida isso sozinho: pergunte antes de sair da paleta padrão, já que ela é a identidade visual padrão do template.

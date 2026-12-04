/**
 * EXEMPLO DE REFERÊNCIA — Trilha Training Deck
 * ---------------------------------------------
 * Esta é a apresentação original "Trilha de Integração" (onboarding, 5 dias),
 * mantida aqui como template funcional para novas apresentações no mesmo
 * estilo visual (ex.: aulas, cursos e treinamentos).
 *
 * Como reaproveitar:
 * 1. Copie este arquivo para a pasta de trabalho do novo deck.
 * 2. Edite os arrays de dados (dayData, cols em "por que importa", rows em
 *    "quem caminha com você", tips) com o conteúdo do novo treinamento.
 *    Pode renomear "dia" para "módulo"/"aula" se fizer mais sentido.
 * 3. Ajuste o número de itens em cada seção livremente — o layout se adapta
 *    a N dias/módulos (o timeline e a rotação de cores em C.forest/gold/rose
 *    funcionam para qualquer quantidade).
 * 4. Gere os ícones necessários primeiro com scripts/gen_icons.js.
 * 5. Rode com `node <arquivo>.js` e siga o QA obrigatório do SKILL.md.
 *
 * A paleta (const C), fontes (FONT_HEAD/FONT_BODY) e as funções auxiliares
 * (addPageNum, newDeck) são a identidade visual padrão — não altere sem
 * confirmar com o usuário.
 */
const pptxgen = require('pptxgenjs');

// ===== PALETTE =====
const C = {
  forest: '1F3D2E',
  forestDeep: '15291D',
  gold: 'C4924A',
  rose: 'B4707A',
  white: 'FFFFFF',
  offwhite: 'F7F5EF',
  ink: '2A2620',
  inkSoft: '746C5D',
  cardTint: 'EFEAE0',
};

const FONT_HEAD = 'Cambria';
const FONT_BODY = 'Calibri';

const ICON = (name, color) => `icons/${name}_${color}.png`;

function newDeck() {
  const p = new pptxgen();
  p.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5
  return p;
}

const W = 13.33, H = 7.5;

function addPageNum(slide, n, dark) {
  slide.addText(String(n).padStart(2, '0'), {
    x: W - 0.9, y: H - 0.5, w: 0.6, h: 0.3,
    fontFace: FONT_BODY, fontSize: 10, color: dark ? 'FFFFFF' : C.inkSoft,
    align: 'right', margin: 0,
  });
}

const pres = newDeck();

/* ============ SLIDE 1 — COVER ============ */
{
  const s = pres.addSlide();
  s.background = { color: C.forest };

  // subtle decorative dotted trail on the right side
  for (let i = 0; i < 7; i++) {
    s.addShape('ellipse', {
      x: 10.9 + Math.sin(i * 0.9) * 0.5, y: 0.6 + i * 0.9, w: 0.09, h: 0.09,
      fill: { color: C.gold }, line: { type: 'none' },
    });
  }

  s.addText('[ LOGO DA EMPRESA ]', {
    x: 0, y: 0.55, w: W, h: 0.4, align: 'center',
    fontFace: FONT_BODY, fontSize: 11, color: 'C9C2B2', charSpacing: 2,
  });

  s.addText('PROGRAMA DE INTEGRAÇÃO  ·  RH', {
    x: 0, y: 2.35, w: W, h: 0.4, align: 'center',
    fontFace: FONT_BODY, fontSize: 13, color: C.gold, charSpacing: 3, bold: true,
  });

  s.addText([
    { text: 'Trilha de Integração', options: { color: C.white } },
  ], {
    x: 0, y: 2.8, w: W, h: 1.3, align: 'center',
    fontFace: FONT_HEAD, fontSize: 46, bold: true,
  });

  s.addText('Uma jornada de 5 dias para acolher, orientar e conectar\ncada novo colaborador desde o primeiro momento.', {
    x: 1.8, y: 4.15, w: W - 3.6, h: 0.9, align: 'center',
    fontFace: FONT_BODY, fontSize: 16, color: 'E4E0D4', lineSpacingMultiple: 1.3,
  });

  s.addShape('ellipse', { x: W / 2 - 0.06, y: 5.25, w: 0.12, h: 0.12, fill: { color: C.gold }, line: { type: 'none' } });

  s.addText('Apresentação de Onboarding', {
    x: 0, y: 6.7, w: W, h: 0.4, align: 'center',
    fontFace: FONT_BODY, fontSize: 12, italic: true, color: '9C9484',
  });
}

/* ============ SLIDE 2 — A JORNADA EM 5 DIAS (timeline) ============ */
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('A jornada em 5 dias', {
    x: 0.7, y: 0.5, w: W - 1.4, h: 0.7,
    fontFace: FONT_HEAD, fontSize: 32, bold: true, color: C.forestDeep, margin: 0,
  });
  s.addText('Cada dia tem um tema, um objetivo e uma atividade prática — sempre com acolhimento.', {
    x: 0.7, y: 1.1, w: W - 1.4, h: 0.45,
    fontFace: FONT_BODY, fontSize: 14, color: C.inkSoft, margin: 0,
  });

  const days = [
    { n: '01', label: 'Seja bem-vindo(a)\nà nossa casa', color: C.forest },
    { n: '02', label: 'Como fazemos as\ncoisas por aqui', color: C.gold },
    { n: '03', label: 'Conhecendo meu\ntime e função', color: C.rose },
    { n: '04', label: 'Construindo\nrelações', color: C.forest },
    { n: '05', label: 'Consolidando\na jornada', color: C.gold },
  ];

  const lineY = 3.55;
  s.addShape('line', {
    x: 1.3, y: lineY, w: W - 2.6, h: 0,
    line: { color: 'D8D2C2', width: 2.5, dashType: 'dash' },
  });

  const startX = 1.3, span = W - 2.6, n = days.length;
  days.forEach((d, i) => {
    const cx = startX + (span / (n - 1)) * i;
    const r = 0.55;
    s.addShape('ellipse', {
      x: cx - r / 2, y: lineY - r / 2, w: r, h: r,
      fill: { color: d.color }, line: { color: C.white, width: 3 },
      shadow: { type: 'outer', color: '000000', opacity: 0.25, blur: 6, offset: 2, angle: 90 },
    });
    s.addText(d.n, {
      x: cx - 0.5, y: lineY - 0.24, w: 1.0, h: 0.5, align: 'center',
      fontFace: FONT_HEAD, fontSize: 15, bold: true, color: C.white, margin: 0,
    });
    // label below
    s.addText(d.label, {
      x: cx - 1.0, y: lineY + 0.55, w: 2.0, h: 0.9, align: 'center',
      fontFace: FONT_BODY, fontSize: 12.5, color: C.ink, margin: 0, lineSpacingMultiple: 1.15,
    });
    // day tag above
    s.addText('DIA', {
      x: cx - 0.5, y: lineY - 1.05, w: 1.0, h: 0.3, align: 'center',
      fontFace: FONT_BODY, fontSize: 10, color: C.inkSoft, charSpacing: 2, margin: 0,
    });
  });

  addPageNum(s, 2, false);
}

/* ============ SLIDE 3 — POR QUE ISSO IMPORTA ============ */
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Por que uma boa integração importa', {
    x: 0.7, y: 0.5, w: W - 1.4, h: 0.7,
    fontFace: FONT_HEAD, fontSize: 30, bold: true, color: C.forestDeep, margin: 0,
  });
  s.addText('Os primeiros dias definem como a pessoa vai se sentir na empresa pelos próximos anos.', {
    x: 0.7, y: 1.15, w: W - 1.4, h: 0.5,
    fontFace: FONT_BODY, fontSize: 14, color: C.inkSoft, margin: 0,
  });

  const cols = [
    { icon: 'heart', color: C.rose, title: 'Pertencimento', text: 'A pessoa se sente parte do time desde o primeiro dia, não só "mais uma contratação".' },
    { icon: 'compass', color: C.forest, title: 'Clareza', text: 'Processos, ferramentas e expectativas ficam claros — sem depender de tentativa e erro.' },
    { icon: 'users', color: C.gold, title: 'Conexão', text: 'Relações genuínas com o time começam cedo, o que acelera a colaboração no dia a dia.' },
  ];

  const colW = 3.55, gap = 0.5, startX = (W - (colW * 3 + gap * 2)) / 2;
  const cardY = 2.35, cardH = 3.9;

  cols.forEach((c, i) => {
    const x = startX + i * (colW + gap);
    s.addShape('roundRect', {
      x, y: cardY, w: colW, h: cardH, rectRadius: 0.08,
      fill: { color: C.offwhite }, line: { type: 'none' },
      shadow: { type: 'outer', color: '000000', opacity: 0.12, blur: 8, offset: 2, angle: 90 },
    });
    s.addShape('ellipse', {
      x: x + colW / 2 - 0.55, y: cardY + 0.5, w: 1.1, h: 1.1,
      fill: { color: c.color }, line: { type: 'none' },
    });
    s.addImage({
      path: ICON(c.icon, 'white'),
      x: x + colW / 2 - 0.32, y: cardY + 0.72, w: 0.64, h: 0.64,
    });
    s.addText(c.title, {
      x: x + 0.25, y: cardY + 1.85, w: colW - 0.5, h: 0.5, align: 'center',
      fontFace: FONT_HEAD, fontSize: 18, bold: true, color: C.forestDeep, margin: 0,
    });
    s.addText(c.text, {
      x: x + 0.4, y: cardY + 2.35, w: colW - 0.8, h: 1.4, align: 'center',
      fontFace: FONT_BODY, fontSize: 12.5, color: C.ink, margin: 0, lineSpacingMultiple: 1.25,
    });
  });

  addPageNum(s, 3, false);
}

/* ============ DAY SLIDES (4-8) ============ */
const dayData = [
  {
    n: '01', color: C.forest, icon: 'home',
    theme: 'Seja bem-vindo(a) à nossa casa',
    objective: 'Acolher a pessoa nova, apresentar a cultura, os valores e a estrutura da empresa.',
    activityLabel: 'Mapa de Boas-Vindas',
    activityText: 'Com um mapa simples da empresa em mãos, conheça e anote pelo menos 3 pessoas de áreas diferentes ao longo do dia.',
    extra: ['Recepção calorosa com gestor e RH', 'Apresentação institucional: história, missão e valores', 'Entrega do kit de boas-vindas', 'Tour pelo escritório e apresentação da equipe'],
  },
  {
    n: '02', color: C.gold, icon: 'settings',
    theme: 'Como fazemos as coisas por aqui',
    objective: 'Apresentar processos administrativos, políticas internas e ferramentas do dia a dia.',
    activityLabel: 'Simulação Guiada',
    activityText: 'Com apoio de um colega padrinho/madrinha, realize uma tarefa administrativa real do início ao fim.',
    extra: ['Políticas internas e código de conduta', 'Treinamento nos sistemas e ferramentas', 'Fluxos de aprovação e solicitações', 'Roda de conversa com o RH'],
  },
  {
    n: '03', color: C.rose, icon: 'users',
    theme: 'Conhecendo meu time e minha função',
    objective: 'Aprofundar o entendimento sobre responsabilidades e como o trabalho se conecta com outras áreas.',
    activityLabel: 'Meu Primeiro Mini-Projeto',
    activityText: 'Uma pequena entrega real e de baixo risco, com feedback do gestor ou padrinho/madrinha ao final do dia.',
    extra: ['1:1 com o gestor direto', 'Detalhamento das rotinas do cargo', 'Principais stakeholders internos', 'Job shadowing com colega experiente'],
  },
  {
    n: '04', color: C.forest, icon: 'message',
    theme: 'Construindo relações e colaboração',
    objective: 'Fortalecer vínculos interpessoais e apresentar canais de apoio e desenvolvimento.',
    activityLabel: 'Roda de Perguntas sem Filtro',
    activityText: 'Em um momento informal, compartilhe 3 perguntas que ainda tem — mesmo que pareçam "bobas" — num ambiente leve e sem julgamentos.',
    extra: ['Almoço ou momento informal com o time', 'Canais de comunicação interna', 'Trilhas de desenvolvimento e carreira', 'Encontro com áreas parceiras'],
  },
  {
    n: '05', color: C.gold, icon: 'compass',
    theme: 'Consolidando a jornada, olhando para frente',
    objective: 'Revisar o aprendizado da semana e alinhar expectativas para os próximos passos.',
    activityLabel: 'Carta para o Meu Eu Futuro',
    activityText: 'Um breve registro sobre expectativas e sentimentos dessa primeira semana, entregue de volta no marco de 90 dias.',
    extra: ['Roda de feedback sobre a semana', 'Metas e prioridades com o gestor', 'Pesquisa de satisfação do processo', 'Momento de celebração com o time'],
  },
];

dayData.forEach((d, idx) => {
  const s = pres.addSlide();
  s.background = { color: C.white };

  // left column band
  const bandW = 3.7;
  s.addShape('rect', { x: 0, y: 0, w: bandW, h: H, fill: { color: d.color }, line: { type: 'none' } });

  s.addText('DIA', {
    x: 0.6, y: 0.85, w: 2.5, h: 0.4,
    fontFace: FONT_BODY, fontSize: 14, color: 'FFFFFF', charSpacing: 4, margin: 0,
  });
  s.addText(d.n, {
    x: 0.55, y: 1.15, w: 2.6, h: 1.7,
    fontFace: FONT_HEAD, fontSize: 100, bold: true, color: 'FFFFFF', margin: 0,
  });

  s.addShape('ellipse', {
    x: 0.6, y: 3.15, w: 1.15, h: 1.15,
    fill: { color: 'FFFFFF', transparency: 12 }, line: { type: 'none' },
  });
  s.addImage({ path: ICON(d.icon, 'white'), x: 0.85, y: 3.4, w: 0.65, h: 0.65 });

  s.addText('PROGRAMA DE INTEGRAÇÃO', {
    x: 0.6, y: H - 0.75, w: bandW - 1.0, h: 0.4,
    fontFace: FONT_BODY, fontSize: 9.5, color: 'FFFFFF', charSpacing: 1.5, margin: 0,
  });

  // right content
  const rx = bandW + 0.6;
  const rw = W - bandW - 1.2;

  s.addText(d.theme, {
    x: rx, y: 0.5, w: rw, h: 1.15,
    fontFace: FONT_HEAD, fontSize: 24, bold: true, color: C.forestDeep, margin: 0, lineSpacingMultiple: 1.1, valign: 'top',
  });

  s.addText('OBJETIVO', {
    x: rx, y: 1.78, w: rw, h: 0.3,
    fontFace: FONT_BODY, fontSize: 11, bold: true, color: d.color, charSpacing: 2, margin: 0,
  });
  s.addText(d.objective, {
    x: rx, y: 2.1, w: rw, h: 0.7,
    fontFace: FONT_BODY, fontSize: 14, color: C.ink, margin: 0, lineSpacingMultiple: 1.25,
  });

  // activity card
  s.addShape('roundRect', {
    x: rx, y: 2.95, w: rw, h: 1.55, rectRadius: 0.06,
    fill: { color: C.cardTint }, line: { type: 'none' },
  });
  s.addText('ATIVIDADE PRÁTICA', {
    x: rx + 0.3, y: 3.12, w: rw - 0.6, h: 0.3,
    fontFace: FONT_BODY, fontSize: 10.5, bold: true, color: C.forest, charSpacing: 2, margin: 0,
  });
  s.addText([
    { text: d.activityLabel + '  —  ', options: { bold: true, color: C.forestDeep } },
    { text: d.activityText, options: { color: C.ink } },
  ], {
    x: rx + 0.3, y: 3.45, w: rw - 0.6, h: 0.95,
    fontFace: FONT_BODY, fontSize: 12.5, margin: 0, lineSpacingMultiple: 1.25, valign: 'top',
  });

  // schedule checklist
  s.addText('NO DIA', {
    x: rx, y: 4.75, w: rw, h: 0.3,
    fontFace: FONT_BODY, fontSize: 11, bold: true, color: d.color, charSpacing: 2, margin: 0,
  });

  const bulletItems = d.extra.map((t, i) => ({
    text: t,
    options: { bullet: { code: '25CF', indent: 18 }, breakLine: i !== d.extra.length - 1, color: C.ink },
  }));
  s.addText(bulletItems, {
    x: rx, y: 5.08, w: rw, h: 2.0,
    fontFace: FONT_BODY, fontSize: 12.5, margin: 0, lineSpacingMultiple: 1.35, paraSpaceAfter: 6,
  });

  addPageNum(s, 4 + idx, false);
});

/* ============ SLIDE 9 — QUEM CAMINHA COM VOCÊ ============ */
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Quem caminha com você', {
    x: 0.7, y: 0.5, w: W - 1.4, h: 0.7,
    fontFace: FONT_HEAD, fontSize: 32, bold: true, color: C.forestDeep, margin: 0,
  });
  s.addText('Ninguém percorre essa trilha sozinho(a) — esses são os apoios de cada etapa.', {
    x: 0.7, y: 1.15, w: W - 1.4, h: 0.5,
    fontFace: FONT_BODY, fontSize: 14, color: C.inkSoft, margin: 0,
  });

  const rows = [
    { icon: 'userCheck', color: C.forest, title: 'Padrinho / Madrinha', text: 'Colega de referência que acompanha o dia a dia, tira dúvidas e apresenta o time de perto.' },
    { icon: 'target', color: C.gold, title: 'Gestor(a) direto(a)', text: 'Alinha expectativas, define prioridades e acompanha a evolução nas primeiras semanas.' },
    { icon: 'smile', color: C.rose, title: 'Time de RH', text: 'Está disponível durante toda a trilha para acolher, orientar e ouvir qualquer dúvida ou feedback.' },
  ];

  const rowH = 1.45, startY = 2.15, x0 = 0.9, rw = W - 1.8;
  rows.forEach((r, i) => {
    const y = startY + i * (rowH + 0.15);
    s.addShape('roundRect', {
      x: x0, y, w: rw, h: rowH, rectRadius: 0.06,
      fill: { color: C.offwhite }, line: { type: 'none' },
    });
    s.addShape('ellipse', { x: x0 + 0.35, y: y + rowH / 2 - 0.45, w: 0.9, h: 0.9, fill: { color: r.color }, line: { type: 'none' } });
    s.addImage({ path: ICON(r.icon, 'white'), x: x0 + 0.56, y: y + rowH / 2 - 0.24, w: 0.48, h: 0.48 });

    s.addText(r.title, {
      x: x0 + 1.55, y: y + 0.2, w: 3.2, h: 0.5,
      fontFace: FONT_HEAD, fontSize: 17, bold: true, color: C.forestDeep, margin: 0, valign: 'middle',
    });
    s.addText(r.text, {
      x: x0 + 4.7, y: y + 0.18, w: rw - 4.9, h: rowH - 0.36,
      fontFace: FONT_BODY, fontSize: 13, color: C.ink, margin: 0, valign: 'middle', lineSpacingMultiple: 1.2,
    });
  });

  addPageNum(s, 9, false);
}

/* ============ SLIDE 10 — DICAS PARA RH E GESTORES ============ */
{
  const s = pres.addSlide();
  s.background = { color: C.white };

  s.addText('Dicas para RH e gestores', {
    x: 0.7, y: 0.5, w: W - 1.4, h: 0.7,
    fontFace: FONT_HEAD, fontSize: 32, bold: true, color: C.forestDeep, margin: 0,
  });
  s.addText('Pequenos gestos que fazem toda a diferença na experiência de integração.', {
    x: 0.7, y: 1.15, w: W - 1.4, h: 0.5,
    fontFace: FONT_BODY, fontSize: 14, color: C.inkSoft, margin: 0,
  });

  const tips = [
    { icon: 'userCheck', text: 'Designe sempre um padrinho/madrinha para acompanhar a pessoa nova.' },
    { icon: 'heart', text: 'Reserve momentos de escuta ativa — acolher é tão importante quanto ensinar.' },
    { icon: 'compass', text: 'Adapte o ritmo conforme o perfil: cada pessoa absorve informação de um jeito.' },
    { icon: 'checkSquare', text: 'Agende um checkpoint aos 30 dias para reforçar o vínculo criado na trilha.' },
  ];

  const colW = (W - 1.8 - 0.5) / 2, gap = 0.5;
  const cardH = 1.9, startY = 2.15, x0 = 0.9;

  tips.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (colW + gap);
    const y = startY + row * (cardH + 0.35);
    s.addShape('roundRect', {
      x, y, w: colW, h: cardH, rectRadius: 0.06,
      fill: { color: C.offwhite }, line: { type: 'none' },
    });
    s.addShape('ellipse', { x: x + 0.35, y: y + 0.35, w: 0.75, h: 0.75, fill: { color: [C.forest, C.gold, C.rose, C.forest][i] }, line: { type: 'none' } });
    s.addImage({ path: ICON(t.icon, 'white'), x: x + 0.535, y: y + 0.535, w: 0.38, h: 0.38 });
    s.addText(t.text, {
      x: x + 1.35, y: y + 0.25, w: colW - 1.65, h: cardH - 0.5,
      fontFace: FONT_BODY, fontSize: 13.5, color: C.ink, margin: 0, valign: 'middle', lineSpacingMultiple: 1.25,
    });
  });

  addPageNum(s, 10, false);
}

/* ============ SLIDE 11 — CLOSING ============ */
{
  const s = pres.addSlide();
  s.background = { color: C.forest };

  s.addShape('ellipse', { x: W / 2 - 0.75, y: 0.9, w: 1.5, h: 1.5, fill: { color: 'FFFFFF', transparency: 12 }, line: { type: 'none' } });
  s.addImage({ path: ICON('heart', 'gold'), x: W / 2 - 0.42, y: 1.22, w: 0.84, h: 0.84 });

  s.addText('"O primeiro dia de alguém em uma empresa\nnunca deveria parecer o primeiro dia de aula —\ndeveria parecer chegar em casa."', {
    x: 1.5, y: 2.85, w: W - 3, h: 1.8, align: 'center',
    fontFace: FONT_HEAD, fontSize: 22, italic: true, color: 'FFFFFF', lineSpacingMultiple: 1.3, margin: 0,
  });

  s.addText('Seja muito bem-vindo(a).', {
    x: 0, y: 4.9, w: W, h: 0.6, align: 'center',
    fontFace: FONT_HEAD, fontSize: 22, bold: true, color: C.gold, margin: 0,
  });

  s.addText('Dúvidas em qualquer momento da trilha? Fale com seu(sua) padrinho/madrinha\nou com o time de Recursos Humanos.', {
    x: 0, y: 5.55, w: W, h: 0.7, align: 'center',
    fontFace: FONT_BODY, fontSize: 13, color: 'D8D2C2', margin: 0, lineSpacingMultiple: 1.3,
  });
}

pres.writeFile({ fileName: 'trilha-integracao-onboarding.pptx' }).then(() => {
  console.log('PPTX criado com sucesso');
});

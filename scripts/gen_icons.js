const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const fs = require('fs');
const fi = require('react-icons/fi');

const icons = {
  // básicos / onboarding
  home: 'FiHome',
  settings: 'FiSettings',
  users: 'FiUsers',
  message: 'FiMessageCircle',
  compass: 'FiCompass',
  userCheck: 'FiUserCheck',
  checkSquare: 'FiCheckSquare',
  heart: 'FiHeart',
  flag: 'FiFlag',
  target: 'FiTarget',
  bookOpen: 'FiBookOpen',
  coffee: 'FiCoffee',
  shield: 'FiShield',
  smile: 'FiSmile',
  mapPin: 'FiMapPin',
  // IA / tecnologia (treinamentos técnicos)
  cpu: 'FiCpu',
  zap: 'FiZap',
  database: 'FiDatabase',
  trendingUp: 'FiTrendingUp',
  messageSquare: 'FiMessageSquare',
  barChart: 'FiBarChart2',
  layers: 'FiLayers',
  code: 'FiCode',
  search: 'FiSearch',
  clock: 'FiClock',
  fileText: 'FiFileText',
  award: 'FiAward',
};
// Para adicionar um novo ícone: escolha o nome do componente em
// https://react-icons.github.io/react-icons/icons/fi/ e inclua aqui como
// "chaveAmigavel: 'FiNomeDoComponente'".

const colors = {
  forest: '1F3D2E',
  gold: 'C4924A',
  rose: 'B4707A',
  white: 'FFFFFF',
  ink: '2A2620',
};

async function run() {
  for (const [name, compName] of Object.entries(icons)) {
    const Comp = fi[compName];
    for (const [colorName, hex] of Object.entries(colors)) {
      const svgString = ReactDOMServer.renderToStaticMarkup(
        React.createElement(Comp, { size: 256, color: '#' + hex, strokeWidth: 1.6 })
      );
      const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 24 24">${svgString.match(/<svg[^>]*>(.*)<\/svg>/s)[1]}</svg>`;
      const outPath = `icons/${name}_${colorName}.png`;
      await sharp(Buffer.from(fullSvg)).resize(256, 256).png().toFile(outPath);
      console.log('wrote', outPath);
    }
  }
}

run().catch(e => { console.error(e); process.exit(1); });

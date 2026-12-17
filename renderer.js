const i18n = {
  es: {
    groupSpace: 'ESPACIO', groupManage: 'GESTIÓN',
    navOverview: 'Resumen', navAssets: 'Activos', navActivity: 'Actividad',
    navAi: 'Larp AI', navWidgets: 'Widgets', navSettings: 'Ajustes',
    demoMode: 'Modo demostración', noRealFunds: 'Sin fondos reales',
    user: 'Usuario', localProfile: 'Perfil local',
    personalSpace: 'TU ESPACIO PERSONAL', simData: 'Datos simulados',
    totalBalance: 'BALANCE TOTAL SIMULADO', thisMonth: 'este mes',
    testWallet: 'CARTERA DE PRUEBA', demoValuesNote: 'Valores ficticios para explorar la interfaz',
    yourAssets: 'Tus activos', viewAll: 'Ver todos ↗',
    performance: 'Rendimiento', portfolioDemo: 'Valor de cartera · Demo',
    recentActivity: 'Actividad reciente', sampleMovements: 'Movimientos de ejemplo',
    demoPortfolio: 'Portafolio de demostración', assetSub: 'Saldos, precios y peso ficticio por activo',
    backOverview: '← Volver a Resumen',
    activityTitle: 'Historial de actividad simulada', activitySub: 'Movimientos educativos sin conexión a blockchain',
    filterAll: 'Todos', filterReceived: 'Recibidos', filterSent: 'Enviados', filterSwap: 'Swap', filterDeposit: 'Depósitos',
    aiSub: 'Asistente educativo local · Sin claves API expuestas', clearChat: 'Limpiar chat', send: 'Enviar',
    widgetStatus: 'Widget de estado', widgetStatusSub: 'Resumen rápido del entorno local',
    runMode: 'Modo de ejecución', runModeSub: 'Simulación educativa en escritorio',
    keyCustody: 'Custodia de claves', keyCustodySub: 'Deshabilitada por diseño', readOnly: 'Solo lectura',
    widgetDist: 'Widget de distribución', widgetDistSub: 'Peso aproximado en cartera demo',
    mainAssets: 'Activos principales simulados', altAssets: 'Liquidez y red alternativa demo',
    settingsTitle: 'Ajustes de la aplicación', settingsSub: 'Personalización visual y preferencias locales',
    visualTheme: 'Tema visual', visualThemeSub: 'Alterna entre modo oscuro y modo claro', toggleTheme: 'Cambiar tema',
    uiLang: 'Idioma de la interfaz', uiLangSub: 'Alterna entre Español (ES) e Inglés (EN)',
    accentColor: 'Color de acento', accentColorSub: 'Personaliza el color principal de la interfaz',
    secScope: 'Seguridad y alcance', secScopeSub: 'Modo demostración activo · Sin fondos reales ni claves privadas', active: 'Activo',
    footerNote: 'Prototipo educativo · No conecta con blockchains'
  },
  en: {
    groupSpace: 'SPACE', groupManage: 'MANAGEMENT',
    navOverview: 'Overview', navAssets: 'Assets', navActivity: 'Activity',
    navAi: 'Larp AI', navWidgets: 'Widgets', navSettings: 'Settings',
    demoMode: 'Demo mode', noRealFunds: 'No real funds',
    user: 'User', localProfile: 'Local profile',
    personalSpace: 'YOUR PERSONAL SPACE', simData: 'Simulated data',
    totalBalance: 'SIMULATED TOTAL BALANCE', thisMonth: 'this month',
    testWallet: 'TEST WALLET', demoValuesNote: 'Mock values to explore the interface',
    yourAssets: 'Your assets', viewAll: 'View all ↗',
    performance: 'Performance', portfolioDemo: 'Portfolio value · Demo',
    recentActivity: 'Recent activity', sampleMovements: 'Sample movements',
    demoPortfolio: 'Demo portfolio', assetSub: 'Mock balances, prices and allocation per asset',
    backOverview: '← Back to Overview',
    activityTitle: 'Simulated activity history', activitySub: 'Educational movements with no blockchain connection',
    filterAll: 'All', filterReceived: 'Received', filterSent: 'Sent', filterSwap: 'Swap', filterDeposit: 'Depósitos',
    aiSub: 'Local educational assistant · No API keys exposed', clearChat: 'Clear chat', send: 'Send',
    widgetStatus: 'Status widget', widgetStatusSub: 'Quick summary of local environment',
    runMode: 'Execution mode', runModeSub: 'Desktop educational simulation',
    keyCustody: 'Key custody', keyCustodySub: 'Disabled by design', readOnly: 'Read only',
    widgetDist: 'Allocation widget', widgetDistSub: 'Approximate weight in demo portfolio',
    mainAssets: 'Main simulated assets', altAssets: 'Liquidity & alternative demo network',
    settingsTitle: 'Application settings', settingsSub: 'Visual customization and local preferences',
    visualTheme: 'Visual theme', visualThemeSub: 'Switch between dark and light mode', toggleTheme: 'Toggle theme',
    uiLang: 'Interface language', uiLangSub: 'Switch between Spanish (ES) and English (EN)',
    accentColor: 'Accent color', accentColorSub: 'Customize the main interface color',
    secScope: 'Security & scope', secScopeSub: 'Demo mode active · No real funds or private keys', active: 'Active',
    footerNote: 'Educational prototype · Does not connect to blockchains'
  }
};

const pageTitleKey = {
  overview: 'navOverview',
  assets: 'navAssets',
  activity: 'navActivity',
  ai: 'navAi',
  widgets: 'navWidgets',
  settings: 'navSettings'
};

const assetsData = [
  { symbol: 'BTC', name: 'Bitcoin', cls: 'btc', icon: '₿', usd: '$12,430.00', amount: '0.1824 BTC', price: '$68,146.93', share: '50.4%', spark: '╱╲╱╱' },
  { symbol: 'ETH', name: 'Ethereum', cls: 'eth', icon: '◆', usd: '$6,820.52', amount: '2.4100 ETH', price: '$2,830.09', share: '27.6%', spark: '╱╱╲╱' },
  { symbol: 'SOL', name: 'Solana', cls: 'sol', icon: '◎', usd: '$3,240.00', amount: '18.500 SOL', price: '$175.14', share: '13.1%', spark: '╲╱╲╱' },
  { symbol: 'USDC', name: 'USD Coin', cls: 'usdc', icon: '$', usd: '$2,190.00', amount: '2,190 USDC', price: '$1.00', share: '8.9%', spark: '━━━━' }
];

const add = (es, en) => { Object.assign(i18n.es, es); Object.assign(i18n.en, en); };
const words = {
  allStatus: ['Todos los estados','All statuses'], completed: ['Completado','Completed'], pending: ['Pendiente','Pending'], failed: ['Fallido','Failed'],
  received: ['Recibido','Received'], sent: ['Enviado','Sent'], swap: ['Swap','Swap'], deposit: ['Depósito demo','Demo deposit'],
  empty: ['No hay movimientos con esos filtros.','No movements match these filters.'],
  price: ['Precio demo','Demo price'], value: ['Valor','Value'], amount: ['Cantidad','Amount'], weight: ['Peso','Weight'], network: ['Red','Network'],
  pick: ['Elige un activo para ver su detalle.','Pick an asset to see its details.'],
  q1: ['¿Qué es una blockchain?','What is a blockchain?'], q2: ['Explícame mi portafolio demo','Explain my demo portfolio'], q3: ['¿Qué es el gas?','What is gas?'], q4: ['¿Qué es USDC?','What is USDC?'],
  ph: ['Pregunta sobre redes, tokens, comisiones o tus datos demo...','Ask about networks, tokens, fees or your demo data...'],
  hello: ['Hola, soy Larp AI, un asistente educativo local con respuestas predefinidas. ¿Qué quieres explorar?','Hi, I am Larp AI, a local educational assistant with predefined answers. What would you like to explore?'],
  blockchain: ['Una blockchain es un registro compartido entre muchos equipos. Las transacciones se agrupan en bloques enlazados con criptografía, lo que hace muy difícil alterar el historial.','A blockchain is a ledger shared by many computers. Transactions are grouped into cryptographically linked blocks, which makes history very hard to alter.'],
  nets: ['Cada red tiene sus reglas y moneda nativa: Bitcoin (BTC, prueba de trabajo), Ethereum (ETH, prueba de participación y contratos inteligentes) y Solana (SOL, alto rendimiento).','Each network has its own rules and native coin: Bitcoin (BTC, proof of work), Ethereum (ETH, proof of stake and smart contracts) and Solana (SOL, high throughput).'],
  token: ['Una moneda nativa pertenece a su red (BTC, ETH, SOL). Un token se crea mediante un contrato o programa sobre una red existente, como USDC.','A native coin belongs to its network (BTC, ETH, SOL). A token is created by a contract or program on an existing network, such as USDC.'],
  gas: ['La comisión paga el procesamiento de una transacción. En Ethereum se llama gas y sube cuando la red está congestionada. En esta demo no se cobra nada.','A fee pays for processing a transaction. On Ethereum it is called gas and rises when the network is busy. Nothing is charged in this demo.'],
  usdc: ['USDC es una stablecoin que busca valer 1 dólar. Puede perder esa paridad y depende de su emisor. Aquí tienes 2,190 USDC ficticios.','USDC is a stablecoin that aims to be worth 1 dollar. It can lose that peg and depends on its issuer. Here you hold 2,190 fictional USDC.'],
  wallet: ['Una cartera real gestiona claves que autorizan movimientos. Nunca compartas tu frase semilla ni tu clave privada. Larp Wallet no crea, pide ni guarda ninguna.','A real wallet manages keys that authorise transfers. Never share your seed phrase or private key. Larp Wallet does not create, request or store any.'],
  swap: ['Un swap intercambia un activo por otro. En redes reales suele implicar comisiones y deslizamiento de precio.','A swap exchanges one asset for another. On real networks it usually involves fees and price slippage.'],
  portfolio: ['Cartera demo: $24,680.52 ficticios. BTC 50.4%, ETH 27.6%, SOL 13.1% y USDC 8.9%.','Demo portfolio: a fictional $24,680.52. BTC 50.4%, ETH 27.6%, SOL 13.1% and USDC 8.9%.'],
  fallback: ['No tengo una respuesta para eso. Prueba con blockchain, redes, tokens, gas, swaps, USDC, carteras o tu portafolio demo.','I have no answer for that. Try blockchain, networks, tokens, gas, swaps, USDC, wallets or your demo portfolio.'],
  secret: ['Eso parece una clave privada o frase semilla. No lo guardé. Nunca escribas secretos reales en ninguna app de demostración.','That looks like a private key or seed phrase. I did not save it. Never type real secrets into a demo app.']
};
for (const [k, [es, en]] of Object.entries(words)) add({ [k]: es }, { [k]: en });
const t = k => i18n[state.lang][k] || k;

// Fechas fijas de ejemplo (demo)
const activityData = [
  ['received','↓','BTC','2026-12-17T10:42','completed','+0.025 BTC'],
  ['sent','↑','ETH','2026-12-16T16:20','completed','-0.120 ETH'],
  ['swap','⇄','SOL','2026-12-14T09:15','completed','2 SOL → 350.28 USDC'],
  ['deposit','＋','USDC','2026-12-10T18:05','completed','+500 USDC'],
  ['sent','↑','SOL','2026-12-08T12:30','failed','-1.5 SOL'],
  ['received','↓','ETH','2026-12-05T08:11','pending','+0.050 ETH']
].map(([type, icon, asset, date, status, amount]) => ({ type, icon, asset, date, status, amount }));

const chartRanges = {
  '7D': [24211,24390,24280,24510,24450,24600,24680.52],
  '1M': [23545,23900,23700,24250,24100,24500,24680.52],
  '3M': [21918,22600,22100,23300,23900,23700,24680.52],
  '1Y': [17833,19200,18500,21000,20400,23100,24680.52]
};
const rangeDays = { '7D': 7, '1M': 30, '3M': 90, '1Y': 365 };

const networks = { BTC: 'Bitcoin', ETH: 'Ethereum', SOL: 'Solana', USDC: 'Ethereum (demo)' };
const load = (k, ok, def) => { try { const v = localStorage.getItem(k); return ok.includes(v) ? v : def; } catch { return def; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const accents = [...document.querySelectorAll('.swatch')].map(s => s.dataset.color);
let state = {
  lang: load('larp_lang', ['es','en'], 'es'), theme: load('larp_theme', ['dark','light'], 'dark'),
  accent: load('larp_accent', accents, '#8b7cff'), page: 'overview', filter: 'all', status: 'all', range: '1M', asset: null
};
let chat = [];
try { const v = JSON.parse(localStorage.getItem('larp_chat')); if (Array.isArray(v)) chat = v.filter(m => m && (typeof m.t === 'string' || words[m.k])); } catch {}

const $ = id => document.getElementById(id);
const all = q => document.querySelectorAll(q);
const fmtDate = (d, o) => new Intl.DateTimeFormat(state.lang === 'es' ? 'es-CO' : 'en-US', o).format(d);

function renderAssets() {
  const card = a => `<article data-asset="${a.symbol}" tabindex="0" role="button"><i class="coin ${a.cls}">${a.icon}</i>
    <div><b>${a.name}</b><small>${a.symbol}</small></div><strong>${a.usd}<small>${a.amount}</small></strong><label>${a.spark}</label></article>`;
  $('overviewAssets').innerHTML = $('assetsList').innerHTML = assetsData.map(card).join('');
  const a = assetsData.find(x => x.symbol === state.asset);
  $('assetDetail').innerHTML = !a ? `<small>${t('pick')}</small>` :
    `<h2>${a.name} (${a.symbol}) · DEMO</h2><dl>${[['value',a.usd],['amount',a.amount],['price',a.price],['weight',a.share],['network',networks[a.symbol]]]
      .map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>${activityData.filter(i => i.asset === a.symbol).map(row).join('')}`;
}

function row(i) {
  return `<div class="activity"><i>${i.icon}</i><div><b>${t(i.type)} · ${i.asset}</b>
    <small>${fmtDate(new Date(i.date), { dateStyle: 'medium', timeStyle: 'short' })} · <span class="st ${i.status}">${t(i.status)}</span> · Demo</small></div>
    <strong class="${i.amount[0] === '+' && i.status === 'completed' ? 'gain' : ''}">${i.amount}</strong></div>`;
}

function renderActivity() {
  $('overviewActivity').innerHTML = activityData.slice(0, 3).map(row).join('');
  const list = activityData.filter(i => (state.filter === 'all' || i.type === state.filter) && (state.status === 'all' || i.status === state.status));
  $('activityFull').innerHTML = list.map(row).join('') || `<p>${t('empty')}</p>`;
}

function updateChart() {
  const v = chartRanges[state.range];
  const min = Math.min(...v) * 0.98, max = Math.max(...v) * 1.01;
  const line = v.map((n, i) => `${i ? 'L' : 'M'}${(i * 700 / (v.length - 1)).toFixed(1)} ${(190 - (n - min) / (max - min) * 190).toFixed(1)}`).join(' ');
  $('chartLine').setAttribute('d', line);
  $('chartArea').setAttribute('d', line + ' V190 H0Z');
  $('chartY').innerHTML = [3,2,1,0].map(i => `<span>$${((min + (max - min) * i / 3) / 1000).toFixed(1)}k</span>`).join('');
  const end = new Date('2026-12-17T12:00');
  $('chartX').innerHTML = [4,3,2,1,0].map(i => `<span>${fmtDate(new Date(end - rangeDays[state.range] * i / 4 * 864e5),
    state.range === '1Y' ? { month: 'short', year: '2-digit' } : { day: 'numeric', month: 'short' })}</span>`).join('');
  $('heroGain').innerHTML = `↗ +${((v.at(-1) / v[0] - 1) * 100).toFixed(2)}% <span>${state.lang === 'es' ? 'en' : 'in'} ${state.range}</span>`;
}

function renderChat() {
  const box = $('chatBox');
  box.replaceChildren(...[{ k: 'hello' }, ...chat].map(m => {
    const d = document.createElement('div');
    d.className = 'msg ' + (m.k ? 'ai' : 'user');
    d.textContent = m.k ? t(m.k) : m.t;
    return d;
  }));
  box.scrollTop = box.scrollHeight;
}

const topics = [
  ['usdc', /usdc|stable|estable/], ['gas', /\bgas\b|comision|\bfees?\b/], ['swap', /swap|intercambi/],
  ['portfolio', /portafolio|portfolio|balance|saldo|cartera demo|mis? (datos|activos)/], ['wallet', /wallet|cartera|billetera|semilla|seed|clave|key/],
  ['token', /token/], ['nets', /\bredes?\b|network|bitcoin|ethereum|solana|\b(btc|eth|sol)\b/], ['blockchain', /blockchain|cadena|bloque/]
];
function ask(text) {
  const q = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const secret = /\b(0x)?[0-9a-f]{64}\b|\b[1-9a-hj-np-z]{50,90}\b/.test(q) || /^([a-z]{3,8}\s+){11,23}[a-z]{3,8}$/.test(text.trim());
  if (secret) chat.push({ k: 'secret' });
  else chat.push({ t: text }, { k: (topics.find(([, r]) => r.test(q)) || ['fallback'])[0] });
  chat = chat.slice(-60);
  save('larp_chat', JSON.stringify(chat));
  renderChat();
}

function setPage(page) {
  state.page = pageTitleKey[page] ? page : 'overview';
  all('[data-view]').forEach(v => {
    const on = v.dataset.view === state.page;
    v.classList.toggle('active', on);
    v.hidden = !on;
  });
  all('.nav').forEach(b => b.classList.toggle('active', b.dataset.page === state.page));
  $('pageTitle').textContent = t(pageTitleKey[state.page]);
  window.scrollTo(0, 0);
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  all('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $('chatInput').placeholder = t('ph');
  $('pageTitle').textContent = t(pageTitleKey[state.page]);
  renderAssets(); renderActivity(); updateChart(); renderChat();
}
const toggleLang = () => { state.lang = state.lang === 'es' ? 'en' : 'es'; save('larp_lang', state.lang); applyTranslations(); };
const applyTheme = () => { document.body.classList.toggle('light', state.theme === 'light'); save('larp_theme', state.theme); };
const toggleTheme = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyTheme(); };
function applyAccent(color) {
  state.accent = color;
  document.documentElement.style.setProperty('--accent', color);
  save('larp_accent', color);
  all('.swatch').forEach(s => s.classList.toggle('active', s.dataset.color === color));
}

const on = (id, ev, fn) => $(id).addEventListener(ev, fn);
on('lang', 'click', toggleLang); on('settingsLangBtn', 'click', toggleLang);
on('theme', 'click', toggleTheme); on('settingsThemeBtn', 'click', toggleTheme);
on('range', 'change', e => { state.range = e.target.value; updateChart(); });
on('statusFilter', 'change', e => { state.status = e.target.value; renderActivity(); });
all('[data-page]').forEach(b => b.addEventListener('click', () => setPage(b.dataset.page)));
all('[data-filter]').forEach(b => b.addEventListener('click', () => {
  state.filter = b.dataset.filter;
  all('[data-filter]').forEach(x => x.classList.toggle('active', x === b));
  renderActivity();
}));
all('.swatch').forEach(s => s.addEventListener('click', () => applyAccent(s.dataset.color)));
const openAsset = e => {
  const card = e.target.closest('[data-asset]');
  if (!card || (e.type === 'keydown' && e.key !== 'Enter')) return;
  state.asset = card.dataset.asset; renderAssets(); setPage('assets');
};
document.addEventListener('click', openAsset); document.addEventListener('keydown', openAsset);
on('chatForm', 'submit', e => { e.preventDefault(); const v = $('chatInput').value.trim(); $('chatInput').value = ''; if (v) ask(v); });
all('.ai-quick').forEach(b => b.addEventListener('click', () => ask(b.textContent)));
on('clearChat', 'click', () => { chat = []; save('larp_chat', '[]'); renderChat(); });

applyTheme(); applyAccent(state.accent); applyTranslations(); setPage('overview');

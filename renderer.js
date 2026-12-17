const dict = {
  es: {overview:'Resumen',assets:'Activos',activity:'Actividad',widgets:'Widgets',settings:'Ajustes'},
  en: {overview:'Overview',assets:'Assets',activity:'Activity',widgets:'Widgets',settings:'Settings'}
};
let lang = 'es';
document.getElementById('lang').onclick = () => {
  lang = lang === 'es' ? 'en' : 'es';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-page]').forEach(b => {
    const k = b.dataset.page;
    b.textContent = ({overview:'▦ ',assets:'◈ ',activity:'↗ ',widgets:'▤ ',settings:'⚙ '})[k] + dict[lang][k];
  });
  document.getElementById('pageTitle').textContent = dict[lang].overview;
};
document.getElementById('theme').onclick = () => document.body.classList.toggle('light');
document.querySelectorAll('[data-page]').forEach(b => b.onclick = () => {
  document.querySelectorAll('.nav').forEach(n => n.classList.toggle('active', n === b));
  document.getElementById('pageTitle').textContent = dict[lang][b.dataset.page] || dict[lang].overview;
});

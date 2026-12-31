// Shows one language. It is the last two letters of the address after # (#sk, #guide-sk = the guide in Slovak), so nothing is stored in the browser. Without JavaScript all languages are visible.
const LANGS = ['sk', 'hu', 'en'];
function show() {
  const asked = location.hash.slice(-2), own = (navigator.languages || []).map(x => x.slice(0, 2)).find(x => LANGS.includes(x));
  const now = LANGS.includes(asked) ? asked : own || 'en';
  document.documentElement.lang = now;
  document.querySelectorAll('[data-l]').forEach(x => { x.hidden = x.dataset.l !== now; });
  document.querySelectorAll('nav a').forEach(a => { a.hash === '#' + now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
}
// The chosen language goes along to the other page
document.addEventListener('click', e => { const a = e.target.closest('a[data-page]'); if (a) a.hash = document.documentElement.lang; });
addEventListener('hashchange', show);
show();
// An opened part of the guide starts at the top of the screen, also when a longer one above it has just closed
document.addEventListener('toggle', e => { if (e.target.matches('.guide details') && e.target.open) e.target.scrollIntoView({ block: 'start' }); }, true);

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

/* dark / light theme (synced with Home: data-theme + "theme" key) */
const themeBtn = $('#theme');
function setTheme(t) {
  const mode = t === 'light' ? 'light' : 'dark';
  root.dataset.theme = mode;
  document.body.classList.toggle('light-theme', mode === 'light');
  if (themeBtn) themeBtn.setAttribute('aria-checked', String(mode === 'light'));
  try { localStorage.setItem('theme', mode); } catch (e) {}
}
let saved = 'dark';
try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
setTheme(saved);
if (themeBtn) {
  themeBtn.onclick = () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
}

/* mobile menu */
const menu = $('#menu'), links = $('.nav-links');
if (menu && links) {
  menu.onclick = () => menu.setAttribute('aria-expanded', links.classList.toggle('open'));
  links.onclick = e => {
    if (e.target.closest('a')) {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }
  };
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }
  });
}

/* scroll reveal */
const revealTargets = $$(
  '.section-heading, .journey-text, .journey-highlight, ' +
  '.focus-card, .approach-item, .insights-card, .final-cta'
);
if (!calm && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(el => { el.classList.add('reveal'); reveal.observe(el); });
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

/* progress bar & back to top */
const topBtn = $('#top');
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  const progress = $('#progress');
  if (progress) progress.style.width = (max ? scrollY / max * 100 : 0) + '%';
  if (topBtn) topBtn.classList.toggle('show', scrollY > 450);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
if (topBtn) topBtn.onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });





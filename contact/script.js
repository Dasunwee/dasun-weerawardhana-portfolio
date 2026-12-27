const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

/* dark / light theme */
const themeBtn = $('#theme');
function setTheme(t) {
  const mode = t === 'light' ? 'light' : 'dark';
  root.dataset.theme = mode;
  themeBtn.setAttribute('aria-checked', String(mode === 'light'));
  try { localStorage.setItem('theme', mode); } catch (e) {}
}
let saved = 'dark';
try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
setTheme(saved);
themeBtn.onclick = () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');

/* mobile menu */
const menu = $('#menu'), links = $('.links');
menu.onclick = () => menu.setAttribute('aria-expanded', links.classList.toggle('open'));
links.onclick = () => { links.classList.remove('open'); menu.setAttribute('aria-expanded', false); };

/* typing effect: change these words as you like */
const words = ['Networking', 'Cybersecurity', 'Cisco', 'Microsoft 365', 'Linux'];
let w = 0, i = words[0].length, del = true;
function type() {
  i += del ? -1 : 1;
  const typed = $('#typed');
  if (typed) typed.textContent = words[w].slice(0, i);
  let wait = del ? 50 : 100;
  if (!del && i === words[w].length) { del = true; wait = 1500; }
  else if (del && i === 0) { del = false; w = (w + 1) % words.length; }
  setTimeout(type, wait);
}
if (!calm && $('#typed')) setTimeout(type, 1500);

/* scroll reveal */
const sections = $$('section');
if (!calm && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  sections.forEach(section => { section.classList.add('reveal'); reveal.observe(section); });
} else {
  sections.forEach(section => section.classList.add('visible'));
}

/* progress bar, active link, back to top */
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $('#progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
  $('#top').classList.toggle('show', scrollY > 500);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
$('#top').onclick = () => scrollTo({ top: 0 });

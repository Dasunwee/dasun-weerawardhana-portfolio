const root = document.documentElement;
const themeBtn = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const links = document.querySelector('.links');
const topBtn = document.querySelector('#top');

function setTheme(theme) {
  const mode = theme === 'light' ? 'light' : 'dark';
  root.dataset.theme = mode;
  themeBtn.setAttribute('aria-checked', String(mode === 'light'));
  try {
    localStorage.setItem('theme', mode);
  } catch (error) {
    console.warn('Unable to save the selected theme.', error);
  }
}

let savedTheme = 'dark';
try {
  savedTheme = localStorage.getItem('theme') || 'dark';
} catch (error) {
  console.warn('Unable to read the saved theme.', error);
}
setTheme(savedTheme);

themeBtn.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
});

menu.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});

links.addEventListener('click', event => {
  if (event.target.closest('a')) {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
});

function updateScrollControls() {
  const maxScroll = root.scrollHeight - window.innerHeight;
  document.querySelector('#progress').style.width = `${maxScroll ? window.scrollY / maxScroll * 100 : 0}%`;
  topBtn.classList.toggle('show', window.scrollY > 450);
}

window.addEventListener('scroll', updateScrollControls, { passive: true });
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
updateScrollControls();

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

const themeBtn = $('#theme');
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

const menu = $('#menu');
const navLinks = $('.nav-links');
menu.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});

function closeMenu() {
  navLinks.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

navLinks.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !navLinks.contains(event.target)) closeMenu();
});

const typed = $('#typed');
const typingWords = ['Networking', 'Cybersecurity', 'Cisco', 'Microsoft 365', 'Linux'];
let wordIndex = 0;
let letterIndex = typingWords[0].length;
let deleting = true;

function typeNextLetter() {
  letterIndex += deleting ? -1 : 1;
  typed.textContent = typingWords[wordIndex].slice(0, letterIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && letterIndex === typingWords[wordIndex].length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && letterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
  }
  window.setTimeout(typeNextLetter, delay);
}

if (!reducedMotion && typed) window.setTimeout(typeNextLetter, 1500);

const sectionIds = ['home', 'about', 'skills', 'experience', 'education', 'projects', 'certifications', 'contact'];
const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

function updateActiveNavigation() {
  const marker = window.scrollY + Math.min(window.innerHeight * 0.38, 320);
  let currentSection = sections[0];
  for (const section of sections) {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= marker) currentSection = section;
    else break;
  }
  sectionLinks.forEach(link => {
    const isCurrent = link.getAttribute('href') === `#${currentSection.id}`;
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll(
    '.portfolio-section, .portfolio-section .content-card, .portfolio-section .portfolio-timeline-item'
  ).forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}

const progress = $('#progress');
const topBtn = $('#top');
function updateScrollControls() {
  const maxScroll = root.scrollHeight - window.innerHeight;
  progress.style.width = `${maxScroll ? window.scrollY / maxScroll * 100 : 0}%`;
  topBtn.classList.toggle('show', window.scrollY > 450);
  updateActiveNavigation();
}

window.addEventListener('scroll', updateScrollControls, { passive: true });
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});
updateScrollControls();

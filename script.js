/* ── AUTO AGE ────────────────────────────────────────────── */
(function() {
  const born = new Date(2004, 6, 14); // 14 July 2004 (month is 0-indexed)
  const today = new Date();
  let age = today.getFullYear() - born.getFullYear();
  const m = today.getMonth() - born.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < born.getDate())) age--;
  const el = document.getElementById('age-num');
  if (el) el.textContent = age;
})();


const themeBtn = document.getElementById('toggleTheme');
let isDark = false;

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : '');
  themeBtn.textContent = isDark ? '☀️' : '🌙';
});

/* ── LANGUAGE ───────────────────────────────────────────── */
let currentLang = 'es';
const langBtn = document.getElementById('toggleLang');

langBtn.addEventListener('click', () => {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  translatePage(currentLang);
});

function translatePage(lang) {
  document.querySelectorAll('[data-es]').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.innerHTML = text;
  });
  document.querySelectorAll('[data-ph-' + lang + ']').forEach(el => {
    el.placeholder = el.getAttribute('data-ph-' + lang);
  });
}

/* ── DOWNLOAD CV ────────────────────────────────────────── */
document.getElementById('downloadCV').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = 'CV_IñigoGutierrezLopez.pdf';
  link.download = 'CV_IñigoGutierrezLopez.pdf';
  link.click();
});

/* ── SCROLL SPY ─────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`nav a[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => spyObserver.observe(s));

/* ── REVEAL ON SCROLL ───────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── SKILL BARS ANIMATION ───────────────────────────────── */
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.style.width = fill.dataset.width + '%';
      });
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-group').forEach(g => barObserver.observe(g));

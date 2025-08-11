// script.js — modern interactions, theme toggle, reveal on scroll, simple form handling

(() => {
  // DOM helpers
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));

  // Theme toggle
  const themeBtn = $('#theme-toggle');
  const body = document.body;
  const THEME_KEY = 'aurora_theme';

  function applyTheme(theme){
    body.classList.remove('light','dark');
    body.classList.add(theme);
    themeBtn.textContent = theme === 'light' ? '🌙' : '☀️';
  }

  // load saved theme or system
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(initial);

  themeBtn.addEventListener('click', () => {
    const next = body.classList.contains('light') ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  // Mobile menu toggle (simple)
  const menuBtn = $('#menu-toggle');
  const nav = $('#main-nav');
  menuBtn && menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuBtn.classList.toggle('open');
  });

  // Reveal on scroll using IntersectionObserver
  const revealEls = $$('.reveal');
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12 });

  revealEls.forEach(el => io.observe(el));

  // Smooth scroll for internal links
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          ev.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Contact form (client-side validation + fake send)
  const form = $('#contact-form');
  const note = form && form.querySelector('.form-note');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').trim();
      const email = (data.get('email') || '').trim();
      const message = (data.get('message') || '').trim();

      // Basic validation
      if (!name || !email || !message) {
        note.textContent = 'Please fill in all fields.';
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        note.textContent = 'Please enter a valid email address.';
        return;
      }

      // Fake send (replace with real API if needed)
      note.textContent = 'Sending…';
      setTimeout(() => {
        note.textContent = 'Thanks — message sent! (This is a demo, no real email was sent.)';
        form.reset();
      }, 900);
    });
  }

  // Year in footer
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Tiny perf tweak: prefer-reduced-motion respect
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (rm && rm.matches) {
    revealEls.forEach(el => {
      el.classList.add('is-visible');
      el.style.transition = 'none';
    });
  }

})();

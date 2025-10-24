(function () {
  const root = document.documentElement;
  const body = document.body;

  // Theme persistence
  const THEME_KEY = 'portfolio-theme';
  function getSystemPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function getInitialTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return getSystemPrefersDark() ? 'dark' : 'light';
  }
  function applyTheme(theme) {
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  const themeToggle = document.getElementById('theme-toggle');
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme);
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', initialTheme === 'dark' ? 'true' : 'false');
    themeToggle.addEventListener('click', () => {
      const next = root.classList.contains('light') ? 'dark' : 'light';
      applyTheme(next);
      themeToggle.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
    });
  }

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    siteNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll with offset for sticky header
  function smoothScrollTo(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    link.addEventListener('click', e => {
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        history.pushState(null, '', `#${id}`);
        smoothScrollTo(id);
      }
    });
  });

  // Contact form (client-side only demo)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending…';
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        await new Promise(r => setTimeout(r, 800));
        // Replace with real endpoint call if desired
        status.textContent = 'Thanks! I will get back to you shortly.';
        form.reset();
      } catch (err) {
        status.textContent = 'Something went wrong. Please try again later.';
      }
    });
  }

  // Current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

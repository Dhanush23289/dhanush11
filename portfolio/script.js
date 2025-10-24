/* Theme toggle, mobile nav, smooth scroll, dynamic projects */
(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');
  const projectsGrid = document.getElementById('projects-grid');
  const yearEl = document.getElementById('year');

  // Year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme
  function setTheme(next) {
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    if (themeToggle) themeToggle.textContent = next === 'dark' ? '🌞' : '🌙';
  }
  function toggleTheme() {
    const current = root.getAttribute('data-theme') || 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
    // Initialize icon state
    const current = root.getAttribute('data-theme') || 'light';
    themeToggle.textContent = current === 'dark' ? '🌞' : '🌙';
  }

  // Mobile nav
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', id);
    });
  });

  // Load projects
  async function loadProjects() {
    if (!projectsGrid) return;
    try {
      const res = await fetch('assets/data/projects.json');
      if (!res.ok) throw new Error('Failed to load projects');
      const projects = await res.json();
      renderProjects(projects);
    } catch (err) {
      projectsGrid.innerHTML = '<p>Failed to load projects.</p>';
    }
  }

  function renderProjects(projects) {
    const html = projects.map((p) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="${p.image}" alt="${p.title} screenshot" loading="lazy" />
        </div>
        <div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="project-meta">${p.tech.map((t) => `<span>${t}</span>`).join('')}</div>
        </div>
        <div class="project-links">
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noreferrer noopener">Live</a>` : ''}
          ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noreferrer noopener">Code</a>` : ''}
        </div>
      </article>
    `).join('');
    projectsGrid.innerHTML = html;
  }

  loadProjects();
})();

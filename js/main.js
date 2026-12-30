'use strict';

(function () {
  // Clickjacking defense for static hosts where X-Frame-Options cannot be set
  if (window.top !== window.self) {
    try {
      window.top.location.replace(window.self.location.href);
    } catch (_err) {
      document.documentElement.style.display = 'none';
    }
  }

  const I18N = window.PORTFOLIO_I18N;
  const PROJECTS = window.PORTFOLIO_PROJECTS;
  if (!I18N || !PROJECTS) return;

  const FRANCOPHONE_TIMEZONES = new Set([
    'Europe/Paris',
    'Europe/Brussels',
    'Europe/Luxembourg',
    'Europe/Monaco',
    'Europe/Zurich',
    'America/Montreal',
    'Africa/Douala',
    'Africa/Abidjan',
    'Africa/Dakar',
    'Africa/Libreville',
    'Africa/Kinshasa',
    'Africa/Brazzaville',
    'Africa/Bamako',
    'Africa/Ouagadougou',
    'Africa/Niamey',
    'Africa/Lome',
    'Africa/Porto-Novo',
    'Africa/Conakry',
    'Africa/Ndjamena',
    'Africa/Bangui',
    'Africa/Bujumbura',
    'Africa/Kigali',
    'Africa/Tunis',
    'Africa/Algiers',
    'Africa/Casablanca',
    'Indian/Reunion',
    'Indian/Antananarivo'
  ]);

  // Assembled at runtime to deter static HTML email scrapers
  const PROTECTED_EMAILS = [
    ['belalingbi', 'gmail.com'],
    ['belalingbi', 'europe.com'],
    ['cyberanonymat', 'gmail.com']
  ];

  let currentLang = 'fr';
  let currentFilter = 'all';

  function isSafeHttpsUrl(url) {
    if (typeof url !== 'string') return false;
    try {
      const parsed = new URL(url, window.location.origin);
      return parsed.protocol === 'https:' || parsed.origin === window.location.origin;
    } catch (_err) {
      return false;
    }
  }

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem('portfolio_lang');
      if (saved === 'fr' || saved === 'en') return saved;
    } catch (_err) {
      // Storage blocked; fall through to locale detection
    }

    const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || ''];

    const primaryLang = (browserLangs[0] || '').toLowerCase();
    if (primaryLang.startsWith('fr')) return 'fr';
    if (primaryLang.startsWith('en')) return 'en';

    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (FRANCOPHONE_TIMEZONES.has(tz)) return 'fr';
    } catch (_err) {
      // Ignore Intl errors
    }

    return 'en';
  }

  function detectInitialTheme() {
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_err) {
      // Ignore storage error
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch (_err) {
      // Ignore
    }
  }

  function resolveKey(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function renderTranslations(lang) {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      const val = resolveKey(dict, key);
      if (typeof val === 'string') {
        node.textContent = val;
      }
    });

    const btnFr = document.getElementById('lang-fr');
    const btnEn = document.getElementById('lang-en');
    if (btnFr && btnEn) {
      btnFr.setAttribute('aria-pressed', String(lang === 'fr'));
      btnEn.setAttribute('aria-pressed', String(lang === 'en'));
    }
  }

  function renderHighlights(lang) {
    const container = document.getElementById('about-highlights');
    if (!container) return;
    clearNode(container);

    I18N[lang].about.highlights.forEach((item) => {
      const card = el('div', 'highlight-card');
      card.appendChild(el('span', 'highlight-label', item.label));
      card.appendChild(el('span', 'highlight-value', item.value));
      container.appendChild(card);
    });
  }

  function matchesFilter(project, filter) {
    if (filter === 'all') return true;
    if (filter === 'web') {
      return project.categories.includes('web') || project.categories.includes('fintech');
    }
    return project.categories.includes(filter);
  }

  function renderProjects(lang, filter) {
    const container = document.getElementById('projects-grid');
    if (!container) return;
    clearNode(container);

    const viewLabel = I18N[lang].projects.viewRepo;

    PROJECTS.filter((p) => matchesFilter(p, filter)).forEach((project) => {
      const loc = project[lang];
      const card = el('article', 'project-card');

      const logoWrap = el('div', 'project-logo-wrap');
      const img = document.createElement('img');
      img.alt = `${project.title} logo`;
      img.loading = 'lazy';
      img.width = 160;
      img.height = 120;
      img.src = isSafeHttpsUrl(project.logoUrl) ? project.logoUrl : project.fallbackLogo;
      img.addEventListener('error', function onImgErr() {
        img.removeEventListener('error', onImgErr);
        img.src = project.fallbackLogo;
      });
      logoWrap.appendChild(img);

      const body = el('div', 'project-body');
      body.appendChild(el('span', 'project-badge', loc.badge));
      body.appendChild(el('h3', 'project-title', project.title));
      body.appendChild(el('p', 'project-tagline', loc.tagline));
      body.appendChild(el('p', 'project-desc', loc.description));

      const tags = el('div', 'tech-tags');
      project.tech.forEach((t) => {
        tags.appendChild(el('span', 'tech-tag', t));
      });
      body.appendChild(tags);

      if (isSafeHttpsUrl(project.repoUrl)) {
        const link = el('a', 'project-link', `${viewLabel} →`);
        link.href = project.repoUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        body.appendChild(link);
      }

      card.appendChild(logoWrap);
      card.appendChild(body);
      container.appendChild(card);
    });
  }

  function renderSkills(lang) {
    const container = document.getElementById('skills-grid');
    if (!container) return;
    clearNode(container);

    I18N[lang].skills.groups.forEach((group) => {
      const box = el('div', 'card-box');
      box.appendChild(el('h3', null, group.title));
      const ul = el('ul', 'clean-list');
      group.items.forEach((item) => ul.appendChild(el('li', null, item)));
      box.appendChild(ul);
      container.appendChild(box);
    });
  }

  function renderCertifications(lang) {
    const container = document.getElementById('certs-grid');
    if (!container) return;
    clearNode(container);

    I18N[lang].certifications.cards.forEach((cert) => {
      const box = el('div', 'card-box');
      const meta = el('div', 'cert-meta');
      meta.appendChild(el('span', null, cert.issuer));
      meta.appendChild(el('span', 'mono', cert.year));
      box.appendChild(meta);
      box.appendChild(el('h3', null, cert.title));
      const ul = el('ul', 'clean-list');
      cert.items.forEach((item) => ul.appendChild(el('li', null, item)));
      box.appendChild(ul);
      container.appendChild(box);
    });
  }

  function renderExperience(lang) {
    const workContainer = document.getElementById('work-timeline');
    const eduContainer = document.getElementById('edu-list');
    if (!workContainer || !eduContainer) return;

    clearNode(workContainer);
    clearNode(eduContainer);

    I18N[lang].experience.work.forEach((job) => {
      const item = el('div', 'timeline-item');
      item.appendChild(el('span', 'timeline-period', job.period));
      item.appendChild(el('h4', null, job.role));
      const ul = el('ul', 'clean-list');
      job.bullets.forEach((b) => ul.appendChild(el('li', null, b)));
      item.appendChild(ul);
      workContainer.appendChild(item);
    });

    I18N[lang].experience.education.forEach((edu) => {
      const card = el('div', 'edu-card');
      card.appendChild(el('h4', null, edu.degree));
      card.appendChild(el('span', 'edu-school', edu.school));
      eduContainer.appendChild(card);
    });
  }

  function renderProfileDetails(lang) {
    const container = document.getElementById('details-grid');
    if (!container) return;
    clearNode(container);

    const d = I18N[lang].profileDetails;

    const langBox = el('div', 'card-box');
    langBox.appendChild(el('h3', null, d.languagesTitle));
    const langList = el('ul', 'clean-list');
    d.languages.forEach((l) => langList.appendChild(el('li', null, `${l.name} — ${l.level}`)));
    langBox.appendChild(langList);

    const softBox = el('div', 'card-box');
    softBox.appendChild(el('h3', null, d.softSkillsTitle));
    const softList = el('ul', 'clean-list');
    d.softSkills.forEach((s) => softList.appendChild(el('li', null, s)));
    softBox.appendChild(softList);

    const extraBox = el('div', 'card-box');
    extraBox.appendChild(el('h3', null, d.extrasTitle));
    extraBox.appendChild(el('p', 'project-tagline', d.licenses));
    const intList = el('ul', 'clean-list');
    d.interests.forEach((i) => intList.appendChild(el('li', null, i)));
    extraBox.appendChild(intList);

    container.appendChild(langBox);
    container.appendChild(softBox);
    container.appendChild(extraBox);
  }

  function renderSecurity(lang) {
    const container = document.getElementById('security-grid');
    if (!container) return;
    clearNode(container);

    I18N[lang].security.pillars.forEach((pillar) => {
      const box = el('div', 'card-box');
      box.appendChild(el('h3', null, pillar.title));
      box.appendChild(el('p', 'project-desc', pillar.desc));
      container.appendChild(box);
    });
  }

  function renderProtectedEmails(lang) {
    const container = document.getElementById('protected-emails');
    if (!container) return;
    clearNode(container);

    const copyText = I18N[lang].contact.copyEmail;
    const copiedText = I18N[lang].contact.copied;
    const sendText = I18N[lang].contact.sendEmail;

    PROTECTED_EMAILS.forEach(([user, domain]) => {
      const addr = `${user}@${domain}`;
      const row = el('div', 'email-row');
      row.appendChild(el('span', 'email-address', addr));

      const actions = el('div', 'email-actions');

      const copyBtn = el('button', 'mini-btn', copyText);
      copyBtn.type = 'button';
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).then(() => {
            copyBtn.textContent = copiedText;
            window.setTimeout(() => {
              copyBtn.textContent = copyText;
            }, 1800);
          }).catch(() => {
            // Clipboard fallback ignored
          });
        }
      });

      const mailLink = el('a', 'mini-btn', sendText);
      mailLink.href = `mailto:${addr}`;

      actions.appendChild(copyBtn);
      actions.appendChild(mailLink);
      row.appendChild(actions);
      container.appendChild(row);
    });
  }

  function renderAll() {
    renderTranslations(currentLang);
    renderHighlights(currentLang);
    renderProjects(currentLang, currentFilter);
    renderSkills(currentLang);
    renderCertifications(currentLang);
    renderExperience(currentLang);
    renderProfileDetails(currentLang);
    renderSecurity(currentLang);
    renderProtectedEmails(currentLang);
  }

  function setLanguage(lang) {
    if (lang !== 'fr' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch (_err) {
      // Ignore
    }
    renderAll();
  }

  function initEvents() {
    const btnFr = document.getElementById('lang-fr');
    const btnEn = document.getElementById('lang-en');
    if (btnFr) btnFr.addEventListener('click', () => setLanguage('fr'));
    if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    const menuBtn = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('main-nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const filterBar = document.getElementById('project-filters');
    if (filterBar) {
      filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter') || 'all';
          currentFilter = filter;
          filterBar.querySelectorAll('.filter-btn').forEach((b) => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', String(active));
          });
          renderProjects(currentLang, currentFilter);
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(detectInitialTheme());
    currentLang = detectInitialLanguage();
    initEvents();
    renderAll();
  });
})();

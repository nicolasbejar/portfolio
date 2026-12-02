(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */
  $('#themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuBtn');
  const navLinks = $('#navLinks');
  const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  $$('a', navLinks).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Nav state + active section ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const linkMap = new Map($$('.nav-links a').map((a) => [a.getAttribute('href').slice(1), a]));
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        linkMap.forEach((a) => a.classList.remove('active'));
        const a = linkMap.get(en.target.id);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => sectionObs.observe(s));

  /* ---------- Typed roles ---------- */
  const roles = ['AI systems', 'cloud infrastructure', 'data platforms', 'trustworthy ML', 'LLM pipelines'];
  const typed = $('#typed');
  if (!reduceMotion && typed) {
    let r = 0, i = roles[0].length, deleting = true;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      typed.textContent = word.slice(0, i);
      let delay = deleting ? 45 : 85;
      if (!deleting && i === word.length) { deleting = true; delay = 1900; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2200);
  }

  /* ---------- Reveal + counters ---------- */
  const countUp = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const start = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('[data-count]', en.target).forEach(countUp);
      obs.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, idx) => {
    el.style.transitionDelay = (el.closest('.hero') ? idx * 90 : 0) + 'ms';
    revealObs.observe(el);
  });

  /* ---------- Card spotlight ---------- */
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- Project filters ---------- */
  $$('.chip').forEach((chip) => chip.addEventListener('click', () => {
    $$('.chip').forEach((c) => c.classList.toggle('active', c === chip));
    const f = chip.dataset.filter;
    $$('.project').forEach((p) => {
      const show = f === 'all' || p.dataset.cat.split(' ').includes(f);
      p.classList.toggle('hide', !show);
      if (show) p.classList.add('in');
    });
  }));

  /* ---------- Copy email ---------- */
  const toast = $('#toast');
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove('show'), 1800);
  };
  $('#copyEmail').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(e.currentTarget.dataset.email); showToast('Email copied ✓'); }
    catch { showToast(e.currentTarget.dataset.email); }
  });

  /* ---------- Réplica hex map illustration ---------- */
  const svg = $('.hexmap');
  if (svg) {
    const NS = 'http://www.w3.org/2000/svg';
    const size = 13, w = Math.sqrt(3) * size, h = 1.5 * size;
    const cx0 = 150, cy0 = 130;
    const colors = ['#2b3a67', '#3d4f8f', '#6a5acd', '#b48cff', '#f2a65a', '#ef5b5b'];
    // deterministic pseudo-random
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let row = -8; row <= 8; row++) {
      for (let col = -9; col <= 9; col++) {
        const x = cx0 + col * w + (row & 1 ? w / 2 : 0);
        const y = cy0 + row * h;
        const d = Math.hypot(x - cx0 + 30, y - cy0 + 10);
        if (d > 125 + rand() * 20) continue;
        const intensity = Math.max(0, 1 - d / 140) + (rand() - 0.5) * 0.35;
        const ci = Math.max(0, Math.min(colors.length - 1, Math.floor(intensity * colors.length)));
        const pts = [];
        for (let k = 0; k < 6; k++) {
          const a = Math.PI / 180 * (60 * k - 30);
          pts.push((x + size * Math.cos(a)).toFixed(1) + ',' + (y + size * Math.sin(a)).toFixed(1));
        }
        const p = document.createElementNS(NS, 'polygon');
        p.setAttribute('points', pts.join(' '));
        p.setAttribute('fill', colors[ci]);
        p.setAttribute('opacity', (0.45 + intensity * 0.55).toFixed(2));
        svg.appendChild(p);
      }
    }
    for (let k = 0; k < 2; k++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', cx0 - 30); c.setAttribute('cy', cy0 - 10); c.setAttribute('r', 14);
      c.setAttribute('class', 'epi');
      svg.appendChild(c);
    }
  }

  /* ---------- Live GitHub repos ---------- */
  const SKIP = new Set(['portafolio', 'nicolasbejar.github.io', 'sofias-birthday']);
  const LANG = { Python: '#3572A5', TypeScript: '#3178c6', JavaScript: '#f1e05a', HTML: '#e34c26', 'Jupyter Notebook': '#DA5B0B', Java: '#b07219', R: '#198CE7', 'C#': '#178600' };
  const timeAgo = (d) => {
    const s = (Date.now() - new Date(d)) / 1000;
    const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600]];
    for (const [u, sec] of units) { const n = Math.floor(s / sec); if (n >= 1) return `${n} ${u}${n > 1 ? 's' : ''} ago`; }
    return 'just now';
  };
  const esc = (t) => String(t || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  fetch('https://api.github.com/users/nicolasbejar/repos?sort=pushed&per_page=20')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((repos) => {
      const list = repos.filter((r) => !r.fork && !SKIP.has(r.name)).slice(0, 4);
      if (!list.length) return;
      $('#ghList').innerHTML = list.map((r) => `
        <a class="gh-item" href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <span class="gh-name">${esc(r.name)}</span>
          <span class="gh-desc">${esc(r.description) || 'No description yet.'}</span>
          <span class="gh-meta">
            ${r.language ? `<span><i class="lang-dot" style="background:${LANG[r.language] || '#888'}"></i>${esc(r.language)}</span>` : ''}
            <span>Updated ${timeAgo(r.pushed_at)}</span>
          </span>
        </a>`).join('');
      const box = $('#ghLive');
      box.hidden = false;
      revealObs.observe(box);
    })
    .catch(() => { /* offline or rate-limited: section stays hidden */ });

  /* ---------- Footer year ---------- */
  $('#year').textContent = new Date().getFullYear();
})();

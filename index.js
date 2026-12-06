/* ─── SCROLL PROGRESS BAR (auto-injected) ─── */
(function () {
  const bar = document.createElement('div');
  bar.id = 'mhub-scroll-progress';
  document.body.appendChild(bar);
  function update() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = max > 0 ? (h.scrollTop / max * 100) + '%' : '0%';
  }
  window.addEventListener('scroll', update);
  window.addEventListener('resize', update);
  update();
})();

/* ─── HEADER SCROLL STATE ─── */
window.addEventListener('scroll', () => {
  const h = document.getElementById('site-header');
  if (h) h.classList.toggle('scrolled', window.scrollY > 40);
});

/* ─── MOBILE NAV ─── */
(function () {
  const burger = document.getElementById('burger');
  const links = document.getElementById('nav-links');
  if (!burger || !links) return;
  burger.addEventListener('click', () => {
    links.classList.toggle('open');
    burger.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    burger.classList.remove('open');
  }));
})();

/* ─── SCROLL REVEAL ─── */
(function () {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !targets.length) {
    targets.forEach(t => t.classList.add('revealed'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(t => obs.observe(t));
})();

/* ─── STAT COUNTERS ─── */
(function () {
  const stats = document.querySelectorAll('.stat-n');
  if (!stats.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      let cur = 0;
      const step = Math.max(1, Math.floor(target / 40));
      const iv = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = cur + (el.dataset.suffix || '');
        if (cur >= target) clearInterval(iv);
      }, 30);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });
  stats.forEach(s => obs.observe(s));
})();

/* ─── PRICING TABS (services.html) ─── */
document.querySelectorAll('.price-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.price-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.price-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

/* ─── PROJECT CARD 3D TILT (desktop hover only) ─── */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.grid3 .work-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -5;
      const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ─── MOTION: scroll parallax + mouse depth + glass light ─── */
(function () {
  const root = document.documentElement;
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { root.style.setProperty('--sy', window.scrollY); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', e => {
      root.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3));
      root.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3));
    }, { passive: true });

    document.querySelectorAll('.card, .work-card').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }
})();

/* ─── PROJECT CAROUSEL DOTS (home) ─── */
(function () {
  const track = document.getElementById('proj-track');
  const dotsWrap = document.getElementById('proj-dots');
  if (!track || !dotsWrap) return;
  const cards = Array.from(track.children);
  cards.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Show project ' + (i + 1));
    b.addEventListener('click', () => track.scrollTo({ left: cards[i].offsetLeft - track.offsetLeft - 8, behavior: 'smooth' }));
    dotsWrap.appendChild(b);
  });
  const dots = Array.from(dotsWrap.children);
  function sync() {
    const max = track.scrollWidth - track.clientWidth;
    const idx = max <= 4 ? 0 : Math.round(track.scrollLeft / max * (cards.length - 1));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();

/* ─── CONTACT PAGE: prefill from the banner form (?name=&email=&message=) ─── */
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const q = new URLSearchParams(location.search);
  ['name', 'email', 'message'].forEach(k => {
    const el = document.getElementById(k);
    if (el && q.get(k)) el.value = q.get(k);
  });
})();

/* ─── FAQ: open one answer at a time ─── */
(function () {
  const items = document.querySelectorAll('.faq details');
  items.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
  }));
})();

/* ─── WORK PAGE: project filter ─── */
(function () {
  const btns = document.querySelectorAll('.proj-filter');
  const cards = document.querySelectorAll('#proj-grid .proj-card');
  if (!btns.length) return;
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const f = b.dataset.filter;
    cards.forEach(c => c.classList.toggle('is-hidden', !(f === 'all' || c.dataset.cat === f)));
  }));
})();
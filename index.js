(function () {
  const canvas = document.getElementById('signal-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, t = 0;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const midY = h * 0.55;

    // Left half: code pulse (teal) — sharp steps
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(47,187,173,0.55)';
    ctx.lineWidth = 2;
    for (let x = 0; x < w * 0.5; x += 6) {
      const step = Math.sin((x * 0.05) + t) > 0 ? 18 : -18;
      const y = midY + (x % 48 < 24 ? step : -step * 0.4);
      x === 0 ? ctx.moveTo(x, midY) : ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Right half: broadcast wave (amber) — smooth sine
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255,199,104,0.55)';
    ctx.lineWidth = 2;
    for (let x = w * 0.5; x < w; x += 4) {
      const y = midY + Math.sin(x * 0.025 + t * 1.4) * 26 * Math.sin((x - w * 0.5) * 0.01);
      ctx.lineTo(x, y);
    }
    ctx.stroke();

    t += 0.03;
    requestAnimationFrame(draw);
  }
  draw();
})();


/* ─── HERO SLIDESHOW CYCLING ─── */
(function () {
  const slides = document.querySelectorAll('#hero-bg-slideshow .hero-bg-img');
  if (slides.length < 2) return; // only one image, nothing to cycle
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 6000); // change photo every 6 seconds
})();

/* ─── SCROLL PROGRESS BAR (auto-injected, no HTML needed) ─── */
(function () {
  const bar = document.createElement('div');
  bar.id = 'mhub-scroll-progress';
  document.body.appendChild(bar);
  function update() {
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = max > 0 ? (scrolled / max * 100) + '%' : '0%';
  }
  window.addEventListener('scroll', update);
  window.addEventListener('resize', update);
  update();
})();

/* ─── SCROLL-TO-EXPLORE CUE (click scrolls to next section) ─── */
document.querySelectorAll('.scroll-cue').forEach(cue => {
  cue.addEventListener('click', () => {
    const hero = cue.closest('section');
    const next = hero ? hero.nextElementSibling : null;
    (next || document.body).scrollIntoView({ behavior: 'smooth' });
  });
});

/* ─── HEADER SCROLL STATE ─── */
window.addEventListener('scroll', () => {
  const h = document.getElementById('site-header');
  if (!h) return;
  h.style.background = window.scrollY > 40 ? 'rgba(11,14,17,0.95)' : 'rgba(11,14,17,0.75)';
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
  if (!('IntersectionObserver' in window) || !targets.length) return;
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

/* ─── WORK FILTER (work.html) ─── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.work-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.cat === filter) ? '' : 'none';
    });
  });
});


(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Sent ✓';
    btn.style.opacity = '.8';
    form.reset();
    setTimeout(() => { btn.textContent = original; btn.style.opacity = '1'; }, 2400);
  });
})();


/* ─── WORK CARD 3D TILT (follows cursor) ─── */
document.querySelectorAll('.grid3 .work-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.classList.add('tilting');
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.classList.remove('tilting');
    card.style.transform = '';
  });
});
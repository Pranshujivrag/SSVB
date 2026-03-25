/* ════════════════════════════════════════════════
   SHRI SANT VISHRAM BABA VIDYALAYA – JAVASCRIPT
   ════════════════════════════════════════════════ */

'use strict';

// ─── PETAL / BOKEH ANIMATION ─────────────────────
(function initPetals() {
  const canvas = document.getElementById('petalCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Petal shapes: draw a simple lotus-petal oval
  function drawPetal(ctx, x, y, size, rotation, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.rotate(rotation);
    // Soft orange-gold petal
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    gradient.addColorStop(0, 'rgba(245, 195, 80, 0.9)');
    gradient.addColorStop(0.5, 'rgba(230, 130, 40, 0.7)');
    gradient.addColorStop(1, 'rgba(210, 80, 10, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.35, size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Bokeh circles
  function drawBokeh(ctx, x, y, r, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(245, 200, 80, 0.6)');
    g.addColorStop(0.5, 'rgba(230, 140, 40, 0.3)');
    g.addColorStop(1, 'rgba(210, 90, 10, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Particle pool
  const PETALS = 22;
  const BOKEH  = 14;

  const particles = [];

  for (let i = 0; i < PETALS; i++) {
    particles.push({
      type: 'petal',
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 8 + Math.random() * 18,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.015,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: 0.2 + Math.random() * 0.5,
      opacity: 0.1 + Math.random() * 0.45,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.01 + Math.random() * 0.02,
    });
  }

  for (let i = 0; i < BOKEH; i++) {
    particles.push({
      type: 'bokeh',
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 20 + Math.random() * 55,
      speedY: 0.1 + Math.random() * 0.25,
      opacity: 0.04 + Math.random() * 0.1,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.005 + Math.random() * 0.01,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.wobble += p.wobbleSpeed;

      if (p.type === 'petal') {
        p.x += p.speedX + Math.sin(p.wobble) * 0.5;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        if (p.y > canvas.height + 30) {
          p.y = -30;
          p.x = Math.random() * canvas.width;
        }
        drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.opacity);
      } else {
        p.x += Math.sin(p.wobble) * 0.3;
        p.y -= p.speedY;
        if (p.y < -p.r) {
          p.y = canvas.height + p.r;
          p.x = Math.random() * canvas.width;
        }
        drawBokeh(ctx, p.x, p.y, p.r, p.opacity);
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── NAVBAR SCROLL ───────────────────────────────
(function initNavbar() {
  const nav = document.getElementById('navbar');
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 80);
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ─── PARALLAX HERO ───────────────────────────────
(function initParallax() {
  const heroBg = document.getElementById('heroBg');
  if (!heroBg) return;
  let lastY = window.scrollY;
  let rafId = null;

  function update() {
    const y = window.scrollY;
    const shift = y * 0.35; // parallax depth
    heroBg.style.transform = `scale(1.1) translateY(${shift}px)`;
    rafId = null;
  }

  window.addEventListener('scroll', () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  }, { passive: true });
})();

// ─── DUPLICATE TICKER ────────────────────────────
(function initTicker() {
  const track = document.getElementById('ticker');
  if (!track) return;
  // Duplicate content for seamless looping
  track.innerHTML += track.innerHTML;
})();

// ─── INTERSECTION OBSERVER (reveals) ─────────────
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        // Stagger siblings in the same parent
        const siblings = Array.from(e.target.parentElement.querySelectorAll('.reveal'));
        const si = siblings.indexOf(e.target);
        setTimeout(() => {
          e.target.classList.add('visible');
        }, si * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
})();

// ─── COUNTER ANIMATION ───────────────────────────
(function initCounters() {
  const statEls = document.querySelectorAll('.stat-number');
  if (!statEls.length) return;

  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

  function animateCounter(el) {
    const target  = parseInt(el.dataset.target, 10);
    const suffix  = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const val = Math.round(easeOutQuart(progress) * target);
      el.textContent = val + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });

  statEls.forEach(el => obs.observe(el));
})();

// ─── SMOOTH ACTIVE NAV HIGHLIGHT ─────────────────
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('#navLinks a');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.style.fontWeight = '';
        });
        const activeLink = document.querySelector(`#navLinks a[href="#${e.target.id}"]`);
        if (activeLink) activeLink.style.fontWeight = '700';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
})();

// ─── GALLERY LIGHTBOX ────────────────────────────
(function initLightbox() {
  const items = document.querySelectorAll('.gallery-item');

  // Build lightbox
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Image viewer');
  lb.style.cssText = `
    display:none; position:fixed; inset:0; z-index:9999;
    background: rgba(30,8,0,0.92); align-items:center;
    justify-content:center; cursor:pointer;
    backdrop-filter: blur(12px);
  `;

  const lbImg = document.createElement('img');
  lbImg.style.cssText = `
    max-width:90vw; max-height:88vh; border-radius:16px;
    box-shadow: 0 30px 80px rgba(0,0,0,0.6);
    object-fit:contain; transition: transform 0.4s;
  `;

  const lbClose = document.createElement('button');
  lbClose.innerHTML = '✕';
  lbClose.setAttribute('aria-label', 'Close viewer');
  lbClose.style.cssText = `
    position:absolute; top:1.5rem; right:1.5rem;
    background: rgba(255,255,255,0.15); border:none;
    color:#fff; font-size:1.5rem; border-radius:50%;
    width:44px; height:44px; cursor:pointer; display:flex;
    align-items:center; justify-content:center;
    backdrop-filter:blur(6px);
  `;

  lb.appendChild(lbImg);
  lb.appendChild(lbClose);
  document.body.appendChild(lb);

  function openLb(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt;
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lb.style.display = 'none';
    document.body.style.overflow = '';
  }

  items.forEach(item => {
    const img = item.querySelector('img');
    if (!img) return;
    item.setAttribute('tabindex', '0');
    item.addEventListener('click', () => openLb(img.src, img.alt));
    item.addEventListener('keydown', e => { if (e.key === 'Enter') openLb(img.src, img.alt); });
  });

  lbClose.addEventListener('click', e => { e.stopPropagation(); closeLb(); });
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
})();

// ─── SUBTLE CARD HOVER TILT ──────────────────────
(function initTilt() {
  const cards = document.querySelectorAll('.acad-card, .achieve-item, .event-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy) / rect.height) * -8;
      const ry = ((e.clientX - cx) / rect.width) * 8;
      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ─── DEVANAGARI SCROLL FADE ──────────────────────
(function initHeroTypo() {
  const titleHi = document.querySelector('.hero-title-hi');
  if (titleHi) {
    // Add subtle shimmer on the Devanagari title
    titleHi.style.backgroundImage = 'linear-gradient(90deg, rgba(255,220,140,0.9) 0%, rgba(255,255,255,0.95) 50%, rgba(255,220,140,0.9) 100%)';
    titleHi.style.backgroundSize = '200% 100%';
    titleHi.style.webkitBackgroundClip = 'text';
    titleHi.style.webkitTextFillColor = 'transparent';
    titleHi.style.backgroundClip = 'text';
    titleHi.style.animation = 'shimmer 4s linear infinite, fadeEnter 0.8s ease 0.3s forwards';

    const style = document.createElement('style');
    style.textContent = `@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`;
    document.head.appendChild(style);
  }
})();

console.log('%c 🏫 Shri Sant Vishram Baba Vidyalaya ', 'background:#D4660A;color:#fff;font-size:14px;padding:4px 12px;border-radius:4px;font-weight:bold;');
console.log('%c Built with ❤️ for the community of Aurangabad ', 'color:#9A3412;font-size:11px;');

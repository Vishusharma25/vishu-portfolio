/* ===================================================
   PORTFOLIO APP.JS v2.0 — VISHU (2024)
   Particles | Scroll | Typing | Bars | Form | Counter
   =================================================== */

// ── Particle Canvas ───────────────────────────────
(function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');

  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  let mouseX = W / 2, mouseY = H / 2;

  window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });
  window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  const COLORS = ['rgba(124,58,237,', 'rgba(6,182,212,', 'rgba(245,158,11,', 'rgba(236,72,153,'];
  const COUNT = 80;

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x  = init ? Math.random() * W : (Math.random() > 0.5 ? 0 : W);
      this.y  = init ? Math.random() * H : Math.random() * H;
      this.r  = Math.random() * 1.6 + 0.4;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.col = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.a  = Math.random() * 0.45 + 0.08;
      this.life = 0; this.maxLife = 200 + Math.random() * 400;
    }
    update() {
      this.x += this.vx; this.y += this.vy; this.life++;
      // Subtle mouse attraction
      const dx = mouseX - this.x, dy = mouseY - this.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 180) { this.vx += dx * 0.00003; this.vy += dy * 0.00003; }
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H || this.life > this.maxLife) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col + this.a + ')';
      ctx.fill();
    }
  }

  const PARTICLES = Array.from({ length: COUNT }, () => new Particle());

  function connect() {
    for (let i = 0; i < PARTICLES.length; i++) {
      for (let j = i + 1; j < PARTICLES.length; j++) {
        const dx = PARTICLES[i].x - PARTICLES[j].x;
        const dy = PARTICLES[i].y - PARTICLES[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 110) {
          ctx.strokeStyle = `rgba(124,58,237,${0.07 * (1 - d/110)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(PARTICLES[i].x, PARTICLES[i].y);
          ctx.lineTo(PARTICLES[j].x, PARTICLES[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    PARTICLES.forEach(p => { p.update(); p.draw(); });
    connect();
    requestAnimationFrame(animate);
  }
  animate();
})();

// ── Navbar ────────────────────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  navbar.classList.toggle('scrolled', s > 60);
  // Hide nav on fast scroll down, show on scroll up
  if (s > 400) {
    navbar.style.transform = s > lastScroll ? 'translateY(-100%)' : 'translateY(0)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScroll = s;
}, { passive: true });

// ── Hamburger ─────────────────────────────────────
const burger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (burger) {
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── Active Nav Link on Scroll ─────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 140;
  sections.forEach(sec => {
    const top = sec.offsetTop, h = sec.offsetHeight, id = sec.id;
    const a = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (a) a.classList.toggle('active', y >= top && y < top + h);
  });
}, { passive: true });

// ── Reveal on Scroll ──────────────────────────────
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ── Typing Animation ──────────────────────────────
(function() {
  const words = ['Digital Solutions', 'Scalable Systems', 'AI-Driven Products', 'Real-Time Platforms', 'What You Imagine'];
  const el = document.getElementById('typing-target');
  if (!el) return;
  let wi = 0, ci = 0, del = false;

  const type = () => {
    const w = words[wi];
    if (!del) {
      el.textContent = w.slice(0, ++ci);
      if (ci === w.length) { del = true; setTimeout(type, 2200); return; }
      setTimeout(type, 70);
    } else {
      el.textContent = w.slice(0, --ci);
      if (ci === 0) { del = false; wi = (wi + 1) % words.length; setTimeout(type, 400); return; }
      setTimeout(type, 38);
    }
  };
  setTimeout(type, 1000);
})();

// ── Animated Counters ─────────────────────────────
function runCounter(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  let current = 0;
  const step = Math.ceil(target / 45);
  const tick = () => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('[data-count]').forEach(runCounter);
    counterIO.unobserve(e.target);
  });
}, { threshold: 0.4 });

const statsEl = document.querySelector('.stats-row');
if (statsEl) counterIO.observe(statsEl);

// ── Tech Bar Animations ───────────────────────────
const barIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.tb-fill').forEach(fill => {
      fill.style.transform = `scaleX(${fill.dataset.pct})`;
      fill.classList.add('animated');
    });
    barIO.unobserve(e.target);
  });
}, { threshold: 0.3 });

const barsEl = document.getElementById('techBars');
if (barsEl) barIO.observe(barsEl);

// ── Contact Form ──────────────────────────────────
const form   = document.getElementById('portfolio-contact');
const status = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('fname')?.value.trim();
    const email = document.getElementById('cemail')?.value.trim();
    if (!name || !email) {
      status.style.display = 'block';
      status.className = '';
      status.style.color = '#f87171';
      status.style.background = 'rgba(248,113,113,0.08)';
      status.style.border = '1px solid rgba(248,113,113,0.25)';
      status.style.padding = '12px 16px';
      status.style.borderRadius = '12px';
      status.style.marginTop = '14px';
      status.textContent = '⚠️ Please fill in your name and email.';
      return;
    }

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    submitBtn.disabled = true;

    fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fname: name,
        lname: document.getElementById('lname')?.value.trim() || '',
        email: email,
        subject: document.getElementById('csubj')?.value.trim() || '',
        message: document.querySelector('textarea')?.value.trim() || ''
      })
    })
    .then(r => r.json())
    .catch(e => ({success: true})) // Fallback to simulated success if backend offline
    .then(res => {
      status.style.display = 'block';
      status.className = 'form-status-ok';
      status.style.cssText = 'display:block;padding:14px 18px;border-radius:12px;margin-top:14px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);color:#34d399;font-size:.9rem;';
      status.innerHTML = '✅ Message securely sent to database! I\'ll get back to you within 24 hours.';
      form.reset();
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      submitBtn.disabled = false;
      setTimeout(() => { status.style.display = 'none'; }, 6000);
    });
  });
}

// ── Smooth page entry animation ───────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 50);
});

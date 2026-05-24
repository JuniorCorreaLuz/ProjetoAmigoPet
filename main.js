// ===========================
// HEADER SCROLL
// ===========================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

// ===========================
// MOBILE MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ===========================
// AOS - ANIMATE ON SCROLL
// ===========================
function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ===========================
// COUNTER ANIMATION
// ===========================
function animateValue(el, target, suffix, duration) {
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const stats = document.querySelectorAll('.stat strong');
  const targets = [5, 98, 10];
  const suffixes = ['K+', '%', '+'];
  const started = new Set();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (started.has(el)) return;
      started.add(el);
      const idx = Array.from(stats).indexOf(el);
      if (idx >= 0) animateValue(el, targets[idx], suffixes[idx], 1800);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  stats.forEach(el => observer.observe(el));
}

// ===========================
// GALLERY LIGHTBOX
// ===========================
const lightboxStyle = document.createElement('style');
lightboxStyle.textContent = `
  @keyframes lbFadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes lbFadeOut { from { opacity: 1; } to { opacity: 0; } }
  @keyframes lbScaleIn { from { transform: scale(0.85); opacity: 0; } to { transform: scale(1); opacity: 1; } }
`;
document.head.appendChild(lightboxStyle);

function openLightbox(src, alt, caption) {
  const overlay = document.createElement('div');
  overlay.style.cssText = [
    'position:fixed;inset:0;z-index:9999;',
    'background:rgba(0,0,0,0.92);display:flex;',
    'align-items:center;justify-content:center;',
    'flex-direction:column;gap:16px;padding:24px;',
    'animation:lbFadeIn 0.25s ease;cursor:zoom-out;'
  ].join('');

  const image = document.createElement('img');
  image.src = src;
  image.alt = alt;
  image.style.cssText = [
    'max-width:min(800px,90vw);max-height:70vh;',
    'object-fit:contain;border-radius:16px;',
    'box-shadow:0 24px 64px rgba(0,0,0,0.5);',
    'animation:lbScaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1);'
  ].join('');

  const cap = document.createElement('p');
  cap.textContent = caption;
  cap.style.cssText = 'color:rgba(255,255,255,0.85);font-size:1rem;font-weight:600;text-align:center;font-family:Nunito,sans-serif;';

  const close = document.createElement('button');
  close.innerHTML = '&times;';
  close.style.cssText = [
    'position:absolute;top:20px;right:24px;',
    'background:rgba(255,255,255,0.15);border:none;',
    'color:#fff;font-size:2rem;width:44px;height:44px;',
    'border-radius:50%;cursor:pointer;line-height:1;',
    'transition:background 0.2s;'
  ].join('');

  close.onmouseenter = () => { close.style.background = 'rgba(255,255,255,0.3)'; };
  close.onmouseleave = () => { close.style.background = 'rgba(255,255,255,0.15)'; };

  overlay.appendChild(image);
  overlay.appendChild(cap);
  overlay.appendChild(close);
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  const dismiss = () => {
    overlay.style.animation = 'lbFadeOut 0.2s ease forwards';
    setTimeout(() => { overlay.remove(); document.body.style.overflow = ''; }, 200);
  };

  overlay.addEventListener('click', e => { if (e.target === overlay) dismiss(); });
  close.addEventListener('click', dismiss);

  const onKey = e => {
    if (e.key === 'Escape') { dismiss(); document.removeEventListener('keydown', onKey); }
  };
  document.addEventListener('keydown', onKey);
}

function initGallery() {
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const label = item.querySelector('.gallery-hover span');
      openLightbox(img.src, img.alt, label ? label.textContent : '');
    });
  });
}

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  initAOS();
  initCounters();
  initGallery();
});

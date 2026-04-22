/* ============================================
   Stellar East Africa — Main JS
   ============================================ */

// ---- Nav scroll effect ----
const navHeader = document.getElementById('nav-header');
if (navHeader) {
  window.addEventListener('scroll', () => {
    navHeader.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navHeader.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// ---- Hero rotating text ----
const rotatingEl = document.getElementById('rotating-text');
if (rotatingEl) {
  const phrases = [
    'real-world payments',
    'asset tokenization',
    'DeFi solutions',
    'mobile money rails',
    'financial inclusion',
  ];
  let idx = 0;

  setInterval(() => {
    rotatingEl.classList.add('fade-out');
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      rotatingEl.textContent = phrases[idx];
      rotatingEl.classList.remove('fade-out');
    }, 300);
  }, 3000);
}

// ---- Ecosystem filter ----
const ecoFilters = document.querySelectorAll('.eco-filter');
const ecoCards   = document.querySelectorAll('.eco-card');

ecoFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    ecoFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    ecoCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- Newsletter form ----
function handleNewsletter(e) {
  e.preventDefault();
  const form  = e.target;
  const email = form.querySelector('input[type="email"]').value;
  if (!email) return;
  showToast('Thanks for subscribing! 🎉');
  form.reset();
}

// ---- Contact form ----
function handleContact(e) {
  e.preventDefault();
  showToast('Message sent! We\'ll be in touch soon.');
  e.target.reset();
}

// ---- Toast notification ----
let toastTimeout;
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;

  clearTimeout(toastTimeout);
  toast.classList.add('show');
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 4000);
}

// ---- Intersection Observer — fade in on scroll ----
const fadeEls = document.querySelectorAll(
  '.audience-card, .solution-card, .network-stat, .usecase-card, ' +
  '.grant-card, .team-card, .value-card, .eco-card, .sdk-card, ' +
  '.soroban-card, .step-card, .partner-logo-box'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.04}s, transform 0.5s ease ${i * 0.04}s`;
    observer.observe(el);
  });

  // When visible
  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
    </style>
  `);
}

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - offset - 16;
      window.scrollTo({ top, behavior: 'smooth' });
      navLinks && navLinks.classList.remove('open');
    }
  });
});

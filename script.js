// ============================================
// script.js — Responsive Portfolio Website
// ============================================

// ── Dark Mode Toggle ──
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel  = document.getElementById('themeLabel');

// Load saved preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeLabel(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeLabel(next);
});

function updateThemeLabel(theme) {
  if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
}

// ── Mobile Hamburger Menu ──
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── Smooth Scroll for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 70; // nav height offset
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── Scroll-triggered Fade-In Animations ──
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ── Typed Role Animation (Hero Section) ──
const roles  = ['Front-End Developer', 'React Developer', 'JavaScript Developer', 'Creative Coder'];
const roleEl = document.getElementById('typedRole');
let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeRole() {
  if (!roleEl) return;
  const current = roles[roleIndex];

  if (isDeleting) {
    roleEl.textContent = current.substring(0, --charIndex);
  } else {
    roleEl.textContent = current.substring(0, ++charIndex);
  }

  let delay = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex  = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeRole, delay);
}

typeRole();

// ── Animated Counter (Hero Stats) ──
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = start + (el.dataset.suffix || '');
    if (start >= target) clearInterval(timer);
  }, 16);
}

// Trigger counters when hero stats come into view
const statEls = document.querySelectorAll('.hero-stat-num[data-count]');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = parseInt(el.dataset.count);
      animateCounter(el, target);
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statEls.forEach(el => statsObserver.observe(el));

// ── Active Nav Link on Scroll ──
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { passive: true });

// Active nav link style (added dynamically via JS)
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--accent); } .nav-links a.active::after { width: 100%; }`;
document.head.appendChild(style);

// ── Contact Form Validation & Submit ──
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  // Name validation
  const nameVal = document.getElementById('contactName').value.trim();
  const nameErr = document.getElementById('nameError');
  if (!nameVal) {
    nameErr.classList.add('show');
    valid = false;
  } else {
    nameErr.classList.remove('show');
  }

  // Email validation
  const emailVal = document.getElementById('contactEmail').value.trim();
  const emailErr = document.getElementById('emailError');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailVal || !emailRegex.test(emailVal)) {
    emailErr.classList.add('show');
    valid = false;
  } else {
    emailErr.classList.remove('show');
  }

  // Message validation
  const msgVal = document.getElementById('contactMessage').value.trim();
  const msgErr = document.getElementById('messageError');
  if (!msgVal || msgVal.length < 10) {
    msgErr.classList.add('show');
    valid = false;
  } else {
    msgErr.classList.remove('show');
  }

  // If all valid, show success message
  if (valid) {
    document.getElementById('formSuccess').classList.add('show');
    contactForm.reset();
    // Hide success message after 4 seconds
    setTimeout(() => {
      document.getElementById('formSuccess').classList.remove('show');
    }, 4000);
  }
});

// Clear errors on input
document.querySelectorAll('.form-input, .form-textarea').forEach(input => {
  input.addEventListener('input', () => {
    const errId = input.id.replace('contact', '').toLowerCase() + 'Error';
    const err   = document.getElementById(errId);
    if (err) err.classList.remove('show');
  });
});
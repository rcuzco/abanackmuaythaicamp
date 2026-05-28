'use strict';

const CLUB = {
  phones: {
    primaryDisplay: '633 972 417',
    primaryRaw: '34633972417',
    secondaryDisplay: '628 305 495',
    secondaryRaw: '34628305495'
  },
  address: 'Camino El Molino, 8, 45211 Recas, Toledo, Spain',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Camino%20El%20Molino%208%2045211%20Recas%20Toledo%20Spain',
  socials: {
    instagram: 'https://www.instagram.com/aba_nak_muay_thai_/',
    facebook: 'https://www.facebook.com/abanack.muaythaicamp'
  },
  waMessages: {
    general: 'Hola, me gustaría pedir información sobre las clases y horarios de A B A Nack Muay Thai Camp.',
    trial: 'Hola, me gustaría probar una clase en A B A Nack Muay Thai Camp. ¿Me podéis informar?',
    schedule: 'Hola, me gustaría confirmar los horarios disponibles para entrenar en A B A Nack Muay Thai Camp.'
  }
};

const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const header = document.getElementById('site-header');
const year = document.getElementById('year');
const backToTop = document.getElementById('back-to-top');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('aba-theme', theme);
}

function toggleTheme() {
  const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  setTheme(nextTheme);
}

function buildWhatsAppLink(message) {
  return `https://wa.me/${CLUB.phones.primaryRaw}?text=${encodeURIComponent(message)}`;
}

function hydrateLinks() {
  document.querySelectorAll('[data-wa]').forEach((link) => {
    const key = link.getAttribute('data-wa');
    const message = CLUB.waMessages[key] || CLUB.waMessages.general;
    link.href = buildWhatsAppLink(message);
  });

  document.querySelectorAll('[data-href]').forEach((link) => {
    const type = link.getAttribute('data-href');

    if (type === 'maps') link.href = CLUB.mapsUrl;
    if (type === 'instagram') link.href = CLUB.socials.instagram;
    if (type === 'facebook') link.href = CLUB.socials.facebook;
    if (type === 'phone.primary') link.href = `tel:+${CLUB.phones.primaryRaw}`;
    if (type === 'phone.secondary') link.href = `tel:+${CLUB.phones.secondaryRaw}`;
  });
}

function setupMenu() {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.classList.toggle('is-open', !expanded);
    mobileMenu.setAttribute('aria-hidden', String(expanded));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      const target = href ? document.querySelector(href) : null;

      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight + 2;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach((item) => observer.observe(item));
}

function setupActiveLinks() {
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav-links a')];

  if (!sections.length || !links.length || typeof IntersectionObserver === 'undefined') return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      links.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { threshold: 0.45 });

  sections.forEach((section) => observer.observe(section));
}

function setupLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeButton = document.getElementById('lightbox-close');
  const triggers = document.querySelectorAll('[data-lightbox-src]');

  if (!lightbox || !lightboxImage || !lightboxCaption || !closeButton || !triggers.length) return;

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox-src');
      const alt = trigger.getAttribute('data-lightbox-alt') || '';

      lightboxImage.src = src || '';
      lightboxImage.alt = alt;
      lightboxCaption.textContent = alt;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', close);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      close();
    }
  });
}

function setupTheme() {
  const storedTheme = localStorage.getItem('aba-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    setTheme(storedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
}

function setupHeaderState() {
  if (!header) return;
  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function setupBackToTop() {
  if (!backToTop) return;

  const toggleVisibility = () => {
    backToTop.classList.toggle('is-visible', window.scrollY > Math.max(window.innerHeight * 0.75, 520));
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

function setupHeroMediaFallback() {
  const video = document.querySelector('.hero-video');
  if (!video) return;

  video.addEventListener('error', () => {
    video.style.display = 'none';
  });
}

hydrateLinks();
setupTheme();
setupMenu();
setupSmoothScroll();
setupReveal();
setupActiveLinks();
setupLightbox();
setupHeaderState();
setupBackToTop();
setupHeroMediaFallback();

if (year) {
  year.textContent = new Date().getFullYear();
}

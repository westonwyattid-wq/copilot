// main.js — interactions: mobile menu, smooth scroll, cookie notice, back-to-top, form validation.
// Keep this small and dependency-free.

document.addEventListener('DOMContentLoaded', () => {
  // Year placeholders
  const years = Array.from(document.querySelectorAll('[id^="year"]'));
  years.forEach(el => { el.textContent = new Date().getFullYear(); });

  // Mobile menu
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('mobile-drawer-close');
  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      drawer.setAttribute('aria-hidden', String(expanded));
      drawer.style.display = expanded ? 'none' : 'block';
      if (!expanded) drawer.querySelector('.drawer-close')?.focus();
    });
    drawerClose?.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.style.display = 'none';
      menuToggle.focus();
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Back to top
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backToTop.style.display = 'block';
    else backToTop.style.display = 'none';
  });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Cookie notice
  const cookieNotice = document.getElementById('cookie-notice');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieDecline = document.getElementById('cookie-decline');
  if (cookieNotice) {
    const accepted = localStorage.getItem('cookies_accepted');
    if (accepted === 'true') cookieNotice.style.display = 'none';
    cookieAccept?.addEventListener('click', () => {
      localStorage.setItem('cookies_accepted', 'true');
      cookieNotice.style.display = 'none';
    });
    cookieDecline?.addEventListener('click', () => {
      localStorage.setItem('cookies_accepted', 'false');
      cookieNotice.style.display = 'none';
    });
  }

  // Newsletter form (example: local signup; replace with API)
  const newsletter = document.querySelector('.newsletter');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletter.querySelector('input[type="email"]');
      const status = document.getElementById('form-status');
      if (!input || !input.value || !input.checkValidity()) {
        status && (status.textContent = 'Please enter a valid email address.');
        return;
      }
      // Simulate submit
      status && (status.textContent = 'Thanks — check your inbox for a confirmation email.');
      input.value = '';
    });
  }

  // Contact form validation (client-only)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');
      const status = document.getElementById('form-status');
      if (!name.value || !email.value || !message.value) {
        status && (status.textContent = 'Please fill in all required fields.');
        return;
      }
      // TODO: Replace with real endpoint
      status && (status.textContent = 'Thanks! Your message has been sent. We will reply shortly.');
      contactForm.reset();
    });
  }
});

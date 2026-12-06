// Brew Haven: mobile navigation, theme switcher, review reveal and contact validation.
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

// Close the mobile menu after selecting a section.
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Dark / light mode toggle.
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const darkMode = document.body.classList.contains('dark');
  themeToggle.textContent = darkMode ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', darkMode ? 'Switch to light theme' : 'Switch to dark theme');
});

// Reveal an additional customer review.
const reviewButton = document.getElementById('reviewButton');
const reviewExtra = document.getElementById('reviewExtra');
reviewButton.addEventListener('click', () => {
  reviewExtra.hidden = !reviewExtra.hidden;
  reviewButton.textContent = reviewExtra.hidden ? 'Read another lovely thought ↗' : 'Show less ↑';
});

// Contact form validation (demo only: no message is sent to a server).
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  document.getElementById('nameError').textContent = name.length < 2 ? 'Please enter at least 2 characters.' : '';
  document.getElementById('emailError').textContent = !emailIsValid ? 'Please enter a valid email address.' : '';
  document.getElementById('messageError').textContent = message.length < 10 ? 'Please write at least 10 characters.' : '';
  formSuccess.textContent = '';

  if (name.length >= 2 && emailIsValid && message.length >= 10) {
    formSuccess.textContent = 'Thank you! Your message passed validation.';
    contactForm.reset();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

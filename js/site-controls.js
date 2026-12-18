const savedTheme = localStorage.getItem('theme');
const initialTheme = savedTheme === 'light';
document.documentElement.classList.add('js');

function applyTheme(isLight) {
  if (isLight) {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-sun', isLight);
      icon.classList.toggle('fa-moon', !isLight);
    }
  }
}

applyTheme(initialTheme);

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(initialTheme);
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  themeToggle?.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') !== 'light';
    applyTheme(isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  const closeMenu = (returnFocus = false) => {
    if (!navToggle || !navLinks) return;
    const wasOpen = navLinks.classList.contains('active');
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    if (returnFocus && wasOpen) navToggle.focus();
  };

  navToggle?.addEventListener('click', () => {
    if (!navLinks) return;
    const isOpen = navLinks.classList.toggle('active');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMenu(true));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinks?.classList.contains('active')) {
      closeMenu(true);
    }
  });
});

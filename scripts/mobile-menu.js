const mobileMenu = document.querySelector('.mobile-nav');
const menuButton = mobileMenu.querySelector('summary');

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.open = false;
  });
});

mobileMenu.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileMenu.open) return;

  mobileMenu.open = false;
  menuButton.focus();
});

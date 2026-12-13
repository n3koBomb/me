document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const mobileViewport = window.matchMedia('(max-width: 580px)');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('span').textContent = open ? 'Schließen' : 'Menü';
  navigation.classList.toggle('is-open', open);
  navigation.inert = mobileViewport.matches && !open;
}

menuButton.hidden = false;
setMenuOpen(false);

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenuOpen(false);
});

document.addEventListener('focusin', (event) => {
  if (mobileViewport.matches && !event.target.closest('.site-header')) setMenuOpen(false);
});

mobileViewport.addEventListener('change', () => setMenuOpen(false));

if ('IntersectionObserver' in window) {
  const navigationLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        for (const link of navigationLinks) {
          if (link.hash === `#${entry.target.id}`) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        }
      }
    }
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });

  for (const section of document.querySelectorAll('main > section[id]')) {
    sectionObserver.observe(section);
  }
}

document.querySelector('#year').textContent = String(new Date().getFullYear());

const DISCORD_URL = 'https://discord.gg/p5fd3TMZxe';

document.querySelectorAll('[data-discord]').forEach((el) => {
  el.setAttribute('href', DISCORD_URL);
});

// Mobile navigation
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

// Top scroll progress bar
const scrollBar = document.createElement('div');
scrollBar.className = 'scroll-bar';
document.body.appendChild(scrollBar);

function updateScrollBar() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
  scrollBar.style.width = `${pct}%`;
}
window.addEventListener('scroll', updateScrollBar, { passive: true });
updateScrollBar();

// Scroll-reveal observer for sections, cards, and animated poll bars
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Trigger animated poll bar fills inside revealed containers
          entry.target.querySelectorAll('[data-pct]').forEach((bar) => {
            bar.style.width = `${bar.dataset.pct}%`;
          });
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
  document.querySelectorAll('[data-pct]').forEach((bar) => {
    bar.style.width = `${bar.dataset.pct}%`;
  });
}

// Click-to-zoom lightbox for screenshots and 3D renders
const zoomables = document.querySelectorAll('[data-zoom]');
if (zoomables.length) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button class="lightbox-close" type="button">Close (Esc)</button><img src="" alt="">';
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('img');
  const lbClose = lb.querySelector('.lightbox-close');

  const closeLb = () => lb.classList.remove('open');

  zoomables.forEach((img) => {
    img.addEventListener('click', () => {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      lb.classList.add('open');
    });
  });

  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLb();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb.classList.contains('open')) closeLb();
  });
}

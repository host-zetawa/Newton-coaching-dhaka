/* ══════════════════════════════════════════════════
Newton Coaching Centre – script.js
══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

// Cache common elements
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const backToTop = document.getElementById('backToTop');

/* ─── Navbar: scroll class + active link ─── */
const onScroll = () => {
// Scrolled state
if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);

// Back-to-top visibility
if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);

// Active nav link
let current = '';
sections.forEach(sec => {
  if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
});
navLinks.forEach(link => {
  link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
});

};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ─── Mobile hamburger menu ─── */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
const navClose = document.getElementById('navClose');

if (hamburger && navLinksEl) {
  const menuBackdrop = document.createElement('div');
  menuBackdrop.className = 'menu-backdrop';
  menuBackdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(menuBackdrop);

  const setMenuState = (isOpen) => {
    hamburger.classList.toggle('open', isOpen);
    navLinksEl.classList.toggle('open', isOpen);
    menuBackdrop.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    navLinksEl.setAttribute('aria-hidden', String(!isOpen && window.innerWidth <= 768));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburger.setAttribute('aria-controls', 'navLinks');
  hamburger.setAttribute('aria-expanded', 'false');

  hamburger.addEventListener('click', () => {
    setMenuState(!navLinksEl.classList.contains('open'));
  });

  if (navClose) {
    navClose.addEventListener('click', () => setMenuState(false));
  }

  menuBackdrop.addEventListener('click', () => setMenuState(false));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinksEl.classList.contains('open')) {
      setMenuState(false);
      hamburger.focus();
    }
  });

  navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const targetId = link.getAttribute('href');
      const target = targetId ? document.querySelector(targetId) : null;

      setMenuState(false);

      if (target) {
        history.pushState(null, '', targetId);
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 180);
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinksEl.classList.contains('open')) {
      setMenuState(false);
    }
  });

  setMenuState(false);
}

/* ─── Back To Top Click ─── */
if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ─── Hero Particles ─── */
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
const count = window.innerWidth < 768 ? 12 : 24;
for (let i = 0; i < count; i++) {
const p = document.createElement('div');
p.className = 'particle';
const size = Math.random() * 6 + 3;
p.style.cssText = `width: ${size}px; height: ${size}px; left: ${Math.random() * 100}%; animation-duration: ${Math.random() * 14 + 8}s; animation-delay: ${Math.random() * -20}s; opacity: ${Math.random() * 0.4 + 0.1};`;
particlesContainer.appendChild(p);
}
}

/* ─── Scroll Reveal ─── */
const revealEls = document.querySelectorAll(
'.about-grid, .course-card, .timing-card, .teacher-spotlight, .gallery-item, .contact-card, .testi-card, .section-header, .feature-item, .about-feature-box, .timings-note'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
(entries) => {
entries.forEach((entry, i) => {
if (entry.isIntersecting) {
// Staggered delay for grids
setTimeout(() => entry.target.classList.add('visible'), i * 60);
observer.unobserve(entry.target);
}
});
},
{ threshold: 0.12 }
);

revealEls.forEach(el => observer.observe(el));

/* ─── Testimonials Slider ─── */
const track      = document.getElementById('testimonialsTrack');
const dotsWrap   = document.getElementById('testiDots');
const prevBtn    = document.getElementById('testiPrev');
const nextBtn    = document.getElementById('testiNext');

if (track) {
const cards      = track.querySelectorAll('.testi-card');
const total      = cards.length;
let current      = 0;
let perView      = getPerView();
let maxIndex     = Math.max(0, total - perView);

function getPerView() {
  if (window.innerWidth < 640)  return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

// Build dots
function buildDots() {
  dotsWrap.innerHTML = '';
  const dotCount = maxIndex + 1;
  for (let i = 0; i <= maxIndex; i++) {
    const dot = document.createElement('span');
    dot.className = 'testi-dot' + (i === current ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  }
}

function goTo(idx) {
  current = Math.max(0, Math.min(idx, maxIndex));
  const cardWidth = cards[0].offsetWidth + 24; // gap = 24px
  track.style.transform = `translateX(-${current * cardWidth}px)`;
  dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

// Auto-play
let autoPlay = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 4500);
track.addEventListener('mouseenter', () => clearInterval(autoPlay));
track.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 4500);
});

// Touch/swipe
let startX = 0;
track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
});

// Resize
window.addEventListener('resize', () => {
  perView  = getPerView();
  maxIndex = Math.max(0, total - perView);
  current  = Math.min(current, maxIndex);
  buildDots();
  goTo(current);
});

buildDots();

}

/* ─── Gallery Slideshow ─── */
const galleryTrack = document.getElementById('galleryTrack');
const gallerySlider = document.getElementById('gallerySlider');
const galleryDots = document.getElementById('galleryDots');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

if (galleryTrack && gallerySlider) {
  const slides = Array.from(galleryTrack.querySelectorAll('.gallery-slide'));
  let galleryIndex = 0;
  let galleryTimer;
  let galleryTouchStart = 0;

  const dots = slides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'gallery-dot' + (index === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Show gallery image ${index + 1}`);
    dot.addEventListener('click', () => showGallerySlide(index, true));
    galleryDots.appendChild(dot);
    return dot;
  });

  function showGallerySlide(index, resetTimer = false) {
    galleryIndex = (index + slides.length) % slides.length;
    galleryTrack.style.transform = `translateX(-${galleryIndex * 100}%)`;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === galleryIndex);
      slide.setAttribute('aria-hidden', i === galleryIndex ? 'false' : 'true');
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === galleryIndex));

    if (resetTimer) startGalleryAutoplay();
  }

  function startGalleryAutoplay() {
    clearInterval(galleryTimer);
    galleryTimer = setInterval(() => showGallerySlide(galleryIndex + 1), 4500);
  }

  galleryPrev.addEventListener('click', () => showGallerySlide(galleryIndex - 1, true));
  galleryNext.addEventListener('click', () => showGallerySlide(galleryIndex + 1, true));

  gallerySlider.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showGallerySlide(galleryIndex - 1, true);
    if (event.key === 'ArrowRight') showGallerySlide(galleryIndex + 1, true);
  });
  gallerySlider.tabIndex = 0;

  gallerySlider.addEventListener('mouseenter', () => clearInterval(galleryTimer));
  gallerySlider.addEventListener('mouseleave', startGalleryAutoplay);
  gallerySlider.addEventListener('focusin', () => clearInterval(galleryTimer));
  gallerySlider.addEventListener('focusout', startGalleryAutoplay);

  gallerySlider.addEventListener('touchstart', event => {
    galleryTouchStart = event.changedTouches[0].clientX;
  }, { passive: true });
  gallerySlider.addEventListener('touchend', event => {
    const distance = galleryTouchStart - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 40) showGallerySlide(galleryIndex + (distance > 0 ? 1 : -1), true);
  }, { passive: true });

  showGallerySlide(0);
  startGalleryAutoplay();
}

/* ─── Smooth scroll for all anchor links ─── */
document.querySelectorAll('a[href^="#"]:not(.nav-link)').forEach(anchor => {
anchor.addEventListener('click', e => {
const target = document.querySelector(anchor.getAttribute('href'));
if (target) {
e.preventDefault();
target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
});
});

/* ─── Stat counter animation ─── */
const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const statsObserver = new IntersectionObserver(entries => {
if (entries[0].isIntersecting && !statsAnimated) {
statsAnimated = true;
statNums.forEach(el => {
const raw = el.textContent;
const num = parseInt(raw);
if (isNaN(num)) return;
const suffix = raw.replace(num.toString(), '');
let start = 0;
const step = Math.ceil(num / 40);
const timer = setInterval(() => {
start = Math.min(start + step, num);
el.textContent = start + suffix;
if (start >= num) clearInterval(timer);
}, 35);
});
}
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ─── Close menu on outside click/tap ─── */
document.addEventListener('pointerdown', event => {
  if (!navLinksEl.classList.contains('open')) return;
  if (!navLinksEl.contains(event.target) && !hamburger.contains(event.target)) {
    setMenuState(false);
  }
});

/* ─── Patna branch entry and back control ─── */
const patnaBranchLink = document.getElementByById('patnaBranchLink');
if (patnaBranchLink) {
  patnaBranchLink.addEventListener('click', () => {
    sessionStorage.setItem('newtonPatnaReturnUrl', `${window.location.pathname}#branches`);
  });
}

const patnaBackBtn = document.getElementById('patnaBackBtn');
if (patnaBackBtn) {
  patnaBackBtn.addEventListener('click', event => {
    event.preventDefault();
    const returnUrl = sessionStorage.getItem('newtonPatnaReturnUrl');
    sessionStorage.removeItem('newtonPatnaReturnUrl');

    if (returnUrl && document.referrer && new URL(document.referrer).origin === window.location.origin) {
      window.history.back();
    } else {
      window.location.href = 'index.html#branches';
    }
  });
}

});

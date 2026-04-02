// === NAVBAR SCROLL ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// === HAMBURGER MENU ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// === SCROLL REVEAL ===
const reveals = document.querySelectorAll(
  '.card, .diferencial, .step, .galeria-item, .review, .sobre-img-wrap, .sobre-text, .contato-info, .mapa, .sobre-badge-box'
);
reveals.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);
reveals.forEach(el => observer.observe(el));

// === C LETTER LOGO ANIMATION ===
const logoC = document.getElementById('logo-c');
if (logoC) {
  setTimeout(() => {
    logoC.style.transition = 'transform 0.15s ease';
    logoC.style.transform = 'rotate(-8deg) translateX(-4px)';
    setTimeout(() => {
      logoC.style.transform = 'rotate(6deg) translateX(3px)';
      setTimeout(() => {
        logoC.style.transform = 'rotate(0deg) translateX(0)';
        logoC.style.transition = 'transform 0.5s ease';
      }, 120);
    }, 120);
  }, 800);
}

// === COUNTER ANIMATION ===
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = document.querySelectorAll('.stat-num');
      const data = [
        { el: statNums[0], val: 10, suffix: '+' },
        { el: statNums[1], val: 500, suffix: '+' },
        { el: statNums[2], val: 100, suffix: '%' }
      ];
      data.forEach(({ el, val, suffix }) => {
        if (el) animateCounter(el, val, suffix);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// === ACTIVE NAV SECTION ===
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = '#B91C1C';
    }
  });
});

// === STAGGERED CARD REVEAL ===
document.querySelectorAll('.cards-grid .card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});
document.querySelectorAll('.diferenciais-grid .diferencial').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.06}s`;
});
document.querySelectorAll('.reviews-grid .review').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.08}s`;
});

// === APPLE-LIKE EXPERIENCES ===
// 1. Hero Text Reveal Trigger
const revealText = document.querySelector('.hero-title.reveal-text');
if (revealText) {
  setTimeout(() => {
    revealText.classList.add('is-visible');
  }, 200);
}

// 2. Hero Background Parallax
const heroParallax = document.getElementById('parallax-hero');
window.addEventListener('scroll', () => {
  if (heroParallax && window.scrollY < window.innerHeight) {
    // Moves image down at 35% of scroll speed for parallax feeling
    const yPos = window.scrollY * 0.35;
    heroParallax.style.transform = `translateY(${yPos}px)`;
  }
});

// 3. Process Section Sticky Image Reveal & Scale
const stickyImg = document.querySelector('.sticky-img');
const processoSection = document.getElementById('processo');

window.addEventListener('scroll', () => {
  if (!stickyImg || !processoSection) return;
  const sectionTop = processoSection.offsetTop;
  const sectionHeight = processoSection.offsetHeight;
  const scrollY = window.scrollY;
  
  if (scrollY > sectionTop - window.innerHeight && scrollY < sectionTop + sectionHeight) {
    const progress = (scrollY - (sectionTop - window.innerHeight/2)) / sectionHeight;
    const boundedProgress = Math.max(0, Math.min(1, progress));
    // Scale slowly transitions from 1.1 down to 1.0, opacity brightens
    const scale = 1.1 - (0.1 * boundedProgress);
    const opacity = 0.5 + (0.5 * boundedProgress); 
    stickyImg.style.transform = `scale(${scale})`;
    stickyImg.style.opacity = opacity.toFixed(2);
  }
});

/* =============================================
   SAMA MOHSEN — DARK PORTFOLIO
   script.js
   ============================================= */


/* ── 1. Custom Cursor ── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  }
});

/* Smooth follower using requestAnimationFrame */
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;

  if (cursorFollower) {
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
  }

  requestAnimationFrame(animateFollower);
}
animateFollower();

/* Cursor grow on hover over interactive elements */
const interactiveEls = document.querySelectorAll('a, button, .project-row, .tag, .contact-btn');

interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) {
      cursor.style.width  = '14px';
      cursor.style.height = '14px';
    }
    if (cursorFollower) {
      cursorFollower.style.width   = '56px';
      cursorFollower.style.height  = '56px';
      cursorFollower.style.borderColor = 'rgba(201, 169, 110, 0.7)';
    }
  });

  el.addEventListener('mouseleave', () => {
    if (cursor) {
      cursor.style.width  = '8px';
      cursor.style.height = '8px';
    }
    if (cursorFollower) {
      cursorFollower.style.width   = '36px';
      cursorFollower.style.height  = '36px';
      cursorFollower.style.borderColor = 'rgba(201, 169, 110, 0.4)';
    }
  });
});


/* ── 2. Navbar: scroll class ── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});


/* ── 3. Mobile Menu ── */
const navToggle  = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

function openMobileMenu() {
  if (!navToggle || !mobileMenu) return;
  navToggle.classList.add('open');
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (!navToggle || !mobileMenu) return;
  navToggle.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

if (navToggle) navToggle.addEventListener('click', openMobileMenu);
if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);

/* Close on Escape key */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});


/* ── 4. Fade-up Scroll Animations ── */
const fadeEls = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  },
  { threshold: 0.1 }
);

fadeEls.forEach(el => observer.observe(el));


/* ── 5. Project Row: subtle parallax on image ── */
const projectRows = document.querySelectorAll('.project-row');

window.addEventListener('scroll', () => {
  projectRows.forEach(row => {
    const img = row.querySelector('.project-row-image img');
    if (!img) return;

    const rect   = row.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const vhalf  = window.innerHeight / 2;
    const ratio  = (center - vhalf) / vhalf;
    const offset = ratio * 18; // max 18px shift

    img.style.transform = `scale(1.06) translateY(${offset}px)`;
  });
}, { passive: true });


/* ── 6. Active nav link highlight on scroll ── */
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--text)';
    }
  });
}, { passive: true });

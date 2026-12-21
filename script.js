const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('[data-category]')];
if (filters) {
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    filters.querySelectorAll('button').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projects.forEach((project) => {
      project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
    });
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Motion stays optional and follows the device's accessibility preference.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionToggle = document.querySelector('.motion-toggle');
let motionPreference;
try { motionPreference = localStorage.getItem('portfolio-motion'); } catch { /* Storage is optional. */ }
let motionOff = reducedMotion.matches || motionPreference === 'off';
function updateMotion() {
  document.body.classList.toggle('motion-off', motionOff);
  motionToggle.setAttribute('aria-pressed', String(motionOff));
  motionToggle.textContent = `Motion: ${motionOff ? 'off' : 'on'}`;
}
motionToggle.hidden = false;
updateMotion();
motionToggle.addEventListener('click', () => {
  motionOff = !motionOff;
  motionPreference = motionOff ? 'off' : 'on';
  updateMotion();
  try { localStorage.setItem('portfolio-motion', motionOff ? 'off' : 'on'); } catch { /* Keep the in-session choice. */ }
});
reducedMotion.addEventListener('change', (event) => {
  motionOff = event.matches || motionPreference === 'off';
  updateMotion();
});

// Reveal only on arrival; content is never hidden while waiting for JavaScript.
if ('IntersectionObserver' in window) {
  const arrivalObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.project, .about-copy, .experience-row, .toolkit-groups').forEach((element) => {
    element.classList.add('reveal');
    arrivalObserver.observe(element);
  });
}

// A small scroll indicator and section-aware navigation.
const scrollMeter = document.querySelector('.scroll-meter span');
const navigationLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const navigationSections = navigationLinks.map((link) => document.querySelector(link.getAttribute('href')));
let scrollFramePending = false;
function updateScroll() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  scrollMeter.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
  let active = -1;
  navigationSections.forEach((section, index) => {
    if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) active = index;
  });
  navigationLinks.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollFramePending = false;
}
window.addEventListener('scroll', () => {
  if (!scrollFramePending) {
    scrollFramePending = true;
    requestAnimationFrame(updateScroll);
  }
}, { passive: true });
window.addEventListener('resize', updateScroll);
filters?.addEventListener('click', updateScroll);
updateScroll();

// A quiet, keyboard-accessible five-star detour. No timer or sound.
const playStars = document.getElementById('play-stars');
const starTargets = document.querySelector('.star-targets');
const stars = [...document.querySelectorAll('.star-target')];
const starScore = document.getElementById('star-score');
const gameStatus = document.getElementById('game-status');
let collected = 0;
let playing = false;
document.querySelector('.arcade-controls').hidden = false;
playStars.addEventListener('click', () => {
  if (playing) {
    playing = false;
    starTargets.hidden = true;
    playStars.textContent = 'Insert coin →';
    gameStatus.textContent = 'Back to exploring. Play whenever you like.';
    return;
  }
  collected = 0;
  playing = true;
  starScore.textContent = 'STARS 00 / 05';
  stars.forEach((star) => {
    star.disabled = false;
    star.textContent = '✦';
  });
  starTargets.hidden = false;
  playStars.textContent = 'Exit game ×';
  gameStatus.textContent = 'Click the stars, or use Tab and Enter.';
  stars[0].focus({ preventScroll: true });
});
stars.forEach((star) => {
  star.addEventListener('click', () => {
    if (star.disabled || !playing) return;
    star.disabled = true;
    star.textContent = '✓';
    collected += 1;
    starScore.textContent = `STARS ${String(collected).padStart(2, '0')} / 05`;
    if (collected === stars.length) {
      playing = false;
      gameStatus.textContent = 'Quest complete. Curiosity +5. Nicely played!';
      playStars.textContent = 'Play again ↻';
      playStars.focus({ preventScroll: true });
    } else {
      gameStatus.textContent = `${collected} of 5 stars found. Keep exploring.`;
      const nextStar = stars.find((item) => !item.disabled);
      nextStar.focus({ preventScroll: true });
    }
  });
});

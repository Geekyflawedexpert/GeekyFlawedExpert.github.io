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

// Both maps use independent copies of the same pixel sprite.
const field = document.querySelector('.star-field');
const universe = field.querySelector('.pixel-universe');
const player = document.getElementById('avatar-template').content.firstElementChild.cloneNode(true);
field.append(player);
const playStars = document.getElementById('play-stars');
const starTargets = field.querySelector('.star-targets');
const stars = [...starTargets.querySelectorAll('button')].map(button => ({
  button, x: parseFloat(button.style.getPropertyValue('--x')) * 5.6,
  y: parseFloat(button.style.getPropertyValue('--y')) * 5
}));
const starScore = document.getElementById('star-score');
const gameStatus = document.getElementById('game-status');
const held = new Set();
const arrows = ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
let x = 280, y = 452, destination, frame, lastTime, playing = false, collected = 0;
function drawPlayer() {
  player.style.left = x / 5.6 + '%';
  player.style.top = y / 5 + '%';
}
function halt() {
  cancelAnimationFrame(frame);
  frame = null;
  held.clear();
  destination = null;
  player.classList.remove('walking');
}
function finish(won) {
  halt();
  playing = false;
  field.classList.remove('active');
  field.removeAttribute('tabindex');
  starTargets.hidden = true;
  playStars.textContent = won ? 'Play again ↻' : 'Insert coin →';
  gameStatus.textContent = won ? 'All five stars! Nicely played.' : 'Ready for another run?';
  if (!won) resetPlayer();
  playStars.focus({preventScroll:true});
}
function resetPlayer() {
  x = 280;
  y = 452;
  collected = 0;
  player.classList.add('east');
  starScore.textContent = 'STARS 00 / 05';
  stars.forEach(({button}) => button.disabled = false);
  drawPlayer();
}
function move(dx,dy) {
  x = Math.max(30,Math.min(530,x+dx));
  y = Math.max(36,Math.min(464,y+dy));
  if (dx) player.classList.toggle('east',dx>0);
  drawPlayer();
  for (const star of stars) {
    if (star.button.disabled || Math.hypot(x-star.x,y-star.y)>36) continue;
    if (document.activeElement === star.button) field.focus({preventScroll:true});
    star.button.disabled = true;
    collected++;
    starScore.textContent = 'STARS 0'+collected+' / 05';
    gameStatus.textContent = collected+' of 5 stars collected.';
    if (collected === stars.length) finish(true);
  }
}
function tick(now) {
  frame = null;
  const step = Math.min(50,now-lastTime)*.34;
  lastTime = now;
  const dx = destination ? destination.x-x : held.has('ArrowRight')-held.has('ArrowLeft');
  const dy = destination ? destination.y-y : held.has('ArrowDown')-held.has('ArrowUp');
  const length = Math.hypot(dx,dy);
  if (!length || !playing) return halt();
  const scale = destination ? Math.min(1,step/length) : step/length;
  move(dx*scale,dy*scale);
  if (destination && length<=step) destination = null;
  if (playing && (held.size || destination)) frame = requestAnimationFrame(tick);
  else player.classList.remove('walking');
}
function startMoving() {
  if (frame != null) return;
  lastTime = performance.now();
  player.classList.add('walking');
  frame = requestAnimationFrame(tick);
}
function walkToPoint(point) {
  if (!playing) return;
  held.clear();
  destination = point;
  startMoving();
}
field.addEventListener('keydown',event=>{
  if (!playing) return;
  if (event.key === 'Escape') return finish(false);
  if (!arrows.includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  if (held.has(event.key)) return;
  destination = null;
  held.add(event.key);
  // Even a quick tap between animation frames takes a small step.
  const [dx,dy] = [[-10,0],[10,0],[0,-10],[0,10]][arrows.indexOf(event.key)];
  move(dx,dy);
  if (playing) startMoving();
});
field.addEventListener('keyup',event=>held.delete(event.key));
field.addEventListener('focusout',event=>{
  if (!field.contains(event.relatedTarget)) halt();
});
window.addEventListener('blur',halt);
function aim(event) {
  // Convert screen coordinates through the tilted cabinet and responsive SVG.
  const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(universe.getScreenCTM().inverse());
  walkToPoint({x:Math.max(30,Math.min(530,point.x)),y:Math.max(36,Math.min(464,point.y))});
}
field.addEventListener('pointerdown',event=>{
  if (!playing || !event.isPrimary || event.button!==0) return;
  event.preventDefault();
  field.focus({preventScroll:true});
  field.setPointerCapture(event.pointerId);
  const star = stars.find(item=>item.button===event.target);
  if (star) walkToPoint(star);
  else aim(event);
});
field.addEventListener('pointermove',event=>{
  if (playing && field.hasPointerCapture(event.pointerId)) aim(event);
});
field.addEventListener('pointercancel',halt);
stars.forEach(star=>star.button.addEventListener('click',()=>walkToPoint(star)));
drawPlayer();
document.querySelector('.arcade-controls').hidden = false;
playStars.onclick = () => {
  if (playing) return finish(false);
  resetPlayer();
  playing = true;
  field.tabIndex = 0;
  field.classList.add('active');
  starTargets.hidden = false;
  playStars.textContent = 'Exit game ×';
  gameStatus.textContent = 'Use the arrow keys, tap or drag to collect all five stars.';
  field.focus({preventScroll:true});
  field.closest('.arcade-scene').scrollIntoView({block:'nearest'});
};

// Native modal dialogs keep keyboard focus inside the project briefing.
const projectBriefings = [
  {
    overview: 'Reroute is a small intervention before a familiar habit: opening a social app without really deciding to. It doesn’t block the app. Instead, it asks what’s going on and offers one thing to do next.',
    approach: 'The app starts with a short intake, then uses the time of day, session context, and previous answers to suggest what might be behind the urge. Bayesian priors give it a starting point before there’s much personal data. One tap can correct the suggestion, and that feedback informs later predictions.',
    status: 'The working prototype includes intake, a capture-and-response flow, outcome logging, and insights. Data stays in localStorage on the device. It also has a manifest and service worker for an offline-capable setup. A risk map, calendar integration, and more adaptive recommendations are planned.',
    takeaway: 'The main design constraint is to offer one useful alternative and then stop, rather than create another feed to get lost in.'
  },
  {
    overview: 'A startup job search can turn into a pile of company lists, open tabs, and different résumés. I’m building a local Python workflow to keep the research in one place and make the next step clearer.',
    approach: 'The intake script imports a company CSV, removes duplicate domains, and preserves saved research when the list is imported again. It generates company, job, and alumni search links. A separate keyword matcher scores job titles and descriptions across four résumé tracks, leaving ties and unfamiliar roles for review.',
    status: 'Company intake, search-link generation, and the standalone role matcher are implemented. The links still need manual review. Mapping roles to actual résumé PDFs, contact enrichment, Gmail drafts, and reply tracking are planned. The current scripts don’t contact anyone.',
    takeaway: 'The aim is a workflow where I can see why a company or role is in the queue, review it, and decide what to do next.'
  },
  {
    overview: 'I built this tool to help with reaching out to professors about research opportunities. It brings professor information, email preparation, and résumé attachments into one workflow.',
    approach: 'Gemini helps tailor the email to a professor’s research interests. Python handles the workflow, SMTP handles delivery, and a FastAPI backend works with SQLAlchemy and SQLite for the professor database. Professor details can be managed through CSV-based inputs.',
    status: 'The repository includes local email scripts and an optional API backend. It needs the user’s own email credentials and Gemini API key to run. The scripts include sending confirmation and rate limits; this portfolio doesn’t send emails or collect credentials.',
    takeaway: 'Personalization should give the recipient a clear reason for the message. The research interests and the proposed connection still deserve a careful read before sending.'
  },
  {
    overview: 'During my research internship at BITS Pilani, Hyderabad, I studied how changes in credit default swap spreads relate to U.S. bank equity and bond prices, under Prof. Swati Alok.',
    approach: 'I used fixed-effects panel regressions to examine credit risk pricing across banks, alongside robustness checks. The question was how shifts in the market’s pricing of credit risk show up in other bank securities.',
    status: 'This is a research study from my June–July 2025 internship. The portfolio describes the question and methods; there isn’t a public paper or code repository linked here.',
    takeaway: 'The focus was on understanding the relationship between credit risk signals and security prices, with the empirical work grounded in panel-data methods.'
  },
  {
    overview: 'For FinSearch, I implemented three approaches to option pricing. Looking at the same problem through different models made the assumptions and computational choices easier to compare.',
    approach: 'Black–Scholes provides an analytical pricing formula. A binomial tree models possible price moves one step at a time. Monte Carlo simulation estimates a price by sampling possible paths and averaging discounted payoffs.',
    status: 'This was a quantitative finance project covering model implementation and simulation. A public code repository isn’t linked from this portfolio.',
    takeaway: 'The useful part of the exercise was working through how each method arrives at a price, rather than treating the result as a number from a black box.'
  },
  {
    overview: 'This project explored decisions whose consequences extend beyond the next step. I worked with Markov decision processes, where an action changes both the immediate reward and the state you move into.',
    approach: 'I used linear programming to develop optimal control strategies, with the aim of improving long-term rewards and reducing costs. The work connects a sequential decision problem to an optimization formulation.',
    status: 'This is an academic project on optimal control and decision processes. There isn’t a public demo or repository linked here.',
    takeaway: 'It’s a useful way to think about a recurring trade-off: the action that looks best right now may lead to a less useful set of choices later.'
  }
];
const projectDialog = document.getElementById('project-dialog');
if (projectDialog && typeof projectDialog.showModal === 'function') {
  const detailTitle = document.getElementById('project-detail-title');
  const detailMeta = document.getElementById('project-detail-meta');
  const detailContent = document.getElementById('project-detail-content');
  const detailTools = document.getElementById('project-detail-tools');
  const detailSource = document.getElementById('project-detail-source');
  projects.forEach((project, index) => {
    const heading = project.querySelector('h3');
    const title = heading.textContent;
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'project-open';
    trigger.textContent = title;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', `Read about ${title}`);
    heading.replaceChildren(trigger);
    project.classList.add('has-details');
    const hint = document.createElement('span');
    hint.className = 'project-detail-hint';
    hint.textContent = 'Open briefing +';
    hint.setAttribute('aria-hidden', 'true');
    project.querySelector('.project-bottom').append(hint);
    trigger.addEventListener('click', () => {
      detailTitle.textContent = title;
      detailMeta.textContent = project.querySelector('.project-meta > span').textContent;
      detailContent.replaceChildren();
      const briefing = projectBriefings[index];
      renderProjectMedia(document.getElementById('project-detail-media'), index);
      renderProjectDemo(document.getElementById('project-detail-demo'), index);
      setDetailView(index === 0 ? 'media' : 'demo');
      [['The idea', briefing.overview], ['Under the hood', briefing.approach], ['Where it stands', briefing.status], ['A closer look', briefing.takeaway]].forEach(([label, text], sectionIndex) => {
        const section = document.createElement(sectionIndex === 0 ? 'section' : 'details');
        const subheading = document.createElement(sectionIndex === 0 ? 'h3' : 'summary');
        subheading.textContent = label;
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        section.append(subheading, paragraph);
        detailContent.append(section);
      });
      detailTools.replaceChildren(...[...project.querySelectorAll('.tags li')].map((tag) => tag.cloneNode(true)));
      const source = project.querySelector('a.project-link');
      detailSource.hidden = !source;
      if (source) detailSource.href = source.href;
      else detailSource.removeAttribute('href');
      projectDialog.showModal();
      projectDialog.scrollTop = 0;
      document.body.classList.add('project-dialog-open');
    });
  });
  document.getElementById('project-detail-close').addEventListener('click', () => projectDialog.close());
  projectDialog.addEventListener('click', (event) => {
    const rect = projectDialog.getBoundingClientRect();
    if (event.target === projectDialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) projectDialog.close();
  });
  projectDialog.addEventListener('close', () => document.body.classList.remove('project-dialog-open'));
}

// The same little experiments are available outside the project panels.
const detailViewPicker = document.querySelector('.detail-view-picker');
function setDetailView(view) {
  document.getElementById('project-detail-media').hidden = view !== 'media';
  document.getElementById('project-detail-demo').hidden = view !== 'demo';
  detailViewPicker.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
}
detailViewPicker.addEventListener('click', event => {
  const button = event.target.closest('button[data-view]');
  if (button) setDetailView(button.dataset.view);
});
const projectArcade = document.getElementById('playground');
const mainDemo = document.getElementById('main-project-demo');
projectArcade.hidden = false;
renderProjectDemo(mainDemo, 0);
document.querySelector('.cartridge-picker').addEventListener('click', event => {
  const button = event.target.closest('button[data-demo]');
  if (!button) return;
  document.querySelectorAll('.cartridge-picker button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderProjectDemo(mainDemo, Number(button.dataset.demo));
  updateScroll();
});

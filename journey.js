// Enhance the static experience list and toolkit only when their controls are ready.
function selector(container, labels, show) {
  const buttons = labels.map((label, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.onclick = () => select(i);
    container.append(button);
    return button;
  });
  function select(i) {
    buttons.forEach((button, j) => button.setAttribute('aria-pressed', String(i === j)));
    show(i);
  }
  return {buttons, select};
}

const jobs = [...document.querySelectorAll('.experience-row')].reverse();
const route = document.createElement('div');
route.className = 'route';
route.innerHTML = `
  <div class="terrain" role="group" aria-label="Choose a workplace">
    <svg viewBox="0 0 600 390" aria-hidden="true" shape-rendering="crispEdges">
      <defs>
        <pattern id="grass" width="70" height="64" patternUnits="userSpaceOnUse">
          <path d="M12 16h4v4h4v-8h4v8H12zM52 46h4v4h-4z" fill="#508270" opacity=".47"/>
        </pattern>
        <g id="fir"><path fill="#102c33" d="M-3 2h6v12h-6zM-14 5v-8h5v-8h4v-9H5v9h4v8h5v8z"/>
          <path fill="#549a74" d="M-10 0v-5h4v-8h4v-9h4v9h4v8h4v5z"/><path fill="#90ce91" d="M-6-8h4v-12h4v8h-4v8h-4z"/></g>
        <g id="peak"><path fill="#152f3d" d="M-44 0v-12h10v-12h10v-12h10v-12h9v-12H5v12h9v12h10v12h10v12h10V0z"/>
          <path fill="#577386" d="M-44 0v-12h10v-12h10v-12h10v-12h9v-12H2v40h-9V0z"/>
          <path fill="#b5dbd5" d="M-24-24v-12h10v-12h9v-12H5v12h9v12h10v12H11v-8H0v12h-10v-9z"/></g>
        <path id="river" d="M390-10v47h-40v48h-48v55h-46v65h-44v58h48v54h52v90"/>
        <path id="trail" d="M90 282h85V164h126v68h179V78"/>
      </defs>
      <rect width="600" height="390" fill="#204b43"/>
      <rect width="600" height="390" fill="url(#grass)"/>
      <g fill="none"><use href="#river" stroke="#36777b" stroke-width="48"/><use href="#river" stroke="#184861" stroke-width="36"/>
      <use href="#river" stroke="#5ba1b5" stroke-dasharray="9 23" stroke-width="3"/>
      <use href="#trail" stroke="#142e32" stroke-width="13"/><use href="#trail" stroke="#f2d881" stroke-width="5" stroke-dasharray="9 7"/></g>
      <path d="M226 164h60" stroke="#8b553c" stroke-width="26"/><path d="M226 164h60" stroke="#ebb575" stroke-width="22" stroke-dasharray="7 3"/>
      ${[[56,88],[126,93],[86,110],[370,355],[426,364]].map(([x,y])=>`<use href="#peak" x="${x}" y="${y}"/>`).join('')}
      ${[[24,147],[52,157],[76,140],[42,185],[135,230],[38,348],[64,357],[202,335],[229,359],[202,61],[235,74],[270,49],[354,154],[381,139],[410,167],[524,180],[556,166],[575,198],[550,330],[523,347],[498,328],[345,289]].map(([x,y])=>`<use href="#fir" x="${x}" y="${y}"/>`).join('')}
    </svg>
  </div>
  <div class="log"><p class="map-caption">Pick a stop on the map</p><div class="job-info" aria-live="polite"></div>
  <div class="map-controls"><button type="button" aria-label="Previous workplace">←</button><span></span><button type="button" aria-label="Next workplace">→</button></div></div>`;
// Distances along the dotted SVG path, in map units.
const trail = route.querySelector('#trail');
const checkpoints = [0, 203, 486, 730];
const avatar = document.createElement('span');
avatar.className = 'walker';
avatar.setAttribute('aria-hidden','true');
avatar.innerHTML = `<svg viewBox="0 0 20 25" shape-rendering="crispEdges">
  <ellipse cx="10" cy="23" rx="9" ry="2" fill="#0b1d27" opacity=".65"/>
  <g class="sprite">
    <g class="foot"><path fill="#121829" d="M5 18h5v6H4v-3h1z"/><path fill="#f9edce" d="M5 21h4v2H5z"/></g>
    <g class="foot"><path fill="#121829" d="M10 18h5v3h1v3h-6z"/><path fill="#f9edce" d="M11 21h4v2h-4z"/></g>
    <path fill="#101321" d="M5 12h10v2h2v5h-3v1H5v-1H2v-5h3z"/>
    <path fill="#313448" d="M5 13h9v1h2v2h-3v3H6v-3H3v-2h2z"/>
    <path fill="#181a27" d="M6 15h7v4H6z"/>
    <path fill="#cd8059" d="M8 12h4v2h-1v1H9v-1H8zM3 16h2v2H3zM14 16h2v2h-2z"/>
    <path fill="#68718b" d="M6 13h2v1h1v2H8v-1H6zM12 13h2v2h-2v1h-1v-2h1z"/>
    <path fill="#101321" d="M2 4h2V2h3V1h6v1h3v1h2v3h1v3h-2v2h-2v2H6v-1H4v-2H2V8H1V5h1z"/>
    <path fill="#ac6049" d="M5 6h10v3h1v2h-3v1H6v-1H5z"/>
    <path fill="#ea9e69" d="M5 7h4V6h2v1h2v4h-2v1H7v-1H5zM14 9h2v1h-2z"/>
    <path fill="#161724" d="M6 8h1v2H6zM11 8h1v2h-1zM4 5h8v1H8v1H6v1H4z"/>
    <path fill="#363344" d="M3 4h2V3h3V2h4v1H9v1H6v1H3zM10 5h3V4h3v1h-2v1h-4zM15 6h2v2h-2z"/>
    <path fill="#92513f" d="M8 11h2v1H8z"/>
  </g></svg>`;
route.querySelector('.terrain').append(avatar);
let distance = checkpoints[3];
let walkFrame;
function walkTo(stop) {
  cancelAnimationFrame(walkFrame);
  const target = checkpoints[stop];
  let previous = performance.now();
  function step(now) {
    const remaining = target - distance;
    const stride = Math.max(0, now - previous) * .36;
    previous = now;
    const arrived = Math.abs(remaining) <= stride || reducedMotion.matches || document.body.classList.contains('motion-off');
    distance = arrived ? target : distance + Math.sign(remaining) * stride;
    const point = trail.getPointAtLength(distance);
    avatar.style.left = point.x / 6 + '%';
    avatar.style.top = point.y / 3.9 + '%';
    avatar.classList.toggle('walking', !arrived);
    avatar.classList.toggle('east', arrived ? stop < 2 : remaining > 0);
    route.classList.toggle('in-transit', !arrived);
    if (!arrived) walkFrame = requestAnimationFrame(step);
  }
  step(previous);
}
let currentStop;
const stops = selector(route.querySelector('.terrain'), ['Mirae Asset','BITS Pilani','BNP Paribas','Bank of Baroda'], i => {
  currentStop = i;
  walkTo(i);
  const info = route.querySelector('.job-info');
  info.replaceChildren(...[...jobs[i].children].map(child => child.cloneNode(true)));
  route.querySelector('.map-controls span').textContent = 'STOP 0' + (i+1) + ' / 04';
});
stops.buttons.forEach((button,i)=>{
  button.dataset.stop = '0'+(i+1);
  button.style.left = [15, 29.17, 65, 80][i]+'%';
  button.style.top = [72.3,42,59.5,20][i]+'%';
});
route.querySelectorAll('.map-controls button').forEach((button,i)=>{
  button.onclick = () => stops.select((currentStop+(i?1:3))%4);
});
document.querySelector('.experience-list').before(route);
stops.select(3);
document.querySelector('.experience-list').classList.add('fallback');

const branches = [
  ['Build', '⌘', '#86e4b6', [
    ['Python','I used Python to turn startup lists into a queue I could update without losing earlier research.','Startup Outreach',1],
    ['JavaScript','Reroute runs in the browser. JavaScript handles each check-in and keeps the answers on the device.','Reroute',0],
    ['SQL','Research Outreach uses SQLite through SQLAlchemy to keep professor details and email history together.','Research Outreach',2]
  ]],
  ['Model', 'Σ', '#f2d881', [
    ['Statistics','How much should a new answer change a prediction? Reroute starts with an initial guess and gradually gives more weight to personal observations.','Reroute',0],
    ['Simulation','I simulated possible price paths and averaged discounted payoffs to estimate an option’s value.','Option pricing',4],
    ['Optimization','I used linear programming to find a policy that accounts for the rewards and costs of future moves.','Decisions over time',5]
  ]],
  ['Analyze', '◈', '#c8a6e4', [
    ['Econometrics','I used fixed effects to study changes within each bank, accounting for differences between banks that stay constant over time.','Credit risk',3],
    ['Finance','I looked at how bank equity and bond prices moved as the cost of credit protection changed.','Credit risk',3],
    ['Visualization','At Bank of Baroda, I built dashboards to help the team compare margins and see where fee income came from.','Bank of Baroda',-1]
  ]]
];
const skills = document.querySelector('#skills');
const tree = document.createElement('div');
tree.className = 'skill-board';
tree.innerHTML = '<div class="nodes" role="group" aria-label="Explore skills"></div><div class="skill-info" aria-live="polite"><small></small><h3></h3><p></p><button type="button"></button></div>';
const nodes = tree.querySelector('.nodes');
const entries = branches.flatMap(branch => branch[3]);
const skillChoice = selector(nodes,entries.map(entry=>entry[0]), i=>{
  const [name,copy,link,index] = entries[i];
  const [branch,icon,color] = branches[Math.floor(i/3)];
  tree.style.setProperty('--selected',color);
  nodes.dataset.active = branch;
  [...nodes.children].forEach((column,j) => column.classList.toggle('lit',j === Math.floor(i/3)));
  tree.querySelector('small').textContent = icon+' / '+branch;
  tree.querySelector('h3').textContent = name;
  tree.querySelector('p').textContent = copy;
  const button = tree.querySelector('.skill-info button');
  button.textContent = 'See '+link+' →';
  button.onclick = () => {
    if(index === -1) {
      stops.select(3);
      stops.buttons[3].focus();
    } else {
      document.querySelectorAll('.project-open')[index].click();
    }
  };
});
branches.forEach(([name,icon,color],i)=>{
  const branch = document.createElement('div');
  branch.className = 'branch';
  branch.style.setProperty('--branch',color);
  branch.innerHTML = '<strong>'+icon+' '+name+'</strong>';
  branch.append(...skillChoice.buttons.slice(i*3,i*3+3));
  nodes.append(branch);
});
skillChoice.select(4);
skills.querySelector('.kit-list').before(tree);

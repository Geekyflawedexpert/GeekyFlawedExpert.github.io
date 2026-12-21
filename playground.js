/* Small, local teaching demos. These illustrate ideas; they are not the original apps or research results. */
const projectMedia = [
  { title: 'Reroute', image: 'reroute-app.jpg', alt: 'Real Reroute app showing a sample day-one urge check-in.', caption: 'Actual Reroute interface, run locally with sample answers.', shots: [['reroute-app.jpg', 'The check-in'], ['reroute-intake.jpg', 'The intake'], ['reroute-profile.jpg', 'A sample profile']] },
  { title: 'Startup Outreach', image: 'startup.svg', alt: 'Pixel diagram connecting company intake, role matching, and manual review.', caption: 'Workflow illustration. The current project is a Python command-line tool.' },
  { title: 'Research Outreach', image: 'outreach.svg', alt: 'Research interests flowing into an email draft awaiting review.', caption: 'Workflow illustration, not a screenshot of a finished email interface.' },
  { title: 'Credit risk & U.S. banks', image: 'credit.svg', alt: 'Illustrative scatter plot with a fitted line.', caption: 'Concept illustration. Points do not represent the study’s data or findings.' },
  { title: 'Option pricing, three ways', image: 'options.svg', alt: 'Illustrative call option payoff with its strike marked.', caption: 'Concept illustration of a payoff at expiry, rather than an option valuation.' },
  { title: 'Decisions over time', image: 'decisions.svg', alt: 'A branching pixel route contrasting an immediate reward with a later one.', caption: 'An illustrative decision map, not an output from the original project.' }
];

function renderProjectMedia(host, index) {
  const media = projectMedia[index];
  host.replaceChildren();
  const figure = document.createElement('figure');
  figure.className = 'project-media';
  const label = document.createElement('div');
  label.className = 'media-bar';
  label.textContent = index === 0 ? 'SCREEN CAPTURE / WORKING PROTOTYPE' : 'FIELD NOTES / VISUAL EXPLAINER';
  const link = document.createElement('a');
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `Open ${media.title} image at full size`);
  const img = document.createElement('img');
  img.src = `assets/projects/${media.image}`;
  img.alt = media.alt;
  img.width = index === 0 ? 1280 : 720;
  img.height = index === 0 ? 720 : 340;
  link.href = img.src;
  link.append(img);
  const caption = document.createElement('figcaption');
  caption.textContent = media.caption;
  figure.append(label, link, caption);
  if (media.shots) {
    const buttons = document.createElement('div');
    buttons.className = 'screenshot-picker';
    buttons.setAttribute('role', 'group');
    buttons.setAttribute('aria-label', 'Choose a Reroute screenshot');
    media.shots.forEach(([path, name], shotIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.setAttribute('aria-pressed', String(shotIndex === 0));
      button.addEventListener('click', () => {
        img.src = `assets/projects/${path}`;
        img.alt = `Actual Reroute interface: ${name.toLowerCase()}, with sample answers.`;
        link.href = img.src;
        buttons.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      });
      buttons.append(button);
    });
    figure.append(buttons);
  }
  host.append(figure);
}

function demoFrame(host, index, title, description) {
  host.replaceChildren();
  const frame = document.createElement('section');
  frame.className = 'demo-frame';
  frame.innerHTML = `<div class="demo-top"><span>PLAYABLE NOTE / 0${index + 1}</span><span>LOCAL DEMO</span></div><div class="demo-body"><h3></h3><p class="demo-intro"></p><div class="demo-controls"></div><div class="demo-stage"></div><p class="demo-result" role="status" aria-live="polite"></p><p class="demo-footnote"></p></div>`;
  frame.querySelector('h3').textContent = title;
  frame.querySelector('.demo-intro').textContent = description;
  host.append(frame);
  return { frame, controls: frame.querySelector('.demo-controls'), stage: frame.querySelector('.demo-stage'), result: frame.querySelector('.demo-result'), note: frame.querySelector('.demo-footnote') };
}
function choiceButton(label, action, parent) {
  const button = document.createElement('button');
  button.type = 'button'; button.textContent = label; button.addEventListener('click', action); parent.append(button); return button;
}
function setChoice(parent, selected) {
  parent.querySelectorAll('button[aria-pressed]').forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
}
function renderProjectDemo(host, index) {
  if (index === 0) {
    const ui = demoFrame(host, index, 'Take a different turn.', 'Pick a reason you might reach for your phone. See what a small alternative could look like.');
    const choices = [['I’m bored', 'Look out of a window for a moment. Let this be a pause, not another feed.', '↗'], ['I’m avoiding a task', 'Open the task and do just the first two-minute step. Keep it small.', '▣'], ['I need a break', 'Stand up and refill your water. Leave the phone where it is.', '≈']];
    ui.stage.innerHTML = '<div class="reroute-mini"><span class="pixel-glyph" aria-hidden="true">↱</span><span>URGE</span><i aria-hidden="true">→</i><span>PAUSE</span><i aria-hidden="true">→</i><span>ONE SMALL THING</span></div>';
    choices.forEach(([label, response, glyph]) => {
      const button = choiceButton(label, () => { setChoice(ui.controls, button); ui.stage.querySelector('.pixel-glyph').textContent = glyph; ui.result.textContent = response; }, ui.controls);
      button.setAttribute('aria-pressed', 'false');
    });
    ui.result.textContent = 'Choose a button to try a different route.';
    ui.note.textContent = 'A simplified interaction inspired by Reroute. It doesn’t run the app’s predictor or save your answers.';
  } else if (index === 1) {
    const ui = demoFrame(host, index, 'Turn a list into a queue.', 'This tiny sample has the same company twice. Clean it up, then narrow the list by role.');
    const companies = [{name:'Orbit Labs',domain:'orbit.example',track:'Product'}, {name:'Pine Analytics',domain:'pine.example',track:'Data'}, {name:'Orbit Labs',domain:'orbit.example',track:'Product'}, {name:'Harbor Finance',domain:'harbor.example',track:'Finance'}];
    let cleaned = false; let track = 'All';
    const draw = () => {
      const unique = cleaned ? companies.filter((company, i, rows) => rows.findIndex(other => other.domain === company.domain) === i) : companies;
      const rows = unique.filter(company => track === 'All' || company.track === track);
      ui.stage.replaceChildren();
      rows.forEach(company => {
        const row = document.createElement('div'); row.className = 'company-row';
        const name = document.createElement('strong'); name.textContent = company.name;
        const domain = document.createElement('span'); domain.textContent = company.domain;
        const tag = document.createElement('span'); tag.className = 'track-chip'; tag.textContent = company.track;
        row.append(name,domain,tag); ui.stage.append(row);
      });
      ui.result.textContent = `${rows.length} ${rows.length === 1 ? 'row' : 'rows'} shown · ${cleaned ? '1 duplicate removed' : 'duplicate still in the list'}.`;
    };
    const clean = choiceButton('Remove duplicates', () => { cleaned = !cleaned; clean.textContent = cleaned ? 'Restore sample' : 'Remove duplicates'; draw(); }, ui.controls);
    const label = document.createElement('label'); label.textContent = 'Role track ';
    const select = document.createElement('select'); select.setAttribute('aria-label','Filter sample companies by role track');
    ['All','Product','Data','Finance'].forEach(name => { const option = document.createElement('option'); option.value = name; option.textContent = name; select.append(option); });
    select.addEventListener('change',()=>{track=select.value;draw();});label.append(select);ui.controls.append(label);
    ui.note.textContent = 'Fictional companies and preset role tags. The original Python project uses CSV intake and a separate keyword matcher.';draw();
  } else if (index === 2) {
    const ui = demoFrame(host, index, 'Make the first hello specific.', 'Choose a research interest and see how the opening of a sample email changes.');
    const drafts = {'Economics':'I’m studying Economics at IIT Bombay, and I’d be interested in learning more about your work in financial economics.', 'Machine learning':'I’m studying Economics with a minor in Data Science & AI at IIT Bombay, and I’d like to learn more about your work in applied machine learning.', 'Decision science':'I’ve worked on Markov decision processes and optimization, and I’d be interested in exploring how those methods connect to your research.'};
    ui.stage.innerHTML = '<div class="email-preview"><div class="email-meta">TO: A sample professor<br>SUBJECT: Exploring a research opportunity</div><p>Dear Professor,</p><p class="draft-opening"></p><p>I’d be glad to share more about my projects and hear whether there might be a useful way to contribute.</p><p>Best,<br>Abhav</p><span class="draft-stamp">DRAFT / NOT SENT</span></div>';
    Object.entries(drafts).forEach(([label, copy], i) => { const button = choiceButton(label,()=>{setChoice(ui.controls,button);ui.stage.querySelector('.draft-opening').textContent=copy;ui.result.textContent=`Sample draft: ${label.toLowerCase()}.`;},ui.controls);button.setAttribute('aria-pressed',String(i===0)); });
    ui.stage.querySelector('.draft-opening').textContent = drafts.Economics;
    ui.result.textContent = 'Sample draft: economics.';
    ui.note.textContent = 'A template preview with preset text. No AI request is made, and nothing is sent.';
  } else if (index === 3) {
    const ui = demoFrame(host,index,'Look twice at the same data.','These fictional banks have different starting points. Compare the pooled plot with a view that removes each bank’s average.');
    const data = [{name:'A',color:'#86e4b6',points:[[20,7],[30,9],[40,11]]},{name:'B',color:'#f2d881',points:[[50,5],[60,7],[70,9]]},{name:'C',color:'#c8a6e4',points:[[80,3],[90,5],[100,7]]}];
    let centered = false;
    const draw = () => {
      const points = data.flatMap(bank => bank.points.map(([x,y])=>({x:centered?x-bank.points[1][0]:x,y:centered?y-bank.points[1][1]:y,color:bank.color})));
      const mx=points.reduce((sum,p)=>sum+p.x,0)/points.length,my=points.reduce((sum,p)=>sum+p.y,0)/points.length;
      const slope=points.reduce((sum,p)=>sum+(p.x-mx)*(p.y-my),0)/points.reduce((sum,p)=>sum+(p.x-mx)**2,0);
      const xScale = x => centered ? 270+x*15 : 60+(x-10)*4.2;
      const yScale = y => centered ? 145-y*34 : 245-y*18;
      const min=centered?-12:20,max=centered?12:100;
      const dots=points.map(p=>`<rect x="${xScale(p.x)-5}" y="${yScale(p.y)-5}" width="10" height="10" fill="${p.color}"/>`).join('');
      ui.stage.innerHTML=`<svg class="demo-chart" viewBox="0 0 540 300" role="img" aria-label="${centered?'Within-bank centered':'Pooled'} fictional data. Fitted slope ${slope.toFixed(2)}."><path d="M55 35v215h445" class="chart-axis"/><path d="M55 90h445M55 160h445" class="chart-grid"/><path d="M${xScale(min)} ${yScale(my+slope*(min-mx))}L${xScale(max)} ${yScale(my+slope*(max-mx))}" stroke="#dce9da" stroke-dasharray="6 6" stroke-width="2"/>${dots}<text x="60" y="24">${centered?'DEVIATION FROM EACH BANK’S MEAN':'POOLED OBSERVATIONS'}</text><text x="60" y="280">${centered?'CDS SPREAD DEVIATION →':'CDS SPREAD (ILLUSTRATIVE UNITS) →'}</text><text x="60" y="243">${centered?'RETURN DEVIATION':'RETURN (ILLUSTRATIVE UNITS)'}</text></svg><div class="chart-legend"><span style="--series:#86e4b6">Bank A</span><span style="--series:#f2d881">Bank B</span><span style="--series:#c8a6e4">Bank C</span></div>`;
      ui.result.textContent=centered?'Within each bank, the fitted relationship is positive. Removing group averages changes what we see.':'The pooled fit slopes down, even though each bank’s own observations slope up.';
    };
    ['Pooled view','Within-bank view'].forEach((label,i)=>{const button=choiceButton(label,()=>{centered=i===1;setChoice(ui.controls,button);draw();},ui.controls);button.setAttribute('aria-pressed',String(i===0));});
    ui.note.textContent='Invented data illustrating group effects, not the project’s findings. Demeaning here removes bank effects only, not time effects or other controls.';draw();
  } else if (index === 4) {
    const ui = demoFrame(host,index,'Move the strike. Watch the payoff.','Explore a long call or put at expiry. The premium is fixed at 8 illustrative units.');
    let kind='call';let strike=100;
    ['Call','Put'].forEach((label,i)=>{const button=choiceButton(label,()=>{kind=label.toLowerCase();setChoice(ui.controls,button);draw();},ui.controls);button.setAttribute('aria-pressed',String(i===0));});
    const sliderLabel=document.createElement('label');sliderLabel.className='slider-label';sliderLabel.textContent='Strike ';
    const slider=document.createElement('input');slider.type='range';slider.min='70';slider.max='130';slider.value='100';slider.step='5';slider.setAttribute('aria-label','Option strike');
    const output=document.createElement('output');output.textContent='100';sliderLabel.append(slider,output);ui.controls.append(sliderLabel);
    function draw() {
      output.textContent=String(strike);
      const x=s=>55+(s-40)*3.5,y=p=>220-p*1.5;
      const payoff=s=>Math.max(0,kind==='call'?s-strike:strike-s)-8;
      const path=Array.from({length:121},(_,i)=>`${i?'L':'M'}${x(40+i)} ${y(payoff(40+i))}`).join(' ');
      ui.stage.innerHTML=`<svg class="demo-chart" viewBox="0 0 540 300" role="img" aria-label="Long ${kind} profit at expiry with strike ${strike} and premium 8. Break-even ${kind==='call'?strike+8:strike-8}."><path d="M55 35v215h445M55 220h445" class="chart-axis"/><path d="M${x(strike)} 35V250" stroke="#f2d881" stroke-dasharray="5 6"/><path d="${path}" fill="none" stroke="#86e4b6" stroke-width="4"/><text x="60" y="25">PROFIT / LOSS AT EXPIRY</text><text x="60" y="278">40</text><text x="252" y="278">100</text><text x="455" y="278">160</text><text x="140" y="297">UNDERLYING PRICE →</text><text x="25" y="224">0</text></svg>`;
      ui.result.textContent=`Long ${kind} · break-even ${kind==='call'?strike+8:strike-8} · maximum loss 8 units.`;
    }
    slider.addEventListener('input',()=>{strike=Number(slider.value);draw();});
    ui.note.textContent='An educational payoff demo, not a pricing model or a trading recommendation. It omits fees and the time value of money.';draw();
  } else {
    const ui=demoFrame(host,index,'Choose now. See what comes next.','Two routes, two steps. One pays immediately; the other opens up a better second move.');
    let route=null;
    ui.stage.innerHTML='<div class="decision-map"><span class="decision-node" data-node="start">START</span><div class="decision-branches"><span class="decision-node" data-node="quick">QUICK REWARD<br>+2 now</span><span class="decision-node" data-node="build">BUILD A BRIDGE<br>+0 now</span></div><div class="decision-branches"><span class="decision-node" data-node="quick-end">DEAD END<br>+0 later</span><span class="decision-node" data-node="build-end">NEW PATH<br>+5 later</span></div></div>';
    const choose=(value)=>{route=value;ui.stage.querySelectorAll('.decision-node').forEach(node=>node.classList.toggle('chosen',node.dataset.node==='start'||node.dataset.node===route));ui.result.textContent=value==='quick'?'You take +2 now. Advance to see where that route leads.':'You take +0 now to build the bridge. Advance to see what it opens.';advance.disabled=false;};
    const quick=choiceButton('Take +2 now',()=>{setChoice(ui.controls,quick);choose('quick');},ui.controls);
    const build=choiceButton('Build the bridge',()=>{setChoice(ui.controls,build);choose('build');},ui.controls);
    const advance=choiceButton('Advance one step →',()=>{ui.stage.querySelector(`[data-node="${route}-end"]`).classList.add('chosen');ui.result.textContent=route==='quick'?'Route complete: 2 + 0 = 2 total.':'Route complete: 0 + 5 = 5 total. Waiting opened a more rewarding route.';advance.disabled=true;},ui.controls);advance.disabled=true;
    quick.setAttribute('aria-pressed','false');build.setAttribute('aria-pressed','false');
    ui.result.textContent='Choose a route to begin.';
    ui.note.textContent='A deterministic two-step example with undiscounted rewards. Real Markov decision processes can include uncertain transitions and many more states.';
  }
}

const pageTitles = {
  home: 'Search wide. Detect efficiently.',
  solutions: 'Solutions & field trials',
  innovation: 'Prototype, Testing & Next Step',
  about: 'About Our Team',
  impact: 'Impact'
};

function showPage() {
  const [requestedPage, section] = location.hash.slice(1).split('/');
  if(requestedPage==='home' && section==='workflow'){location.replace('#solutions/workflow');return;}
  if (requestedPage === 'impact' && section === 'progress') {
    location.replace('#innovation/progress');
    return;
  }
  if (['about','solutions'].includes(requestedPage) && section === 'position') {
    location.replace('#solutions/competition');
    return;
  }

  const page = Object.hasOwn(pageTitles, requestedPage) ? requestedPage : 'home';

  for (const panel of document.querySelectorAll('[data-page]')) {
    panel.hidden = panel.dataset.page !== page;
  }
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  
  document.title = `AeroRescue | ${pageTitles[page]}`;

  requestAnimationFrame(() => {
    const target = section && document.getElementById(section);
    if (target && !target.closest('[hidden]')) {
      if(target.closest('details')) target.closest('details').open=true;
      target.scrollIntoView();
      if (section === 'contact') target.focus({ preventScroll: true });
    } else window.scrollTo(0, 0);
  });
}

const missionSteps = {
  "area": {
    "label": "Define the search area",
    "title": "Two trails, one crew.",
    "copy": "Using the last known position and terrain, the crew marks both sides of the ridge. The pilot now has a clear boundary for the first sweep."
  },
  "launch": {
    "label": "Launch vertically",
    "title": "Take off from a small clearing.",
    "copy": "The team chooses a suitable clearing near the junction. Vertical lift lets the crew launch without a runway."
  },
  "screen": {
    "label": "Scan both trails",
    "title": "Scan the full frame on the laptop.",
    "copy": "As HEC surveys both trails, the Orange Pi streams thermal footage to a ground laptop. YOLO11n checks each full frame. A distant figure beside the stream could be easy to miss."
  },
  "alert": {
    "label": "Flag a possible sighting",
    "title": "Check the image before turning back.",
    "copy": "In this scenario, the proposed Magnifier would check enlarged parts of the frame for a figure the first scan missed. The image shown is from a separate baseline test. The Magnifier has yet to be tested."
  },
  "recheck": {
    "label": "Recheck the clearing",
    "title": "Is a closer flight worthwhile?",
    "copy": "The observer compares the crop with the surrounding trail and stream. If the lead looks plausible, the pilot could return for a second view. A heat signature alone cannot establish identity."
  },
  "followup": {
    "label": "Brief the ground crew",
    "title": "Check the eastern trail first.",
    "copy": "The observer shares the image, time and nearby landmarks, distinguishing the aircraft’s position from the person’s estimated location. The ground crew checks the east trail first and keeps the west trail on the search plan."
  }
};
function selectMission(button) {
  for (const item of document.querySelectorAll('[data-step]')) {
    const selected = item === button;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  }
  for (const photo of document.querySelectorAll('[data-photo]')) {
    photo.hidden = photo.dataset.photo !== button.dataset.step;
  }
  document.querySelector('.scene-caption small').textContent = ({launch:'Prototype test · Outdoor low flight', alert:'Project sample · Separate detection test'})[button.dataset.step] || 'AI-generated image · Mission illustration';
  const step = missionSteps[button.dataset.step];
  document.querySelector('[data-scene-label]').textContent = step.label;
  document.querySelector('[data-mission-title]').textContent = step.title;
  document.querySelector('[data-mission-copy]').textContent = step.copy;
  document.getElementById('mission-detail').setAttribute('aria-labelledby', button.id);
  document.querySelector('.mission-scene').dataset.stage = button.dataset.step;
}

const stepButtons = [...document.querySelectorAll('[data-step]')];
for (const button of stepButtons) {
  button.addEventListener('click', () => selectMission(button));
  button.addEventListener('keydown', event => {
    let index = stepButtons.indexOf(button);
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') index = (index + 1) % stepButtons.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') index = (index - 1 + stepButtons.length) % stepButtons.length;
    else if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = stepButtons.length - 1;
    else return;
    event.preventDefault();
    stepButtons[index].focus();
    selectMission(stepButtons[index]);
  });
}

selectMission(stepButtons[0]);
window.addEventListener('hashchange', showPage);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) showPage();
});
showPage();

for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const buttons = gallery.querySelectorAll('[data-select]');
  const frames = gallery.querySelectorAll('[data-frame]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      for (const frame of frames) frame.hidden = frame.dataset.frame !== button.dataset.select;
    });
  }
}

const scales = document.querySelectorAll('[data-scale]');
for (const button of scales) {
  button.addEventListener('click', () => {
    const zoom = Number(button.dataset.scale);
    for (const choice of scales) choice.setAttribute('aria-pressed',String(choice === button));
    const box = document.getElementById('crop-box');
    const w=224/zoom, h=168/zoom;
    for(const [key,val] of Object.entries({x:140-w/2,y:138-h/2,width:w,height:h})) box.setAttribute(key,val);
    document.getElementById('pixel-target').setAttribute('transform','translate(398 138) scale('+zoom+')');
    document.getElementById('px-label').textContent=15*zoom+' pixels';
    document.querySelector('.scale-summary').textContent=(256/zoom)+' × '+(192/zoom)+(zoom===1?' frame':' crop')+' · 6 × (640 ÷ '+(256/zoom)+') = '+(15*zoom)+' pixels tall';
  });
}

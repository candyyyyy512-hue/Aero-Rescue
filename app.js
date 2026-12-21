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
    "title": "See what still needs checking.",
    "copy": "In the proposed fixed-wing sweep, the operator would track which stretches have been screened and where gaps remain."
  },
  "alert": {
    "label": "Flag a possible sighting",
    "title": "A warm shape beside the stream.",
    "copy": "A detection box draws attention to a frame near the eastern trail. The operator checks the surrounding image before requesting another pass."
  },
  "recheck": {
    "label": "Recheck the clearing",
    "title": "Is the lead worth following?",
    "copy": "The pilot would return for a closer view. The operator compares both observations against the stream and trail junction. A heat signature alone cannot establish identity."
  },
  "followup": {
    "label": "Brief the ground crew",
    "title": "Check the eastern trail first.",
    "copy": "The crew receives the key frame, observation time and review status. The west trail stays on the list while the pilot decides whether to continue or return."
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

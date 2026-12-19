const pageTitles = {
  home: 'Search wide. Detect efficiently.',
  solutions: 'Solutions, Business Model & Fundraising',
  innovation: 'Prototype, Testing & Next Step',
  about: 'About Our Team',
  impact: 'Impact'
};

function showPage() {
  const [requestedPage, section] = location.hash.slice(1).split('/');
  if (requestedPage === 'impact' && section === 'progress') {
    location.replace('#innovation/progress');
    return;
  }
  if (['about','solutions'].includes(requestedPage) && section === 'position') {
    location.replace('#solutions/competition');
    return;
  }
  if (requestedPage === 'about' && section === 'funding') {
    location.replace('#solutions/' + section);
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
      target.scrollIntoView();
      if (section === 'contact') target.focus({ preventScroll: true });
    } else window.scrollTo(0, 0);
  });
}

const missionSteps = {
  area: {
    label: 'Team-defined search area',
    title: "Start with the rescue team's plan.",
    copy: "Rescuers identify a priority area using the missing person's last known location, possible routes and local conditions. The platform is designed to work within that plan."
  },
  screen: {
    label: 'Aerial screening',
    title: 'Collect observations across the area.',
    copy: 'The aircraft is designed to use fixed-wing flight to cover the selected zone. Thermal imagery and detection assistance would help the operator notice possible sightings.'
  },
  recheck: {
    label: 'Localized recheck',
    title: 'Take another look at a point of interest.',
    copy: 'A warm patch beside a trail could be a person, an animal or a sunlit rock. The plan is to slow down or circle and compare a visible image with the thermal view.'
  },
  followup: {
    label: 'Ground-team follow-up',
    title: 'Put useful observations in rescuers’ hands.',
    copy: 'The operator would share the clearest frames, observation time and a checked location with the ground crew. Rescuers decide whether to investigate, and the aircraft returns for a vertical landing.'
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

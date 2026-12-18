const SECTION_IDS = ['knowledge', 'application', 'thinking', 'communication', 'reflection'];

const tablist = document.getElementById('section-tablist');
const tabs = Array.from(document.querySelectorAll('.rail-item'));
const panels = Array.from(document.querySelectorAll('.folio-sheet'));
const pagerButtons = Array.from(document.querySelectorAll('.pager-btn'));
const folioStage = document.getElementById('folio-content');

let activeSection = SECTION_IDS[0];

function selectSection(id, { updateHash = true, scrollToTop = false } = {}) {
  const nextId = SECTION_IDS.includes(id) ? id : SECTION_IDS[0];
  activeSection = nextId;

  tabs.forEach((tab) => {
    const isActive = tab.dataset.section === nextId;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;

    if (isActive && window.matchMedia('(max-width: 960px)').matches) {
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  });

  panels.forEach((panel) => {
    const isActive = panel.dataset.section === nextId;
    panel.hidden = !isActive;
    panel.classList.toggle('is-active', isActive);
  });

  if (updateHash && window.location.hash !== `#${nextId}`) {
    history.replaceState(null, '', `#${nextId}`);
  }

  if (scrollToTop && folioStage) {
    const stageTop = folioStage.getBoundingClientRect().top + window.scrollY;
    const offset = window.matchMedia('(max-width: 960px)').matches ? 80 : 28;
    if (window.scrollY > stageTop - offset) {
      window.scrollTo({ top: Math.max(0, stageTop - offset), behavior: 'smooth' });
    }
  }
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    selectSection(tab.dataset.section, { updateHash: true, scrollToTop: true });
  });
});

pagerButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectSection(btn.dataset.goto, { updateHash: true, scrollToTop: true });
  });
});

tablist.addEventListener('keydown', (event) => {
  const currentIndex = SECTION_IDS.indexOf(activeSection);
  let targetIndex = null;

  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    targetIndex = (currentIndex + 1) % SECTION_IDS.length;
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    targetIndex = (currentIndex - 1 + SECTION_IDS.length) % SECTION_IDS.length;
  } else if (event.key === 'Home') {
    targetIndex = 0;
  } else if (event.key === 'End') {
    targetIndex = SECTION_IDS.length - 1;
  }

  if (targetIndex === null) return;

  event.preventDefault();
  const targetId = SECTION_IDS[targetIndex];
  selectSection(targetId, { updateHash: true, scrollToTop: true });
  document.getElementById(`tab-${targetId}`)?.focus();
});

window.addEventListener('hashchange', () => {
  const hashId = window.location.hash.replace(/^#/, '').toLowerCase();
  if (SECTION_IDS.includes(hashId)) {
    selectSection(hashId, { updateHash: false, scrollToTop: true });
  }
});

const initialHash = window.location.hash.replace(/^#/, '').toLowerCase();
selectSection(SECTION_IDS.includes(initialHash) ? initialHash : SECTION_IDS[0], {
  updateHash: false,
  scrollToTop: false,
});

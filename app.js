const TAB_ICONS = {
  knowledge: `<svg class="tab-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 4.5C5.5 4.5 7.8 5 10 6.3C12.2 5 14.5 4.5 16.5 4.5V14.8C14.5 14.8 12.2 15.3 10 16.5C7.8 15.3 5.5 14.8 3.5 14.8V4.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M10 6.3V16.5" stroke="currentColor" stroke-width="1.4"/></svg>`,
  application: `<svg class="tab-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2.8L16 5.4V9.9C16 13.5 13.4 16.4 10 17.5C6.6 16.4 4 13.5 4 9.9V5.4L10 2.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M10 6.6V13.4M7.2 9.8H12.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
  thinking: `<svg class="tab-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 3.5V16.5M6.5 16.5H13.5M4.5 6.5H15.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M4.5 6.5L2.8 11.2C3.3 12 4.3 12.4 5.3 12.4C6.3 12.4 7.2 12 7.7 11.2L6 6.5M14 6.5L12.3 11.2C12.8 12 13.7 12.4 14.7 12.4C15.7 12.4 16.7 12 17.2 11.2L15.5 6.5" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  communication: `<svg class="tab-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M2.5 10C4.2 6.8 6.9 5.2 10 5.2C13.1 5.2 15.8 6.8 17.5 10C15.8 13.2 13.1 14.8 10 14.8C6.9 14.8 4.2 13.2 2.5 10Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="10" cy="10" r="2.4" stroke="currentColor" stroke-width="1.4"/></svg>`,
  reflection: `<svg class="tab-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M15.8 4.2C13 4.4 9.7 6.4 7.3 9.7C5.8 11.8 5.1 14 4.8 16L4 17.2L5.3 16.4C7.3 16.1 9.5 15.4 11.6 13.9C14.9 11.5 16.9 8.2 17.1 5.4L15.8 4.2Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M5.2 16L13 8.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
};

const ASSIGNMENTS = [
  {
    id: 'knowledge',
    number: '01',
    category: 'Knowledge',
    tabSub: 'Author Research',
    title: 'Arthur Miller: Five New Historicist Connections',
    lens: 'New Historicism',
    summary:
      'Five biographical and historical connections linking McCarthyism, the 1952 Salem trip, HUAC testimony, the Great Depression, and censorship to The Crucible.',
    ready: true,
    finalPdf: 'KNOWLEDGE-Final.pdf',
    finalDownloadName: 'Simon-Nitoi-Knowledge-Final.pdf',
    planningPdf: 'KNOWLEDGE-Planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Knowledge-Planning.pdf',
  },
  {
    id: 'application',
    number: '02',
    category: 'Application',
    tabSub: 'Character Sketch',
    title: 'Archetypal Character Sketch of John Proctor',
    lens: 'Archetypal Criticism',
    summary:
      'Written character sketch analyzing seven defining traits of John Proctor as a classic tragic hero, supported by textual evidence and MLA citation.',
    ready: true,
    finalPdf: 'APPLICATION-Final.pdf',
    finalDownloadName: 'Simon-Nitoi-Application-Final.pdf',
    planningPdf: 'APPLICATION-Planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Application-Planning.pdf',
  },
  {
    id: 'thinking',
    number: '03',
    category: 'Thinking',
    tabSub: 'Poem Connection',
    title: 'Connecting The Crucible and “The Hangman”',
    lens: 'New Historicism',
    summary:
      'Two-paragraph comparative analysis linking Arthur Miller’s play and Maurice Ogden’s poem as 1950s allegories warning against McCarthyist silence and complicity.',
    ready: true,
    finalPdf: 'THINKING-Final.pdf',
    finalDownloadName: 'Simon-Nitoi-Thinking-Final.pdf',
    planningPdf: 'THINKING-Planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Thinking-Planning.pdf',
  },
  {
    id: 'communication',
    number: '04',
    category: 'Communication',
    tabSub: 'Character Opinions',
    title: 'Character Opinions: Reverend John Hale & Mary Warren',
    lens: 'Psychoanalytical',
    summary:
      'Two opinion paragraphs examining Reverend Hale’s intellectual ego and Mary Warren’s psychological fragility through a psychoanalytical lens.',
    ready: true,
    finalPdf: 'COMMUNICATION-Final.pdf',
    finalDownloadName: 'Simon-Nitoi-Communication-Final.pdf',
    planningPdf: 'COMMUNICATION-Planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Communication-Planning.pdf',
  },
  {
    id: 'reflection',
    number: '05',
    category: 'Reflection',
    tabSub: 'Final Reflection',
    title: 'Final Reflection: Connecting the Lens',
    lens: 'Critical Lens Reflection',
    summary:
      'One-page double-spaced reflection examining how applying a critical lens deepened understanding of the creation of The Crucible, accompanied by a rough draft with visible edits.',
    ready: false,
    // When ready, drop REFLECTION-Final.pdf & REFLECTION-Planning.pdf into the folder and set ready: true
    finalPdf: 'REFLECTION-Final.pdf',
    finalDownloadName: 'Simon-Nitoi-Reflection-Final.pdf',
    planningPdf: 'REFLECTION-Planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Reflection-Rough-Draft.pdf',
  },
];

const PDF_VIEW_PARAMS = '#toolbar=1&navpanes=0&zoom=75';

const state = {
  activeId: ASSIGNMENTS[0].id,
  viewMode: 'final', // 'final' | 'planning'
};

let loadingFallbackTimer = null;

const els = {
  tablist: document.getElementById('section-tablist'),
  stageCategory: document.getElementById('stage-category'),
  stageLens: document.getElementById('stage-lens'),
  stageTitle: document.getElementById('stage-title'),
  stageSummary: document.getElementById('stage-summary'),
  stageControls: document.getElementById('stage-controls'),
  btnViewFinal: document.getElementById('btn-view-final'),
  btnViewPlanning: document.getElementById('btn-view-planning'),
  btnOpenTab: document.getElementById('btn-open-tab'),
  btnDownload: document.getElementById('btn-download'),
  viewerShell: document.getElementById('viewer-shell'),
  pdfFrame: document.getElementById('pdf-frame'),
  placeholderShell: document.getElementById('placeholder-shell'),
};

function renderTabs() {
  els.tablist.innerHTML = '';

  ASSIGNMENTS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn';
    if (!item.ready) btn.classList.add('is-pending');
    btn.setAttribute('role', 'tab');
    btn.id = `tab-${item.id}`;
    btn.dataset.id = item.id;
    btn.setAttribute('aria-controls', 'reading-stage');

    btn.innerHTML = `
      <span class="tab-head">
        ${TAB_ICONS[item.id] || ''}
        <span class="tab-num">${item.number}</span>
        <span class="tab-label">${item.category}</span>
      </span>
      <span class="tab-sub">${item.ready ? item.tabSub : 'Coming Soon'}</span>
    `;

    btn.addEventListener('click', () => selectAssignment(item.id, { resetView: true, updateHash: true }));
    els.tablist.appendChild(btn);
  });
}

function getActiveIndex() {
  return ASSIGNMENTS.findIndex((a) => a.id === state.activeId);
}

function selectAssignment(id, { resetView = true, updateHash = false } = {}) {
  const exists = ASSIGNMENTS.some((a) => a.id === id);
  state.activeId = exists ? id : ASSIGNMENTS[0].id;
  if (resetView) {
    state.viewMode = 'final';
  }

  if (updateHash && window.location.hash !== `#${state.activeId}`) {
    history.replaceState(null, '', `#${state.activeId}`);
  }

  renderStage();
}

function setViewMode(mode) {
  if (mode !== 'final' && mode !== 'planning') return;
  if (state.viewMode === mode) return;
  state.viewMode = mode;
  renderStage();
}

function renderStage() {
  const idx = getActiveIndex();
  const item = ASSIGNMENTS[idx];

  // Update tab states
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const isActive = btn.dataset.id === item.id;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  // Update header metadata
  els.stageCategory.textContent = `${item.number} · ${item.category}`;
  els.stageLens.textContent = item.id === 'reflection' ? item.lens : `Lens: ${item.lens}`;
  els.stageTitle.textContent = item.title;
  els.stageSummary.textContent = item.summary;

  // Toggle label for Reflection vs other tasks
  els.btnViewPlanning.textContent =
    item.id === 'reflection' ? 'Rough Draft (Edits)' : 'Planning & Rough Work';

  if (item.ready) {
    els.stageControls.hidden = false;
    els.viewerShell.hidden = false;
    els.placeholderShell.hidden = true;

    const isFinal = state.viewMode === 'final';
    const pdfPath = isFinal ? item.finalPdf : item.planningPdf;
    const downloadName = isFinal ? item.finalDownloadName : item.planningDownloadName;

    els.btnViewFinal.classList.toggle('is-active', isFinal);
    els.btnViewFinal.setAttribute('aria-pressed', String(isFinal));
    els.btnViewPlanning.classList.toggle('is-active', !isFinal);
    els.btnViewPlanning.setAttribute('aria-pressed', String(!isFinal));

    els.btnOpenTab.href = pdfPath;
    els.btnDownload.href = pdfPath;
    els.btnDownload.download = downloadName;

    const targetSrc = `${pdfPath}${PDF_VIEW_PARAMS}`;
    if (els.pdfFrame.dataset.loadedSrc !== targetSrc) {
      els.viewerShell.classList.add('is-loading');
      els.pdfFrame.dataset.loadedSrc = targetSrc;
      els.pdfFrame.title = `${item.category} — ${isFinal ? 'Final Copy' : 'Planning & Rough Work'}`;
      els.pdfFrame.src = targetSrc;
      clearTimeout(loadingFallbackTimer);
      loadingFallbackTimer = setTimeout(() => {
        els.viewerShell.classList.remove('is-loading');
      }, 1500);
    }
  } else {
    els.stageControls.hidden = true;
    els.viewerShell.hidden = true;
    els.placeholderShell.hidden = false;
  }
}

// Event Listeners
els.btnViewFinal.addEventListener('click', () => setViewMode('final'));
els.btnViewPlanning.addEventListener('click', () => setViewMode('planning'));

els.pdfFrame.addEventListener('load', () => {
  els.viewerShell.classList.remove('is-loading');
});

// Keyboard tab navigation when focused inside tablist
els.tablist.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const idx = getActiveIndex();
  const nextIdx =
    e.key === 'ArrowRight'
      ? (idx + 1) % ASSIGNMENTS.length
      : (idx - 1 + ASSIGNMENTS.length) % ASSIGNMENTS.length;
  e.preventDefault();
  const target = ASSIGNMENTS[nextIdx];
  selectAssignment(target.id, { resetView: true, updateHash: true });
  document.getElementById(`tab-${target.id}`)?.focus();
});

window.addEventListener('hashchange', () => {
  const hashId = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hashId && ASSIGNMENTS.some((a) => a.id === hashId)) {
    selectAssignment(hashId, { resetView: true, updateHash: false });
  }
});

// Initialize
renderTabs();
const initialHash = window.location.hash.replace(/^#/, '').toLowerCase();
selectAssignment(initialHash || ASSIGNMENTS[0].id, { resetView: true, updateHash: false });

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
    finalPdf: 'pdfs/knowledge-final.pdf',
    finalDownloadName: 'Simon-Nitoi-Knowledge-Final.pdf',
    finalMeta: 'Final Copy · 2 pages (includes Works Cited)',
    planningPdf: 'pdfs/knowledge-planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Knowledge-Planning.pdf',
    planningMeta: 'Planning & Rough Work · 1 page',
    fullPdf: 'pdfs/knowledge-full.pdf',
    fullDownloadName: 'Simon-Nitoi-Knowledge-Complete.pdf',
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
    finalPdf: 'pdfs/application-final.pdf',
    finalDownloadName: 'Simon-Nitoi-Application-Final.pdf',
    finalMeta: 'Final Copy · 2 pages (includes Work Cited)',
    planningPdf: 'pdfs/application-planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Application-Planning.pdf',
    planningMeta: 'Brainstorming & Planning · 1 page',
    fullPdf: 'pdfs/application-full.pdf',
    fullDownloadName: 'Simon-Nitoi-Application-Complete.pdf',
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
    finalPdf: 'pdfs/thinking-final.pdf',
    finalDownloadName: 'Simon-Nitoi-Thinking-Final.pdf',
    finalMeta: 'Final Copy · 2 pages (includes Work Cited)',
    planningPdf: 'pdfs/thinking-planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Thinking-Planning.pdf',
    planningMeta: 'Planning & Outline · 1 page',
    fullPdf: 'pdfs/thinking-full.pdf',
    fullDownloadName: 'Simon-Nitoi-Thinking-Complete.pdf',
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
    finalPdf: 'pdfs/communication-final.pdf',
    finalDownloadName: 'Simon-Nitoi-Communication-Final.pdf',
    finalMeta: 'Final Copy · 2 pages (includes Work Cited)',
    planningPdf: 'pdfs/communication-planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Communication-Planning.pdf',
    planningMeta: 'Planning & Outline · 1 page',
    fullPdf: 'pdfs/communication-full.pdf',
    fullDownloadName: 'Simon-Nitoi-Communication-Complete.pdf',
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
    // When ready, set ready: true and populate the paths below:
    finalPdf: 'pdfs/reflection-final.pdf',
    finalDownloadName: 'Simon-Nitoi-Reflection-Final.pdf',
    finalMeta: 'Final Copy · 1 page double-spaced',
    planningPdf: 'pdfs/reflection-planning.pdf',
    planningDownloadName: 'Simon-Nitoi-Reflection-Rough-Draft.pdf',
    planningMeta: 'Rough Draft with Visible Edits',
    fullPdf: 'pdfs/reflection-full.pdf',
    fullDownloadName: 'Simon-Nitoi-Reflection-Complete.pdf',
  },
];

const PDF_VIEW_PARAMS = '#toolbar=1&navpanes=0&view=FitH';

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
  docStatus: document.getElementById('doc-status'),
  btnDownloadFull: document.getElementById('btn-download-full'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  prevLabel: document.getElementById('prev-label'),
  nextLabel: document.getElementById('next-label'),
  footerLinks: document.getElementById('footer-direct-links'),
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
        <span class="tab-num">${item.number}</span>
        <span class="tab-label">${item.category}</span>
      </span>
      <span class="tab-sub">${item.ready ? item.tabSub : 'Coming Soon'}</span>
    `;

    btn.addEventListener('click', () => selectAssignment(item.id, { resetView: true, updateHash: true }));
    els.tablist.appendChild(btn);
  });
}

function renderFooterLinks() {
  els.footerLinks.innerHTML = '';
  ASSIGNMENTS.filter((a) => a.ready).forEach((item) => {
    const link = document.createElement('a');
    link.href = item.finalPdf;
    link.download = item.finalDownloadName;
    link.textContent = `${item.category} PDF`;
    els.footerLinks.appendChild(link);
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
    els.btnDownloadFull.hidden = false;

    const isFinal = state.viewMode === 'final';
    const pdfPath = isFinal ? item.finalPdf : item.planningPdf;
    const downloadName = isFinal ? item.finalDownloadName : item.planningDownloadName;
    const docMeta = isFinal ? item.finalMeta : item.planningMeta;

    els.btnViewFinal.classList.toggle('is-active', isFinal);
    els.btnViewFinal.setAttribute('aria-pressed', String(isFinal));
    els.btnViewPlanning.classList.toggle('is-active', !isFinal);
    els.btnViewPlanning.setAttribute('aria-pressed', String(!isFinal));

    els.btnOpenTab.href = pdfPath;
    els.btnDownload.href = pdfPath;
    els.btnDownload.download = downloadName;
    els.btnDownloadFull.href = item.fullPdf;
    els.btnDownloadFull.download = item.fullDownloadName;
    els.docStatus.textContent = `Viewing: ${docMeta}`;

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
    els.btnDownloadFull.hidden = true;
    els.docStatus.textContent = 'Status: Reflection draft in progress';
  }

  // Previous / Next controls
  const prevItem = idx > 0 ? ASSIGNMENTS[idx - 1] : null;
  const nextItem = idx < ASSIGNMENTS.length - 1 ? ASSIGNMENTS[idx + 1] : null;

  els.btnPrev.disabled = !prevItem;
  els.prevLabel.textContent = prevItem ? prevItem.category : 'Start';

  els.btnNext.disabled = !nextItem;
  els.nextLabel.textContent = nextItem ? nextItem.category : 'End';
}

// Event Listeners
els.btnViewFinal.addEventListener('click', () => setViewMode('final'));
els.btnViewPlanning.addEventListener('click', () => setViewMode('planning'));

els.pdfFrame.addEventListener('load', () => {
  els.viewerShell.classList.remove('is-loading');
});

els.btnPrev.addEventListener('click', () => {
  const idx = getActiveIndex();
  if (idx > 0) {
    selectAssignment(ASSIGNMENTS[idx - 1].id, { resetView: true, updateHash: true });
    document.getElementById('reading-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

els.btnNext.addEventListener('click', () => {
  const idx = getActiveIndex();
  if (idx < ASSIGNMENTS.length - 1) {
    selectAssignment(ASSIGNMENTS[idx + 1].id, { resetView: true, updateHash: true });
    document.getElementById('reading-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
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
renderFooterLinks();
const initialHash = window.location.hash.replace(/^#/, '').toLowerCase();
selectAssignment(initialHash || ASSIGNMENTS[0].id, { resetView: true, updateHash: false });

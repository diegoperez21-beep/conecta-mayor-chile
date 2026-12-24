(() => {
  'use strict';

  const DATA = window.CONECTA_DATA;
  const STORAGE_KEY = 'conecta_mayor_chile_v3';

  const defaultState = {
    userName: '',
    font: 'normal',
    highContrast: false,
    sound: true,
    device: 'ambos',
    speechRate: 0.96,
    lessonMode: 'guided', // 'guided' | 'all'
    checks: {},
    points: 0,
    dailyIdx: 0,
    dailyDone: false,
    lastModuleId: 'm1',
    scamIndex: 0,
    scamScore: 0,
    domainIndex: 0,
    domainScore: 0,
    cc: { wifi: true, data: false, plane: false, dnd: false, light: false, battery: true }
  };

  let state = loadState();
  let currentView = 'home';
  let activeModuleId = null;
  let guidedStep = 0;
  let activePracticeTab = 'scam';
  let deferredInstallPrompt = null;
  let isSpeaking = false;
  let audioCtx = null;

  // Memory game runtime state
  let memDeck = [];
  let memFlipped = [];
  let memMatched = new Set();
  let memMoves = 0;
  let memLocked = false;

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('conecta_mayor_chile_v2');
      if (!saved) return { ...defaultState, cc: { ...defaultState.cc } };
      const parsed = JSON.parse(saved);
      return {
        ...defaultState,
        ...parsed,
        checks: parsed.checks && typeof parsed.checks === 'object' ? parsed.checks : {},
        cc: { ...defaultState.cc, ...(parsed.cc || {}) }
      };
    } catch {
      return { ...defaultState, cc: { ...defaultState.cc } };
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function addPoints(n) {
    state.points = (Number(state.points) || 0) + n;
    saveState();
    const pill = document.getElementById('heroPointsPill');
    if (pill) pill.textContent = `⭐ ${state.points} pts`;
  }

  // Gentle Web Audio chime (zero external files)
  function playChime(type = 'ok') {
    if (!state.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = type === 'win'
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === 'ok'
          ? [523.25, 659.25]
          : type === 'soft'
            ? [392.0]
            : [330.0, 293.66];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.34);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.36);
      });
    } catch {}
  }

  // Confetti burst
  function launchConfetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#1b7050', '#215c9c', '#f5b935', '#bc3528', '#6b4280', '#ffffff'];
    const particles = Array.from({ length: 65 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.25,
      vx: (Math.random() - 0.5) * 9,
      vy: -Math.random() * 8 - 3,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 6,
      vrot: (Math.random() - 0.5) * 0.25,
      life: 1
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rot += p.vrot;
        p.life -= 0.012;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });
      frame++;
      if (alive > 0 && frame < 140) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // Personalized time greeting
  function updateGreeting() {
    const hr = new Date().getHours();
    const base = hr < 12 ? '¡Buenos días' : hr < 20 ? '¡Buenas tardes' : '¡Buenas noches';
    const el = document.getElementById('heroGreeting');
    if (el) {
      el.textContent = state.userName.trim() ? `${base}, ${state.userName.trim()}!` : `${base}!`;
    }
    const nameInput = document.getElementById('settingsNameInput');
    if (nameInput) nameInput.value = state.userName || '';
  }

  // Accessibility & preferences
  function applyPreferences() {
    document.body.classList.toggle('font-large', state.font === 'large');
    document.body.classList.toggle('font-xlarge', state.font === 'xlarge');
    document.body.classList.toggle('high-contrast', !!state.highContrast);

    document.querySelectorAll('[data-device]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.device === state.device);
    });
    document.querySelectorAll('[data-font]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.font === state.font);
    });
    document.querySelectorAll('[data-rate]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.rate) === Number(state.speechRate));
    });

    const contrastBtn = document.getElementById('contrastToggle');
    if (contrastBtn) {
      contrastBtn.textContent = state.highContrast ? 'Activo ✓' : 'Apagado';
      contrastBtn.className = state.highContrast ? 'btn btn-primary' : 'btn btn-soft';
      contrastBtn.style.minHeight = '46px';
      contrastBtn.style.padding = '8px 16px';
    }

    const soundBtn = document.getElementById('soundToggle');
    if (soundBtn) {
      soundBtn.textContent = state.sound ? 'Activo ✓' : 'Silencio';
      soundBtn.className = state.sound ? 'btn btn-primary' : 'btn btn-soft';
      soundBtn.style.minHeight = '46px';
      soundBtn.style.padding = '8px 16px';
    }
    const quickSound = document.getElementById('quickSoundBtn');
    if (quickSound) {
      quickSound.innerHTML = `<span aria-hidden="true">${state.sound ? '🔔' : '🔕'}</span>`;
    }

    const sub = document.getElementById('headerSub');
    if (sub) {
      const map = { android: 'Guía para Android', iphone: 'Guía para iPhone', ambos: 'Tu guía digital paso a paso' };
      sub.textContent = map[state.device] || map.ambos;
    }
    updateGreeting();
  }

  // Progress & Medals
  function getModuleStats(mod) {
    const total = mod.checklist.length;
    let done = 0;
    mod.checklist.forEach((_, idx) => {
      if (state.checks[`${mod.id}_${idx}`]) done++;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, complete: total > 0 && done === total };
  }

  function updateGlobalProgress() {
    let completedModules = 0;
    let totalChecks = 0;
    let doneChecks = 0;
    DATA.modules.forEach((mod) => {
      const st = getModuleStats(mod);
      if (st.complete) completedModules++;
      totalChecks += st.total;
      doneChecks += st.done;
    });

    const pct = totalChecks > 0 ? Math.round((doneChecks / totalChecks) * 100) : 0;
    const ring = document.getElementById('progressRing');
    const pctEl = document.getElementById('progressPct');
    const bar = document.getElementById('progressBar');
    const label = document.getElementById('progressLabel');
    const tasks = document.getElementById('progressTasks');
    const heroPts = document.getElementById('heroPointsPill');
    const heroMed = document.getElementById('heroBadgesPill');
    const medText = document.getElementById('medalsCountText');

    if (ring) ring.style.setProperty('--pct', `${pct}%`);
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (bar) bar.style.width = `${pct}%`;
    if (label) label.textContent = `${completedModules} de ${DATA.modules.length} módulos completados`;
    if (tasks) tasks.textContent = `${doneChecks} de ${totalChecks} prácticas realizadas.`;
    if (heroPts) heroPts.textContent = `⭐ ${state.points} pts`;
    if (heroMed) heroMed.textContent = `🏅 ${completedModules} / ${DATA.modules.length} medallas`;
    if (medText) {
      medText.textContent = completedModules === DATA.modules.length
        ? '¡Colección completa!'
        : completedModules === 0
          ? 'Complete módulos para ganarlas'
          : `¡Lleva ${completedModules} de ${DATA.modules.length}!`;
    }

    const badgesGrid = document.getElementById('badgesGrid');
    if (badgesGrid) {
      badgesGrid.innerHTML = DATA.modules.map((mod) => {
        const earned = getModuleStats(mod).complete;
        return `
          <div class="medal-item ${earned ? 'earned' : ''}" title="${mod.badgeName}">
            <div class="medal-icon">${mod.badgeIcon}</div>
            <div class="medal-label">${mod.badgeName}</div>
          </div>
        `;
      }).join('');
    }

    const continueBtn = document.getElementById('continueBtn');
    const nextMod = DATA.modules.find((m) => !getModuleStats(m).complete) || DATA.modules[0];
    if (continueBtn && nextMod) {
      continueBtn.textContent = completedModules === DATA.modules.length
        ? '🏆 ¡Curso completado! Repasar →'
        : `Continuar: Módulo ${nextMod.number} →`;
      continueBtn.onclick = () => {
        switchView('modules');
        openModule(nextMod.id);
      };
    }
  }

  // Daily Challenge
  function renderDailyChallenge() {
    const card = document.getElementById('dailyChallengeCard');
    if (!card || !DATA.dailyChallenges || !DATA.dailyChallenges.length) return;
    const idx = state.dailyIdx % DATA.dailyChallenges.length;
    const ch = DATA.dailyChallenges[idx];

    card.innerHTML = `
      <div class="daily-badge">☀️ RETO RÁPIDO · +15 pts</div>
      <div style="font-weight:800;font-size:1rem;margin-bottom:6px;">${ch.question}</div>
      <div id="dailyOpts">
        ${ch.options.map((opt, i) => `
          <button type="button" class="daily-option" data-dopt="${i}">
            <span style="font-weight:900;">${String.fromCharCode(65 + i)}.</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="dailyFeedback"></div>
    `;

    card.querySelectorAll('[data-dopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pick = Number(btn.dataset.dopt);
        const ok = pick === ch.correct;
        card.querySelectorAll('[data-dopt]').forEach((b) => {
          b.disabled = true;
          const bi = Number(b.dataset.dopt);
          if (bi === ch.correct) b.classList.add('correct');
          else if (bi === pick && !ok) b.classList.add('wrong');
        });
        if (ok) {
          addPoints(15);
          playChime('ok');
        } else {
          playChime('miss');
        }
        document.getElementById('dailyFeedback').innerHTML = `
          <div class="feedback-box ${ok ? 'ok' : 'bad'}" style="margin-top:10px;">
            <div>${ch.feedback}</div>
            <button type="button" class="btn btn-soft btn-block" id="nextDailyBtn" style="margin-top:10px;min-height:46px;">
              Otro reto rápido ↻
            </button>
          </div>
        `;
        document.getElementById('nextDailyBtn').addEventListener('click', () => {
          state.dailyIdx = (state.dailyIdx + 1) % DATA.dailyChallenges.length;
          saveState();
          renderDailyChallenge();
        });
      });
    });
  }

  // Speech synthesis
  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    isSpeaking = false;
    const btn = document.getElementById('speakBtn');
    const bar = document.getElementById('speakBar');
    const status = document.getElementById('speakStatus');
    if (btn) btn.textContent = '🔊 Escuchar';
    if (bar) bar.classList.remove('speaking');
    if (status) status.textContent = 'Listo para leer en voz alta';
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  function buildModuleSpeechText(mod) {
    const parts = [`Módulo ${mod.number}: ${mod.title}.`, `Objetivo: ${mod.objective}.`];
    mod.sections.forEach((sec) => {
      parts.push(sec.heading + '.');
      if (sec.paragraphs) sec.paragraphs.forEach((p) => parts.push(stripHtml(p)));
      if (sec.bullets) sec.bullets.forEach((b) => parts.push(stripHtml(b)));
      if (sec.android && (state.device === 'android' || state.device === 'ambos')) {
        parts.push('En Android: ' + stripHtml(sec.android));
      }
      if (sec.iphone && (state.device === 'iphone' || state.device === 'ambos')) {
        parts.push('En iPhone: ' + stripHtml(sec.iphone));
      }
    });
    if (mod.scamAlert) parts.push('Ojo con la estafa: ' + stripHtml(mod.scamAlert));
    if (mod.tip) parts.push('Consejo: ' + stripHtml(mod.tip));
    return parts.join(' ');
  }

  function toggleSpeech(mod) {
    if (!('speechSynthesis' in window)) {
      showToast('Su navegador no permite lectura en voz alta.');
      return;
    }
    if (isSpeaking) { stopSpeech(); return; }
    stopSpeech();
    const utter = new SpeechSynthesisUtterance(buildModuleSpeechText(mod));
    utter.lang = 'es-CL';
    utter.rate = Number(state.speechRate) || 0.96;

    const voices = window.speechSynthesis.getVoices();
    const clVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('es-cl'))
      || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('es-'));
    if (clVoice) utter.voice = clVoice;

    utter.onstart = () => {
      isSpeaking = true;
      const btn = document.getElementById('speakBtn');
      const bar = document.getElementById('speakBar');
      const status = document.getElementById('speakStatus');
      if (btn) btn.textContent = '⏹ Detener';
      if (bar) bar.classList.add('speaking');
      if (status) status.textContent = 'Leyendo con calma...';
    };
    utter.onend = () => stopSpeech();
    utter.onerror = () => stopSpeech();
    window.speechSynthesis.speak(utter);
  }

  // Navigation
  function switchView(viewName, opts = {}) {
    stopSpeech();
    currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });

    if (viewName === 'modules') {
      if (!opts.keepLesson) {
        activeModuleId = null;
        document.getElementById('modulesListContainer').style.display = 'block';
        document.getElementById('lessonContainer').style.display = 'none';
      }
      renderModulesList();
    } else if (viewName === 'practice') {
      if (opts.practiceTab) activePracticeTab = opts.practiceTab;
      renderPractice();
    } else if (viewName === 'help') {
      renderHelp();
    } else if (viewName === 'settings') {
      renderGlossary(document.getElementById('glossarySearch')?.value || '');
    } else if (viewName === 'home') {
      renderDailyChallenge();
    }

    updateGlobalProgress();

    if (opts.scrollTo) {
      setTimeout(() => {
        const el = document.getElementById(opts.scrollTo);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Render color-coded modules list
  function renderModulesList() {
    const container = document.getElementById('modulesList');
    if (!container) return;
    container.innerHTML = DATA.modules.map((mod) => {
      const st = getModuleStats(mod);
      return `
        <button type="button" class="module-card ${st.complete ? 'done' : ''}" style="--mod-color:${mod.color};--mod-soft:${mod.colorSoft};" data-open-module="${mod.id}">
          <div class="module-badge" aria-hidden="true">${st.complete ? '✓' : mod.icon}</div>
          <div class="module-info">
            <div class="module-meta">
              <span>Módulo ${mod.number}</span>
              <span>· ${mod.duration}</span>
              ${st.complete ? `<span>· ${mod.badgeIcon} Ganada</span>` : `<span>· ${st.done}/${st.total}</span>`}
            </div>
            <h3>${mod.title}</h3>
            <p>${mod.summary}</p>
            <div class="mod-mini-track">
              <div class="mod-mini-fill" style="width:${st.pct}%;"></div>
            </div>
          </div>
        </button>
      `;
    }).join('');

    container.querySelectorAll('[data-open-module]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playChime('soft');
        openModule(btn.dataset.openModule, 0);
      });
    });
  }

  function renderSectionHtml(sec) {
    let body = '';
    if (sec.paragraphs) body += sec.paragraphs.map((p) => `<p>${p}</p>`).join('');
    if (sec.bullets) body += `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
    if (sec.table) {
      body += `
        <table class="lesson-table">
          <thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      `;
    }
    if (sec.android && (state.device === 'android' || state.device === 'ambos')) {
      body += `<div class="platform-box"><span class="platform-tag">Android</span><div>${sec.android}</div></div>`;
    }
    if (sec.iphone && (state.device === 'iphone' || state.device === 'ambos')) {
      body += `<div class="platform-box"><span class="platform-tag ios">iPhone</span><div>${sec.iphone}</div></div>`;
    }
    return `<div class="card lesson-section"><h3>${sec.heading}</h3>${body}</div>`;
  }

  // Open lesson with Guided Step-by-Step OR Full view
  function openModule(moduleId, stepIdx = 0) {
    stopSpeech();
    const modIndex = DATA.modules.findIndex((m) => m.id === moduleId);
    const mod = DATA.modules[modIndex];
    if (!mod) return;

    activeModuleId = mod.id;
    guidedStep = Math.max(0, Math.min(stepIdx, mod.sections.length));
    state.lastModuleId = mod.id;
    saveState();

    document.getElementById('modulesListContainer').style.display = 'none';
    const box = document.getElementById('lessonContainer');
    box.style.display = 'block';
    box.style.setProperty('--mod-color', mod.color || 'var(--primary)');
    box.style.setProperty('--mod-soft', mod.colorSoft || 'var(--primary-soft)');

    const alertHtml = mod.scamAlert
      ? `<div class="scam-alert"><strong>⚠️ Ojo con la estafa en Chile</strong>${mod.scamAlert}</div>`
      : '';
    const tipHtml = mod.tip
      ? `<div class="tip-box"><strong>💡 Consejo práctico</strong>${mod.tip}</div>`
      : '';

    const checklistHtml = mod.checklist.map((item, idx) => {
      const key = `${mod.id}_${idx}`;
      const checked = !!state.checks[key];
      return `
        <label class="check-row ${checked ? 'checked' : ''}">
          <input type="checkbox" data-check-key="${key}" ${checked ? 'checked' : ''} />
          <span>${item}</span>
        </label>
      `;
    }).join('');

    const totalSteps = mod.sections.length + 1; // +1 for checklist/summary card
    const isGuided = state.lessonMode === 'guided';

    let bodyHtml = '';
    if (isGuided) {
      const dots = Array.from({ length: totalSteps }, (_, i) => `
        <button type="button" class="step-dot ${i === guidedStep ? 'active' : i < guidedStep ? 'visited' : ''}" data-step-dot="${i}" aria-label="Ir al paso ${i + 1}"></button>
      `).join('');

      if (guidedStep < mod.sections.length) {
        const isLastContent = guidedStep === mod.sections.length - 1;
        bodyHtml = `
          <div style="text-align:center;font-weight:800;font-size:0.84rem;color:var(--mod-color);">
            Tarjeta ${guidedStep + 1} de ${totalSteps}
          </div>
          <div class="step-dots">${dots}</div>
          ${renderSectionHtml(mod.sections[guidedStep])}
          ${isLastContent ? alertHtml + tipHtml : ''}
          <div class="btn-row" style="margin-top:12px;">
            ${guidedStep > 0 ? `<button type="button" class="btn btn-soft" id="prevStepBtn">← Anterior</button>` : ''}
            <button type="button" class="btn btn-primary" id="nextStepBtn">
              ${guidedStep + 1 === mod.sections.length ? 'Ir a la práctica ✅' : 'Siguiente tarjeta →'}
            </button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div style="text-align:center;font-weight:800;font-size:0.84rem;color:var(--success);">
            Paso final (${totalSteps} de ${totalSteps})
          </div>
          <div class="step-dots">${dots}</div>
          <div class="checklist-card">
            <h3>✅ Práctica del Módulo ${mod.number}</h3>
            <div class="small" style="margin-bottom:10px;color:var(--ink);">Al completar todas, gana la medalla <strong>${mod.badgeIcon} ${mod.badgeName}</strong>:</div>
            ${checklistHtml}
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-soft" id="prevStepBtn">← Repasar</button>
            ${DATA.modules[modIndex + 1]
              ? `<button type="button" class="btn btn-primary" data-nav-mod="${DATA.modules[modIndex + 1].id}">Módulo ${mod.number + 1} →</button>`
              : `<button type="button" class="btn btn-gold" id="finishCourseBtn">🎯 Ir a Practicar →</button>`
            }
          </div>
        `;
      }
    } else {
      bodyHtml = `
        ${mod.sections.map(renderSectionHtml).join('')}
        ${alertHtml}
        ${tipHtml}
        <div class="checklist-card">
          <h3>✅ Práctica del Módulo ${mod.number}</h3>
          <div class="small" style="margin-bottom:10px;color:var(--ink);">Al completar todas, gana la medalla <strong>${mod.badgeIcon} ${mod.badgeName}</strong>:</div>
          ${checklistHtml}
        </div>
        <div class="btn-row" style="margin-top:14px;">
          ${DATA.modules[modIndex - 1] ? `<button type="button" class="btn btn-soft" data-nav-mod="${DATA.modules[modIndex - 1].id}">← Módulo ${mod.number - 1}</button>` : ''}
          ${DATA.modules[modIndex + 1]
            ? `<button type="button" class="btn btn-primary" data-nav-mod="${DATA.modules[modIndex + 1].id}">Siguiente: Módulo ${mod.number + 1} →</button>`
            : `<button type="button" class="btn btn-gold" id="finishCourseBtn">🎯 Ir a Practicar →</button>`
          }
        </div>
      `;
    }

    box.innerHTML = `
      <div class="lesson-topbar">
        <button type="button" class="back-btn" id="backToModulesBtn">← Volver</button>
        <span class="badge-pill">${mod.badgeIcon} ${mod.duration}</span>
      </div>

      <div class="speak-bar" id="speakBar">
        <button type="button" class="btn btn-primary" id="speakBtn">🔊 Escuchar</button>
        <div class="speak-status" id="speakStatus">Listo para leer en voz alta</div>
      </div>

      <div class="card">
        <div class="lesson-header">
          <div class="muted small"><strong>Módulo ${mod.number} de ${DATA.modules.length}</strong></div>
          <h2>${mod.icon} ${mod.title}</h2>
          <div class="small"><strong>Objetivo:</strong> ${mod.objective}</div>
        </div>
        <div class="lesson-mode-toggle" role="tablist">
          <button type="button" class="${isGuided ? 'active' : ''}" data-lmode="guided">🃏 Paso a paso</button>
          <button type="button" class="${!isGuided ? 'active' : ''}" data-lmode="all">📄 Ver todo</button>
        </div>
        <div class="device-pills">
          <button type="button" class="chip ${state.device === 'android' ? 'active' : ''}" data-ldevice="android">Android</button>
          <button type="button" class="chip ${state.device === 'iphone' ? 'active' : ''}" data-ldevice="iphone">iPhone</button>
          <button type="button" class="chip ${state.device === 'ambos' ? 'active' : ''}" data-ldevice="ambos">Ambos</button>
        </div>
      </div>

      ${bodyHtml}
    `;

    document.getElementById('backToModulesBtn').addEventListener('click', () => {
      stopSpeech();
      activeModuleId = null;
      document.getElementById('modulesListContainer').style.display = 'block';
      box.style.display = 'none';
      renderModulesList();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('speakBtn').addEventListener('click', () => toggleSpeech(mod));

    box.querySelectorAll('[data-lmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lessonMode = btn.dataset.lmode;
        saveState();
        openModule(mod.id, guidedStep);
      });
    });

    box.querySelectorAll('[data-ldevice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.device = btn.dataset.ldevice;
        saveState();
        applyPreferences();
        openModule(mod.id, guidedStep);
      });
    });

    box.querySelectorAll('[data-step-dot]').forEach((dot) => {
      dot.addEventListener('click', () => openModule(mod.id, Number(dot.dataset.stepDot)));
    });

    const prevStep = document.getElementById('prevStepBtn');
    if (prevStep) prevStep.addEventListener('click', () => openModule(mod.id, guidedStep - 1));
    const nextStep = document.getElementById('nextStepBtn');
    if (nextStep) nextStep.addEventListener('click', () => { playChime('soft'); openModule(mod.id, guidedStep + 1); });

    box.querySelectorAll('[data-check-key]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const wasComplete = getModuleStats(mod).complete;
        state.checks[cb.dataset.checkKey] = cb.checked;
        saveState();
        cb.closest('.check-row').classList.toggle('checked', cb.checked);
        if (cb.checked) {
          addPoints(10);
          playChime('ok');
        }
        updateGlobalProgress();
        const nowComplete = getModuleStats(mod).complete;
        if (!wasComplete && nowComplete) {
          addPoints(40);
          playChime('win');
          launchConfetti();
          showToast(`🏅 ¡Medalla "${mod.badgeName}" ganada! +40 pts`);
        }
      });
    });

    box.querySelectorAll('[data-nav-mod]').forEach((btn) => {
      btn.addEventListener('click', () => openModule(btn.dataset.navMod, 0));
    });

    const finishBtn = document.getElementById('finishCourseBtn');
    if (finishBtn) finishBtn.addEventListener('click', () => switchView('practice', { practiceTab: 'scam' }));

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // PRACTICE ZONE
  function renderPractice() {
    document.querySelectorAll('#practiceTabs [data-ptab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ptab === activePracticeTab);
    });
    const el = document.getElementById('practiceContent');
    if (!el) return;

    if (activePracticeTab === 'scam') renderScamGame(el);
    else if (activePracticeTab === 'domain') renderDomainGame(el);
    else if (activePracticeTab === 'status') renderControlCenterSim(el);
    else if (activePracticeTab === 'memory') renderMemoryGame(el);
    else if (activePracticeTab === 'password') renderPasswordLab(el);
  }

  // 1. Scam Detector with red-flag pills
  function renderScamGame(el) {
    const cases = DATA.scamCases;
    if (state.scamIndex >= cases.length) {
      el.innerHTML = `
        <div class="sim-card" style="text-align:center;">
          <div style="font-size:54px;">🏆</div>
          <h3 style="margin:6px 0;color:var(--primary);">¡Práctica completada!</h3>
          <p>Usted acertó <strong>${state.scamScore} de ${cases.length}</strong> mensajes chilenos.</p>
          <p class="muted small">Recuerde: pausa de 10 segundos, mire el dominio y ante dudas llame al número real.</p>
          <button type="button" class="btn btn-primary btn-block" id="restartScamBtn">Volver a practicar</button>
        </div>
      `;
      document.getElementById('restartScamBtn').addEventListener('click', () => {
        state.scamIndex = 0; state.scamScore = 0; saveState(); renderScamGame(el);
      });
      return;
    }

    const item = cases[state.scamIndex];
    el.innerHTML = `
      <div class="sim-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="color:var(--primary);">Detector de Estafas Chilenas</strong>
          <span class="badge-pill">Caso ${state.scamIndex + 1} / ${cases.length}</span>
        </div>
        <div class="phone-msg">
          <div class="phone-msg-header"><span>${item.channel}</span><span>${item.sender}</span></div>
          <div class="phone-bubble">${item.text}</div>
        </div>
        <p class="small" style="font-weight:800;margin:8px 0;">¿Qué cree usted que es este mensaje?</p>
        <div class="btn-row" id="scamChoices">
          <button type="button" class="btn btn-danger" data-ans="scam">🚨 Es estafa</button>
          <button type="button" class="btn btn-success" data-ans="safe">✅ Parece seguro</button>
        </div>
        <div id="scamFeedback"></div>
      </div>
    `;

    el.querySelectorAll('#scamChoices button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pickedScam = btn.dataset.ans === 'scam';
        const correct = pickedScam === item.isScam;
        if (correct) { state.scamScore++; addPoints(10); playChime('ok'); }
        else { playChime('miss'); }
        saveState();

        el.querySelectorAll('#scamChoices button').forEach((b) => { b.disabled = true; b.style.opacity = '0.5'; });
        const flagsHtml = (item.flags || []).map((f) => `<span class="flag-pill ${item.isScam ? '' : 'safe'}">${item.isScam ? '🚩' : '✔'} ${f}</span>`).join('');
        document.getElementById('scamFeedback').innerHTML = `
          <div class="feedback-box ${correct ? 'ok' : 'bad'}">
            <div style="font-weight:900;margin-bottom:4px;">${correct ? '🎉 ¡Excelente ojo! (+10 pts)' : '👀 Mire estas pistas:'}</div>
            <div class="flag-row">${flagsHtml}</div>
            <div style="margin-top:6px;">${item.explain}</div>
            <button type="button" class="btn btn-primary btn-block" id="nextScamBtn" style="margin-top:12px;">
              ${state.scamIndex + 1 < cases.length ? 'Siguiente mensaje →' : 'Ver mi resultado →'}
            </button>
          </div>
        `;
        document.getElementById('nextScamBtn').addEventListener('click', () => {
          state.scamIndex++; saveState();
          if (state.scamIndex >= cases.length) { playChime('win'); launchConfetti(); }
          renderScamGame(el);
        });
      });
    });
  }

  // 2. Domain checker with color-highlighted real ending
  function renderDomainGame(el) {
    const cases = DATA.domainCases;
    if (state.domainIndex >= cases.length) {
      el.innerHTML = `
        <div class="sim-card" style="text-align:center;">
          <div style="font-size:54px;">🔎</div>
          <h3 style="margin:6px 0;color:var(--primary);">¡Ojo de águila!</h3>
          <p>Acertó <strong>${state.domainScore} de ${cases.length}</strong> direcciones web.</p>
          <p class="muted small">Ya domina el secreto: el candado no basta, lo que manda es el final antes de la barra.</p>
          <button type="button" class="btn btn-primary btn-block" id="restartDomainBtn">Practicar otra vez</button>
        </div>
      `;
      document.getElementById('restartDomainBtn').addEventListener('click', () => {
        state.domainIndex = 0; state.domainScore = 0; saveState(); renderDomainGame(el);
      });
      return;
    }

    const item = cases[state.domainIndex];
    el.innerHTML = `
      <div class="sim-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="color:var(--primary);">¿Real o falso el enlace?</strong>
          <span class="badge-pill">${state.domainIndex + 1} / ${cases.length}</span>
        </div>
        <div class="muted small" style="margin-top:6px;">Todas muestran candado 🔒. Mire bien el final del nombre:</div>
        <div class="fake-url-bar" id="urlBarDisplay">
          <span aria-hidden="true">🔒</span>
          <span>${item.url}</span>
        </div>
        <div class="btn-row" id="domainChoices">
          <button type="button" class="btn btn-success" data-dans="safe">✅ Oficial</button>
          <button type="button" class="btn btn-danger" data-dans="fake">❌ Falso</button>
        </div>
        <div id="domainFeedback"></div>
      </div>
    `;

    el.querySelectorAll('#domainChoices button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pickedSafe = btn.dataset.dans === 'safe';
        const correct = pickedSafe === item.isSafe;
        if (correct) { state.domainScore++; addPoints(10); playChime('ok'); }
        else { playChime('miss'); }
        saveState();

        const bar = document.getElementById('urlBarDisplay');
        if (bar && item.realDomain) {
          bar.innerHTML = `
            <span aria-hidden="true">🔒</span>
            <span><span class="url-dim">${item.prefix || ''}</span><span class="${item.isSafe ? 'url-hi-ok' : 'url-hi-bad'}">${item.realDomain}</span></span>
          `;
        }

        el.querySelectorAll('#domainChoices button').forEach((b) => { b.disabled = true; b.style.opacity = '0.5'; });
        document.getElementById('domainFeedback').innerHTML = `
          <div class="feedback-box ${correct ? 'ok' : 'bad'}">
            <div style="font-weight:900;margin-bottom:4px;">${correct ? '✅ ¡Correcto! (+10 pts)' : '💡 Mire lo resaltado arriba:'}</div>
            <div>${item.explain}</div>
            <button type="button" class="btn btn-primary btn-block" id="nextDomainBtn" style="margin-top:12px;">
              ${state.domainIndex + 1 < cases.length ? 'Siguiente enlace →' : 'Ver mi resultado →'}
            </button>
          </div>
        `;
        document.getElementById('nextDomainBtn').addEventListener('click', () => {
          state.domainIndex++; saveState();
          if (state.domainIndex >= cases.length) { playChime('win'); launchConfetti(); }
          renderDomainGame(el);
        });
      });
    });
  }

  // 3. Interactive Control Center Simulator
  function renderControlCenterSim(el) {
    const cc = state.cc;
    const statusRight = cc.plane
      ? '✈️ Sin señal'
      : `${cc.wifi ? '📶 Wi-Fi' : ''}${cc.data ? ' 4G' : ''}${!cc.wifi && !cc.data ? 'Sin red' : ''}${cc.dnd ? ' 🌙' : ''} 🔋84%`;

    let liveMsg = '';
    if (cc.plane) liveMsg = '<strong>Modo avión activo:</strong> su celular no recibe llamadas ni mensajes y ahorra batería.';
    else if (cc.wifi && cc.data) liveMsg = '<strong>Wi-Fi + Datos encendidos:</strong> el celular usará Wi-Fi primero (gratis) y pasará a 4G si sale de casa.';
    else if (cc.wifi) liveMsg = '<strong>Solo Wi-Fi (recomendado en casa):</strong> perfecto para videos y respaldos sin gastar su plan.';
    else if (cc.data) liveMsg = '<strong>Solo 4G (Datos móviles):</strong> está consumiendo los gigas de su plan telefónico.';
    else liveMsg = '<strong>Sin internet:</strong> aún puede recibir llamadas normales y usar la linterna o alarma.';
    if (cc.dnd) liveMsg += ' <br>⚠️ <strong>No molestar encendido:</strong> ¡no sonarán llamadas entrantes!';
    if (cc.light) liveMsg += ' <br>💡 <strong>Linterna encendida:</strong> recuerde apagarla para cuidar la batería.';

    el.innerHTML = `
      <div class="sim-card">
        <strong style="color:var(--primary);">Panel Rápido de Práctica</strong>
        <div class="muted small">Toque los botones dentro del celular de ejemplo para probar cómo reaccionan.</div>

        <div class="sim-phone-frame ${cc.light ? 'flashlight-on' : ''}">
          <div class="sim-statusbar">
            <span>10:30</span>
            <span>${statusRight}</span>
          </div>
          <div class="sim-cc-grid">
            <button type="button" class="cc-tile ${cc.wifi && !cc.plane ? 'on' : ''}" data-cc="wifi">
              <span class="ic">📶</span><span>Wi-Fi</span>
            </button>
            <button type="button" class="cc-tile ${cc.data && !cc.plane ? 'on' : ''}" data-cc="data">
              <span class="ic">4G</span><span>Datos</span>
            </button>
            <button type="button" class="cc-tile ${cc.plane ? 'on warn' : ''}" data-cc="plane">
              <span class="ic">✈️</span><span>Avión</span>
            </button>
            <button type="button" class="cc-tile ${cc.dnd ? 'on warn' : ''}" data-cc="dnd">
              <span class="ic">🌙</span><span>No molestar</span>
            </button>
            <button type="button" class="cc-tile ${cc.light ? 'on light' : ''}" data-cc="light">
              <span class="ic">🔦</span><span>Linterna</span>
            </button>
            <button type="button" class="cc-tile ${cc.battery ? 'on' : ''}" data-cc="battery">
              <span class="ic">🔋</span><span>Ahorro</span>
            </button>
          </div>
          <div class="sim-live-readout">${liveMsg}</div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-cc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cc;
        if (key === 'plane') {
          cc.plane = !cc.plane;
          if (cc.plane) { cc.wifi = false; cc.data = false; }
        } else if (key === 'wifi' || key === 'data') {
          cc.plane = false;
          cc[key] = !cc[key];
        } else {
          cc[key] = !cc[key];
        }
        playChime('soft');
        saveState();
        renderControlCenterSim(el);
      });
    });
  }

  // 4. Cognitive Memory Icon Match Game
  function buildMemoryDeck() {
    const pairs = DATA.memoryPairs || [];
    const cards = [];
    pairs.forEach((p) => {
      cards.push({ uid: `${p.id}_a`, pairId: p.id, type: 'icon', icon: p.icon, label: p.label });
      cards.push({ uid: `${p.id}_b`, pairId: p.id, type: 'text', icon: p.icon, label: p.label, hint: p.hint });
    });
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    memDeck = cards;
    memFlipped = [];
    memMatched = new Set();
    memMoves = 0;
    memLocked = false;
  }

  function renderMemoryGame(el) {
    if (!memDeck.length) buildMemoryDeck();
    const totalPairs = (DATA.memoryPairs || []).length;
    const won = memMatched.size === totalPairs;

    el.innerHTML = `
      <div class="sim-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="color:var(--primary);">Memoria de Iconos</strong>
          <span class="badge-pill">${memMatched.size} / ${totalPairs} parejas</span>
        </div>
        <div class="muted small" style="margin-top:4px;">Encuentre cada <strong>icono</strong> junto a su <strong>nombre y función</strong>. Intentos: ${memMoves}</div>

        <div class="memory-grid">
          ${memDeck.map((c, idx) => {
            const isMatched = memMatched.has(c.pairId);
            const isFlipped = memFlipped.includes(idx);
            const open = isMatched || isFlipped;
            return `
              <button type="button" class="mem-card ${isMatched ? 'matched' : isFlipped ? 'flipped' : ''}" data-mem="${idx}" ${open ? 'aria-pressed="true"' : 'aria-label="Tarjeta oculta"'}>
                ${open
                  ? (c.type === 'icon'
                      ? `<span class="mem-face">${c.icon}</span><span class="mem-text">${c.label}</span>`
                      : `<span class="mem-text" style="font-size:0.78rem;font-weight:900;">${c.label}</span><span class="mem-text" style="font-weight:500;opacity:0.85;">${c.hint}</span>`)
                  : `<span class="mem-back">★</span>`
                }
              </button>
            `;
          }).join('')}
        </div>

        ${won ? `
          <div class="feedback-box ok" style="text-align:center;">
            <div style="font-weight:900;font-size:1.05rem;">🎉 ¡Excelente memoria! (+30 pts)</div>
            <div class="small">Lo logró en ${memMoves} intentos. ¡Su mente está muy ágil!</div>
            <button type="button" class="btn btn-primary btn-block" id="restartMemBtn" style="margin-top:10px;">Jugar de nuevo</button>
          </div>
        ` : `
          <button type="button" class="btn btn-soft btn-block" id="restartMemBtn" style="min-height:46px;">Mezclar cartas ↻</button>
        `}
      </div>
    `;

    document.getElementById('restartMemBtn').addEventListener('click', () => {
      buildMemoryDeck();
      renderMemoryGame(el);
    });

    el.querySelectorAll('[data-mem]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (memLocked) return;
        const idx = Number(btn.dataset.mem);
        const card = memDeck[idx];
        if (!card || memMatched.has(card.pairId) || memFlipped.includes(idx)) return;

        memFlipped.push(idx);
        playChime('soft');
        renderMemoryGame(el);

        if (memFlipped.length === 2) {
          memMoves++;
          const [i1, i2] = memFlipped;
          const c1 = memDeck[i1];
          const c2 = memDeck[i2];
          if (c1.pairId === c2.pairId) {
            memMatched.add(c1.pairId);
            memFlipped = [];
            playChime('ok');
            if (memMatched.size === totalPairs) {
              addPoints(30);
              playChime('win');
              launchConfetti();
            }
            renderMemoryGame(el);
          } else {
            memLocked = true;
            setTimeout(() => {
              memFlipped = [];
              memLocked = false;
              renderMemoryGame(el);
            }, 900);
          }
        }
      });
    });
  }

  // 5. Password Lab with Chilean idea generator
  function renderPasswordLab(el) {
    el.innerHTML = `
      <div class="sim-card">
        <strong style="color:var(--primary);">Laboratorio de Claves Fáciles</strong>
        <p class="muted small" style="margin:6px 0 10px;">
          Invente una <strong>frase de 4 palabras</strong>. <strong>NO escriba su clave real del banco;</strong> nada se guarda ni se envía.
        </p>
        <input type="text" class="pw-input" id="pwTestInput" placeholder="Escriba una clave de ejemplo..." autocomplete="off" />
        <button type="button" class="btn btn-soft btn-block" id="inspirePwBtn" style="min-height:46px;margin-bottom:6px;">
          ✨ Ver un ejemplo chileno
        </button>
        <div class="meter-track"><div class="meter-fill" id="pwMeterFill"></div></div>
        <div id="pwResult" class="small" style="font-weight:700;">Escriba arriba o toque "Ver un ejemplo chileno".</div>
      </div>
    `;

    const input = document.getElementById('pwTestInput');
    const fill = document.getElementById('pwMeterFill');
    const res = document.getElementById('pwResult');
    let ideaIdx = 0;

    function evaluate() {
      const val = input.value;
      if (!val) {
        fill.style.width = '0%';
        res.textContent = 'Escriba arriba o toque "Ver un ejemplo chileno".';
        return;
      }
      let score = 0;
      const tips = [];
      if (val.length >= 12) score += 40;
      else if (val.length >= 8) { score += 20; tips.push('hágala un poco más larga (12+ letras)'); }
      else tips.push('es muy corta (use al menos 12 caracteres)');
      if (/[a-z]/.test(val) && /[A-Z]/.test(val)) score += 20;
      else tips.push('mezcle mayúsculas y minúsculas');
      if (/\d/.test(val)) score += 20;
      else tips.push('agregue algún número fácil');
      if (/[^A-Za-z0-9]/.test(val)) score += 20;
      else tips.push('agregue un guion (-) o signo (!)');
      if (/1234|password|clave|qwerty/i.test(val)) {
        score = Math.min(score, 25);
        tips.unshift('evite secuencias obvias como 1234 o "clave"');
      }

      fill.style.width = `${score}%`;
      if (score >= 80) {
        fill.style.background = '#1b7050';
        res.innerHTML = '🟢 <strong>¡Excelente!</strong> Muy fuerte y fácil de recordar si usa palabras suyas.';
      } else if (score >= 50) {
        fill.style.background = '#c98a09';
        res.innerHTML = `🟡 <strong>Aceptable, pero puede mejorar:</strong> ${tips.join(', ')}.`;
      } else {
        fill.style.background = '#bc3528';
        res.innerHTML = `🔴 <strong>Muy fácil de adivinar:</strong> ${tips.join(', ')}.`;
      }
    }

    input.addEventListener('input', evaluate);
    document.getElementById('inspirePwBtn').addEventListener('click', () => {
      const ideas = DATA.passphraseIdeas || ['Mate-Cordillera-Sol-48!'];
      input.value = ideas[ideaIdx % ideas.length];
      ideaIdx++;
      playChime('soft');
      evaluate();
    });
  }

  // Help directory
  function renderHelp() {
    const urgent = document.getElementById('urgentCalls');
    const official = document.getElementById('officialCalls');
    const links = document.getElementById('officialLinksList');

    if (urgent) {
      urgent.innerHTML = DATA.emergencyNumbers.filter((n) => n.urgent).map((n) => `
        <a class="call-card urgent" href="tel:${n.tel}">
          <div><div class="call-num">${n.num}</div><strong>${n.name}</strong><div class="muted small">${n.desc}</div></div>
          <span class="call-pill">📞 Llamar</span>
        </a>
      `).join('');
    }
    if (official) {
      official.innerHTML = DATA.emergencyNumbers.filter((n) => !n.urgent).map((n) => `
        <a class="call-card official" href="tel:${n.tel}">
          <div><div class="call-num">${n.num}</div><strong>${n.name}</strong><div class="muted small">${n.desc}</div></div>
          <span class="call-pill">📞 Llamar</span>
        </a>
      `).join('');
    }
    if (links) {
      links.innerHTML = DATA.officialLinks.map((l) => `
        <a class="link-item" href="${l.url}" target="_blank" rel="noopener noreferrer">
          <div><strong>${l.name}</strong><div class="muted small">${l.desc}</div><div class="small" style="font-family:monospace;">${l.url.replace('https://www.', '')}</div></div>
          <span aria-hidden="true" style="font-weight:900;color:var(--primary);">↗</span>
        </a>
      `).join('');
    }
  }

  // Glossary
  function renderGlossary(query = '') {
    const list = document.getElementById('glossaryList');
    if (!list) return;
    const q = query.trim().toLowerCase();
    const items = DATA.glossary.filter((g) =>
      !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
    if (!items.length) {
      list.innerHTML = '<div class="muted small" style="padding:10px 0;">No encontramos esa palabra. Pruebe con otra.</div>';
      return;
    }
    list.innerHTML = items.map((g) => `<div class="glossary-item"><strong>${g.term}</strong><div class="small">${g.def}</div></div>`).join('');
  }

  // Name Modal
  function openNameModal() {
    const modal = document.getElementById('nameModal');
    const input = document.getElementById('modalNameInput');
    if (!modal || !input) return;
    input.value = state.userName || '';
    modal.classList.add('open');
    setTimeout(() => input.focus(), 60);
  }
  function closeNameModal() {
    document.getElementById('nameModal')?.classList.remove('open');
  }

  function init() {
    applyPreferences();
    updateGlobalProgress();
    renderDailyChallenge();
    renderModulesList();
    renderHelp();
    renderGlossary();

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => { playChime('soft'); switchView(btn.dataset.nav); });
    });

    document.querySelectorAll('[data-goto]').forEach((tile) => {
      tile.addEventListener('click', () => {
        playChime('soft');
        switchView(tile.dataset.goto, { practiceTab: tile.dataset.practice, scrollTo: tile.dataset.scroll });
      });
    });

    document.getElementById('quickFontBtn').addEventListener('click', () => {
      const order = ['normal', 'large', 'xlarge'];
      state.font = order[(order.indexOf(state.font) + 1) % order.length];
      saveState(); applyPreferences();
      showToast({ normal: 'Letra normal', large: 'Letra grande', xlarge: 'Letra muy grande' }[state.font]);
    });

    document.getElementById('quickSoundBtn').addEventListener('click', () => {
      state.sound = !state.sound; saveState(); applyPreferences();
      if (state.sound) playChime('ok');
      showToast(state.sound ? 'Sonidos de ánimo activados' : 'Sonidos silenciados');
    });

    document.getElementById('editNameBtn').addEventListener('click', openNameModal);
    document.getElementById('closeNameModalBtn').addEventListener('click', closeNameModal);
    document.getElementById('saveNameModalBtn').addEventListener('click', () => {
      state.userName = document.getElementById('modalNameInput').value.trim();
      saveState(); updateGreeting(); closeNameModal(); playChime('ok');
      showToast(state.userName ? `¡Qué gusto saludarle, ${state.userName}!` : 'Saludo actualizado');
    });
    document.getElementById('saveNameSettingsBtn').addEventListener('click', () => {
      state.userName = document.getElementById('settingsNameInput').value.trim();
      saveState(); updateGreeting(); playChime('ok');
      showToast('Nombre guardado ✓');
    });

    document.querySelectorAll('[data-device]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.device = btn.dataset.device; saveState(); applyPreferences(); playChime('soft');
        showToast(`Mostrando pasos para: ${btn.textContent}`);
      });
    });
    document.querySelectorAll('[data-font]').forEach((btn) => {
      btn.addEventListener('click', () => { state.font = btn.dataset.font; saveState(); applyPreferences(); });
    });
    document.querySelectorAll('[data-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.speechRate = Number(btn.dataset.rate); saveState(); applyPreferences();
        showToast(state.speechRate < 0.9 ? 'Voz lenta activada' : 'Voz normal activada');
      });
    });
    document.getElementById('contrastToggle').addEventListener('click', () => {
      state.highContrast = !state.highContrast; saveState(); applyPreferences();
    });
    document.getElementById('soundToggle').addEventListener('click', () => {
      state.sound = !state.sound; saveState(); applyPreferences();
      if (state.sound) playChime('ok');
    });

    document.querySelectorAll('#practiceTabs [data-ptab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePracticeTab = btn.dataset.ptab;
        playChime('soft');
        renderPractice();
      });
    });

    document.getElementById('glossarySearch').addEventListener('input', (e) => renderGlossary(e.target.value));

    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (!confirm('¿Seguro que desea borrar su avance, puntos y medallas para volver a empezar?')) return;
      state = {
        ...defaultState,
        userName: state.userName,
        font: state.font,
        highContrast: state.highContrast,
        sound: state.sound,
        device: state.device,
        speechRate: state.speechRate,
        cc: { ...defaultState.cc }
      };
      saveState(); updateGlobalProgress(); renderModulesList(); renderDailyChallenge();
      showToast('Progreso reiniciado.');
    });

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.getElementById('installPwaBtn');
      if (btn) btn.style.display = 'inline-flex';
    });
    document.getElementById('installPwaBtn').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('installPwaBtn').style.display = 'none';
    });

    const updateNet = () => {
      const b = document.getElementById('offlineBadge');
      if (b) b.textContent = navigator.onLine ? 'Lista offline' : 'Sin internet (funciona igual)';
    };
    window.addEventListener('online', updateNet);
    window.addEventListener('offline', updateNet);
    updateNet();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();

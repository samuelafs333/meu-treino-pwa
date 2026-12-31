(() => {
  const DATA = window.APP_DATA;
  const STORAGE_KEY = 'meu_treino_pwa_v1';

  const todayISO = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const defaultDayWorkout = () => {
    const dow = new Date().getDay(); // 0 Sun, 1 Mon ... 6 Sat
    const map = { 1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E', 6: 'F' };
    return map[dow] || 'A';
  };

  const createInitialState = () => ({
    theme: 'light',
    activeTab: 'treino',
    selectedWorkout: defaultDayWorkout(),
    autoRest: true,
    phase: 'p2',
    waterGoal: 2500,
    lastDate: todayISO(),
    warmupDone: {},
    completedWorkouts: {},
    cardioDone: {},
    sets: {},        // { exId: [{ weight, reps, done }, ...] }
    daily: {
      waterMl: 0,
      mealChoice: { m1: 0, m2: 0, m3: 0, m4: 0, m5: 0 },
      mealDone: {},
      habitsDone: {}
    }
  });

  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      const merged = {
        ...base,
        ...parsed,
        daily: {
          ...base.daily,
          ...(parsed.daily || {}),
          mealChoice: { ...base.daily.mealChoice, ...((parsed.daily && parsed.daily.mealChoice) || {}) },
          mealDone: (parsed.daily && parsed.daily.mealDone) || {},
          habitsDone: (parsed.daily && parsed.daily.habitsDone) || {}
        }
      };
      // Reset daily trackers automatically on a new calendar day
      const today = todayISO();
      if (merged.lastDate !== today) {
        merged.lastDate = today;
        merged.warmupDone = {};
        merged.daily.waterMl = 0;
        merged.daily.mealDone = {};
        merged.daily.habitsDone = {};
      }
      return merged;
    } catch {
      return createInitialState();
    }
  };

  let state = loadState();

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  };

  // Toast helper
  let toastTimer = null;
  const showToast = (msg) => {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  };

  // Audio chime for rest completion
  const playChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.18].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = idx === 0 ? 660 : 880;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.26);
      });
    } catch {
      // Audio blocked or unsupported
    }
    if (navigator.vibrate) {
      navigator.vibrate([120, 70, 140]);
    }
  };

  // Timer controller
  const timer = {
    open: false,
    running: false,
    total: 60,
    remaining: 60,
    label: 'Descanso entre séries',
    intervalId: null,
    endAt: null
  };

  const formatTime = (sec) => {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  };

  const renderTimer = () => {
    const sheet = document.getElementById('timer-sheet');
    const shell = document.getElementById('app-shell');
    const clock = document.getElementById('timer-clock');
    const label = document.getElementById('timer-label');
    const playBtn = document.getElementById('btn-timer-play');
    const bar = document.getElementById('timer-bar-fill');
    const topBtn = document.getElementById('btn-timer-toggle');
    const topLabel = document.getElementById('timer-btn-label');

    sheet.classList.toggle('open', timer.open);
    shell.classList.toggle('timer-visible', timer.open);

    clock.textContent = formatTime(timer.remaining);
    label.textContent = timer.label;
    playBtn.textContent = timer.running ? 'Pausar' : (timer.remaining === 0 ? 'Reiniciar' : 'Iniciar');

    const pct = timer.total > 0 ? Math.max(0, Math.min(100, (timer.remaining / timer.total) * 100)) : 0;
    bar.style.width = `${pct}%`;

    topBtn.classList.toggle('running', timer.running);
    topLabel.textContent = timer.running ? `⏱ ${formatTime(timer.remaining)}` : '⏱ Descanso';
  };

  const stopTimerInterval = () => {
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
  };

  const tickTimer = () => {
    if (!timer.running || !timer.endAt) return;
    const diff = (timer.endAt - Date.now()) / 1000;
    if (diff <= 0) {
      timer.remaining = 0;
      timer.running = false;
      timer.endAt = null;
      stopTimerInterval();
      renderTimer();
      playChime();
      showToast('Tempo encerrado — próxima série!');
    } else {
      timer.remaining = diff;
      renderTimer();
    }
  };

  const startTimer = (seconds, labelText) => {
    stopTimerInterval();
    timer.open = true;
    timer.total = seconds;
    timer.remaining = seconds;
    timer.label = labelText || 'Descanso entre séries';
    timer.running = true;
    timer.endAt = Date.now() + seconds * 1000;
    timer.intervalId = setInterval(tickTimer, 200);
    renderTimer();
  };

  const toggleTimerPlay = () => {
    if (timer.running) {
      timer.running = false;
      timer.endAt = null;
      stopTimerInterval();
    } else {
      if (timer.remaining <= 0) timer.remaining = timer.total;
      timer.running = true;
      timer.endAt = Date.now() + timer.remaining * 1000;
      timer.intervalId = setInterval(tickTimer, 200);
    }
    renderTimer();
  };

  const addTimerSeconds = (delta) => {
    timer.remaining = Math.max(5, timer.remaining + delta);
    timer.total = Math.max(timer.total, timer.remaining);
    if (timer.running) {
      timer.endAt = Date.now() + timer.remaining * 1000;
    }
    renderTimer();
  };

  // Ensure sets array exists for an exercise (preserves custom +/- set counts)
  const getExerciseSets = (ex) => {
    if (!Array.isArray(state.sets[ex.id]) || state.sets[ex.id].length === 0) {
      state.sets[ex.id] = Array.from({ length: ex.sets }, () => ({
        weight: '',
        reps: ex.defaultReps,
        done: false
      }));
    }
    return state.sets[ex.id];
  };

  // Theme
  const applyTheme = () => {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('btn-theme');
    btn.textContent = state.theme === 'dark' ? '☀' : '☾';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#101513' : '#0F6B52');
  };

  // Render: Header subtitle with active phase
  const renderHeaderPhase = () => {
    const phaseObj = DATA.phases.find((p) => p.id === state.phase) || DATA.phases[0];
    document.getElementById('header-subtitle').textContent = `Ritmo & Coluna · ${phaseObj.label}`;
  };

  // Render: Sunday rest banner
  const renderWeekendBanner = () => {
    const dow = new Date().getDay();
    const banner = document.getElementById('weekend-banner');
    if (dow === 0) {
      banner.style.display = 'flex';
      banner.innerHTML = '<span><strong>Domingo:</strong> dia de descanso e recuperação muscular. Opcional: caminhada leve de 20–40 min.</span>';
    } else {
      banner.style.display = 'none';
    }
  };

  // Render: Tab 1 (Treino)
  const renderTreino = () => {
    renderWeekendBanner();

    const completedCount = DATA.workouts.filter((w) => state.completedWorkouts[w.id]).length;
    document.getElementById('weekly-streak').textContent = `${completedCount}/${DATA.workouts.length} treinos`;

    // Day strip
    const strip = document.getElementById('day-strip');
    strip.innerHTML = DATA.workouts
      .map((w) => {
        const isActive = w.id === state.selectedWorkout;
        const isDone = !!state.completedWorkouts[w.id];
        return `
          <button type="button" class="day-pill ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-workout="${w.id}" role="tab" aria-selected="${isActive}">
            <span class="day-abbr">${w.dayShort}</span>
            <span class="day-letter">${w.id}</span>
          </button>
        `;
      })
      .join('');

    strip.querySelectorAll('.day-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedWorkout = btn.dataset.workout;
        saveState();
        renderTreino();
      });
    });

    const workout = DATA.workouts.find((w) => w.id === state.selectedWorkout) || DATA.workouts[0];

    // Calculate sets progress
    let totalSets = 0;
    let doneSets = 0;
    workout.exercises.forEach((ex) => {
      const sArr = getExerciseSets(ex);
      totalSets += sArr.length;
      doneSets += sArr.filter((s) => s.done).length;
    });
    if (workout.cardio) {
      totalSets += 1;
      if (state.cardioDone[workout.cardio.id]) doneSets += 1;
    }
    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;

    // Hero card
    const hero = document.getElementById('workout-hero');
    hero.innerHTML = `
      <div class="workout-hero-top">
        <div>
          <h2 class="workout-title">Treino ${workout.id} — ${workout.title}</h2>
          <p class="workout-sub">${workout.dayFull} · ${workout.subtitle}</p>
        </div>
        <span class="duration-tag">${workout.duration}</span>
      </div>
      <div class="progress-row">
        <span>Progresso do treino</span>
        <strong>${doneSets}/${totalSets} (${pct}%)</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="auto-rest-row">
        <span>Iniciar descanso automático ao marcar série</span>
        <label class="switch">
          <input id="toggle-auto-rest" type="checkbox" ${state.autoRest ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      </div>
    `;

    hero.querySelector('#toggle-auto-rest').addEventListener('change', (e) => {
      state.autoRest = e.target.checked;
      saveState();
    });

    // Warmup
    const warmupDoneCount = DATA.warmup.filter((item) => state.warmupDone[item.id]).length;
    const warmupPill = document.getElementById('warmup-pill');
    warmupPill.textContent = warmupDoneCount === DATA.warmup.length ? '3/3 ✓' : `${warmupDoneCount}/${DATA.warmup.length}`;
    warmupPill.classList.toggle('done', warmupDoneCount === DATA.warmup.length);

    const warmupList = document.getElementById('warmup-list');
    warmupList.innerHTML = DATA.warmup
      .map((item) => {
        const checked = !!state.warmupDone[item.id];
        return `
          <div class="check-item ${checked ? 'checked' : ''}" data-warmup="${item.id}" role="checkbox" aria-checked="${checked}">
            <span class="check-box">${checked ? '✓' : ''}</span>
            <span class="check-text" style="font-size:13.5px;">${item.text}</span>
          </div>
        `;
      })
      .join('');

    warmupList.querySelectorAll('.check-item').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.warmup;
        state.warmupDone[id] = !state.warmupDone[id];
        saveState();
        renderTreino();
      });
    });

    // Exercise Cards
    const exList = document.getElementById('exercise-list');
    exList.innerHTML = workout.exercises
      .map((ex, idx) => {
        const sArr = getExerciseSets(ex);
        const allDone = sArr.every((s) => s.done);
        const tagsHtml = ex.tags
          .map((t, i) => `<span class="tag ${i === 0 ? 'primary' : ''}">${t}</span>`)
          .join('');

        const headHtml = ex.noWeight
          ? `<div class="sets-head no-weight"><span>Série</span><span>Alvo</span><span>${ex.timedSeconds ? 'Cron.' : ''}</span><span style="text-align:center;">Ok</span></div>`
          : `<div class="sets-head"><span>Série</span><span style="text-align:center;">Carga (kg)</span><span style="text-align:center;">Reps</span><span style="text-align:center;">Ok</span></div>`;

        const rowsHtml = sArr
          .map((s, si) => {
            if (ex.noWeight) {
              return `
                <div class="set-row no-weight ${s.done ? 'done' : ''}">
                  <span class="set-num">S${si + 1}</span>
                  <input class="set-input" type="text" value="${s.reps}" data-ex="${ex.id}" data-si="${si}" data-field="reps" aria-label="Repetições ou tempo da série ${si + 1}">
                  ${ex.timedSeconds ? `<button type="button" class="timed-btn" data-timed="${ex.timedSeconds}" data-name="${ex.name}">▶ ${ex.timedSeconds}s</button>` : '<span></span>'}
                  <button type="button" class="set-check-btn" data-check-ex="${ex.id}" data-si="${si}" data-rest="${ex.rest}" data-name="${ex.name}" aria-label="Marcar série ${si + 1}">${s.done ? '✓' : '○'}</button>
                </div>
              `;
            }
            return `
              <div class="set-row ${s.done ? 'done' : ''}">
                <span class="set-num">S${si + 1}</span>
                <input class="set-input" type="text" inputmode="decimal" placeholder="kg" value="${s.weight}" data-ex="${ex.id}" data-si="${si}" data-field="weight" aria-label="Carga em kg da série ${si + 1}">
                <input class="set-input" type="text" inputmode="numeric" value="${s.reps}" data-ex="${ex.id}" data-si="${si}" data-field="reps" aria-label="Repetições da série ${si + 1}">
                <button type="button" class="set-check-btn" data-check-ex="${ex.id}" data-si="${si}" data-rest="${ex.rest}" data-name="${ex.name}" aria-label="Marcar série ${si + 1}">${s.done ? '✓' : '○'}</button>
              </div>
            `;
          })
          .join('');

        return `
          <article class="card exercise-card ${allDone ? 'all-done' : ''}">
            <div class="ex-header">
              <div class="ex-title-wrap">
                <h3 class="ex-name">${idx + 1}. ${ex.name}</h3>
                ${ex.machine ? `<p class="ex-machine">Aparelho: ${ex.machine}</p>` : ''}
              </div>
              ${ex.img ? `
                <button type="button" class="ex-thumb-btn" data-open-guide="${ex.id}" aria-label="Ver aparelho e posição ideal de ${ex.name}">
                  <img src="${ex.img}" alt="${ex.name}" loading="lazy">
                  <span class="ex-thumb-zoom">Ver</span>
                </button>
              ` : ''}
            </div>
            <div class="ex-meta">
              <span class="tag">${sArr.length}x ${ex.reps}</span>
              <button type="button" class="tag rest-btn" data-manual-rest="${ex.rest}" data-name="${ex.name}">⏱ Descanso ${ex.rest}s</button>
              ${ex.img ? `<button type="button" class="tag guide-btn" data-open-guide="${ex.id}">👁 Posição ideal</button>` : ''}
              ${tagsHtml}
            </div>
            <div class="cue-box"><strong>Coluna:</strong> ${ex.cue}</div>
            ${ex.suggestedLoad ? `
              <div class="load-hint">
                <span><strong>Carga sugerida:</strong> ${ex.suggestedLoad}</span>
                <span class="load-hint-note">1–2 reps na reserva</span>
              </div>
            ` : ''}
            <div class="sets-table">
              ${headHtml}
              ${rowsHtml}
            </div>
            <div class="sets-footer">
              <button type="button" class="set-step-btn" data-remove-set="${ex.id}" ${sArr.length <= 1 ? 'disabled' : ''}>− Remover série</button>
              <button type="button" class="set-step-btn add" data-add-set="${ex.id}" data-default-reps="${ex.defaultReps}" ${sArr.length >= 8 ? 'disabled' : ''}>+ Adicionar série</button>
            </div>
          </article>
        `;
      })
      .join('');

    // Wire inputs & buttons inside exercises
    const syncInputValue = (inp, shouldTrim) => {
      const exId = inp.dataset.ex;
      const si = Number(inp.dataset.si);
      const field = inp.dataset.field;
      const val = shouldTrim ? inp.value.trim() : inp.value;
      if (shouldTrim) inp.value = val;
      state.sets[exId][si][field] = val;

      // Changing Set 1 (S1) weight updates all sets below it (S2, S3, S4...);
      // changing S2, S3, S4... only updates that individual set.
      if (field === 'weight' && si === 0) {
        state.sets[exId].forEach((row, idx) => {
          if (idx > 0) {
            row.weight = val;
            const sibling = exList.querySelector(
              `.set-input[data-ex="${exId}"][data-si="${idx}"][data-field="weight"]`
            );
            if (sibling) sibling.value = val;
          }
        });
      }
      saveState();
    };

    exList.querySelectorAll('.set-input').forEach((inp) => {
      inp.addEventListener('input', () => syncInputValue(inp, false));
      inp.addEventListener('change', () => syncInputValue(inp, true));
    });

    exList.querySelectorAll('[data-add-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.addSet;
        const arr = state.sets[exId];
        if (!arr || arr.length >= 8) return;
        const last = arr[arr.length - 1];
        const first = arr[0];
        arr.push({
          weight: (last && last.weight !== '') ? last.weight : (first ? first.weight : ''),
          reps: (last && last.reps) ? last.reps : (btn.dataset.defaultReps || '12'),
          done: false
        });
        saveState();
        renderTreino();
      });
    });

    exList.querySelectorAll('[data-remove-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.removeSet;
        const arr = state.sets[exId];
        if (!arr || arr.length <= 1) return;
        arr.pop();
        saveState();
        renderTreino();
      });
    });

    exList.querySelectorAll('.set-check-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.checkEx;
        const si = Number(btn.dataset.si);
        const restSec = Number(btn.dataset.rest) || 60;
        const exName = btn.dataset.name;
        const current = state.sets[exId][si].done;
        state.sets[exId][si].done = !current;
        saveState();
        renderTreino();
        if (!current && state.autoRest) {
          startTimer(restSec, `Descanso — ${exName}`);
        }
      });
    });

    exList.querySelectorAll('[data-manual-rest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startTimer(Number(btn.dataset.manualRest), `Descanso — ${btn.dataset.name}`);
      });
    });

    exList.querySelectorAll('[data-timed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startTimer(Number(btn.dataset.timed), `Segurar — ${btn.dataset.name}`);
      });
    });

    exList.querySelectorAll('[data-open-guide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = workout.exercises.find((e) => e.id === btn.dataset.openGuide);
        if (target) openGuideModal(target);
      });
    });

    // Cardio finisher
    const cardioSlot = document.getElementById('cardio-slot');
    if (workout.cardio) {
      const cDone = !!state.cardioDone[workout.cardio.id];
      cardioSlot.innerHTML = `
        <div class="card">
          <div class="check-item ${cDone ? 'checked' : ''}" id="cardio-check" role="checkbox" aria-checked="${cDone}">
            <span class="check-box">${cDone ? '✓' : ''}</span>
            <div>
              <strong class="check-text" style="display:block; font-size:14.5px;">${workout.cardio.title}</strong>
              <span style="font-size:13px; color:var(--text-muted);">${workout.cardio.detail}</span>
            </div>
          </div>
        </div>
      `;
      document.getElementById('cardio-check').addEventListener('click', () => {
        state.cardioDone[workout.cardio.id] = !state.cardioDone[workout.cardio.id];
        saveState();
        renderTreino();
      });
    } else {
      cardioSlot.innerHTML = '';
    }

    // Finish workout button
    const finishSlot = document.getElementById('finish-workout-slot');
    const isFinished = !!state.completedWorkouts[workout.id];
    finishSlot.innerHTML = `
      <button id="btn-finish-workout" type="button" class="btn-primary ${isFinished ? 'completed' : ''}">
        ${isFinished ? `✓ Treino ${workout.id} Concluído nesta Semana` : `Concluir Treino ${workout.id}`}
      </button>
    `;
    document.getElementById('btn-finish-workout').addEventListener('click', () => {
      state.completedWorkouts[workout.id] = !state.completedWorkouts[workout.id];
      saveState();
      renderTreino();
      if (state.completedWorkouts[workout.id]) {
        const count = DATA.workouts.filter((w) => state.completedWorkouts[w.id]).length;
        showToast(`Treino ${workout.id} concluído! (${count}/${DATA.workouts.length} na semana)`);
      }
    });
  };

  // Render: Tab 2 (Dieta & Água)
  const renderDieta = () => {
    // Water
    const ml = state.daily.waterMl;
    const goal = state.waterGoal;
    const pct = Math.min(100, Math.round((ml / goal) * 100));

    document.getElementById('water-readout').textContent = `${ml.toLocaleString('pt-BR')} ml`;
    document.getElementById('water-pct').textContent = `Meta: ${goal.toLocaleString('pt-BR')} ml (${pct}%)`;
    document.getElementById('water-bar').style.width = `${pct}%`;

    document.querySelectorAll('.goal-pill').forEach((p) => {
      p.classList.toggle('active', Number(p.dataset.goal) === goal);
    });

    // Auto-sync water habit h4
    if (ml >= goal && !state.daily.habitsDone.h4) {
      state.daily.habitsDone.h4 = true;
      saveState();
    }

    // Plate guide
    const plateGrid = document.getElementById('plate-grid');
    if (!plateGrid.hasChildNodes()) {
      plateGrid.innerHTML = DATA.plateGuide
        .map(
          (item) => `
          <div class="plate-cell">
            <span style="font-size:18px;">${item.icon}</span>
            <strong>${item.label}</strong>
            <span>${item.desc}</span>
          </div>
        `
        )
        .join('');
    }

    // Meals
    const mealsDoneCount = DATA.meals.filter((m) => state.daily.mealDone[m.id]).length;
    document.getElementById('meals-count').textContent = `${mealsDoneCount}/${DATA.meals.length}`;

    const mealsList = document.getElementById('meals-list');
    mealsList.innerHTML = DATA.meals
      .map((m) => {
        const choice = state.daily.mealChoice[m.id] || 0;
        const done = !!state.daily.mealDone[m.id];
        return `
          <article class="card">
            <div class="meal-top">
              <div>
                <h3 class="meal-name">${m.name}</h3>
                <span class="meal-time">${m.time}</span>
              </div>
              <button type="button" class="set-check-btn" data-meal-done="${m.id}" style="${done ? 'background:var(--primary);border-color:var(--primary);color:#fff;' : ''}" aria-label="Marcar ${m.name}">
                ${done ? '✓' : '○'}
              </button>
            </div>
            <div class="meal-options-bar">
              ${m.options
                .map(
                  (_, oi) => `
                <button type="button" class="opt-btn ${choice === oi ? 'active' : ''}" data-meal="${m.id}" data-opt="${oi}">Opção ${oi + 1}</button>
              `
                )
                .join('')}
            </div>
            <p class="meal-desc">${m.options[choice]}</p>
          </article>
        `;
      })
      .join('');

    mealsList.querySelectorAll('[data-meal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.daily.mealChoice[btn.dataset.meal] = Number(btn.dataset.opt);
        saveState();
        renderDieta();
      });
    });

    mealsList.querySelectorAll('[data-meal-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mealDone;
        state.daily.mealDone[id] = !state.daily.mealDone[id];
        saveState();
        renderDieta();
      });
    });

    // 5 Habits
    const hDone = DATA.habits.filter((h) => state.daily.habitsDone[h.id]).length;
    const hPill = document.getElementById('habits-count');
    hPill.textContent = `${hDone}/${DATA.habits.length}`;
    hPill.classList.toggle('done', hDone === DATA.habits.length);

    const hList = document.getElementById('habits-list');
    hList.innerHTML = DATA.habits
      .map((h) => {
        const checked = !!state.daily.habitsDone[h.id];
        return `
          <div class="check-item ${checked ? 'checked' : ''}" data-habit="${h.id}" role="checkbox" aria-checked="${checked}">
            <span class="check-box">${checked ? '✓' : ''}</span>
            <div>
              <strong class="check-text" style="display:block; font-size:13.5px;">${h.title}</strong>
              <span style="font-size:12px; color:var(--text-muted);">${h.desc}</span>
            </div>
          </div>
        `;
      })
      .join('');

    hList.querySelectorAll('[data-habit]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.habit;
        state.daily.habitsDone[id] = !state.daily.habitsDone[id];
        saveState();
        renderDieta();
      });
    });

    const swapsEl = document.getElementById('glycemic-swaps-list');
    if (swapsEl && !swapsEl.hasChildNodes() && DATA.glycemicSwaps) {
      swapsEl.innerHTML = DATA.glycemicSwaps
        .map(
          (row) => `
          <div class="swap-item">
            <div class="swap-bad">✕ Evitar: ${row.avoid}</div>
            <div class="swap-good">✓ Preferir: ${row.replace}</div>
          </div>
        `
        )
        .join('');
    }
  };

  // Render: Tab 3 (Coluna & Guia)
  const renderColuna = () => {
    const rulesEl = document.getElementById('safety-rules-list');
    if (!rulesEl.hasChildNodes()) {
      rulesEl.innerHTML = DATA.safetyRules
        .map((r, i) => `<div class="rule-item"><strong>${i + 1}. ${r.title}</strong><p>${r.text}</p></div>`)
        .join('');
    }

    const avoidEl = document.getElementById('avoid-list');
    if (!avoidEl.hasChildNodes()) {
      avoidEl.innerHTML = DATA.avoidList
        .map(
          (row) => `
          <div class="swap-item">
            <div class="swap-bad">✕ Evitar: ${row.avoid}</div>
            <div class="swap-good">✓ Fazer: ${row.replace}</div>
          </div>
        `
        )
        .join('');
    }

    const phasesEl = document.getElementById('phases-list');
    phasesEl.innerHTML = DATA.phases
      .map((p) => {
        const active = state.phase === p.id;
        return `
          <div class="phase-card ${active ? 'active' : ''}" data-phase="${p.id}">
            <div class="phase-head">
              <span>${p.label} — ${p.name}</span>
              <span class="pill-mini ${active ? 'done' : ''}">${active ? 'Atual' : 'Selecionar'}</span>
            </div>
            <p>${p.desc}</p>
          </div>
        `;
      })
      .join('');

    phasesEl.querySelectorAll('[data-phase]').forEach((el) => {
      el.addEventListener('click', () => {
        state.phase = el.dataset.phase;
        saveState();
        renderHeaderPhase();
        renderColuna();
        showToast('Fase atualizada!');
      });
    });
  };

  // Tab switching
  const switchTab = (tabName) => {
    state.activeTab = tabName;
    saveState();
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tabName}`).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    window.scrollTo(0, 0);
  };

  // Global event bindings
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('warmup-toggle').addEventListener('click', () => {
    const list = document.getElementById('warmup-list');
    const isHidden = list.classList.toggle('hidden');
    document.getElementById('warmup-toggle').setAttribute('aria-expanded', String(!isHidden));
  });

  // Water buttons & goal pills
  document.querySelectorAll('.water-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.dataset.add);
      state.daily.waterMl = Math.max(0, state.daily.waterMl + delta);
      saveState();
      renderDieta();
      if (delta > 0 && state.daily.waterMl >= state.waterGoal && state.daily.waterMl - delta < state.waterGoal) {
        showToast('Meta de água batida hoje! 💧');
      }
    });
  });

  document.querySelectorAll('.goal-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.waterGoal = Number(pill.dataset.goal);
      saveState();
      renderDieta();
    });
  });

  // Timer bindings
  document.getElementById('btn-timer-toggle').addEventListener('click', () => {
    timer.open = !timer.open;
    renderTimer();
  });
  document.getElementById('btn-timer-play').addEventListener('click', toggleTimerPlay);
  document.getElementById('btn-timer-plus').addEventListener('click', () => addTimerSeconds(15));
  document.getElementById('btn-timer-close').addEventListener('click', () => {
    timer.open = false;
    renderTimer();
  });
  document.querySelectorAll('.preset-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      startTimer(Number(pill.dataset.sec), 'Descanso entre séries');
    });
  });

  // Weekly reset modal (unchecks completed tasks only; keeps all logged weights & reps!)
  const resetBackdrop = document.getElementById('reset-modal-backdrop');
  const openResetModal = () => resetBackdrop.classList.add('open');
  const closeResetModal = () => resetBackdrop.classList.remove('open');

  const performWeeklyReset = () => {
    state.completedWorkouts = {};
    state.cardioDone = {};
    state.warmupDone = {};
    Object.keys(state.sets).forEach((exId) => {
      state.sets[exId] = state.sets[exId].map((s) => ({ ...s, done: false }));
    });
    saveState();
    renderTreino();
    closeResetModal();
    showToast('Semana resetada! Tarefas desmarcadas e cargas mantidas.');
  };

  document.getElementById('btn-reset-week-top').addEventListener('click', openResetModal);
  document.getElementById('btn-new-week').addEventListener('click', openResetModal);
  document.getElementById('reset-modal-close').addEventListener('click', closeResetModal);
  document.getElementById('btn-reset-cancel').addEventListener('click', closeResetModal);
  document.getElementById('btn-reset-confirm').addEventListener('click', performWeeklyReset);
  resetBackdrop.addEventListener('click', (e) => {
    if (e.target === resetBackdrop) closeResetModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resetBackdrop.classList.contains('open')) closeResetModal();
  });

  // Export backup
  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meu-treino-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup salvo!');
  });

  // Import backup
  document.getElementById('import-file').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!imported || typeof imported !== 'object' || !imported.sets) {
          throw new Error('Formato inválido');
        }
        state = { ...createInitialState(), ...imported };
        saveState();
        applyTheme();
        renderHeaderPhase();
        renderTreino();
        renderDieta();
        renderColuna();
        showToast('Backup restaurado com sucesso!');
      } catch {
        showToast('Arquivo de backup inválido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Exercise Visual Guide Modal
  const guideBackdrop = document.getElementById('guide-modal-backdrop');
  const openGuideModal = (ex) => {
    document.getElementById('guide-modal-title').textContent = ex.name;
    document.getElementById('guide-modal-machine').textContent = ex.machine || 'Ilustração de execução';
    const imgEl = document.getElementById('guide-modal-img');
    imgEl.src = ex.img;
    imgEl.alt = `Ilustração de ${ex.name}`;
    document.getElementById('guide-modal-cue').innerHTML = `<strong>Posição ideal (Cervical &amp; Escoliose):</strong> ${ex.cue}`;
    guideBackdrop.classList.add('open');
  };

  const closeGuideModal = () => {
    guideBackdrop.classList.remove('open');
  };

  document.getElementById('guide-modal-close').addEventListener('click', closeGuideModal);
  guideBackdrop.addEventListener('click', (e) => {
    if (e.target === guideBackdrop) closeGuideModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && guideBackdrop.classList.contains('open')) closeGuideModal();
  });

  // Register Service Worker for offline PWA support
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initial boot
  applyTheme();
  renderHeaderPhase();
  renderTreino();
  renderDieta();
  renderColuna();
  renderTimer();
  switchTab(state.activeTab || 'treino');
})();

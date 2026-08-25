(function () {
  'use strict';

  const Engine = window.MudCombatEngine;
  const CombatEffects = window.MudCombatEffects;
  const MartialEffects = window.MudCombatMartialEffects;
  const root = document.getElementById('combat-simulator-root');
  if (!root) return;

  if (!Engine || !CombatEffects || !MartialEffects) {
    const missing = !Engine ? '战斗计算引擎' : !CombatEffects ? '普攻动效运行时' : '武学演出运行时';
    root.innerHTML = `<div class="combat-warning">${missing}加载失败，请重新启动策划工具。</div>`;
    return;
  }

  const {
    POSITIONS, POSITION_LABELS, WEAPON_PRESETS, WEAPON_TYPE_LABELS, WEAPON_LIBRARY,
    MARTIAL_TYPE_LABELS, MARTIAL_ROOT_LABELS, MARTIAL_LIBRARY, DEFAULT_ACTION,
    formationDisplayRows, formationDisplayPositions,
    pickUniqueUnitNamePreset,
    clone, clamp, normalizeFormula, normalizeScenario, defaultScenario, defaultUnit,
    actionFromMartialPreset, martialPresetMatchesAction,
    estimateWeaponDps, BattleSimulation, simulateScenario, summarizeBatch
  } = Engine;

  const STATUS_LABELS = {
    setup: '待开始', running: '模拟中', paused: '已暂停', finished: '已结束',
    standing: '可战斗', downed: '倒地', dead: '死亡', escaped: '离场'
  };
  const TEAM_LABELS = {ally: '我方', enemy: '敌方'};
  const PROFILE_LABELS = {current_safe: '新版安全公式', legacy_exact: '老案精确对照'};
  const AREA_LABELS = {
    single: '单体', row: '横排', column: '直列', cross: '十字', around: '周围',
    frontline: '有效阵线', random: '随机多个', all: '全体'
  };
  const TARGET_LABELS = {
    frontline: '有效阵线优先', lowestHp: '最低气血', random: '随机',
    highestAttack: '最高攻击', locked: '仅锁定目标'
  };
  const STATS_METRICS = {
    damageDealt: {label: '累计伤害', kind: 'share'},
    hitRate: {label: '命中率', kind: 'rate'},
    critRate: {label: '会心率', kind: 'rate'},
    parryRate: {label: '被招架率', kind: 'rate'},
    damageTaken: {label: '累计承伤', kind: 'share'}
  };
  const BATTLEFIELD_ZOOM_MIN = 0.7;
  const BATTLEFIELD_ZOOM_MAX = 1.5;
  const BATTLEFIELD_ZOOM_STEP = 0.1;
  const COMBAT_FLOAT_MS = 620;
  const COMBAT_FLOAT_CLEANUP_MS = 760;
  const MAX_FLOATS_PER_TARGET = 6;
  const MAX_FLOATS_TOTAL = 48;
  const COMBAT_FLOAT_SLOTS = [
    {x: 0, y: -3}, {x: -27, y: -7}, {x: 29, y: -10},
    {x: -15, y: 14}, {x: 18, y: 17}, {x: -41, y: 10},
    {x: 42, y: 7}, {x: 1, y: 24}
  ];
  const cardEffectRevisions = new WeakMap();
  const state = {
    planning: {schemaVersion: 1, activeScenarioId: '', scenarios: []},
    scenario: null,
    engine: null,
    selectedUnitId: '',
    inspectorTab: 'stats',
    statsMetric: 'damageDealt',
    logFilter: 'all',
    speed: 1,
    battlefieldZoom: 1,
    effectMode: CombatEffects.DEFAULT_EFFECT_ID,
    effectRuntime: null,
    martialRuntime: null,
    pendingMartialExecutions: new Map(),
    martialFlushQueued: false,
    martialHpPresentation: new Map(),
    impactTimers: new Set(),
    suppressCombatPresentation: false,
    combatFloats: [],
    combatFloatSequence: 0,
    battlefieldGeometryVersion: 0,
    battlefieldGeometry: null,
    editorOpenSections: new Set(),
    formulaTab: 'debug',
    formulaStage: 'hit',
    formulaAttackerId: '',
    formulaTargetId: '',
    formulaActionKey: 'main',
    weaponLibraryHand: 'mainHand',
    weaponLibrarySelectedId: WEAPON_LIBRARY[0]?.id || '',
    weaponLibraryMode: 'distance',
    weaponLibraryDirection: 'asc',
    weaponLibraryType: 'all',
    weaponLibraryCollapsedGroups: new Set(),
    martialLibrarySelectedId: MARTIAL_LIBRARY[0]?.id || '',
    martialLibraryMode: 'role',
    martialLibraryDirection: 'asc',
    martialLibrarySort: 'cooldown',
    martialLibraryKind: 'all',
    martialLibraryActionIndex: -1,
    martialLibraryCollapsedGroups: new Set(),
    lastFrameAt: 0,
    lastPaintAt: 0,
    lastInspectorPaintAt: 0,
    frameId: 0,
    resizeObserver: null,
    columnResize: null,
    layoutLeftWidth: 300,
    layoutRightWidth: 350,
    saveTimer: 0,
    fieldCommitTimer: 0,
    formulaRefreshTimer: 0,
    toastTimer: 0,
    promptCallback: null,
    batchToken: 0,
    runToken: 0,
    batchProgress: 0,
    batchRunning: false,
    batchResult: null,
    batchError: '',
    lastEventMessage: '在九宫格空位添加单位，然后开始模拟。',
    initialized: false
  };

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }

  function number(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function round(value, digits = 1) {
    const factor = 10 ** digits;
    return Math.round(number(value) * factor) / factor;
  }

  function percent(value, digits = 1) {
    return `${round(number(value) * 100, digits)}%`;
  }

  function formatTime(seconds) {
    const value = Math.max(0, number(seconds));
    const minutes = Math.floor(value / 60);
    const rest = value - minutes * 60;
    return `${String(minutes).padStart(2, '0')}:${rest.toFixed(1).padStart(4, '0')}`;
  }

  function formatBattleClock(seconds) {
    const totalHundredths = Math.max(0, Math.floor(number(seconds) * 100 + 1e-6));
    const minutes = Math.floor(totalHundredths / 6000);
    const secondsPart = Math.floor(totalHundredths / 100) % 60;
    const hundredths = totalHundredths % 100;
    return `${String(minutes).padStart(2, '0')}:${String(secondsPart).padStart(2, '0')}:${String(hundredths).padStart(2, '0')}`;
  }

  function makeId(prefix) {
    if (window.crypto?.randomUUID) return `${prefix}_${window.crypto.randomUUID().slice(0, 8)}`;
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function optionList(values, selected, labels = {}) {
    return values.map(value => `<option value="${escapeHtml(value)}"${String(value) === String(selected) ? ' selected' : ''}>${escapeHtml(labels[value] ?? value)}</option>`).join('');
  }

  function field(label, key, value, options = {}) {
    const classes = `combat-field${options.wide ? ' wide' : ''}`;
    const scope = options.scope || 'unit';
    const type = options.type || 'number';
    const attrs = [
      `data-${scope}-field="${escapeHtml(key)}"`,
      options.min !== undefined ? `min="${options.min}"` : '',
      options.max !== undefined ? `max="${options.max}"` : '',
      options.step !== undefined
        ? type === 'number' ? `step="any" data-number-step-value="${options.step}"` : `step="${options.step}"`
        : '',
      options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : '',
      options.disabled ? 'disabled' : ''
    ].filter(Boolean).join(' ');
    const fieldId = `combat-field-${String(scope).replace(/[^a-z0-9_-]/gi, '-')}-${String(key).replace(/[^a-z0-9_-]/gi, '-')}`;
    const input = `<input id="${escapeHtml(fieldId)}" type="${type}" value="${escapeHtml(value)}" ${attrs}>`;
    if (!options.values && type === 'number') {
      return `<div class="${classes}"><label for="${escapeHtml(fieldId)}">${escapeHtml(label)}</label><span class="combat-number-stepper">
        <button type="button" class="combat-number-step" data-number-step="-1" aria-label="减少${escapeHtml(label)}">−</button>
        ${input}
        <button type="button" class="combat-number-step" data-number-step="1" aria-label="增加${escapeHtml(label)}">＋</button>
      </span></div>`;
    }
    const control = options.values
      ? `<select ${attrs}>${optionList(options.values, value, options.labels)}</select>`
      : input;
    return `<label class="${classes}"><span>${escapeHtml(label)}</span>${control}</label>`;
  }

  function checkField(label, key, checked, scope = 'unit') {
    return `<label class="combat-inline-check"><input type="checkbox" data-${scope}-field="${escapeHtml(key)}"${checked ? ' checked' : ''}>${escapeHtml(label)}</label>`;
  }

  function getStore() {
    return window.__mudCombatStore || null;
  }

  function normalizeSimulatorScenario(source) {
    return normalizeScenario({...clone(source || {}), allowAllyOverflow: true});
  }

  function normalizePlanningContainer(source) {
    const input = source && typeof source === 'object' ? source : {};
    const scenarios = (Array.isArray(input.scenarios) ? input.scenarios : [])
      .map(item => normalizeSimulatorScenario(item));
    if (!scenarios.length) scenarios.push(defaultScenario());
    const activeScenarioId = scenarios.some(item => item.id === input.activeScenarioId)
      ? input.activeScenarioId
      : scenarios[0].id;
    return {schemaVersion: 1, activeScenarioId, scenarios};
  }

  function readPlanningContainer() {
    const store = getStore();
    try {
      const planning = store?.get?.();
      if (!planning && !store) {
        const fallback = localStorage.getItem('mud-combat-simulation-fallback');
        if (fallback) return normalizePlanningContainer(JSON.parse(fallback));
      }
      return normalizePlanningContainer(planning?.combatSimulation || planning);
    } catch (error) {
      console.warn('读取战斗方案失败', error);
      return normalizePlanningContainer();
    }
  }

  function activeScenarioIndex() {
    return state.planning.scenarios.findIndex(item => item.id === state.planning.activeScenarioId);
  }

  function replaceActiveScenario(scenario, persist = true) {
    const normalized = normalizeSimulatorScenario(scenario);
    const index = activeScenarioIndex();
    if (index >= 0) state.planning.scenarios[index] = normalized;
    else state.planning.scenarios.push(normalized);
    state.planning.activeScenarioId = normalized.id;
    state.scenario = normalized;
    if (persist) scheduleSave();
    return normalized;
  }

  function savePlanningNow(showMessage = false) {
    window.clearTimeout(state.saveTimer);
    state.saveTimer = 0;
    if (state.engine) replaceActiveScenario(state.engine.scenario, false);
    const store = getStore();
    try {
      if (store?.save) store.save(clone(state.planning));
      else localStorage.setItem('mud-combat-simulation-fallback', JSON.stringify(state.planning));
      if (showMessage) toast('战斗方案已保存；本场运行态与日志未写入存档');
    } catch (error) {
      toast(`保存失败：${error.message}`, true);
    }
  }

  function scheduleSave() {
    window.clearTimeout(state.saveTimer);
    state.saveTimer = window.setTimeout(() => savePlanningNow(false), 700);
  }

  function attachEngine(scenario, options = {}) {
    state.runToken += 1;
    state.suppressCombatPresentation = false;
    clearCombatPresentation();
    state.scenario = normalizeSimulatorScenario(scenario);
    state.engine = new BattleSimulation(state.scenario);
    state.engine.onEvent(event => {
      state.lastEventMessage = event.message || event.type;
      if (!state.suppressCombatPresentation && event.type === 'damage' && event.actorId && event.targetId) {
        if (event.source === 'skill') queueMartialOutcome(event);
        else presentDamageEvent(event);
      }
      if (!state.suppressCombatPresentation
        && (event.type === 'no_target' || event.type === 'action_failed')
        && event.actorId && ['main', 'off'].includes(event.hand)) {
        presentNoTargetEvent(event);
      }
      if (!state.suppressCombatPresentation && ['heal', 'shield'].includes(event.type) && event.targetId) {
        if (event.source === 'skill') queueMartialOutcome(event);
        else presentCombatResult(event);
      }
      if (!state.suppressCombatPresentation && event.type === 'cast_start' && event.executionId) {
        presentMartialCast(event);
      }
      if (['action_failed', 'action_interrupted'].includes(event.type) && event.executionId) {
        state.martialRuntime?.cancel(event.executionId, false);
      }
      if (event.type === 'battle_end') state.lastPaintAt = 0;
    });
    if (!options.keepSelection || !state.engine.getUnit(state.selectedUnitId)) {
      state.selectedUnitId = state.engine.units[0]?.config.id || '';
    }
    replaceActiveScenario(state.engine.scenario, false);
  }

  function initializeData() {
    state.planning = readPlanningContainer();
    const scenario = state.planning.scenarios.find(item => item.id === state.planning.activeScenarioId) || state.planning.scenarios[0];
    attachEngine(scenario);
  }

  function toast(message, isError = false) {
    const node = root.querySelector('.combat-toast');
    if (!node) return;
    node.textContent = message;
    node.classList.toggle('error', isError);
    node.classList.add('show');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => node.classList.remove('show'), 2800);
  }

  function showPrompt(options, callback) {
    const dialog = root.querySelector('.combat-prompt-dialog');
    const field = dialog.querySelector('[data-role="prompt-field"]');
    const input = dialog.querySelector('[data-control="prompt-input"]');
    dialog.querySelector('[data-role="prompt-title"]').textContent = options.title || '确认操作';
    dialog.querySelector('[data-role="prompt-message"]').textContent = options.message || '';
    dialog.querySelector('[data-role="prompt-message"]').hidden = !options.message;
    field.hidden = Boolean(options.hideInput);
    field.querySelector('span').textContent = options.label || '名称';
    input.value = options.value || '';
    dialog.querySelector('[data-action="confirm-prompt"]').textContent = options.confirmText || '确定';
    state.promptCallback = typeof callback === 'function' ? callback : null;
    dialog.showModal();
    if (!options.hideInput) window.setTimeout(() => {
      input.focus();
      input.select();
    }, 0);
  }

  function closePrompt(confirmed) {
    const dialog = root.querySelector('.combat-prompt-dialog');
    const callback = state.promptCallback;
    const value = dialog.querySelector('[data-control="prompt-input"]').value;
    state.promptCallback = null;
    dialog.close();
    if (confirmed && callback) callback(value);
  }

  function renderShell() {
    root.innerHTML = `
      <div class="combat-toolbar">
        <label>战斗方案
          <select data-control="scenario"></select>
        </label>
        <button type="button" data-action="new-scenario">新建</button>
        <button type="button" data-action="duplicate-scenario">复制</button>
        <button type="button" data-action="rename-scenario">重命名</button>
        <button type="button" data-action="delete-scenario">删除</button>
        <button type="button" data-action="save-scenario">保存方案</button>
        <button type="button" data-action="export-scenario">导出 JSON</button>
        <button type="button" data-action="import-scenario">导入 JSON</button>
        <input type="file" data-control="import-file" accept="application/json,.json" hidden>
        <span class="combat-formula-source"></span>
      </div>
      <div class="combat-controlbar">
        <button type="button" class="combat-primary" data-action="toggle-run">开始</button>
        <button type="button" data-action="step">单步到事件</button>
        <button type="button" data-action="reset">重置本场</button>
        <button type="button" data-action="run-to-end">快速结算</button>
        <label>速度
          <select data-control="speed">${optionList(['0.25', '0.5', '1', '2', '5', '10', '20'], '1', {'0.25': '0.25×', '0.5': '0.5×', '1': '1×', '2': '2×', '5': '5×', '10': '10×', '20': '20×'})}</select>
        </label>
        <label>种子 <input data-control="seed" type="text" maxlength="80"></label>
        <button type="button" data-action="formula">公式参数</button>
        <span class="combat-status setup">待开始</span>
      </div>
      <div class="combat-layout">
        <aside class="combat-side-panel">
          <div class="combat-panel-head"><h2>单位数值</h2><span data-role="selected-hint"></span></div>
          <div class="combat-side-scroll"><div class="combat-editor"></div></div>
        </aside>
        <div class="combat-column-resizer" data-column-resizer="left" role="separator" aria-orientation="vertical" aria-label="调整单位数值与战斗布局宽度" title="左右拖动调整区域宽度"></div>
        <main class="combat-arena-panel">
          <div class="combat-scoreboard"></div>
          <div class="combat-battlefield-shell">
            <div class="combat-battlefield-tools" aria-label="战场视图工具">
              <label class="combat-effect-picker">普攻动效
                <select data-control="effect-mode" aria-label="普通攻击动效方案"></select>
              </label>
              <span class="combat-effect-description" data-role="effect-description"></span>
              <span>战场缩放</span>
              <button type="button" class="combat-zoom-button" data-action="zoom-out" aria-label="缩小战场" title="缩小战场">－</button>
              <output data-role="battlefield-zoom" aria-live="polite">100%</output>
              <button type="button" class="combat-zoom-button" data-action="zoom-in" aria-label="放大战场" title="放大战场">＋</button>
            </div>
            <div class="combat-battlefield"></div>
          </div>
          <div class="combat-live-events" aria-live="polite"></div>
        </main>
        <div class="combat-column-resizer" data-column-resizer="right" role="separator" aria-orientation="vertical" aria-label="调整战斗布局与统计区域宽度" title="左右拖动调整区域宽度"></div>
        <aside class="combat-inspector-panel">
          <div class="combat-inspector-tabs">
            <button type="button" data-tab="stats">实时统计</button>
            <button type="button" data-tab="log">事件日志</button>
            <button type="button" data-tab="batch">批量校准</button>
          </div>
          <div class="combat-inspector-body"></div>
        </aside>
      </div>
      <dialog class="combat-formula-dialog">
        <form method="dialog">
          <h3>战斗公式与参数</h3>
          <div class="combat-formula-scroll"></div>
          <div class="combat-dialog-actions">
            <button type="button" data-action="reset-formula">恢复新版预设</button>
            <button type="button" data-action="cancel-formula">取消</button>
            <button type="button" class="combat-primary" data-action="apply-formula">应用到当前战斗</button>
          </div>
        </form>
      </dialog>
      <dialog class="combat-weapon-library-dialog">
        <form method="dialog">
          <div class="weapon-library-heading">
            <div><h3>武器库</h3><p>选择完整武器预设；秒伤由当前战斗公式实时计算，不能手工修改。</p></div>
            <span data-role="weapon-library-hand"></span>
          </div>
          <div class="combat-weapon-library-content"></div>
          <div class="combat-dialog-actions">
            <button type="button" data-action="cancel-weapon-library">取消</button>
            <button type="button" class="combat-primary" data-action="apply-weapon-preset">应用到主攻手</button>
          </div>
        </form>
      </dialog>
      <dialog class="combat-martial-library-dialog">
        <form method="dialog">
          <div class="weapon-library-heading martial-library-heading">
            <div><h3>招式库</h3><p>模拟器测试预设；每个招式都有唯一专属演出，应用后仍可单独调整数值。</p></div>
            <span data-role="martial-library-mode-label"></span>
          </div>
          <div class="combat-martial-library-content"></div>
          <div class="combat-dialog-actions">
            <button type="button" data-action="preview-martial-preset">在当前阵容预演</button>
            <span class="combat-dialog-spacer"></span>
            <button type="button" data-action="cancel-martial-library">取消</button>
            <button type="button" class="combat-primary" data-action="apply-martial-preset">添加到单位</button>
          </div>
        </form>
      </dialog>
      <dialog class="combat-prompt-dialog">
        <form method="dialog">
          <h3 data-role="prompt-title">确认操作</h3>
          <p data-role="prompt-message"></p>
          <label class="combat-field" data-role="prompt-field"><span>名称</span><input type="text" data-control="prompt-input" maxlength="80"></label>
          <div class="combat-dialog-actions">
            <button type="button" data-action="cancel-prompt">取消</button>
            <button type="button" class="combat-primary" data-action="confirm-prompt">确定</button>
          </div>
        </form>
      </dialog>
      <div class="combat-toast" role="status" aria-live="polite"></div>`;
    applyLayoutWidths();
  }

  function applyLayoutWidths(recenter = false) {
    const layout = root.querySelector('.combat-layout');
    if (!layout) return;
    layout.style.setProperty('--combat-left-width', `${Math.round(state.layoutLeftWidth)}px`);
    layout.style.setProperty('--combat-right-width', `${Math.round(state.layoutRightWidth)}px`);
    if (state.engine) {
      sizeBattlefieldStage(recenter);
      window.requestAnimationFrame(() => {
        syncEffectSurfaceGeometry();
        state.effectRuntime?.resize(readBattlefieldGeometry());
        state.martialRuntime?.resize(readBattlefieldGeometry());
      });
    }
  }

  function startColumnResize(event, handle) {
    if (event.button !== 0) return;
    const layout = root.querySelector('.combat-layout');
    const leftPanel = root.querySelector('.combat-side-panel');
    const rightPanel = root.querySelector('.combat-inspector-panel');
    if (!layout || !leftPanel || !rightPanel) return;
    const handleWidth = [...root.querySelectorAll('.combat-column-resizer')]
      .reduce((sum, item) => sum + item.getBoundingClientRect().width, 0);
    state.columnResize = {
      side: handle.dataset.columnResizer,
      pointerId: event.pointerId,
      startX: event.clientX,
      totalWidth: layout.getBoundingClientRect().width,
      handleWidth,
      startLeft: leftPanel.getBoundingClientRect().width,
      startRight: rightPanel.getBoundingClientRect().width
    };
    handle.setPointerCapture?.(event.pointerId);
    root.classList.add('combat-resizing-columns');
    event.preventDefault();
  }

  function moveColumnResize(event) {
    const resize = state.columnResize;
    if (!resize || event.pointerId !== resize.pointerId) return;
    const delta = event.clientX - resize.startX;
    const minLeft = 240;
    const minRight = 280;
    const minCenter = resize.totalWidth >= 980 ? 420 : 320;
    if (resize.side === 'left') {
      const maxLeft = Math.max(minLeft, resize.totalWidth - resize.handleWidth - minCenter - resize.startRight);
      state.layoutLeftWidth = clamp(resize.startLeft + delta, minLeft, maxLeft);
    } else {
      const maxRight = Math.max(minRight, resize.totalWidth - resize.handleWidth - minCenter - resize.startLeft);
      state.layoutRightWidth = clamp(resize.startRight - delta, minRight, maxRight);
    }
    applyLayoutWidths(false);
    event.preventDefault();
  }

  function endColumnResize(event) {
    const resize = state.columnResize;
    if (!resize || (event.pointerId !== undefined && event.pointerId !== resize.pointerId)) return;
    state.columnResize = null;
    root.classList.remove('combat-resizing-columns');
    sizeBattlefieldStage(true);
  }

  function renderToolbar() {
    const select = root.querySelector('[data-control="scenario"]');
    select.innerHTML = state.planning.scenarios.map(scenario => `<option value="${escapeHtml(scenario.id)}"${scenario.id === state.planning.activeScenarioId ? ' selected' : ''}>${escapeHtml(scenario.name)}</option>`).join('');
    const seedInput = root.querySelector('[data-control="seed"]');
    const speedInput = root.querySelector('[data-control="speed"]');
    if (document.activeElement !== seedInput) seedInput.value = state.engine.seed;
    if (document.activeElement !== speedInput) speedInput.value = String(state.speed);
    const effectSelect = root.querySelector('[data-control="effect-mode"]');
    if (effectSelect) {
      const manifests = CombatEffects.listCombatEffects();
      const signature = manifests.map(item => item.id).join('|');
      if (effectSelect.dataset.effectSignature !== signature) {
        effectSelect.innerHTML = manifests.map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.label)}</option>`).join('');
        effectSelect.dataset.effectSignature = signature;
      }
      effectSelect.value = state.effectRuntime?.activeId || state.effectMode;
      const description = root.querySelector('[data-role="effect-description"]');
      if (description) {
        const active = manifests.find(item => item.id === effectSelect.value);
        description.textContent = active?.description || '';
        description.title = active?.description || '';
      }
    }
    root.querySelector('.combat-formula-source').textContent = `${PROFILE_LABELS[state.engine.formula.profile]} · 老案命中/会心/招架曲线 · 新案九宫格结算 · ${getStore() ? '主存档已连接' : '临时存档'}`;
    const status = root.querySelector('.combat-status');
    status.className = `combat-status ${state.engine.status}`;
    status.textContent = state.engine.status === 'finished'
      ? `${STATUS_LABELS.finished} · ${state.engine.winner === 'ally' ? '我方胜' : state.engine.winner === 'enemy' ? '敌方胜' : '平局'}`
      : STATUS_LABELS[state.engine.status];
    const run = root.querySelector('[data-action="toggle-run"]');
    run.textContent = state.engine.status === 'running' ? '暂停' : state.engine.status === 'paused' ? '继续' : state.engine.status === 'finished' ? '重开' : '开始';
    const zoomValue = root.querySelector('[data-role="battlefield-zoom"]');
    if (zoomValue) zoomValue.textContent = `${Math.round(state.battlefieldZoom * 100)}%`;
    const zoomOut = root.querySelector('[data-action="zoom-out"]');
    const zoomIn = root.querySelector('[data-action="zoom-in"]');
    if (zoomOut) zoomOut.disabled = state.battlefieldZoom <= BATTLEFIELD_ZOOM_MIN + 1e-9;
    if (zoomIn) zoomIn.disabled = state.battlefieldZoom >= BATTLEFIELD_ZOOM_MAX - 1e-9;
  }

  function renderScoreboard() {
    const summary = state.engine.getSummary();
    const teamScore = (team, enemy = false) => {
      const value = summary[team];
      const members = summary.units.filter(unit => unit.team === team);
      const damageTaken = members.reduce((sum, unit) => sum + Math.max(0, number(unit.damageTaken)), 0);
      return `<div class="combat-team-score${enemy ? ' enemy' : ''}">
        <strong>${TEAM_LABELS[team]}</strong>
        <small>总伤害 ${round(value.damage, 0)} · 承伤 ${round(damageTaken, 0)}</small>
      </div>`;
    };
    root.querySelector('.combat-scoreboard').innerHTML = `${teamScore('ally')}<div class="combat-clock">${formatBattleClock(summary.duration)}</div>${teamScore('enemy', true)}`;
    root.querySelector('.combat-live-events').textContent = state.lastEventMessage;
  }

  function targetName(targetId) {
    return targetId ? state.engine.getUnit(targetId)?.config.name || '已离场' : '';
  }

  function lockedTargetId(unit) {
    return unit.config.targetPolicy === 'locked' ? unit.config.lockedTargetId : '';
  }

  function handTarget(unit, hand) {
    const runtimeKey = hand === 'off' ? 'lastOffTargetId' : 'lastMainTargetId';
    const actualTargetId = unit.runtime[runtimeKey] || '';
    const intendedTargetId = actualTargetId ? '' : lockedTargetId(unit);
    const targetId = actualTargetId || intendedTargetId;
    const mode = actualTargetId ? 'last' : intendedTargetId ? 'locked' : 'pending';
    const name = targetName(targetId);
    return {
      id: targetId,
      mode,
      label: targetId ? `→${name}` : '→待选',
      title: actualTargetId
        ? `${hand === 'off' ? '副攻手' : '主攻手'}上次实际目标：${name}`
        : intendedTargetId
          ? `锁定目标：${name}；实际出手时仍会重新检查距离与阵线`
          : `${hand === 'off' ? '副攻手' : '主攻手'}将在普攻计时完成时选择合法目标`
    };
  }

  function presentedLifeState(unit) {
    return state.martialHpPresentation.get(unit.config.id)?.lifeState || unit.runtime.state;
  }

  function unitStateText(unit) {
    const pending = state.martialHpPresentation.get(unit.config.id);
    if (pending && pending.stateText !== undefined) return pending.stateText;
    const {runtime} = unit;
    if (runtime.state === 'standing') return '';
    return `${STATUS_LABELS[runtime.state] || runtime.state}${runtime.state === 'downed' && runtime.dyingHits ? ` · 濒死${runtime.dyingHits}/3` : ''}`;
  }

  function presentedHp(unit) {
    const pending = state.martialHpPresentation.get(unit.config.id);
    return pending ? clamp(pending.hp, 0, unit.config.maxHp) : unit.runtime.hp;
  }

  function unitCard(unit) {
    const {config, runtime} = unit;
    const visibleHp = presentedHp(unit);
    const lifeState = presentedLifeState(unit);
    const hpRatio = clamp(visibleHp / config.maxHp, 0, 1);
    const mpRatio = config.maxMp ? clamp(runtime.mp / config.maxMp, 0, 1) : 0;
    const stateText = unitStateText(unit);
    const attackTimer = (hand, label, progress) => {
      const ratio = clamp(progress, 0, 1);
      const percent = Math.round(ratio * 100);
      const target = handTarget(unit, hand);
      return `<span class="combat-attack-timer ${hand}" title="${label}普攻进度 ${percent}%">
        <span class="combat-attack-label">${label}</span>
        <span class="combat-meter attack ${hand}" data-attack-hand="${hand}" data-attack-progress="${percent}" role="progressbar" aria-label="${label}普攻进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" style="--meter-ratio:${ratio}"><i></i></span>
        <span class="combat-attack-target ${target.mode}" data-attack-target="${hand}" title="${escapeHtml(target.title)}">${escapeHtml(target.label)}</span>
      </span>`;
    };
    return `<button type="button" draggable="true" data-unit-id="${escapeHtml(config.id)}" class="combat-unit-card${config.team === 'enemy' ? ' enemy' : ''}${config.isSelf ? ' self' : ''} ${lifeState}${config.id === state.selectedUnitId ? ' selected' : ''}" title="左键编辑；右键打开操作菜单；可拖到本方其他阵位">
      <span class="combat-card-top"><span class="combat-card-name" data-card-name>${escapeHtml(config.name)}</span><span class="combat-card-state" data-card-state${stateText ? '' : ' hidden'}>${escapeHtml(stateText)}</span><span class="combat-card-level" data-card-level>Lv.${config.level}</span></span>
      <span class="combat-meter hp" data-meter="hp" data-hp-ratio="${hpRatio}" role="progressbar" aria-label="气血" aria-valuemin="0" aria-valuemax="${config.maxHp}" aria-valuenow="${visibleHp}" style="--hp-current-ratio:${hpRatio};--hp-trail-ratio:${hpRatio};--hp-heal-ratio:${hpRatio}"><i class="combat-hp-trail"></i><i class="combat-hp-heal"></i><i class="combat-hp-current"></i><span class="combat-hp-value" data-card-hp>${round(visibleHp, 0)}/${round(config.maxHp, 0)}</span></span>
      <span class="combat-meter mp" data-meter="mp" style="--meter-ratio:${mpRatio}"><i></i></span>
      <span class="combat-attack-timers">
        ${attackTimer('main', '主', runtime.mainProgress)}
        ${config.offHand.enabled ? attackTimer('off', '副', runtime.offProgress) : ''}
      </span>
    </button>`;
  }

  function gridForTeam(team) {
    const units = state.engine.teamUnits(team);
    // 双方前阵都必须朝向交战中线。敌方九宫格位于画面上方，因此它的
    // 视觉顺序应当从上到下显示后阵、中阵、前阵；阵位稳定 ID 与引擎中的
    // front/middle/back 纵深语义保持不变，避免影响距离、保护层和旧存档。
    const displayRows = formationDisplayRows(team);
    const displayPositions = formationDisplayPositions(team);
    const slots = displayPositions.map(position => {
      const unit = units.find(item => item.config.position === position);
      return `<div class="combat-slot${unit ? '' : ' empty'}" data-slot="${position}" data-team="${team}">
        <span class="combat-slot-label">${POSITION_LABELS[position]}</span>
        ${unit ? unitCard(unit) : `<button type="button" class="combat-add-slot" data-team="${team}" data-position="${position}" title="点击打开操作菜单">＋ 添加单位</button>`}
      </div>`;
    }).join('');
    const count = units.length;
    return `<section class="combat-team-zone">
      <div class="combat-team-heading"><strong>${TEAM_LABELS[team]}九宫格</strong><span>${count}/${team === 'ally' && !state.engine.scenario.allowAllyOverflow ? 5 : 9} 人 · 倒地占位但不保护阵线</span></div>
      <div class="combat-grid-wrap">
        <div class="combat-row-labels">${displayRows.map(row => `<span>${row === 'front' ? '前阵' : row === 'middle' ? '中阵' : '后阵'}</span>`).join('')}</div>
        <div class="combat-grid">${slots}</div>
      </div>
    </section>`;
  }

  function closeGridContextMenu() {
    root.querySelector('.combat-slot-menu')?.remove();
  }

  function openGridContextMenu(event) {
    const slot = event.target.closest?.('[data-slot]');
    if (!slot || !root.contains(slot)) return;
    event.preventDefault();
    closeGridContextMenu();

    const card = slot.querySelector('[data-unit-id]');
    const unit = card ? state.engine.getUnit(card.dataset.unitId) : null;
    if (unit) {
      state.selectedUnitId = unit.config.id;
      renderEditor();
      paintBattlefieldLive(performance.now());
    }

    const menu = document.createElement('div');
    menu.className = 'combat-slot-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', `${TEAM_LABELS[slot.dataset.team]}${POSITION_LABELS[slot.dataset.slot]}操作`);
    menu.innerHTML = unit
      ? `<button type="button" role="menuitem" data-action="context-restore-hp" data-context-unit-id="${escapeHtml(unit.config.id)}">恢复全部血量</button>
        <button type="button" role="menuitem" class="danger" data-action="context-delete-unit" data-context-unit-id="${escapeHtml(unit.config.id)}"${unit.config.isSelf ? ' disabled title="“自己”不能移除"' : ''}>移除单位</button>`
      : `<button type="button" role="menuitem" data-action="context-add-unit" data-team="${escapeHtml(slot.dataset.team)}" data-position="${escapeHtml(slot.dataset.slot)}">添加单位</button>`;
    root.appendChild(menu);
    const bounds = menu.getBoundingClientRect();
    menu.style.left = `${clamp(event.clientX, 8, window.innerWidth - bounds.width - 8)}px`;
    menu.style.top = `${clamp(event.clientY, 8, window.innerHeight - bounds.height - 8)}px`;
    menu.querySelector('button:not([disabled])')?.focus();
  }

  function renderBattlefield() {
    closeGridContextMenu();
    const battlefield = root.querySelector('.combat-battlefield');
    clearCombatFloats();
    battlefield.innerHTML = `<div class="combat-battlefield-center">
      <div class="combat-battlefield-stage" data-role="battlefield-stage" style="--battlefield-zoom:${state.battlefieldZoom}">
        <div class="combat-battlefield-content">
          ${gridForTeam('enemy')}
          <div class="combat-facing">敌方前阵 ↑　交战方向　↓ 我方前阵</div>
          ${gridForTeam('ally')}
        </div>
        <div class="combat-float-layer" data-role="combat-float-layer" aria-hidden="true"></div>
      </div>
    </div>`;
    invalidateBattlefieldGeometry();
    sizeBattlefieldStage(true);
    state.effectRuntime?.resetScene();
    paintBattlefieldLive(performance.now());
  }

  function setText(node, value) {
    if (node && node.textContent !== String(value)) node.textContent = String(value);
  }

  function setMeter(node, ratio) {
    if (!node) return;
    const value = String(clamp(ratio, 0, 1));
    if (node.style.getPropertyValue('--meter-ratio') !== value) node.style.setProperty('--meter-ratio', value);
  }

  function setHpMeter(node, hp, maxHp) {
    if (!node) return;
    const nextRatio = clamp(maxHp ? hp / maxHp : 0, 0, 1);
    const ratio = String(nextRatio);
    const previousRatio = number(node.dataset.hpRatio, nextRatio);
    if (Math.abs(nextRatio - previousRatio) > 1e-9) {
      const isHealing = nextRatio > previousRatio + 1e-9;
      node.dataset.hpRatio = ratio;
      if (isHealing) {
        node.classList.remove('hp-trail-moving');
        node.classList.add('hp-trail-snap');
        node.classList.add('hp-healing');
        const revision = number(node.dataset.hpTrailSnapRevision) + 1;
        node.dataset.hpTrailSnapRevision = String(revision);
        window.requestAnimationFrame(() => {
          if (node.isConnected && node.dataset.hpTrailSnapRevision === String(revision)) {
            node.classList.remove('hp-trail-snap');
          }
        });
      } else {
        node.classList.remove('hp-trail-snap');
        node.classList.remove('hp-healing', 'hp-heal-moving');
      }
      node.style.setProperty('--hp-heal-ratio', ratio);
      node.style.setProperty('--hp-current-ratio', ratio);
      node.style.setProperty('--hp-trail-ratio', ratio);
    }
    const hpValue = String(hp);
    const maxValue = String(maxHp);
    if (node.getAttribute('aria-valuenow') !== hpValue) node.setAttribute('aria-valuenow', hpValue);
    if (node.getAttribute('aria-valuemax') !== maxValue) node.setAttribute('aria-valuemax', maxValue);
  }

  function invalidateBattlefieldGeometry() {
    state.battlefieldGeometryVersion += 1;
    state.battlefieldGeometry = null;
  }

  function readBattlefieldGeometry() {
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!stage) return null;
    const cached = state.battlefieldGeometry;
    if (cached?.version === state.battlefieldGeometryVersion && cached.stage === stage) return cached;
    const zoom = state.battlefieldZoom || 1;
    const stageRect = stage.getBoundingClientRect();
    const cards = new Map();
    root.querySelectorAll('.combat-unit-card').forEach(card => {
      const rect = card.getBoundingClientRect();
      cards.set(card.dataset.unitId, {
        x: (rect.left + rect.width / 2 - stageRect.left) / zoom,
        y: (rect.top + rect.height / 2 - stageRect.top) / zoom,
        radius: Math.max(8, Math.min(rect.width, rect.height) / zoom * 0.43)
      });
    });
    state.battlefieldGeometry = {
      version: state.battlefieldGeometryVersion,
      stage,
      width: stageRect.width / zoom,
      height: stageRect.height / zoom,
      cards
    };
    return state.battlefieldGeometry;
  }

  function paintHand(unit, card, hand) {
    const progress = hand === 'off' ? unit.runtime.offProgress : unit.runtime.mainProgress;
    const meter = card.querySelector(`[data-attack-hand="${hand}"]`);
    if (!meter) return;
    const ratio = clamp(progress, 0, 1);
    const percent = Math.round(ratio * 100);
    setMeter(meter, ratio);
    if (meter.dataset.attackProgress !== String(percent)) meter.dataset.attackProgress = String(percent);
    if (meter.getAttribute('aria-valuenow') !== String(percent)) meter.setAttribute('aria-valuenow', String(percent));
    const target = handTarget(unit, hand);
    const targetNode = card.querySelector(`[data-attack-target="${hand}"]`);
    if (targetNode) {
      setText(targetNode, target.label);
      targetNode.className = `combat-attack-target ${target.mode}`;
      targetNode.title = target.title;
    }
  }

  function presentNoTargetEvent(event) {
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === event.actorId);
    const meter = card?.querySelector(`[data-attack-hand="${event.hand}"]`);
    if (!meter) return;
    const revision = number(meter.dataset.noTargetRevision) + 1;
    meter.dataset.noTargetRevision = String(revision);
    meter.classList.remove('no-target');
    window.requestAnimationFrame(() => {
      if (!meter.isConnected || meter.dataset.noTargetRevision !== String(revision)) return;
      meter.classList.add('no-target');
      window.setTimeout(() => {
        if (meter.isConnected && meter.dataset.noTargetRevision === String(revision)) {
          meter.classList.remove('no-target');
        }
      }, 520);
    });
  }

  function paintUnitCard(unit, card) {
    setText(card.querySelector('[data-card-name]'), unit.config.name);
    setText(card.querySelector('[data-card-level]'), `Lv.${unit.config.level}`);
    const stateNode = card.querySelector('[data-card-state]');
    const stateText = unitStateText(unit);
    setText(stateNode, stateText);
    if (stateNode) stateNode.hidden = !stateText;
    const visibleHp = presentedHp(unit);
    const lifeState = presentedLifeState(unit);
    setText(card.querySelector('[data-card-hp]'), `${round(visibleHp, 0)}/${round(unit.config.maxHp, 0)}`);
    setHpMeter(card.querySelector('[data-meter="hp"]'), visibleHp, unit.config.maxHp);
    setMeter(card.querySelector('[data-meter="mp"]'), unit.config.maxMp ? unit.runtime.mp / unit.config.maxMp : 0);
    ['standing', 'downed', 'dead', 'escaped'].forEach(value => card.classList.toggle(value, lifeState === value));
    card.classList.toggle('selected', unit.config.id === state.selectedUnitId);
    card.classList.toggle('self', unit.config.isSelf);
    paintHand(unit, card, 'main');
    if (unit.config.offHand.enabled) paintHand(unit, card, 'off');
  }

  function centerBattlefield() {
    const viewport = root.querySelector('.combat-battlefield');
    if (!viewport || !viewport.clientWidth || !viewport.clientHeight) return;
    viewport.scrollLeft = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) / 2);
    viewport.scrollTop = Math.max(0, (viewport.scrollHeight - viewport.clientHeight) / 2);
  }

  function sizeBattlefieldStage(recenter = false) {
    const viewport = root.querySelector('.combat-battlefield');
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!viewport || !stage || !viewport.clientWidth) return;
    const width = `${Math.max(390, viewport.clientWidth - 28)}px`;
    const zoom = String(state.battlefieldZoom);
    const changed = stage.style.width !== width || stage.style.getPropertyValue('--battlefield-zoom') !== zoom;
    if (stage.style.width !== width) stage.style.width = width;
    if (stage.style.getPropertyValue('--battlefield-zoom') !== zoom) stage.style.setProperty('--battlefield-zoom', zoom);
    if (changed) invalidateBattlefieldGeometry();
    if (recenter) window.requestAnimationFrame(centerBattlefield);
  }

  function changeBattlefieldZoom(direction) {
    const next = clamp(
      Math.round((state.battlefieldZoom + direction * BATTLEFIELD_ZOOM_STEP) * 10) / 10,
      BATTLEFIELD_ZOOM_MIN,
      BATTLEFIELD_ZOOM_MAX
    );
    if (Math.abs(next - state.battlefieldZoom) < 1e-9) return;
    state.battlefieldZoom = next;
    renderToolbar();
    sizeBattlefieldStage(true);
    window.requestAnimationFrame(() => {
      syncEffectSurfaceGeometry();
      state.effectRuntime?.resize(readBattlefieldGeometry());
      state.martialRuntime?.resize(readBattlefieldGeometry());
    });
  }

  function traceHand(source) {
    if (source === 'basic_off') return 'off';
    if (source === 'basic_main') return 'main';
    return 'skill';
  }

  function traceWeaponType(actor, hand) {
    const candidate = hand === 'off'
      ? actor?.config.offHand?.weaponType
      : actor?.config.mainHand?.weaponType;
    return WEAPON_PRESETS[candidate] ? candidate : 'fist';
  }

  function traceSourceStyle(unit) {
    if (unit?.config.isSelf) return 'self';
    return unit?.config.team === 'enemy' ? 'enemy' : 'ally';
  }

  function hashText(value) {
    let hash = 2166136261;
    for (const character of String(value)) {
      hash ^= character.codePointAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function removeCombatFloat(entry) {
    if (!entry) return;
    window.clearTimeout(entry.cleanupTimer);
    entry.node?.remove();
    const index = state.combatFloats.indexOf(entry);
    if (index >= 0) state.combatFloats.splice(index, 1);
  }

  function clearCombatFloats() {
    [...state.combatFloats].forEach(removeCombatFloat);
    state.combatFloats = [];
  }

  function clearCombatPresentation() {
    state.impactTimers.forEach(timer => window.clearTimeout(timer));
    state.impactTimers.clear();
    clearCombatFloats();
    state.effectRuntime?.resetScene();
    state.martialRuntime?.reset();
    state.pendingMartialExecutions.clear();
    state.martialHpPresentation.clear();
    state.martialFlushQueued = false;
    root.querySelectorAll('.combat-unit-card.combat-impact').forEach(card => {
      card.classList.remove('combat-impact', 'impact-self', 'impact-ally', 'impact-enemy');
    });
  }

  function scheduleCombatPresentation(callback, delay) {
    const timer = window.setTimeout(() => {
      state.impactTimers.delete(timer);
      callback();
    }, delay);
    state.impactTimers.add(timer);
    return timer;
  }

  function formatFloatValue(value) {
    return String(round(Math.max(0, number(value)), 1));
  }

  function spawnCombatFloat(targetId, kind, value, eventId) {
    const layer = root.querySelector('[data-role="combat-float-layer"]');
    const geometry = readBattlefieldGeometry();
    const targetGeometry = geometry?.cards.get(targetId);
    if (!layer || !targetGeometry) return;

    [...state.combatFloats].forEach(entry => {
      if (!entry.node?.isConnected || entry.expiresAt <= performance.now()) removeCombatFloat(entry);
    });
    const targetFloats = () => state.combatFloats.filter(entry => entry.targetId === targetId);
    while (targetFloats().length >= MAX_FLOATS_PER_TARGET) removeCombatFloat(targetFloats()[0]);
    while (state.combatFloats.length >= MAX_FLOATS_TOTAL) removeCombatFloat(state.combatFloats[0]);

    const sequence = state.combatFloatSequence += 1;
    const hash = hashText(`${eventId}|${targetId}|${kind}|${sequence}`);
    const occupied = new Set(targetFloats().map(entry => entry.slotIndex));
    const start = hash % COMBAT_FLOAT_SLOTS.length;
    let slotIndex = start;
    for (let offset = 0; offset < COMBAT_FLOAT_SLOTS.length; offset += 1) {
      const candidate = (start + offset) % COMBAT_FLOAT_SLOTS.length;
      if (!occupied.has(candidate)) {
        slotIndex = candidate;
        break;
      }
    }
    const slot = COMBAT_FLOAT_SLOTS[slotIndex];
    const jitterX = ((hash >>> 7) % 7) - 3;
    const jitterY = ((hash >>> 13) % 7) - 3;
    const driftX = ((hash >>> 19) % 11) - 5;

    const node = document.createElement('span');
    node.className = `combat-float combat-float-${kind} ${kind}`;
    node.dataset.floatKind = kind;
    node.dataset.floatTargetId = targetId;
    node.style.left = `${round(targetGeometry.x + slot.x + jitterX, 2)}px`;
    node.style.top = `${round(targetGeometry.y + slot.y + jitterY, 2)}px`;
    node.style.setProperty('--float-drift-x', `${driftX}px`);
    const motion = document.createElement('span');
    motion.className = 'combat-float-motion';
    const pop = document.createElement('span');
    pop.className = 'combat-float-pop';
    if (kind === 'crit') {
      const icon = document.createElement('i');
      icon.className = 'combat-crit-icon';
      pop.append(icon);
    }
    if (kind === 'heal') {
      const icon = document.createElement('i');
      icon.className = 'combat-heal-icon';
      pop.append(icon);
    }
    if (kind === 'shield') {
      const icon = document.createElement('i');
      icon.className = 'combat-shield-icon';
      pop.append(icon);
    }
    const label = document.createElement('span');
    label.textContent = kind === 'dodge'
      ? '闪避'
      : kind === 'absorb'
        ? `吸收 ${formatFloatValue(value)}`
        : kind === 'heal'
          ? `+${formatFloatValue(value)}`
          : kind === 'shield'
            ? `护盾 +${formatFloatValue(value)}`
          : `-${formatFloatValue(value)}`;
    pop.append(label);
    motion.append(pop);
    node.append(motion);
    layer.append(node);

    const entry = {
      node, targetId, slotIndex, createdAt: performance.now(),
      expiresAt: performance.now() + COMBAT_FLOAT_MS, cleanupTimer: 0
    };
    state.combatFloats.push(entry);
    motion.addEventListener('animationend', event => {
      if (event.target === motion && event.animationName === 'combat-float-rise') removeCombatFloat(entry);
    });
    entry.cleanupTimer = window.setTimeout(() => removeCombatFloat(entry), COMBAT_FLOAT_CLEANUP_MS);
  }

  function presentImpact(targetId, sourceStyle) {
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === targetId);
    if (!card) return;
    const revision = number(card.dataset.impactRevision) + 1;
    card.dataset.impactRevision = String(revision);
    card.classList.remove('combat-impact', 'impact-self', 'impact-ally', 'impact-enemy');
    window.requestAnimationFrame(() => {
      if (!card.isConnected || card.dataset.impactRevision !== String(revision)) return;
      card.classList.add('combat-impact', `impact-${sourceStyle}`);
      scheduleCombatPresentation(() => {
        if (card.isConnected && card.dataset.impactRevision === String(revision)) {
          card.classList.remove('combat-impact', 'impact-self', 'impact-ally', 'impact-enemy');
        }
      }, 260);
    });
  }

  function presentDamageResult(event, sourceStyle) {
    if (!event.hit?.success) {
      spawnCombatFloat(event.targetId, 'dodge', 0, event.id);
      return;
    }
    presentImpact(event.targetId, sourceStyle);
    const absorbed = Math.max(0, number(event.damage?.shieldAbsorbed));
    const hpDamage = Math.max(0, number(event.damage?.hpDamage));
    if (absorbed > 0) spawnCombatFloat(event.targetId, 'absorb', absorbed, event.id);
    if (hpDamage > 0) {
      spawnCombatFloat(event.targetId, event.crit?.success ? 'crit' : 'damage', hpDamage, event.id);
    }
  }

  function presentDamageEvent(event) {
    const actor = state.engine?.getUnit(event.actorId);
    const target = state.engine?.getUnit(event.targetId);
    const hand = traceHand(event.source);
    const sourceStyle = traceSourceStyle(actor);
    const handConfig = hand === 'off' ? actor?.config.offHand : actor?.config.mainHand;
    state.effectRuntime?.dispatch({
      ...event,
      kind: 'attack',
      hand,
      range: handConfig?.range || 0,
      weaponType: traceWeaponType(actor, hand),
      weaponName: handConfig?.name || '',
      actorName: actor?.config.name || event.actorId,
      targetName: target?.config.name || event.targetId,
      sourceStyle,
      requiresResult: true
    });
  }

  function martialSourceWeapon(rootType) {
    return WEAPON_PRESETS[rootType] ? rootType : 'fist';
  }

  function martialHpDelta(event) {
    if (event.type === 'damage' && event.hit?.success) {
      return -Math.max(0, number(event.damage?.hpDamage));
    }
    if (event.type === 'heal') return Math.max(0, number(event.effectiveAmount));
    return 0;
  }

  function readCardHp(targetId, fallback) {
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === targetId);
    const parsed = Number.parseFloat(card?.querySelector('[data-card-hp]')?.textContent?.split('/')[0] || '');
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function stageMartialHp(event) {
    const delta = martialHpDelta(event);
    if (Math.abs(delta) <= 1e-9 || !event.targetId || !event.id) return;
    const target = state.engine?.getUnit(event.targetId);
    if (!target) return;
    let entry = state.martialHpPresentation.get(event.targetId);
    if (!entry) {
      const card = [...root.querySelectorAll('.combat-unit-card')]
        .find(item => item.dataset.unitId === event.targetId);
      const lifeState = ['standing', 'downed', 'dead', 'escaped'].find(value => card?.classList.contains(value));
      entry = {
        hp: clamp(readCardHp(event.targetId, target.runtime.hp - delta), 0, target.config.maxHp),
        lifeState: lifeState || target.runtime.state,
        stateText: card?.querySelector('[data-card-state]')?.textContent,
        pending: new Map()
      };
      state.martialHpPresentation.set(event.targetId, entry);
    }
    entry.pending.set(event.id, delta);
  }

  function commitMartialHp(event) {
    const entry = state.martialHpPresentation.get(event.targetId);
    if (!entry || !entry.pending.has(event.id)) return;
    const target = state.engine?.getUnit(event.targetId);
    const delta = entry.pending.get(event.id);
    entry.pending.delete(event.id);
    if (!entry.pending.size) state.martialHpPresentation.delete(event.targetId);
    else if (target) entry.hp = clamp(entry.hp + delta, 0, target.config.maxHp);
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === event.targetId);
    if (target && card) paintUnitCard(target, card);
  }

  function queueMartialOutcome(event) {
    const actor = state.engine?.getUnit(event.actorId);
    const target = state.engine?.getUnit(event.targetId);
    const executionId = String(event.executionId || `${event.actorId}|${event.actionId}|${event.time}`);
    let execution = state.pendingMartialExecutions.get(executionId);
    if (!execution) {
      execution = {
        executionId,
        phase: 'resolve',
        kind: event.type,
        actorId: event.actorId,
        primaryTargetId: event.primaryTargetId || event.targetId,
        targetIds: [...(event.targetIds || [event.targetId])],
        actionId: event.actionId,
        actionName: event.actionName || '自定义招式',
        presetId: event.presetId || '',
        presentationId: event.presentationId || 'martial-custom',
        martialArtId: event.martialArtId || '',
        martialArtName: event.martialArtName || '自定义武学',
        martialType: event.martialType || 'routine',
        rootType: event.rootType || 'fist',
        weaponUsage: event.weaponUsage || 'main',
        weaponType: martialSourceWeapon(event.rootType),
        actorName: actor?.config.name || event.actorId,
        targetName: target?.config.name || event.targetId,
        sourceStyle: traceSourceStyle(actor),
        outcomes: []
      };
      state.pendingMartialExecutions.set(executionId, execution);
    }
    stageMartialHp(event);
    execution.outcomes.push({...event, requiresResult: true, sourceStyle: execution.sourceStyle});
    if (state.martialFlushQueued) return;
    state.martialFlushQueued = true;
    queueMicrotask(() => {
      state.martialFlushQueued = false;
      const pending = [...state.pendingMartialExecutions.values()];
      state.pendingMartialExecutions.clear();
      pending.forEach(item => {
        item.outcomes.sort((a, b) => number(a.targetIndex) - number(b.targetIndex));
        if (state.martialRuntime) state.martialRuntime.dispatch(item);
        else item.outcomes.forEach(presentCombatResult);
      });
    });
  }

  function presentMartialCast(event) {
    const actor = state.engine?.getUnit(event.actorId);
    const action = actor?.config.actions.find(item => item.id === event.actionId);
    state.martialRuntime?.dispatch({
      executionId: event.executionId,
      phase: 'cast',
      kind: action?.kind || 'damage',
      actorId: event.actorId,
      primaryTargetId: event.targetId,
      actionId: event.actionId,
      actionName: event.actionName || action?.name || '招式',
      presetId: event.presetId || action?.presetId || '',
      presentationId: event.presentationId || action?.presentationId || 'martial-custom',
      martialArtName: action?.martialArtName || '自定义武学',
      rootType: action?.rootType || 'fist',
      sourceStyle: traceSourceStyle(actor),
      castTime: event.castTime,
      outcomes: []
    });
  }

  function presentHealEvent(event) {
    const amount = Math.max(0, number(event.effectiveAmount, event.amount));
    if (amount > 0) spawnCombatFloat(event.targetId, 'heal', amount, event.id);
  }

  function presentShieldEvent(event) {
    const amount = Math.max(0, number(event.effectiveAmount, event.amount));
    if (amount > 0) spawnCombatFloat(event.targetId, 'shield', amount, event.id);
  }

  function presentCombatResult(event) {
    commitMartialHp(event);
    if (event.type === 'damage' || event.kind === 'attack') presentDamageResult(event, event.sourceStyle || traceSourceStyle(state.engine?.getUnit(event.actorId)));
    else if (event.type === 'heal' || event.kind === 'heal') presentHealEvent(event);
    else if (event.type === 'shield' || event.kind === 'shield') presentShieldEvent(event);
  }

  function clearEffectSurfaces(owner = '') {
    const selector = owner
      ? `[data-combat-effect-surface][data-effect-owner="${CSS.escape(owner)}"]`
      : '[data-combat-effect-surface]';
    root.querySelectorAll(selector).forEach(surface => surface.remove());
  }

  function syncEffectSurfaceGeometry(owner = '') {
    const geometry = readBattlefieldGeometry();
    if (!geometry) return;
    const selector = owner
      ? `svg[data-combat-effect-surface][data-effect-owner="${CSS.escape(owner)}"]`
      : 'svg[data-combat-effect-surface]';
    root.querySelectorAll(selector).forEach(surface => {
      surface.setAttribute('viewBox', `0 0 ${geometry.width} ${geometry.height}`);
      surface.dataset.geometryVersion = String(geometry.version);
    });
  }

  function createEffectSurface(specification = {}) {
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!stage) return null;
    const surfaceId = String(specification.id || `surface-${Date.now()}`);
    const existing = stage.querySelector(`[data-combat-effect-surface="${CSS.escape(surfaceId)}"]`);
    if (existing) return existing;
    const type = specification.type || 'dom';
    const surface = type === 'svg'
      ? document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      : type === 'canvas'
        ? document.createElement('canvas')
        : document.createElement('div');
    surface.dataset.combatEffectSurface = surfaceId;
    surface.dataset.effectOwner = String(specification.owner || 'basic');
    surface.setAttribute('class', specification.className || 'combat-effect-surface');
    surface.setAttribute('aria-hidden', 'true');
    if (specification.zIndex !== undefined) surface.style.zIndex = String(specification.zIndex);
    stage.append(surface);
    syncEffectSurfaceGeometry(surface.dataset.effectOwner);
    return surface;
  }

  function effectCardBounds(unitId) {
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === unitId);
    if (!card) return null;
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!stage) return null;
    const zoom = state.battlefieldZoom || 1;
    const stageRect = stage.getBoundingClientRect();
    const rect = card.getBoundingClientRect();
    return {
      x: (rect.left - stageRect.left) / zoom,
      y: (rect.top - stageRect.top) / zoom,
      width: rect.width / zoom,
      height: rect.height / zoom
    };
  }

  function runCardEffect(kind, unitId, options = {}) {
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === unitId);
    if (!card) return null;
    const className = options.className || `effect-${kind}`;
    let revisions = cardEffectRevisions.get(card);
    if (!revisions) {
      revisions = new Map();
      cardEffectRevisions.set(card, revisions);
    }
    const revision = (revisions.get(className) || 0) + 1;
    revisions.set(className, revision);
    card.classList.remove(className);
    requestAnimationFrame(() => {
      if (card.isConnected && revisions.get(className) === revision) card.classList.add(className);
    });
    const timer = options.scope?.timeout?.(() => {
      if (revisions.get(className) === revision) card.classList.remove(className);
    }, options.duration || 260);
    return {destroy() {
      if (timer?.cancel) timer.cancel();
      else if (timer) window.clearTimeout(timer);
      if (revisions.get(className) === revision) card.classList.remove(className);
    }};
  }

  function initializeEffectRuntime() {
    state.effectRuntime?.destroy();
    state.effectRuntime = CombatEffects.createRuntime({
      getAnchor: unitId => readBattlefieldGeometry()?.cards.get(unitId) || null,
      getCardBounds: effectCardBounds,
      getViewport: () => readBattlefieldGeometry(),
      getZoom: () => state.battlefieldZoom,
      getBattleTime: () => state.engine?.time || 0,
      createSurface: specification => createEffectSurface({...specification, owner: 'basic'}),
      clearEffectSurfaces: () => clearEffectSurfaces('basic'),
      invalidateScene: invalidateBattlefieldGeometry,
      cardEffect: runCardEffect,
      getWeaponShape: weaponType => ({
        fist: 'M -5 0 A 5 5 0 1 0 5 0 A 5 5 0 1 0 -5 0',
        blade: 'M -7 -4.2 Q 1 -3.4 8 0 Q 1 5.2 -7 4 Q -2 .2 -7 -4.2 Z',
        sword: 'M -8 -1.35 L 2 -1.35 L 9 0 L 2 1.35 L -8 1.35 Z',
        staff: 'M -8 -1.8 Q -9 0 -8 1.8 L 7 1.8 Q 9 0 7 -1.8 Z',
        whip: 'M -8 2.3 C -4 -5.2 0 5 4 -2 C 6 -4.8 7 -1.8 8 0',
        dart: 'M -7 0 L -1.6 -1.6 L 0 -6 L 1.6 -1.6 L 8 0 L 1.6 1.6 L 0 6 L -1.6 1.6 Z'
      })[weaponType] || null,
      scheduleResult: (callback, delay) => scheduleCombatPresentation(callback, delay),
      presentResult: presentCombatResult,
      onEffectChanged(manifest) {
        state.effectMode = manifest.id;
        if (state.initialized) renderToolbar();
      },
      reportError(error, detail) {
        console.error('战斗动效运行失败', detail, error);
        if (state.initialized) toast(`动效“${detail?.effectId || '未知'}”运行失败，已使用基础结果反馈`, true);
      }
    }, {defaultEffectId: CombatEffects.DEFAULT_EFFECT_ID});
    state.effectMode = state.effectRuntime.preferredEffectId();
    state.effectRuntime.activate(state.effectMode, {persist: false});
  }

  function initializeMartialRuntime() {
    state.martialRuntime?.destroy();
    state.martialRuntime = MartialEffects.createRuntime({
      getAnchor: unitId => readBattlefieldGeometry()?.cards.get(unitId) || null,
      getCardBounds: effectCardBounds,
      getViewport: () => readBattlefieldGeometry(),
      getZoom: () => state.battlefieldZoom,
      createSurface: specification => createEffectSurface({...specification, owner: 'martial'}),
      clearEffectSurfaces: () => clearEffectSurfaces('martial'),
      syncSurfaceGeometry: () => syncEffectSurfaceGeometry('martial'),
      cardEffect: runCardEffect,
      presentResult: presentCombatResult,
      reportError(error, detail) {
        console.error('武学演出运行失败', detail, error);
        if (state.initialized) toast(`招式演出“${detail?.presentationId || '未知'}”运行失败，已显示基础战斗结果`, true);
      }
    });
  }

  function changeEffectMode(effectId) {
    if (!CombatEffects.getCombatEffect(effectId)) return;
    state.effectRuntime.activate(effectId);
    state.effectMode = effectId;
    renderToolbar();
  }

  function paintBattlefieldLive(now = performance.now()) {
    const cards = [...root.querySelectorAll('.combat-unit-card')];
    if (cards.length !== state.engine.units.length) {
      renderBattlefield();
      return;
    }
    cards.forEach(card => {
      const unit = state.engine.getUnit(card.dataset.unitId);
      if (unit) paintUnitCard(unit, card);
    });
  }

  const WEAPON_HAND_FIELDS = [
    'weaponType', 'name', 'interval', 'range', 'breakLayers', 'power',
    'externalPower', 'internalPower', 'externalRatio', 'internalRatio',
    'area', 'targetCount', 'secondaryMultiplier', 'canCrit', 'canParry'
  ];

  function weaponPresetById(id) {
    return WEAPON_LIBRARY.find(item => item.id === id) || null;
  }

  function weaponPayload(preset, enabled = true) {
    return Object.fromEntries([
      ['enabled', enabled],
      ['presetId', preset.id],
      ...WEAPON_HAND_FIELDS.map(key => [key, preset[key]])
    ]);
  }

  function weaponPresetMatchesHand(preset, hand) {
    if (!preset || !hand) return false;
    return WEAPON_HAND_FIELDS.every(key => {
      if (typeof preset[key] === 'number') return Math.abs(number(hand[key]) - preset[key]) < 1e-9;
      return hand[key] === preset[key];
    });
  }

  function weaponLibraryMetric(preset, unit, handName) {
    const standard = estimateWeaponDps(preset, state.engine.formula);
    const equipped = estimateWeaponDps(preset, state.engine.formula, {
      attackerConfig: unit?.config,
      hand: handName === 'offHand' ? 'off' : 'main'
    });
    return {preset, standard, equipped};
  }

  function weaponLibraryItems() {
    const unit = state.engine.getUnit(state.selectedUnitId);
    const direction = state.weaponLibraryDirection === 'desc' ? -1 : 1;
    const items = WEAPON_LIBRARY
      .filter(item => state.weaponLibraryType === 'all' || item.weaponType === state.weaponLibraryType)
      .map(item => weaponLibraryMetric(item, unit, state.weaponLibraryHand));
    items.sort((a, b) => {
      if (state.weaponLibraryMode === 'dps') {
        return direction * (a.standard.dps - b.standard.dps || a.preset.range - b.preset.range || a.preset.name.localeCompare(b.preset.name, 'zh-CN'));
      }
      return direction * (a.preset.range - b.preset.range || a.standard.dps - b.standard.dps || a.preset.name.localeCompare(b.preset.name, 'zh-CN'));
    });
    return items;
  }

  function weaponLibraryCard(item, maxDps) {
    const preset = item.preset;
    const selected = preset.id === state.weaponLibrarySelectedId;
    const ratio = maxDps > 0 ? item.standard.dps / maxDps : 0;
    return `<button type="button" class="weapon-library-card${selected ? ' selected' : ''}" data-weapon-preset-id="${escapeHtml(preset.id)}" aria-pressed="${selected}">
      <span class="weapon-card-head"><strong>${escapeHtml(preset.name)}</strong><em>${escapeHtml(WEAPON_TYPE_LABELS[preset.weaponType])}</em></span>
      <span class="weapon-card-stats"><span>距离 ${preset.range}</span><span>${round(preset.interval, 2)}秒</span><span>破阵 ${preset.breakLayers}</span><b>${round(item.standard.dps, 1)} DPS</b></span>
      <span class="weapon-dps-bar" aria-hidden="true"><i style="--weapon-dps-ratio:${clamp(ratio, 0, 1)}"></i></span>
      <small>${escapeHtml(preset.description)}</small>
    </button>`;
  }

  function weaponLibraryList(items) {
    if (!items.length) return '<div class="weapon-library-empty">没有符合当前筛选条件的武器。</div>';
    const maxDps = Math.max(...WEAPON_LIBRARY.map(item => estimateWeaponDps(item, state.engine.formula).dps), 1);
    if (state.weaponLibraryMode === 'dps') {
      return `<div class="weapon-library-order-note">按标准单体非会心秒伤${state.weaponLibraryDirection === 'desc' ? '从高到低' : '从低到高'}排列</div>
        <div class="weapon-library-cards">${items.map(item => weaponLibraryCard(item, maxDps)).join('')}</div>`;
    }
    const groups = new Map();
    items.forEach(item => {
      const group = groups.get(item.preset.range) || [];
      group.push(item);
      groups.set(item.preset.range, group);
    });
    return [...groups.entries()].map(([range, group]) => {
      const groupKey = `distance:${range}`;
      const open = !state.weaponLibraryCollapsedGroups.has(groupKey);
      return `<details class="weapon-distance-group" data-weapon-library-group="${groupKey}"${open ? ' open' : ''}>
      <summary><strong>距离 ${range} · ${range === 1 ? '贴身' : range === 2 ? '近距' : range === 3 ? '中距' : range === 4 ? '长距' : '远距'}</strong><span>${group.length}把</span></summary>
      <div class="weapon-library-cards">${group.map(item => weaponLibraryCard(item, maxDps)).join('')}</div>
    </details>`;
    }).join('');
  }

  function weaponComparisonRow(label, current, next, digits = 2) {
    const before = typeof current === 'number' ? round(current, digits) : current;
    const after = typeof next === 'number' ? round(next, digits) : next;
    const changed = String(before) !== String(after);
    return `<div><span>${escapeHtml(label)}</span><b>${escapeHtml(before)}</b><i>→</i><strong class="${changed ? 'changed' : ''}">${escapeHtml(after)}</strong></div>`;
  }

  function weaponLibraryDetails(item) {
    if (!item) return '<div class="weapon-library-empty">请选择一把武器查看详细参数。</div>';
    const unit = state.engine.getUnit(state.selectedUnitId);
    const hand = unit?.config[state.weaponLibraryHand];
    const preset = item.preset;
    const currentMetric = hand ? estimateWeaponDps(hand, state.engine.formula, {
      attackerConfig: unit.config,
      hand: state.weaponLibraryHand === 'offHand' ? 'off' : 'main'
    }) : item.equipped;
    const areaLabel = AREA_LABELS[preset.area] || preset.area;
    const currentAreaLabel = AREA_LABELS[hand?.area] || hand?.area || '—';
    const comparisons = [
      weaponComparisonRow('基础间隔', hand?.interval ?? '—', preset.interval, 2),
      weaponComparisonRow('攻击距离', hand?.range ?? '—', preset.range, 0),
      weaponComparisonRow('破阵层数', hand?.breakLayers ?? '—', preset.breakLayers, 0),
      weaponComparisonRow('伤害系数', hand?.power ?? '—', preset.power, 2),
      weaponComparisonRow('外功构成', `${round(hand?.externalRatio ?? 0)}%`, `${round(preset.externalRatio)}%`),
      weaponComparisonRow('内功构成', `${round(hand?.internalRatio ?? 0)}%`, `${round(preset.internalRatio)}%`),
      weaponComparisonRow('攻击范围', currentAreaLabel, areaLabel),
      weaponComparisonRow('当前单位秒伤', currentMetric.dps, item.equipped.dps, 1)
    ].join('');
    return `<article class="weapon-library-detail">
      <header><div><span>${escapeHtml(WEAPON_TYPE_LABELS[preset.weaponType])}</span><h4>${escapeHtml(preset.name)}</h4><p>${escapeHtml(preset.description)}</p></div><em>推荐：${escapeHtml(preset.recommendedPosition)}</em></header>
      <div class="weapon-library-dps-summary">
        <div><span>标准非会心秒伤</span><strong>${round(item.standard.dps, 1)}</strong><small>固定标准攻防与目标</small></div>
        <div><span>平均单次期望</span><strong>${round(item.standard.expectedPerAttack, 1)}</strong><small>含命中与招架，不含会心</small></div>
        <div><span>每秒攻击次数</span><strong>${round(item.standard.attacksPerSecond, 2)}</strong><small>无额外攻速修正</small></div>
        <div><span>当前单位预估</span><strong>${round(item.equipped.dps, 1)}</strong><small>${state.weaponLibraryHand === 'offHand' ? '已计入当前副手倍率' : '按当前主攻手属性'}</small></div>
      </div>
      <section class="weapon-library-parameters">
        <h5>完整武器参数</h5>
        <dl>
          <div><dt>基础间隔</dt><dd>${round(preset.interval, 2)}秒</dd></div><div><dt>攻击距离</dt><dd>${preset.range}</dd></div>
          <div><dt>破阵层数</dt><dd>${preset.breakLayers}</dd></div><div><dt>伤害系数</dt><dd>${round(preset.power, 2)}</dd></div>
          <div><dt>额外外攻</dt><dd>${round(preset.externalPower)}</dd></div><div><dt>额外内攻</dt><dd>${round(preset.internalPower)}</dd></div>
          <div><dt>外功构成</dt><dd>${round(preset.externalRatio)}%</dd></div><div><dt>内功构成</dt><dd>${round(preset.internalRatio)}%</dd></div>
          <div><dt>攻击范围</dt><dd>${escapeHtml(areaLabel)}</dd></div><div><dt>最多目标</dt><dd>${preset.targetCount}</dd></div>
          <div><dt>次目标倍率</dt><dd>${percent(preset.secondaryMultiplier)}</dd></div><div><dt>会心 / 招架</dt><dd>${preset.canCrit ? '可会心' : '不可会心'} / ${preset.canParry ? '可招架' : '不可招架'}</dd></div>
        </dl>
      </section>
      <section class="weapon-library-comparison"><h5>当前武器 → 选择武器</h5>${comparisons}</section>
      <p class="weapon-library-formula-note">排序口径：标准同级单位、标准防御目标、距离合法、单体主目标、零护盾、零阵线保护；计算命中、招架期望与平均浮动，明确不计算会心。范围总伤害不参与排名。</p>
    </article>`;
  }

  function renderWeaponLibraryDialog() {
    const dialog = root.querySelector('.combat-weapon-library-dialog');
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!dialog || !unit) return;
    const items = weaponLibraryItems();
    if (!items.some(item => item.preset.id === state.weaponLibrarySelectedId)) {
      state.weaponLibrarySelectedId = items[0]?.preset.id || '';
    }
    const selected = items.find(item => item.preset.id === state.weaponLibrarySelectedId) || null;
    dialog.querySelector('[data-role="weapon-library-hand"]').textContent = state.weaponLibraryHand === 'offHand' ? '正在选择：副攻手' : '正在选择：主攻手';
    dialog.querySelector('[data-action="apply-weapon-preset"]').textContent = state.weaponLibraryHand === 'offHand' ? '应用到副攻手' : '应用到主攻手';
    dialog.querySelector('[data-action="apply-weapon-preset"]').disabled = !selected;
    dialog.querySelector('.combat-weapon-library-content').innerHTML = `<div class="weapon-library-layout">
      <div class="weapon-library-browser">
        <div class="weapon-library-controls">
          <label><span>兵器类型</span><select data-control="weapon-library-type">${optionList(['all', ...Object.keys(WEAPON_PRESETS)], state.weaponLibraryType, {all: '全部', ...WEAPON_TYPE_LABELS})}</select></label>
          <fieldset><legend>分类方式</legend><button type="button" data-weapon-library-mode="distance" class="${state.weaponLibraryMode === 'distance' ? 'active' : ''}" aria-pressed="${state.weaponLibraryMode === 'distance'}">按距离</button><button type="button" data-weapon-library-mode="dps" class="${state.weaponLibraryMode === 'dps' ? 'active' : ''}" aria-pressed="${state.weaponLibraryMode === 'dps'}">按秒伤</button></fieldset>
          <fieldset class="weapon-library-direction-buttons"><legend>排列</legend><button type="button" data-weapon-library-direction="asc" class="${state.weaponLibraryDirection === 'asc' ? 'active' : ''}" aria-label="升序" title="升序" aria-pressed="${state.weaponLibraryDirection === 'asc'}">▲</button><button type="button" data-weapon-library-direction="desc" class="${state.weaponLibraryDirection === 'desc' ? 'active' : ''}" aria-label="降序" title="降序" aria-pressed="${state.weaponLibraryDirection === 'desc'}">▼</button></fieldset>
        </div>
        <div class="weapon-library-list">${weaponLibraryList(items)}</div>
      </div>
      <div class="weapon-library-detail-pane">${weaponLibraryDetails(selected)}</div>
    </div>`;
  }

  function openWeaponLibrary(handName) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    state.weaponLibraryHand = handName === 'offHand' ? 'offHand' : 'mainHand';
    const currentPreset = weaponPresetById(unit.config[state.weaponLibraryHand].presetId);
    state.weaponLibrarySelectedId = currentPreset?.id
      || WEAPON_LIBRARY.find(item => item.weaponType === unit.config[state.weaponLibraryHand].weaponType)?.id
      || WEAPON_LIBRARY[0]?.id || '';
    renderWeaponLibraryDialog();
    root.querySelector('.combat-weapon-library-dialog').showModal();
  }

  function applyWeaponPreset() {
    const unit = state.engine.getUnit(state.selectedUnitId);
    const preset = weaponPresetById(state.weaponLibrarySelectedId);
    if (!unit || !preset) return;
    const current = unit.config[state.weaponLibraryHand];
    try {
      state.engine.updateUnit(unit.config.id, {[state.weaponLibraryHand]: weaponPayload(preset, current.enabled)});
      updateScenarioFromEngine();
      root.querySelector('.combat-weapon-library-dialog').close();
      render();
      toast(`${preset.name}已应用到${state.weaponLibraryHand === 'offHand' ? '副攻手' : '主攻手'}`);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function martialPresetById(id) {
    return MARTIAL_LIBRARY.find(item => item.id === id) || null;
  }

  function martialRoleKey(preset) {
    if (preset.kind === 'heal' && preset.rescue) return 'rescue';
    if (preset.kind === 'heal') return preset.area === 'single' ? 'single-heal' : 'group-heal';
    if (preset.kind === 'shield') return preset.area === 'single' ? 'single-shield' : 'group-shield';
    return preset.area === 'single' ? 'single-damage' : 'group-damage';
  }

  const MARTIAL_ROLE_LABELS = {
    'single-damage': '单体伤害', 'group-damage': '群体伤害',
    'single-heal': '单体治疗', 'group-heal': '群体治疗',
    rescue: '倒地救治', 'single-shield': '单体护盾', 'group-shield': '群体护盾'
  };
  const MARTIAL_ROLE_ORDER = Object.keys(MARTIAL_ROLE_LABELS);

  function martialLibraryItems() {
    const direction = state.martialLibraryDirection === 'desc' ? -1 : 1;
    const items = MARTIAL_LIBRARY.filter(item => state.martialLibraryKind === 'all' || item.kind === state.martialLibraryKind);
    items.sort((a, b) => {
      const key = state.martialLibrarySort;
      const valueA = key === 'mpCost' ? a.mpCost : key === 'power' ? a.power : a.cooldown;
      const valueB = key === 'mpCost' ? b.mpCost : key === 'power' ? b.power : b.cooldown;
      return direction * (valueA - valueB) || a.name.localeCompare(b.name, 'zh-CN');
    });
    return items;
  }

  function martialLibraryCard(preset) {
    const selected = preset.id === state.martialLibrarySelectedId;
    const typeLabel = MARTIAL_TYPE_LABELS[preset.martialType] || preset.martialType;
    const roleLabel = MARTIAL_ROLE_LABELS[martialRoleKey(preset)];
    return `<button type="button" class="weapon-library-card martial-library-card${selected ? ' selected' : ''}" data-martial-preset-id="${escapeHtml(preset.id)}" aria-pressed="${selected}">
      <span class="weapon-card-head"><strong>${escapeHtml(preset.name)}</strong><em>${escapeHtml(typeLabel)}</em></span>
      <span class="martial-card-school">${escapeHtml(preset.martialArtName)} · ${escapeHtml(MARTIAL_ROOT_LABELS[preset.rootType] || preset.rootType)}</span>
      <span class="weapon-card-stats"><span>${escapeHtml(roleLabel)}</span><span>${preset.releaseType === 'cast' ? `读条 ${round(preset.castTime, 2)}秒` : '即时'}</span><span>冷却 ${round(preset.cooldown, 1)}秒</span><b>${round(preset.mpCost)} 内力</b></span>
      <small>${escapeHtml(preset.description)}</small>
    </button>`;
  }

  function martialLibraryList(items) {
    if (!items.length) return '<div class="weapon-library-empty">没有符合当前筛选条件的招式。</div>';
    const groups = new Map();
    items.forEach(preset => {
      const key = state.martialLibraryMode === 'root' ? preset.rootType : martialRoleKey(preset);
      const group = groups.get(key) || [];
      group.push(preset);
      groups.set(key, group);
    });
    const orderedKeys = state.martialLibraryMode === 'root'
      ? Object.keys(MARTIAL_ROOT_LABELS).filter(key => groups.has(key))
      : MARTIAL_ROLE_ORDER.filter(key => groups.has(key));
    return orderedKeys.map(key => {
      const group = groups.get(key);
      const groupKey = `${state.martialLibraryMode}:${key}`;
      const open = !state.martialLibraryCollapsedGroups.has(groupKey);
      const label = state.martialLibraryMode === 'root' ? MARTIAL_ROOT_LABELS[key] : MARTIAL_ROLE_LABELS[key];
      return `<details class="weapon-distance-group martial-library-group" data-martial-library-group="${escapeHtml(groupKey)}"${open ? ' open' : ''}>
        <summary><strong>${escapeHtml(label)}</strong><span>${group.length}招</span></summary>
        <div class="weapon-library-cards">${group.map(martialLibraryCard).join('')}</div>
      </details>`;
    }).join('');
  }

  function martialParameter(label, value) {
    return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`;
  }

  function martialLibraryDetails(preset) {
    if (!preset) return '<div class="weapon-library-empty">请选择一个招式查看详细参数与专属演出。</div>';
    const current = state.martialLibraryActionIndex >= 0
      ? state.engine.getUnit(state.selectedUnitId)?.config.actions[state.martialLibraryActionIndex]
      : null;
    const roleLabel = MARTIAL_ROLE_LABELS[martialRoleKey(preset)];
    const sourceState = current
      ? current.presetId === preset.id
        ? (martialPresetMatchesAction(preset, current) ? '当前招式正使用这一预设' : '当前招式源自这一预设，但数值已经调整')
        : `将替换“${current.name}”的完整配置`
      : '将作为新的独立招式添加到单位';
    const parameters = [
      ['战斗作用', roleLabel], ['释放方式', preset.releaseType === 'cast' ? `读条 ${round(preset.castTime, 2)}秒` : '即时'],
      ['优先级', preset.priority], ['独立冷却', `${round(preset.cooldown, 2)}秒`],
      ['收招时间', `${round(preset.recovery, 2)}秒`], ['内力消耗', round(preset.mpCost)],
      ['效果系数', round(preset.power, 2)], ['固定值', round(preset.fixedValue, 1)],
      ['目标上限比例', percent(preset.percentMax)], ['最短 / 最远距离', preset.ignoreDistance ? '忽略距离' : `${preset.minRange} / ${preset.maxRange}`],
      ['破阵层数', preset.breakLayers], ['作用范围', AREA_LABELS[preset.area] || preset.area],
      ['最多目标', preset.targetCount], ['次目标倍率', percent(preset.secondaryMultiplier)],
      ['外功 / 内功构成', `${round(preset.externalRatio)}% / ${round(preset.internalRatio)}%`],
      ['会心 / 招架', `${preset.canCrit ? '可会心' : '不可会心'} / ${preset.canParry ? '可招架' : '不可招架'}`]
    ].map(([label, value]) => martialParameter(label, value)).join('');
    return `<article class="weapon-library-detail martial-library-detail">
      <header><div><span>${escapeHtml(MARTIAL_TYPE_LABELS[preset.martialType])} · ${escapeHtml(MARTIAL_ROOT_LABELS[preset.rootType])}</span><h4>${escapeHtml(preset.name)}</h4><p>${escapeHtml(preset.description)}</p></div><em>推荐：${escapeHtml(preset.recommendedPosition)}</em></header>
      <section class="martial-presentation-preview"><div><span>所属武学</span><strong>${escapeHtml(preset.martialArtName)}</strong></div><div><span>专属演出</span><strong>${escapeHtml(preset.presentationNote)}</strong></div></section>
      <div class="martial-role-tags">${preset.roleTags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
      <section class="weapon-library-parameters"><h5>完整招式参数</h5><dl>${parameters}</dl></section>
      <p class="weapon-library-formula-note">${escapeHtml(sourceState)}。预设是只读模板；应用后复制完整快照，后续修改不会反向影响招式库，也不会随招式库更新而自动变化。</p>
    </article>`;
  }

  function renderMartialLibraryDialog() {
    const dialog = root.querySelector('.combat-martial-library-dialog');
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!dialog || !unit) return;
    const items = martialLibraryItems();
    if (!items.some(item => item.id === state.martialLibrarySelectedId)) state.martialLibrarySelectedId = items[0]?.id || '';
    const selected = items.find(item => item.id === state.martialLibrarySelectedId) || null;
    const replacing = state.martialLibraryActionIndex >= 0 && unit.config.actions[state.martialLibraryActionIndex];
    dialog.querySelector('[data-role="martial-library-mode-label"]').textContent = replacing ? `正在替换：${replacing.name}` : `正在添加到：${unit.config.name}`;
    dialog.querySelector('[data-action="apply-martial-preset"]').textContent = replacing ? '替换当前招式' : '添加到单位';
    dialog.querySelector('[data-action="apply-martial-preset"]').disabled = !selected;
    dialog.querySelector('[data-action="preview-martial-preset"]').disabled = !selected;
    dialog.querySelector('.combat-martial-library-content').innerHTML = `<div class="weapon-library-layout martial-library-layout">
      <div class="weapon-library-browser">
        <div class="weapon-library-controls martial-library-controls">
          <label><span>作用类型</span><select data-control="martial-library-kind">${optionList(['all', 'damage', 'heal', 'shield'], state.martialLibraryKind, {all: '全部', damage: '伤害', heal: '治疗 / 救治', shield: '护盾'})}</select></label>
          <fieldset><legend>分类方式</legend><button type="button" data-martial-library-mode="role" class="${state.martialLibraryMode === 'role' ? 'active' : ''}" aria-pressed="${state.martialLibraryMode === 'role'}">按作用</button><button type="button" data-martial-library-mode="root" class="${state.martialLibraryMode === 'root' ? 'active' : ''}" aria-pressed="${state.martialLibraryMode === 'root'}">按体系</button></fieldset>
          <label><span>排序指标</span><select data-control="martial-library-sort">${optionList(['cooldown', 'mpCost', 'power'], state.martialLibrarySort, {cooldown: '冷却时间', mpCost: '内力消耗', power: '效果系数'})}</select></label>
          <fieldset class="weapon-library-direction-buttons"><legend>排列</legend><button type="button" data-martial-library-direction="asc" class="${state.martialLibraryDirection === 'asc' ? 'active' : ''}" aria-label="升序" title="升序" aria-pressed="${state.martialLibraryDirection === 'asc'}">▲</button><button type="button" data-martial-library-direction="desc" class="${state.martialLibraryDirection === 'desc' ? 'active' : ''}" aria-label="降序" title="降序" aria-pressed="${state.martialLibraryDirection === 'desc'}">▼</button></fieldset>
        </div>
        <div class="weapon-library-list martial-library-list">${martialLibraryList(items)}</div>
      </div>
      <div class="weapon-library-detail-pane">${martialLibraryDetails(selected)}</div>
    </div>`;
  }

  function openMartialLibrary(actionIndex = -1) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    state.martialLibraryActionIndex = Number.isInteger(actionIndex) ? actionIndex : -1;
    const current = actionIndex >= 0 ? unit.config.actions[actionIndex] : null;
    state.martialLibrarySelectedId = martialPresetById(current?.presetId)?.id || state.martialLibrarySelectedId || MARTIAL_LIBRARY[0]?.id || '';
    renderMartialLibraryDialog();
    root.querySelector('.combat-martial-library-dialog').showModal();
  }

  function applyMartialPreset() {
    const unit = state.engine.getUnit(state.selectedUnitId);
    const preset = martialPresetById(state.martialLibrarySelectedId);
    if (!unit || !preset) return;
    const actions = clone(unit.config.actions);
    const current = state.martialLibraryActionIndex >= 0 ? actions[state.martialLibraryActionIndex] : null;
    const action = actionFromMartialPreset(preset, current?.id || makeId('action'));
    if (current) {
      action.enabled = current.enabled;
      action.auto = current.auto;
      actions[state.martialLibraryActionIndex] = action;
    } else actions.push(action);
    try {
      state.engine.updateUnit(unit.config.id, {actions});
      updateScenarioFromEngine();
      root.querySelector('.combat-martial-library-dialog').close();
      render();
      toast(`${preset.name}已${current ? '替换当前招式' : '添加到单位'}`);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function previewMartialPreset() {
    const actor = state.engine.getUnit(state.selectedUnitId);
    const preset = martialPresetById(state.martialLibrarySelectedId);
    if (!actor || !preset) return;
    const action = actionFromMartialPreset(preset, `preview-${preset.id}`);
    const friendly = action.kind !== 'damage';
    const team = friendly ? actor.config.team : (actor.config.team === 'ally' ? 'enemy' : 'ally');
    let primary = state.engine.selectTarget(actor, action);
    if (!primary) primary = state.engine.activeUnits(team)[0] || null;
    if (!primary) return toast('当前阵容没有可用于预演的目标', true);
    let targets = state.engine.areaTargets(actor, primary, action, `preview|${preset.id}`);
    if (!targets.length) targets = [primary];
    const executionId = `preview|${preset.id}|${performance.now()}`;
    const outcomes = targets.slice(0, action.targetCount).map((target, index) => ({
      id: `${executionId}|${index}`,
      type: action.kind,
      actorId: actor.config.id,
      targetId: target.config.id,
      actionId: action.id,
      actionName: action.name,
      executionId,
      targetIndex: index,
      targetCount: targets.length,
      isPrimary: target.config.id === primary.config.id,
      hit: {success: true}, crit: {success: false}, parry: {success: false},
      damage: {hpDamage: 0, shieldAbsorbed: 0}, amount: 0, effectiveAmount: 0,
      preview: true, requiresResult: false
    }));
    root.querySelector('.combat-martial-library-dialog').close();
    state.martialRuntime?.dispatch({
      executionId, preview: true, phase: 'resolve', kind: action.kind,
      actorId: actor.config.id, primaryTargetId: primary.config.id,
      actionId: action.id, actionName: action.name,
      presetId: preset.id, presentationId: preset.presentationId,
      martialArtId: preset.martialArtId, martialArtName: preset.martialArtName,
      martialType: preset.martialType, rootType: preset.rootType,
      sourceStyle: traceSourceStyle(actor), outcomes
    });
    toast(`正在预演：${preset.name}（仅播放画面，不改变战斗数据）`);
  }

  function addCustomAction() {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const actions = clone(unit.config.actions);
    actions.push({...clone(DEFAULT_ACTION), id: makeId('action'), name: `新招式${actions.length + 1}`});
    state.engine.updateUnit(unit.config.id, {actions});
    updateScenarioFromEngine();
    render();
  }

  function handEditor(unit, handName) {
    const hand = unit.config[handName];
    const prefix = handName === 'mainHand' ? '主攻手' : '副攻手';
    const preset = weaponPresetById(hand.presetId);
    const presetState = preset ? (weaponPresetMatchesHand(preset, hand) ? '武器库预设' : '武器库预设 · 已调整') : '自定义武器';
    const dps = estimateWeaponDps(hand, state.engine.formula, {attackerConfig: unit.config, hand: handName === 'offHand' ? 'off' : 'main'}).dps;
    return `<details data-editor-section="${handName === 'mainHand' ? 'main-hand' : 'off-hand'}">
      <summary class="combat-hand-summary"><span>${prefix} · ${escapeHtml(hand.name)}</span>${handName === 'offHand' ? `<span class="combat-summary-switch"><span>启用</span><input type="checkbox" data-hand-${handName}-field="enabled" aria-label="启用副攻手" title="启用副攻手"${hand.enabled ? ' checked' : ''}></span>` : ''}</summary>
      <div class="combat-field-grid">
        <div class="combat-field wide"><span>武器</span><button type="button" class="combat-weapon-picker" data-action="open-weapon-library" data-hand="${handName}"><strong>${escapeHtml(hand.name)}</strong><small>${escapeHtml(WEAPON_TYPE_LABELS[hand.weaponType])} · 距离${hand.range} · ${round(dps, 1)}非会心DPS · ${presetState}</small></button></div>
        ${field('显示名称', 'name', hand.name, {scope: `hand-${handName}`, type: 'text'})}
        ${field('基础间隔（秒）', 'interval', hand.interval, {scope: `hand-${handName}`, min: 0.05, step: 0.05})}
        ${field('攻击距离', 'range', hand.range, {scope: `hand-${handName}`, min: 1, max: 5, step: 1})}
        ${field('破阵层数', 'breakLayers', hand.breakLayers, {scope: `hand-${handName}`, min: 0, max: 2, step: 1})}
        ${field('伤害系数', 'power', hand.power, {scope: `hand-${handName}`, min: 0, step: 0.05})}
        ${field('外功构成 %', 'externalRatio', hand.externalRatio, {scope: `hand-${handName}`, min: 0, step: 1})}
        ${field('内功构成 %', 'internalRatio', hand.internalRatio, {scope: `hand-${handName}`, min: 0, step: 1})}
        ${field('额外外攻', 'externalPower', hand.externalPower, {scope: `hand-${handName}`, step: 1})}
        ${field('额外内攻', 'internalPower', hand.internalPower, {scope: `hand-${handName}`, step: 1})}
        ${field('范围', 'area', hand.area, {scope: `hand-${handName}`, values: Object.keys(AREA_LABELS), labels: AREA_LABELS})}
        ${field('最多目标', 'targetCount', hand.targetCount, {scope: `hand-${handName}`, min: 1, max: 9, step: 1})}
        ${field('次目标倍率', 'secondaryMultiplier', hand.secondaryMultiplier, {scope: `hand-${handName}`, min: 0, step: 0.05})}
        ${checkField('可以会心', 'canCrit', hand.canCrit, `hand-${handName}`)}
        ${checkField('可以招架', 'canParry', hand.canParry, `hand-${handName}`)}
        <p class="combat-field-note">武器距离/破阵取自战斗文档首轮建议；间隔目前是模拟预设，可直接校准。</p>
      </div>
    </details>`;
  }

  function actionEditor(action, index) {
    const scope = `action-${index}`;
    const preset = martialPresetById(action.presetId);
    const sourceState = preset
      ? (martialPresetMatchesAction(preset, action) ? '招式库预设' : '招式库预设 · 已调整')
      : '自定义招式';
    return `<details class="combat-action-card" data-editor-section="action-slot:${index}">
      <summary>${escapeHtml(action.name)} · ${action.kind === 'damage' ? '伤害' : action.kind === 'heal' ? '治疗' : '护盾'}</summary>
      <div class="combat-field-grid">
        <div class="combat-field wide"><span>招式来源</span><button type="button" class="combat-weapon-picker combat-martial-picker" data-action="open-martial-library" data-index="${index}"><strong>${escapeHtml(action.name)}</strong><small>${escapeHtml(action.martialArtName || '自定义武学')} · ${escapeHtml(MARTIAL_TYPE_LABELS[action.martialType] || '套路')} · ${escapeHtml(sourceState)} · 专属演出</small></button></div>
        ${checkField('启用', 'enabled', action.enabled, scope)}
        ${checkField('自动施放', 'auto', action.auto, scope)}
        ${field('名称', 'name', action.name, {scope, type: 'text', wide: true})}
        ${field('类型', 'kind', action.kind, {scope, values: ['damage', 'heal', 'shield'], labels: {damage: '伤害', heal: '治疗', shield: '护盾'}})}
        ${field('施放', 'releaseType', action.releaseType, {scope, values: ['instant', 'cast'], labels: {instant: '即时', cast: '读条'}})}
        ${field('优先级', 'priority', action.priority, {scope, step: 1})}
        ${field('读条秒数', 'castTime', action.castTime, {scope, min: 0, step: 0.1})}
        ${field('冷却秒数', 'cooldown', action.cooldown, {scope, min: 0, step: 0.1})}
        ${field('收招秒数', 'recovery', action.recovery, {scope, min: 0, step: 0.1})}
        ${field('内力消耗', 'mpCost', action.mpCost, {scope, min: 0, step: 1})}
        ${field('伤害/治疗系数', 'power', action.power, {scope, min: 0, step: 0.05})}
        ${field('固定值', 'fixedValue', action.fixedValue, {scope, min: 0, step: 1})}
        ${field('目标上限比例', 'percentMax', action.percentMax, {scope, min: 0, step: 0.01})}
        ${field('外功构成 %', 'externalRatio', action.externalRatio, {scope, min: 0, step: 1})}
        ${field('内功构成 %', 'internalRatio', action.internalRatio, {scope, min: 0, step: 1})}
        ${field('额外外攻', 'externalPower', action.externalPower, {scope, step: 1})}
        ${field('额外内攻', 'internalPower', action.internalPower, {scope, step: 1})}
        ${field('最短距离', 'minRange', action.minRange, {scope, min: 1, max: 5, step: 1})}
        ${field('最远距离', 'maxRange', action.maxRange, {scope, min: 1, max: 5, step: 1})}
        ${field('破阵层数', 'breakLayers', action.breakLayers, {scope, min: 0, max: 2, step: 1})}
        ${field('范围', 'area', action.area, {scope, values: Object.keys(AREA_LABELS), labels: AREA_LABELS})}
        ${field('最多目标', 'targetCount', action.targetCount, {scope, min: 1, max: 9, step: 1})}
        ${field('次目标倍率', 'secondaryMultiplier', action.secondaryMultiplier, {scope, min: 0, step: 0.05})}
        ${checkField('无视距离', 'ignoreDistance', action.ignoreDistance, scope)}
        ${checkField('可以会心', 'canCrit', action.canCrit, scope)}
        ${checkField('可以招架', 'canParry', action.canParry, scope)}
        ${checkField('倒地救治', 'rescue', action.rescue, scope)}
      </div>
      <div class="combat-action-head"><span>运行中修改后，下一次合法施放即生效。</span><button type="button" data-action="delete-action" data-index="${index}">删除招式</button></div>
    </details>`;
  }

  function renderEditor() {
    const container = root.querySelector('.combat-editor');
    const unit = state.engine.getUnit(state.selectedUnitId);
    root.querySelector('[data-role="selected-hint"]').textContent = unit ? `${TEAM_LABELS[unit.config.team]} · ${POSITION_LABELS[unit.config.position]}` : '';
    if (!unit) {
      container.innerHTML = '<div class="combat-empty-editor">点击阵位中的单位进行编辑。<br>所有输入都是策划测试覆盖，不写入正式角色字段。</div>';
      return;
    }
    const {config, runtime} = unit;
    const enemyIds = state.engine.activeUnits(config.team === 'ally' ? 'enemy' : 'ally').map(item => item.config.id);
    const targetLabels = Object.fromEntries(enemyIds.map(id => [id, state.engine.getUnit(id)?.config.name || id]));
    container.innerHTML = `<div class="combat-editor-summary"><i class="combat-team-dot${config.team === 'enemy' ? ' enemy' : config.isSelf ? ' self' : ''}"></i><span class="combat-editor-name">${escapeHtml(config.name)}</span><span class="combat-editor-position">${POSITION_LABELS[config.position]} · ${STATUS_LABELS[runtime.state]}</span></div>
      <div class="combat-editor-actions"><button type="button" data-action="duplicate-unit">复制单位</button><button type="button" data-action="delete-unit"${config.isSelf ? ' disabled title="自己是我方固定单位，不能移除"' : ''}>移除单位</button></div>
      <p class="combat-warning">策划数值会随方案保存；蓝色“本场当前值”只即时影响当前战斗，不自动写入方案。重置本场固定恢复满气血、满内力和零护盾。</p>
      <details data-editor-section="identity"><summary>身份、阵位与目标</summary><div class="combat-field-grid">
        ${field(config.isSelf ? '名称（固定）' : '名称', 'name', config.name, {type: 'text', wide: true, disabled: config.isSelf})}
        ${field('类型', 'type', config.type, {values: ['player', 'npc'], labels: {player: '玩家测试体', npc: 'NPC测试体'}, disabled: config.isSelf})}
        ${field('等级', 'level', config.level, {min: 1, max: 999, step: 1})}
        ${field('阵位', 'position', config.position, {values: POSITIONS, labels: POSITION_LABELS})}
        ${field('目标策略', 'targetPolicy', config.targetPolicy, {values: Object.keys(TARGET_LABELS), labels: TARGET_LABELS})}
        ${field('锁定目标', 'lockedTargetId', config.lockedTargetId, {values: ['', ...enemyIds], labels: {'': '未锁定', ...targetLabels}})}
      </div></details>
      <details data-editor-section="resources"><summary>气血、内力与护盾</summary><div class="combat-field-grid">
        ${field('气血上限', 'maxHp', config.maxHp, {min: 1, step: 100})}
        ${field('本场当前气血', 'hp', runtime.hp, {scope: 'runtime', min: 1, max: config.maxHp, step: 100})}
        ${field('本场生命状态', 'state', runtime.state, {scope: 'runtime', values: ['standing', 'downed', 'dead', 'escaped'], labels: STATUS_LABELS})}
        ${field('内力上限', 'maxMp', config.maxMp, {min: 0, step: 100})}
        ${field('本场当前内力', 'mp', runtime.mp, {scope: 'runtime', min: 0, max: config.maxMp, step: 100})}
        ${field('本场当前护盾', 'shield', runtime.shield, {scope: 'runtime', min: 0, step: 100})}
        ${field('濒死打击', 'dyingHits', runtime.dyingHits, {scope: 'runtime', min: 0, max: 3, step: 1})}
        <p class="combat-field-note">气血降到1后倒地；倒地仍占位但不保护阵线，单体有效濒死打击累计3次死亡，全队倒地立即判负。</p>
      </div></details>
      <details data-editor-section="derived-stats"><summary>11项战斗衍生数值</summary><div class="combat-field-grid">
        ${field('外攻', 'externalAttack', config.externalAttack, {min: 0, step: 1})}
        ${field('内攻', 'internalAttack', config.internalAttack, {min: 0, step: 1})}
        ${field('外防', 'externalDefense', config.externalDefense, {min: 0, step: 1})}
        ${field('内防', 'internalDefense', config.internalDefense, {min: 0, step: 1})}
        ${field('命中', 'hit', config.hit, {min: 0, step: 1})}
        ${field('闪避', 'dodge', config.dodge, {min: 0, step: 1})}
        ${field('会心', 'crit', config.crit, {min: 0, step: 1})}
        ${field('御心', 'antiCrit', config.antiCrit, {min: 0, step: 1})}
        ${field('招架', 'parry', config.parry, {min: 0, step: 1})}
        <p class="combat-field-note">气血/内力上限加上以上九项，共对应文档的11项衍生属性；这里允许直接覆写，仅作为策划校准。</p>
      </div></details>
      <details data-editor-section="modifiers"><summary>战斗修正与控制状态</summary><div class="combat-field-grid">
        ${field('最终攻速加成', 'attackSpeedBonus', config.attackSpeedBonus, {min: -0.9, step: 0.01})}
        ${field('副攻手伤害倍率', 'offhandDamageMultiplier', config.offhandDamageMultiplier, {min: 0, step: 0.01})}
        ${field('造成伤害倍率', 'outgoingDamageMultiplier', config.outgoingDamageMultiplier, {min: 0, step: 0.01})}
        ${field('受到伤害倍率', 'incomingDamageMultiplier', config.incomingDamageMultiplier, {min: 0, step: 0.01})}
        ${field('造成治疗倍率', 'outgoingHealingMultiplier', config.outgoingHealingMultiplier, {min: 0, step: 0.01})}
        ${field('受到治疗倍率', 'incomingHealingMultiplier', config.incomingHealingMultiplier, {min: 0, step: 0.01})}
        ${field('额外回内概率', 'energyReturnChanceBonus', config.energyReturnChanceBonus, {step: 0.01})}
        ${field('额外回内比例', 'energyReturnRatioBonus', config.energyReturnRatioBonus, {step: 0.01})}
        ${checkField('眩晕（禁普攻与主动）', 'stunned', config.stunned)}
        ${checkField('沉默（禁主动）', 'silenced', config.silenced)}
        ${checkField('滞攻/禁普攻', 'basicBlocked', config.basicBlocked)}
        <p class="combat-field-note">攻速变化保留原普攻条的已完成比例。眩晕与滞攻会把普攻进度清零；沉默不影响普攻。</p>
      </div></details>
      ${handEditor(unit, 'mainHand')}
      ${handEditor(unit, 'offHand')}
      <details data-editor-section="actions"><summary>自动主动招式（${config.actions.length}）</summary>
        <div class="combat-action-head"><span>按优先级、内力、GCD和独立冷却自动选择。</span><span class="combat-action-buttons"><button type="button" data-action="add-action">打开招式库</button><button type="button" data-action="add-custom-action">新建自定义</button></span></div>
        ${config.actions.map(actionEditor).join('') || '<p class="combat-field-note" style="padding:0 9px 9px">当前仅使用主、副攻手普通攻击。</p>'}
      </details>`;
    container.querySelectorAll('details[data-editor-section]').forEach(details => {
      details.open = state.editorOpenSections.has(details.dataset.editorSection);
    });
  }

  function damageDetails(event) {
    if (event.type !== 'damage') return '';
    const probability = name => {
      const set = event[name];
      if (!set) return '';
      return `${name === 'hit' ? '命中' : name === 'crit' ? '会心' : '招架'} 原始${percent(set.raw)} → 实际${percent(set.applied)}，掷骰${set.mode === 'legacy_integer' ? `${set.roll}/${set.threshold}` : round(set.roll, 4)}，${set.success ? '成功' : '失败'}`;
    };
    if (!event.hit?.success) return [probability('hit'), ...(event.warnings || [])].filter(Boolean).join('\n');
    const d = event.damage || {};
    return [
      probability('hit'), probability('crit'), probability('parry'),
      `距离 ${event.distance}；保护 ${event.protection?.rawLayers || 0}层 - 破阵${event.protection?.breakLayers || 0}层 = ${event.protection?.finalLayers || 0}层（×${round(d.formationMultiplier, 3)}）`,
      `等级基础 ${round(d.levelBase, 3)}；外功项 ${round(d.externalTerm, 4)}×${percent(d.externalRatio)}；内功项 ${round(d.internalTerm, 4)}×${percent(d.internalRatio)}`,
      `攻防模块 ${round(d.moduleValue, 4)}；等级倍率 ${round(d.levelFactorRaw, 4)} → ${round(d.levelFactorApplied, 4)}`,
      `固定×${round(d.fixedMultiplier, 3)} · 行动×${round(d.actionMultiplier, 3)} · 主副手×${round(d.handMultiplier, 3)} · 会心×${round(d.critMultiplier, 3)} · 招架×${round(d.parryMultiplier, 3)} · 浮动×${round(d.varianceMultiplier, 4)}`,
      `盾前 ${round(d.beforeShield, 1)}；护盾吸收 ${round(d.shieldAbsorbed, 1)}；气血伤害 ${round(d.hpDamage, 1)}`,
      ...(event.warnings || [])
    ].join('\n');
  }

  function filteredEvents() {
    const events = state.engine.events;
    const filtered = state.logFilter === 'all' ? events : events.filter(event => {
      if (state.logFilter === 'damage') return event.type === 'damage';
      if (state.logFilter === 'heal') return event.type === 'heal' || event.type === 'shield' || event.type === 'energy';
      if (state.logFilter === 'patch') return event.type === 'hot_patch' || event.type === 'unit_added' || event.type === 'unit_removed' || event.type === 'unit_moved';
      return !['damage', 'heal', 'shield', 'energy'].includes(event.type);
    });
    return filtered.slice(-250).reverse();
  }

  function renderLog() {
    const events = filteredEvents();
    return `<div class="combat-log-tools">
      <select data-control="log-filter">${optionList(['all', 'damage', 'heal', 'patch', 'system'], state.logFilter, {all: '全部事件', damage: '伤害与闪避', heal: '治疗/护盾/回内', patch: '热修改与移位', system: '系统事件'})}</select>
      <button type="button" data-action="export-log">导出日志</button>
      <button type="button" data-action="clear-log">清空显示</button>
    </div>
    <div class="combat-log">${events.length ? events.map(event => {
      const category = ['damage', 'heal', 'shield', 'energy'].includes(event.type) ? event.type : 'system';
      const details = damageDetails(event);
      return `<div class="combat-log-item ${category}"><span class="combat-log-time">${formatTime(event.time)}</span> ${escapeHtml(event.message || event.type)}${details ? `<details><summary>查看公式拆解</summary><div class="combat-log-details">${escapeHtml(details)}</div></details>` : ''}</div>`;
    }).join('') : '<div class="combat-empty-editor">暂无匹配事件。</div>'}</div>`;
  }

  function statsMetricValue(unit, metric) {
    if (metric === 'hitRate') return unit.attacks ? unit.hits / unit.attacks : null;
    if (metric === 'critRate') return unit.hits ? unit.crits / unit.hits : null;
    if (metric === 'parryRate') return unit.hits ? unit.parries / unit.hits : null;
    return number(unit[metric]);
  }

  function renderStatsTeam(summary, team, metric) {
    const definition = STATS_METRICS[metric];
    const entries = summary.units
      .filter(unit => unit.team === team)
      .map(unit => ({unit, value: statsMetricValue(unit, metric)}));
    const total = definition.kind === 'share'
      ? entries.reduce((sum, entry) => sum + Math.max(0, number(entry.value)), 0)
      : 0;
    entries.sort((a, b) => (b.value === null ? -1 : number(b.value)) - (a.value === null ? -1 : number(a.value))
      || a.unit.name.localeCompare(b.unit.name, 'zh-CN'));
    const rows = entries.map((entry, index) => {
      const ratio = entry.value === null ? 0 : definition.kind === 'rate'
        ? clamp(entry.value, 0, 1)
        : total > 0 ? clamp(entry.value / total, 0, 1) : 0;
      const display = entry.value === null ? '—' : definition.kind === 'rate'
        ? percent(entry.value)
        : String(round(entry.value, 0));
      return `<div class="combat-stat-row" data-stat-team="${team}" data-stat-unit="${escapeHtml(entry.unit.id)}" style="--stat-ratio:${ratio}">
        <div class="combat-stat-row-head"><span><i>${index + 1}</i>${escapeHtml(entry.unit.name)}</span><strong>${display}</strong></div>
        <div class="combat-stat-bar" role="progressbar" aria-label="${escapeHtml(entry.unit.name)} ${definition.label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${round(ratio * 100, 1)}"><i></i></div>
      </div>`;
    }).join('');
    return `<section class="combat-stat-team ${team}">
      <h3>${TEAM_LABELS[team]} · ${definition.label}</h3>
      <div class="combat-stat-ranking">${rows || '<div class="combat-empty-editor">暂无单位</div>'}</div>
    </section>`;
  }

  function renderStats() {
    const summary = state.engine.getSummary();
    const metric = STATS_METRICS[state.statsMetric] ? state.statsMetric : 'damageDealt';
    return `<div class="combat-metric-grid">
      <div class="combat-metric"><small>模拟时间</small><strong>${round(summary.duration, 1)}s</strong></div>
      <div class="combat-metric"><small>我方累计伤害</small><strong>${round(summary.ally.damage, 0)}</strong></div>
      <div class="combat-metric"><small>敌方累计伤害</small><strong>${round(summary.enemy.damage, 0)}</strong></div>
      <div class="combat-metric"><small>事件数</small><strong>${summary.eventCount}</strong></div>
      <div class="combat-metric"><small>我方累计治疗</small><strong>${round(summary.ally.healing, 0)}</strong></div>
      <div class="combat-metric"><small>敌方累计治疗</small><strong>${round(summary.enemy.healing, 0)}</strong></div>
    </div>
    <div class="combat-stats-toolbar"><label>查看指标 <select data-control="stats-metric">${optionList(Object.keys(STATS_METRICS), metric, Object.fromEntries(Object.entries(STATS_METRICS).map(([key, value]) => [key, value.label])))}</select></label><span>所有指标始终按本局累计</span></div>
    <div class="combat-stats-sides">${renderStatsTeam(summary, 'ally', metric)}${renderStatsTeam(summary, 'enemy', metric)}</div>
    <p class="combat-field-note combat-stats-note">数值是本局累计结果；累计伤害与累计承伤的进度条表示本方占比，概率类进度条表示实际累计概率。范围攻击按每个目标分别计一次命中判定。</p>
    <div class="combat-editor-actions"><button type="button" data-action="export-stats">导出统计 CSV</button></div>`;
  }

  function renderBatch() {
    const result = state.batchResult;
    const unitRows = result?.units?.map(unit => `<tr><td>${escapeHtml(unit.name)}</td><td>${percent(unit.survivalRate)}</td><td>${round(unit.averageDamage, 1)}</td><td>${percent(unit.hitRate)}</td><td>${percent(unit.critRateOnHit)}</td><td>${percent(unit.parryRateOnHit)}</td></tr>`).join('') || '';
    return `<p class="combat-warning">批量校准每场都从满气血、满内力、零护盾开始，不使用本场已经变化的运行数值；每场派生独立且可复现的种子。</p>
      <div class="batch-controls">
        <label class="combat-field"><span>模拟场数</span><input type="number" data-control="batch-count" min="1" max="100000" step="100" value="${escapeHtml(root.querySelector('[data-control="batch-count"]')?.value || 1000)}"></label>
        <button type="button" data-action="run-batch"${state.batchRunning ? ' disabled' : ''}>${state.batchRunning ? '计算中…' : '开始批量模拟'}</button>
        ${state.batchRunning ? '<button type="button" data-action="cancel-batch">取消</button>' : ''}
      </div>
      <div class="batch-progress" style="--batch-progress:${state.batchProgress * 100}%"><i></i></div>
      ${state.batchError ? `<p class="combat-warning">${escapeHtml(state.batchError)}</p>` : ''}
      ${result ? `<div class="combat-metric-grid">
        <div class="combat-metric"><small>我方胜率</small><strong>${percent(result.winRates.ally)}</strong></div>
        <div class="combat-metric"><small>敌方胜率</small><strong>${percent(result.winRates.enemy)}</strong></div>
        <div class="combat-metric"><small>平局/超时</small><strong>${percent(result.winRates.draw)}</strong></div>
        <div class="combat-metric"><small>平均时长</small><strong>${round(result.duration.average, 1)}s</strong></div>
        <div class="combat-metric"><small>P50 时长</small><strong>${round(result.duration.p50, 1)}s</strong></div>
        <div class="combat-metric"><small>P90 时长</small><strong>${round(result.duration.p90, 1)}s</strong></div>
      </div>
      <table class="combat-table"><thead><tr><th>单位</th><th>存活率</th><th>场均伤害</th><th>命中</th><th>会心/中</th><th>招架/中</th></tr></thead><tbody>${unitRows}</tbody></table>
      <div class="combat-editor-actions"><button type="button" data-action="export-batch">导出批量 CSV</button></div>` : '<div class="combat-empty-editor">运行100～10000场，可观察胜率、时长分位数和实际概率。大样本会分批计算，页面仍可操作。</div>'}`;
  }

  function renderInspector() {
    root.querySelectorAll('.combat-inspector-tabs [data-tab]').forEach(button => button.classList.toggle('active', button.dataset.tab === state.inspectorTab));
    const body = root.querySelector('.combat-inspector-body');
    body.innerHTML = state.inspectorTab === 'stats' ? renderStats() : state.inspectorTab === 'batch' ? renderBatch() : renderLog();
  }

  function formulaValue(value, digits = 4) {
    return round(number(value), digits);
  }

  function formulaPercent(value) {
    return `${formulaValue(number(value) * 100, 2)}%`;
  }

  const FORMULA_STAGE_META = {
    distance: {label: '距离是否合法', short: '距离', parameters: []},
    hit: {label: '命中与闪避', short: '命中', parameters: ['hitLevelRate', 'hitOffset', 'hitMin', 'hitMax']},
    crit: {label: '会心与御心', short: '会心', parameters: ['critLevelRate', 'critOffset', 'critMin', 'critMax', 'critMultiplier']},
    parry: {label: '招架减伤', short: '招架', parameters: ['parryLevelRate', 'parryScale', 'parryMin', 'parryMax', 'parryDamageMultiplier']},
    base: {label: '攻防与等级基础', short: '基础伤害', parameters: ['baseDamage', 'baseDamagePerLevel', 'externalDefenseConstant', 'internalDefenseConstant', 'fixedDamageMultiplier', 'levelPositiveDivisor', 'levelNegativeDivisor', 'levelFactorMin', 'levelFactorMax', 'offhandMultiplierMax']},
    variance: {label: '随机浮动', short: '随机', parameters: ['varianceMin', 'varianceMax', 'varianceSteps']},
    formation: {label: '破阵与阵线保护', short: '阵线', parameters: ['protection0', 'protection1', 'protection2']},
    shield: {label: '护盾吸收', short: '护盾', parameters: ['shieldMaxHpMultiplier']},
    final: {label: '最终气血伤害', short: '最终伤害', parameters: ['minDamage']}
  };

  const FORMULA_PARAMETER_META = {
    hitLevelRate: {label: '命中等级系数', step: 0.001, hint: value => `每级差影响 ${formulaPercent(value)}`},
    hitOffset: {label: '命中常数', step: 0.01, hint: value => `直接增加 ${formulaPercent(value)}（百分点）`},
    hitMin: {label: '命中下限', step: 0.01, min: 0, max: 1, hint: value => `最低 ${formulaPercent(value)}`},
    hitMax: {label: '命中上限', step: 0.01, min: 0, max: 1, hint: value => `最高 ${formulaPercent(value)}`},
    critLevelRate: {label: '会心等级系数', step: 0.001, hint: value => `每级差影响 ${formulaPercent(value)}`},
    critOffset: {label: '会心扣减常数', step: 0.01, hint: value => `直接扣除 ${formulaPercent(value)}（百分点）`},
    critMin: {label: '会心下限', step: 0.01, min: 0, max: 1, hint: value => `最低 ${formulaPercent(value)}`},
    critMax: {label: '会心上限', step: 0.01, min: 0, max: 1, hint: value => `最高 ${formulaPercent(value)}`},
    critMultiplier: {label: '会心伤害倍率', step: 0.05, min: 0, hint: value => `会心伤害为普通的 ${formulaPercent(value)}`},
    parryLevelRate: {label: '招架等级系数', step: 0.01, hint: value => `每级差影响 ${formulaPercent(value)}`},
    parryScale: {label: '招架概率系数', step: 0.01, hint: value => `基础招架率再乘 ${formulaPercent(value)}`},
    parryMin: {label: '招架下限', step: 0.01, min: 0, max: 1, hint: value => `最低 ${formulaPercent(value)}`},
    parryMax: {label: '招架上限', step: 0.01, min: 0, max: 1, hint: value => `最高 ${formulaPercent(value)}`},
    parryDamageMultiplier: {label: '招架后伤害倍率', step: 0.05, min: 0, hint: value => `招架后保留 ${formulaPercent(value)} 伤害`},
    baseDamage: {label: '等级基础伤害', step: 1, hint: value => `固定基础 ${formulaValue(value)}`},
    baseDamagePerLevel: {label: '每级基础伤害', step: 0.1, hint: value => `每级增加 ${formulaValue(value)}`},
    externalDefenseConstant: {label: '外防常数', step: 1, min: 0.000001, hint: value => `外攻除以 外防 + ${formulaValue(value)}`},
    internalDefenseConstant: {label: '内防常数', step: 1, min: 0.000001, hint: value => `内攻除以 内防 + ${formulaValue(value)}`},
    fixedDamageMultiplier: {label: '固定伤害倍率', step: 0.05, min: 0, hint: value => `整段固定乘 ${formulaValue(value)} 倍`},
    levelPositiveDivisor: {label: '正等级差除数', step: 1, min: 0.000001, hint: value => `越小则等级压制越明显`},
    levelNegativeDivisor: {label: '负等级差除数', step: 1, min: 0.000001, hint: value => `越小则越级惩罚越明显`},
    levelFactorMin: {label: '等级倍率下限', step: 0.1, hint: value => `最低保留 ${formulaPercent(value)}`},
    levelFactorMax: {label: '等级倍率上限', step: 0.1, hint: value => `最高放大到 ${formulaPercent(value)}`},
    offhandMultiplierMax: {label: '副手倍率上限', step: 0.05, min: 0, hint: value => `副手最多 ${formulaPercent(value)}`},
    varianceMin: {label: '随机浮动下限', step: 0.01, min: 0, hint: value => `最低浮动 ${formulaPercent(value)}`},
    varianceMax: {label: '随机浮动上限', step: 0.01, min: 0, hint: value => `最高浮动 ${formulaPercent(value)}`},
    varianceSteps: {label: '老案离散步数', step: 1, min: 2, hint: value => `老案分成 ${formulaValue(value, 0)} 档`},
    protection0: {label: '0层保护倍率', step: 0.05, min: 0, hint: value => `无保护时保留 ${formulaPercent(value)}`},
    protection1: {label: '1层保护倍率', step: 0.05, min: 0, hint: value => `一层保护后保留 ${formulaPercent(value)}`},
    protection2: {label: '2层保护倍率', step: 0.05, min: 0, hint: value => `两层保护后保留 ${formulaPercent(value)}`},
    shieldMaxHpMultiplier: {label: '护盾/气血上限', step: 0.1, min: 0, hint: value => `护盾最多为气血上限的 ${formulaValue(value)} 倍`},
    minDamage: {label: '成功伤害保底', step: 1, min: 0, hint: value => `命中后的最低伤害 ${formulaValue(value, 0)}`}
  };

  function formulaDraftValue(formula, key) {
    if (/^protection[0-2]$/.test(key)) return formula.protectionMultipliers[number(key.slice(-1))];
    return formula[key];
  }

  function formulaActionOptions(attacker) {
    if (!attacker) return [];
    const options = [{key: 'main', label: `主攻手 · ${attacker.config.mainHand.name}普攻`}];
    if (attacker.config.offHand.enabled) options.push({key: 'off', label: `副攻手 · ${attacker.config.offHand.name}普攻`});
    attacker.config.actions.filter(action => action.kind === 'damage').forEach(action => {
      options.push({key: `action:${action.id}`, label: `主动招式 · ${action.name}`});
    });
    return options;
  }

  function normalizeFormulaPreviewSelection() {
    const units = state.engine?.units || [];
    const preferred = state.engine?.getUnit(state.formulaAttackerId)
      || state.engine?.getUnit(state.selectedUnitId)
      || units.find(unit => unit.config.isSelf)
      || units.find(unit => unit.config.team === 'ally')
      || units[0];
    state.formulaAttackerId = preferred?.config.id || '';
    const targets = preferred ? units.filter(unit => unit.config.team !== preferred.config.team) : [];
    if (!targets.some(unit => unit.config.id === state.formulaTargetId)) state.formulaTargetId = targets[0]?.config.id || '';
    const actions = formulaActionOptions(preferred);
    if (!actions.some(action => action.key === state.formulaActionKey)) state.formulaActionKey = actions[0]?.key || 'main';
    if (!FORMULA_STAGE_META[state.formulaStage]) state.formulaStage = 'hit';
    if (!['debug', 'reference', 'parameters'].includes(state.formulaTab)) state.formulaTab = 'debug';
    return {attacker: preferred, targets, actions};
  }

  function formulaPreview(formula) {
    const selection = normalizeFormulaPreviewSelection();
    if (!selection.attacker || !state.formulaTargetId) return null;
    const scenario = {...clone(state.engine.scenario), allowAllyOverflow: true, formula: clone(formula)};
    const engine = new BattleSimulation(scenario, {seed: state.engine.seed});
    engine.units.forEach(unit => {
      const live = state.engine.getUnit(unit.config.id);
      if (!live) return;
      unit.runtime.state = live.runtime.state;
      unit.runtime.hp = live.runtime.hp;
      unit.runtime.mp = live.runtime.mp;
      unit.runtime.shield = live.runtime.shield;
    });
    const attacker = engine.getUnit(state.formulaAttackerId);
    const target = engine.getUnit(state.formulaTargetId);
    if (!attacker || !target) return null;
    let action;
    let hand = 'main';
    let source = 'basic_main';
    if (state.formulaActionKey === 'off') {
      hand = 'off';
      source = 'basic_off';
      action = engine.basicAction(attacker, 'off');
    } else if (state.formulaActionKey.startsWith('action:')) {
      hand = '';
      source = 'skill';
      action = attacker.config.actions.find(item => item.id === state.formulaActionKey.slice(7));
    } else {
      action = engine.basicAction(attacker, 'main');
    }
    if (!action) return null;
    const descriptor = {actor: attacker, action, targetId: target.config.id, source, hand};
    const result = engine.calculateDamage(attacker, target, action, descriptor, 1, `formula-preview|${attacker.config.id}|${target.config.id}|${state.formulaActionKey}`);
    const damage = result.damage;
    const hitChance = clamp(result.probabilities.hit.applied, 0, 1);
    const critChance = action.canCrit ? clamp(result.probabilities.crit.applied, 0, 1) : 0;
    const parryChance = action.canParry ? clamp(result.probabilities.parry.applied, 0, 1) : 0;
    const expectedCritMultiplier = 1 + critChance * (formula.critMultiplier - 1);
    const expectedParryMultiplier = 1 + parryChance * (formula.parryDamageMultiplier - 1);
    const meanVariance = (formula.varianceMin + formula.varianceMax) / 2;
    const baseChain = damage.levelBase * damage.moduleValue * damage.levelFactorApplied
      * damage.fixedMultiplier * damage.actionMultiplier * damage.handMultiplier * damage.targetMultiplier;
    const conditionalRaw = baseChain * expectedCritMultiplier * expectedParryMultiplier * meanVariance
      * damage.formationMultiplier * damage.outgoingMultiplier * damage.incomingMultiplier;
    const conditionalDamage = formula.profile === 'legacy_exact'
      ? Math.trunc(Math.max(1, baseChain * expectedCritMultiplier * expectedParryMultiplier) * meanVariance
        * damage.formationMultiplier * damage.outgoingMultiplier * damage.incomingMultiplier)
      : Math.max(formula.minDamage, Math.round(conditionalRaw));
    const legal = engine.actionCanTarget(attacker, target, action);
    return {
      attacker, target, action, hand, source, result, damage, legal,
      hitChance, critChance, parryChance, expectedCritMultiplier, expectedParryMultiplier,
      meanVariance, baseChain, conditionalDamage,
      expectedDamage: legal ? hitChance * conditionalDamage : 0,
      expectedHpDamage: legal ? hitChance * Math.max(0, conditionalDamage - target.runtime.shield) : 0,
      interval: hand ? engine.intervalFor(attacker, hand) : action.cooldown,
      rangeText: action.ignoreDistance ? '忽略距离' : `${action.minRange}～${action.maxRange}`
    };
  }

  function formulaDelta(current, draft, kind = 'number') {
    const difference = draft - current;
    if (Math.abs(difference) < 0.000001) return '<span class="formula-delta same">未改变</span>';
    const text = kind === 'percent' ? `${difference > 0 ? '+' : ''}${formulaPercent(difference)}`
      : `${difference > 0 ? '+' : ''}${formulaValue(difference, 2)}`;
    return `<span class="formula-delta ${difference > 0 ? 'up' : 'down'}">${text}</span>`;
  }

  function formulaComparisonHtml(current, draft) {
    if (!current || !draft) return '<div class="combat-empty-editor">需要至少一名攻击者和一名敌对目标。</div>';
    const rows = [
      ['距离是否合法', current.legal ? '可以攻击' : '无法攻击', draft.legal ? '可以攻击' : '无法攻击', '<span class="formula-delta same">单位配置决定</span>'],
      ['命中率', formulaPercent(current.hitChance), formulaPercent(draft.hitChance), formulaDelta(current.hitChance, draft.hitChance, 'percent')],
      ['命中后会心率', formulaPercent(current.critChance), formulaPercent(draft.critChance), formulaDelta(current.critChance, draft.critChance, 'percent')],
      ['命中后被招架率', formulaPercent(current.parryChance), formulaPercent(draft.parryChance), formulaDelta(current.parryChance, draft.parryChance, 'percent')],
      ['单次攻击期望（盾前）', formulaValue(current.expectedDamage, 1), formulaValue(draft.expectedDamage, 1), formulaDelta(current.expectedDamage, draft.expectedDamage)],
      ['当前护盾下气血期望', formulaValue(current.expectedHpDamage, 1), formulaValue(draft.expectedHpDamage, 1), formulaDelta(current.expectedHpDamage, draft.expectedHpDamage)],
      ['实际攻击间隔/冷却', `${formulaValue(current.interval, 2)}秒`, `${formulaValue(draft.interval, 2)}秒`, formulaDelta(current.interval, draft.interval)]
    ];
    return `<section class="formula-comparison"><div class="formula-section-title"><div><strong>修改前后对比</strong><span>右侧草稿只有点击“应用到当前战斗”后才生效</span></div></div>
      <div class="formula-comparison-table"><div class="head">观察项</div><div class="head">当前</div><div class="head">草稿</div><div class="head">变化</div>
      ${rows.map(row => row.map((cell, index) => `<div class="${index === 0 ? 'label' : ''}">${cell}</div>`).join('')).join('')}</div></section>`;
  }

  function formulaProbabilityHtml(preview) {
    const entries = [
      ['命中', preview.hitChance, 'hit'],
      ['命中后会心', preview.critChance, 'crit'],
      ['命中后被招架', preview.parryChance, 'parry']
    ];
    return `<section class="formula-probabilities"><div class="formula-section-title"><div><strong>概率一眼看懂</strong><span>条形长度就是最终参与判定的概率</span></div></div>
      ${entries.map(([label, value, type]) => `<div class="formula-probability-row ${type}" style="--formula-ratio:${clamp(value, 0, 1)}"><span>${label}</span><div><i></i></div><strong>${formulaPercent(value)}</strong></div>`).join('')}</section>`;
  }

  function formulaWaterfallHtml(preview) {
    const steps = [
      {label: '攻防与等级基础', value: preview.baseChain},
      {label: '计入会心期望', value: preview.baseChain * preview.expectedCritMultiplier},
      {label: '计入招架期望', value: preview.baseChain * preview.expectedCritMultiplier * preview.expectedParryMultiplier},
      {label: '平均随机浮动', value: preview.baseChain * preview.expectedCritMultiplier * preview.expectedParryMultiplier * preview.meanVariance},
      {label: '阵线、增伤与易伤', value: preview.conditionalDamage},
      {label: '乘命中率后的单次期望', value: preview.expectedDamage}
    ];
    const maximum = Math.max(1, ...steps.map(step => Math.max(0, step.value)));
    return `<section class="formula-waterfall"><div class="formula-section-title"><div><strong>伤害瀑布</strong><span>同一攻击从基础值到单次期望的逐层变化</span></div></div>
      ${steps.map((step, index) => `<div class="formula-waterfall-row" style="--formula-ratio:${clamp(step.value / maximum, 0, 1)}"><span>${index + 1}. ${step.label}</span><div><i></i></div><strong>${formulaValue(step.value, 1)}</strong></div>`).join('')}</section>`;
  }

  function formulaStageDetailHtml(preview, formula) {
    const d = preview.damage;
    const p = preview.result.probabilities;
    const details = {
      distance: [`距离 = 1 + 攻击者纵深 + 目标纵深 = ${preview.result.distance}`, `攻击范围 ${preview.rangeText}；当前${preview.legal ? '可以进入命中判定' : '不能攻击该目标'}`, '距离不合法时不会掷命中、会心或招架；闪避和招架不属于距离失败。'],
      hit: [`命中原值 = ${formulaPercent(p.hit.raw)}`, `最终命中 = ${formulaPercent(p.hit.applied)}；闪避 = ${formulaPercent(1 - clamp(p.hit.applied, 0, 1))}`, `攻击者命中 ${formulaValue(preview.attacker.config.hit)}；目标闪避 ${formulaValue(preview.target.config.dodge)}；等级差 ${p.levelDiff}`],
      crit: [`会心原值 = ${formulaPercent(p.crit.raw)}`, `最终会心 = ${formulaPercent(p.crit.applied)}；成功后伤害 × ${formulaValue(formula.critMultiplier)}`, `攻击者会心 ${formulaValue(preview.attacker.config.crit)}；目标御心 ${formulaValue(preview.target.config.antiCrit)}`],
      parry: [`招架原值 = ${formulaPercent(p.parry.raw)}`, `最终招架 = ${formulaPercent(p.parry.applied)}；招架后保留 ${formulaPercent(formula.parryDamageMultiplier)} 伤害`, `目标招架 ${formulaValue(preview.target.config.parry)}；攻击者命中 ${formulaValue(preview.attacker.config.hit)}`],
      base: [`等级基础 B = ${formulaValue(formula.baseDamage)} + ${preview.attacker.config.level} × ${formulaValue(formula.baseDamagePerLevel)} = ${formulaValue(d.levelBase, 3)}`, `外功项 ${formulaValue(d.externalTerm, 4)} × ${formulaPercent(d.externalRatio)}；内功项 ${formulaValue(d.internalTerm, 4)} × ${formulaPercent(d.internalRatio)}`, `攻防模块 ${formulaValue(d.moduleValue, 4)} × 等级倍率 ${formulaValue(d.levelFactorApplied, 4)} × 固定倍率 ${formulaValue(d.fixedMultiplier)} × 行动 ${formulaValue(d.actionMultiplier)} × 攻手 ${formulaValue(d.handMultiplier)} = ${formulaValue(preview.baseChain, 2)}`],
      variance: [`随机范围 = ${formulaPercent(formula.varianceMin)} ～ ${formulaPercent(formula.varianceMax)}`, `本页期望预览取平均倍率 ${formulaPercent(preview.meanVariance)}`, formula.profile === 'legacy_exact' ? `老案把区间分为 ${formulaValue(formula.varianceSteps, 0)} 个离散点` : '新版安全公式使用连续随机值'],
      formation: [`目标前方 ${preview.result.protection.rawLayers} 层 − 破阵 ${preview.result.protection.breakLayers} 层 = 最终 ${preview.result.protection.finalLayers} 层`, `本次阵线倍率 = ${formulaValue(d.formationMultiplier)}（保留 ${formulaPercent(d.formationMultiplier)}）`, '倒地、死亡和离场单位不再提供保护层。'],
      shield: [`目标当前护盾 = ${formulaValue(preview.target.runtime.shield, 1)}`, `护盾吸收 = min(目标当前护盾, 护盾前最终伤害)`, '护盾先吸收伤害，剩余部分才扣气血；护盾只影响结果，不反向影响命中、会心或招架。'],
      final: [`命中后的平均盾前伤害 ≈ ${formulaValue(preview.conditionalDamage, 1)}`, `单次攻击期望 = 命中率 ${formulaPercent(preview.hitChance)} × 命中后平均伤害 ≈ ${formulaValue(preview.expectedDamage, 1)}`, `按目标当前护盾估算，单次气血伤害期望 ≈ ${formulaValue(preview.expectedHpDamage, 1)}`]
    };
    const stage = FORMULA_STAGE_META[state.formulaStage];
    return `<section class="formula-stage-detail"><div class="formula-section-title"><div><strong>${stage.label}</strong><span>已代入当前选择的两个单位和攻击方式</span></div></div>
      <div class="formula-substitution">${details[state.formulaStage].map((line, index) => `<${index < 2 ? 'code' : 'p'}>${escapeHtml(line)}</${index < 2 ? 'code' : 'p'}>`).join('')}</div>
      ${formulaShortcutFieldsHtml(stage.parameters, formula)}</section>`;
  }

  function formulaShortcutFieldsHtml(keys, formula) {
    if (!keys.length) return '<div class="formula-stage-note">这一段由单位阵位、武器/招式距离决定，请关闭弹窗后在“单位数值”中调整。</div>';
    return `<div class="formula-shortcut-fields"><div class="formula-shortcut-head"><strong>只显示这一段有关的参数</strong><button type="button" data-action="formula-jump-parameters">查看全部参数</button></div>
      <div class="formula-shortcut-grid">${keys.map(key => {
        const meta = FORMULA_PARAMETER_META[key];
        const value = formulaDraftValue(formula, key);
        return `<label><span>${meta.label}</span><input type="number" value="${escapeHtml(value)}" data-formula-shortcut="${key}" step="${meta.step}"${meta.min !== undefined ? ` min="${meta.min}"` : ''}${meta.max !== undefined ? ` max="${meta.max}"` : ''}><small>${escapeHtml(meta.hint(value))}</small></label>`;
      }).join('')}</div></div>`;
  }

  function formulaDebugHtml(formula) {
    const {attacker, targets, actions} = normalizeFormulaPreviewSelection();
    const draft = formulaPreview(formula);
    const current = formulaPreview(state.engine.formula);
    if (!attacker || !draft) return '<div class="combat-empty-editor">当前方案需要至少一名攻击者和一名敌对目标，才能代入观察。</div>';
    const actionLabel = actions.find(action => action.key === state.formulaActionKey)?.label || draft.action.name;
    const steps = [
      ['distance', draft.legal ? `${draft.result.distance}格 · 合法` : `${draft.result.distance}格 · 不合法`],
      ['hit', formulaPercent(draft.hitChance)],
      ['crit', draft.action.canCrit ? formulaPercent(draft.critChance) : '不可会心'],
      ['parry', draft.action.canParry ? formulaPercent(draft.parryChance) : '不可招架'],
      ['base', formulaValue(draft.baseChain, 1)],
      ['variance', `${formulaPercent(formula.varianceMin)}～${formulaPercent(formula.varianceMax)}`],
      ['formation', `${draft.result.protection.finalLayers}层 · ×${formulaValue(draft.damage.formationMultiplier)}`],
      ['shield', formulaValue(draft.target.runtime.shield, 0)],
      ['final', draft.legal ? `≈ ${formulaValue(draft.expectedDamage, 1)}` : '无法造成']
    ];
    return `<div class="formula-debug">
      <section class="formula-context">
        <div class="formula-context-copy"><strong>用实际单位看公式</strong><span>换人或换攻击方式，下面所有代入值都会同步变化。</span></div>
        <div class="formula-context-controls">
          <label><span>攻击者</span><select data-formula-preview="attacker">${state.engine.units.map(unit => `<option value="${escapeHtml(unit.config.id)}"${unit.config.id === state.formulaAttackerId ? ' selected' : ''}>${escapeHtml(TEAM_LABELS[unit.config.team])} · ${escapeHtml(unit.config.name)}</option>`).join('')}</select></label>
          <label><span>目标</span><select data-formula-preview="target">${targets.map(unit => `<option value="${escapeHtml(unit.config.id)}"${unit.config.id === state.formulaTargetId ? ' selected' : ''}>${escapeHtml(TEAM_LABELS[unit.config.team])} · ${escapeHtml(unit.config.name)}</option>`).join('')}</select></label>
          <label><span>攻击方式</span><select data-formula-preview="action">${actions.map(action => `<option value="${escapeHtml(action.key)}"${action.key === state.formulaActionKey ? ' selected' : ''}>${escapeHtml(action.label)}</option>`).join('')}</select></label>
          <label><span>公式档案</span><select data-formula-shortcut="profile"><option value="current_safe"${formula.profile === 'current_safe' ? ' selected' : ''}>新版安全公式</option><option value="legacy_exact"${formula.profile === 'legacy_exact' ? ' selected' : ''}>老案精确对照</option></select></label>
        </div>
        <div class="formula-context-summary"><span>${escapeHtml(attacker.config.name)}（${escapeHtml(POSITION_LABELS[attacker.config.position])}）</span><b>→</b><span>${escapeHtml(draft.target.config.name)}（${escapeHtml(POSITION_LABELS[draft.target.config.position])}）</span><em>${escapeHtml(actionLabel)}</em></div>
      </section>
      <section class="formula-pipeline"><div class="formula-section-title"><div><strong>一次攻击怎样变成最终伤害</strong><span>点击任一步，只看这一段的代入过程和相关参数</span></div></div>
        <div class="formula-pipeline-track">${steps.map(([key, value], index) => `<button type="button" data-formula-stage="${key}" class="formula-pipeline-step ${key === state.formulaStage ? 'active' : ''}${key === 'distance' && !draft.legal ? ' invalid' : ''}"><i>${index + 1}</i><span>${FORMULA_STAGE_META[key].short}</span><strong>${value}</strong></button>`).join('')}</div>
      </section>
      <div class="formula-debug-grid">${formulaProbabilityHtml(draft)}${formulaWaterfallHtml(draft)}</div>
      ${formulaStageDetailHtml(draft, formula)}
      ${formulaComparisonHtml(current, draft)}
    </div>`;
  }

  function formulaReferenceHtml(f) {
    const safe = f.profile !== 'legacy_exact';
    const applied = (raw, minimum, maximum) => safe
      ? `clamp(${raw}, ${formulaValue(minimum)}, ${formulaValue(maximum)})`
      : raw;
    const rollText = safe
      ? '生成连续随机数 U∈[0,1)，当 U＜最终概率时成功。'
      : '生成整数 floor(U×101)，取值 0～100；当该整数 ≤ trunc(原始概率×100) 时成功。';
    const moduleText = safe
      ? '外功项×外功构成占比 + 内功项×内功构成占比'
      : '完整外功项 + 完整内功项（忽略构成占比）';
    const finalDamageText = safe
      ? `max(${formulaValue(f.minDamage)}, round(倍率链结果))`
      : 'trunc(max(1, 会心招架后伤害) × 浮动 × 阵线 × 增伤 × 易伤)';
    return `
      <div class="formula-reference-head">
        <div><strong>当前查看：${escapeHtml(PROFILE_LABELS[f.profile])}</strong><span>修改下方参数时，本页公式与代入值会同步刷新；点击“应用”后才影响当前战斗。</span></div>
        <span class="formula-profile-badge ${safe ? 'safe' : 'legacy'}">${safe ? '安全钳制 / 连续随机' : '老案整数掷骰 / 不钳制'}</span>
      </div>
      <div class="formula-card-grid">
        <article class="formula-card">
          <h4>0. 统一符号与基础比值</h4>
          <code>ΔL = 攻击者等级 − 防守者等级</code>
          <code>R(x,y) = max(0,x) ÷ [max(0,x)+max(0,y)]</code>
          <ul><li>当 x 与 y 同时为 0 时，R 固定取 0.5，并在事件中记录警告。</li><li>clamp(x,a,b) 表示把 x 限制在 a～b；round 为四舍五入，trunc 为直接截去小数。</li></ul>
        </article>
        <article class="formula-card">
          <h4>1. 命中与闪避</h4>
          <code>命中原值 H₀ = R(攻击者命中, 目标闪避) × (1 + ΔL × ${formulaValue(f.hitLevelRate)}) + ${formulaValue(f.hitOffset)}</code>
          <code>最终命中 H = ${applied('H₀', f.hitMin, f.hitMax)}</code>
          <code>闪避成功率 = 1 − H</code>
          <ul><li>当前命中范围：${safe ? `${formulaPercent(f.hitMin)}～${formulaPercent(f.hitMax)}` : '不设上下限'}。</li><li>未命中即记为目标闪避：不进入会心、招架和伤害计算。</li><li>${rollText}</li></ul>
        </article>
        <article class="formula-card">
          <h4>2. 会心与御心</h4>
          <code>会心原值 C₀ = R(攻击者会心, 目标御心) × (1 + ΔL × ${formulaValue(f.critLevelRate)}) − ${formulaValue(f.critOffset)}</code>
          <code>最终会心 C = ${applied('C₀', f.critMin, f.critMax)}</code>
          <code>会心后伤害 = 会心前伤害 × ${formulaValue(f.critMultiplier)}</code>
          <ul><li>当前会心范围：${safe ? `${formulaPercent(f.critMin)}～${formulaPercent(f.critMax)}` : '不设上下限'}。</li><li>只有攻击已命中且该攻击允许会心时才掷会心。</li><li>会心与招架可以同时发生，顺序固定为先会心、后招架。</li></ul>
        </article>
        <article class="formula-card">
          <h4>3. 招架</h4>
          <code>招架原值 P₀ = R(目标招架, 攻击者命中) × (1 − ΔL × ${formulaValue(f.parryLevelRate)}) × ${formulaValue(f.parryScale)}</code>
          <code>最终招架 P = ${applied('P₀', f.parryMin, f.parryMax)}</code>
          <code>招架后伤害 = 招架前伤害 × ${formulaValue(f.parryDamageMultiplier)}</code>
          <ul><li>当前招架范围：${safe ? `${formulaPercent(f.parryMin)}～${formulaPercent(f.parryMax)}` : '不设上下限'}。</li><li>只有攻击已命中且该攻击允许招架时才掷招架。</li><li>招架是命中后的减伤，不等于闪避；仍会触发“受到攻击”等命中后逻辑。</li></ul>
        </article>
        <article class="formula-card">
          <h4>4. 等级伤害倍率</h4>
          <code>ΔL ≥ 0：等级原倍率 L₀ = 1 + ΔL² ÷ ${formulaValue(f.levelPositiveDivisor)}</code>
          <code>ΔL ＜ 0：等级原倍率 L₀ = 1 − |ΔL|² ÷ ${formulaValue(f.levelNegativeDivisor)}</code>
          <code>最终等级倍率 L = ${applied('L₀', f.levelFactorMin, f.levelFactorMax)}</code>
          <ul><li>${safe ? `安全档限制为 ${formulaValue(f.levelFactorMin)}～${formulaValue(f.levelFactorMax)}。` : '老案精确对照直接使用原倍率，极端等级差可能得到 0 或负值。'}</li></ul>
        </article>
        <article class="formula-card">
          <h4>5. 外功、内功与防御模块</h4>
          <code>外功项 E = max(0, 外攻 + 招式额外外攻) ÷ max(0.000001, 目标外防 + ${formulaValue(f.externalDefenseConstant)})</code>
          <code>内功项 I = max(0, 内攻 + 招式额外内攻) ÷ max(0.000001, 目标内防 + ${formulaValue(f.internalDefenseConstant)})</code>
          <code>攻防模块 M = ${moduleText}</code>
          <ul><li>安全档先把招式内外功构成归一化为合计 100%；两项都为 0 时按 100% 外功处理。</li></ul>
        </article>
        <article class="formula-card wide">
          <h4>6. 完整直接伤害流水线</h4>
          <code>等级基础伤害 B = ${formulaValue(f.baseDamage)} + 攻击者等级 × ${formulaValue(f.baseDamagePerLevel)}</code>
          <code>会心前伤害 D₀ = B × 攻防模块M × 等级倍率L × ${formulaValue(f.fixedDamageMultiplier)} × 招式伤害系数 × 攻手倍率 × 范围目标倍率</code>
          <code>倍率链结果 D₁ = D₀ × 会心倍率 × 招架倍率 × 随机浮动 × 阵线保护倍率 × 攻击方增伤 × 目标承伤倍率</code>
          <code>护盾前最终伤害 = ${finalDamageText}</code>
          <code>护盾吸收 = min(目标当前护盾, 护盾前最终伤害)；气血伤害 = max(0, 护盾前最终伤害 − 护盾吸收)</code>
          <ol><li>先判命中；未命中立即得到 0 伤害。</li><li>命中后依次判会心、招架。</li><li>再乘随机浮动、阵线保护、攻击方增伤和目标承伤。</li><li>最后只取整一次，再由护盾吸收；安全档成功伤害保底当前为 ${formulaValue(f.minDamage)}。</li></ol>
        </article>
        <article class="formula-card">
          <h4>7. 随机浮动</h4>
          <code>安全档：V = ${formulaValue(f.varianceMin)} + (${formulaValue(f.varianceMax)} − ${formulaValue(f.varianceMin)}) × U</code>
          <code>老案档：在 ${formulaValue(f.varianceMin)}～${formulaValue(f.varianceMax)} 之间取 ${formulaValue(f.varianceSteps, 0)} 个等距离散点</code>
          <ul><li>安全档为连续随机；老案档先抽离散序号，再映射为倍率。</li></ul>
        </article>
        <article class="formula-card">
          <h4>8. 距离、破阵与保护层</h4>
          <code>攻击距离需求 = 1 + 攻击者相对前线纵深 + 目标相对前线纵深</code>
          <code>最终保护层 = clamp(目标前方存活阵列层数 − 破阵层数, 0, 2)</code>
          <code>阵线倍率：[0层=${formulaValue(f.protectionMultipliers[0])}，1层=${formulaValue(f.protectionMultipliers[1])}，2层=${formulaValue(f.protectionMultipliers[2])}]</code>
          <ul><li>攻击距离需求大于武器或招式距离时，目标不合法，不进入命中判定。</li><li>倒地、死亡、离场单位不提供保护层。</li></ul>
        </article>
        <article class="formula-card">
          <h4>9. 普攻间隔与双持</h4>
          <code>实际间隔 = clamp(武器基础间隔 ÷ max(0.1, 1 + 最终攻速加成), ${formulaValue(f.attackIntervalMin)}, ${formulaValue(f.attackIntervalMax)})</code>
          <code>副攻手倍率 = min(单位副手伤害倍率, ${formulaValue(f.offhandMultiplierMax)})</code>
          <ul><li>主、副攻手分别推进自己的计时；热改攻速保留已经完成的进度比例。</li><li>主动招式公共冷却当前为 ${formulaValue(f.gcd)} 秒。</li></ul>
        </article>
        <article class="formula-card">
          <h4>10. 治疗、护盾与主手回内</h4>
          <code>治疗原量 = (固定值 + 目标气血上限×百分比 + 施法者内攻×威力) × 治疗增幅 × 目标受疗倍率 × 范围目标倍率</code>
          <code>有效治疗 = 实际增加的气血；不得超过目标缺失气血，过量部分不计统计</code>
          <code>护盾绝对上限 = 目标气血上限 × ${formulaValue(f.shieldMaxHpMultiplier)}</code>
          <code>主手回内概率 = clamp(${formulaValue(f.energyReturnChance)} + 单位概率修正, 0, 1)</code>
          <code>主手回内量 = 内力上限 × max(0, ${formulaValue(f.energyReturnRatio)} + 单位比例修正)</code>
        </article>
        <article class="formula-card">
          <h4>11. 模拟边界与档案差异</h4>
          <code>模拟步长=${formulaValue(f.tickSeconds)}秒；最长战斗=${formulaValue(f.maxDuration)}秒；最大事件数=${formulaValue(f.maxEvents, 0)}</code>
          <ul><li>安全档：概率与等级倍率钳制，内外功按构成加权，浮动连续，完整倍率链后四舍五入并应用伤害保底。</li><li>老案档：概率与等级倍率不钳制，完整外功与内功相加，整数概率掷骰，浮动离散，在浮动前先把会心招架后伤害保底到 1，最终截断小数。</li></ul>
        </article>
      </div>`;
  }

  function formulaParametersHtml(f) {
    const formField = (label, key, value, options = {}) => field(label, key, value, {...options, scope: 'formula'});
    return `
      <p class="formula-mode-note">“新版安全公式”保留老案曲线形状，但加入概率上下限、内外功构成、等级倍率保护、九宫格阵线、护盾与最终一次取整。“老案精确对照”复现旧整数掷骰与完整外功+完整内功。</p>
      <details class="formula-group" open><summary>公式档案与概率</summary><div class="combat-field-grid three">
        ${formField('公式档案', 'profile', f.profile, {values: ['current_safe', 'legacy_exact'], labels: PROFILE_LABELS, wide: true})}
        ${formField('命中等级系数', 'hitLevelRate', f.hitLevelRate, {step: 0.001})}
        ${formField('命中常数', 'hitOffset', f.hitOffset, {step: 0.01})}
        ${formField('命中下限', 'hitMin', f.hitMin, {min: 0, max: 1, step: 0.01})}
        ${formField('命中上限', 'hitMax', f.hitMax, {min: 0, max: 1, step: 0.01})}
        ${formField('会心等级系数', 'critLevelRate', f.critLevelRate, {step: 0.001})}
        ${formField('会心扣减常数', 'critOffset', f.critOffset, {step: 0.01})}
        ${formField('会心下限', 'critMin', f.critMin, {min: 0, max: 1, step: 0.01})}
        ${formField('会心上限', 'critMax', f.critMax, {min: 0, max: 1, step: 0.01})}
        ${formField('招架等级系数', 'parryLevelRate', f.parryLevelRate, {step: 0.01})}
        ${formField('招架概率系数', 'parryScale', f.parryScale, {step: 0.01})}
        ${formField('招架下限', 'parryMin', f.parryMin, {min: 0, max: 1, step: 0.01})}
        ${formField('招架上限', 'parryMax', f.parryMax, {min: 0, max: 1, step: 0.01})}
      </div></details>
      <details class="formula-group" open><summary>伤害与等级</summary><div class="combat-field-grid three">
        ${formField('等级基础伤害', 'baseDamage', f.baseDamage, {step: 1})}
        ${formField('每级基础伤害', 'baseDamagePerLevel', f.baseDamagePerLevel, {step: 0.1})}
        ${formField('固定伤害倍率', 'fixedDamageMultiplier', f.fixedDamageMultiplier, {min: 0, step: 0.05})}
        ${formField('外防常数', 'externalDefenseConstant', f.externalDefenseConstant, {min: 0.000001, step: 1})}
        ${formField('内防常数', 'internalDefenseConstant', f.internalDefenseConstant, {min: 0.000001, step: 1})}
        ${formField('会心伤害倍率', 'critMultiplier', f.critMultiplier, {min: 0, step: 0.05})}
        ${formField('招架后伤害倍率', 'parryDamageMultiplier', f.parryDamageMultiplier, {min: 0, step: 0.05})}
        ${formField('正等级差除数', 'levelPositiveDivisor', f.levelPositiveDivisor, {min: 0.000001, step: 1})}
        ${formField('负等级差除数', 'levelNegativeDivisor', f.levelNegativeDivisor, {min: 0.000001, step: 1})}
        ${formField('等级倍率下限', 'levelFactorMin', f.levelFactorMin, {step: 0.1})}
        ${formField('等级倍率上限', 'levelFactorMax', f.levelFactorMax, {step: 0.1})}
        ${formField('成功伤害保底', 'minDamage', f.minDamage, {min: 0, step: 1})}
        ${formField('随机浮动下限', 'varianceMin', f.varianceMin, {min: 0, step: 0.01})}
        ${formField('随机浮动上限', 'varianceMax', f.varianceMax, {min: 0, step: 0.01})}
        ${formField('老案离散步数', 'varianceSteps', f.varianceSteps, {min: 2, step: 1})}
      </div></details>
      <details class="formula-group"><summary>九宫格、时间与资源</summary><div class="combat-field-grid three">
        ${formField('0层保护倍率', 'protection0', f.protectionMultipliers[0], {min: 0, step: 0.05})}
        ${formField('1层保护倍率', 'protection1', f.protectionMultipliers[1], {min: 0, step: 0.05})}
        ${formField('2层保护倍率', 'protection2', f.protectionMultipliers[2], {min: 0, step: 0.05})}
        ${formField('最快普攻间隔', 'attackIntervalMin', f.attackIntervalMin, {min: 0.05, step: 0.05})}
        ${formField('最慢普攻间隔', 'attackIntervalMax', f.attackIntervalMax, {min: 0.05, step: 0.1})}
        ${formField('副手倍率上限', 'offhandMultiplierMax', f.offhandMultiplierMax, {min: 0, step: 0.05})}
        ${formField('护盾/气血上限', 'shieldMaxHpMultiplier', f.shieldMaxHpMultiplier, {min: 0, step: 0.1})}
        ${formField('主手回内概率', 'energyReturnChance', f.energyReturnChance, {step: 0.01})}
        ${formField('主手回内比例', 'energyReturnRatio', f.energyReturnRatio, {step: 0.01})}
        ${formField('公共冷却秒数', 'gcd', f.gcd, {min: 0, step: 0.1})}
        ${formField('模拟步长秒数', 'tickSeconds', f.tickSeconds, {min: 0.01, max: 0.25, step: 0.01})}
        ${formField('最长战斗秒数', 'maxDuration', f.maxDuration, {min: 1, step: 1})}
        ${formField('最大事件数', 'maxEvents', f.maxEvents, {min: 100, step: 100})}
      </div></details>`;
  }

  function updateFormulaTabVisibility(dialog) {
    dialog.querySelectorAll('[data-formula-tab]').forEach(button => {
      const active = button.dataset.formulaTab === state.formulaTab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
    dialog.querySelectorAll('[data-formula-panel]').forEach(panel => {
      panel.hidden = panel.dataset.formulaPanel !== state.formulaTab;
    });
  }

  function renderFormulaDebug(dialog, formula) {
    const debug = dialog.querySelector('[data-role="formula-debug"]');
    if (debug) debug.innerHTML = formulaDebugHtml(formula);
  }

  function renderFormulaDialog() {
    const f = state.engine.formula;
    normalizeFormulaPreviewSelection();
    const dialog = root.querySelector('.combat-formula-dialog');
    const scroll = dialog.querySelector('.combat-formula-scroll');
    scroll.innerHTML = `
      <div class="formula-tabs" role="tablist" aria-label="公式查看方式">
        <button type="button" data-formula-tab="debug" role="tab">直观调试</button>
        <button type="button" data-formula-tab="reference" role="tab">完整公式</button>
        <button type="button" data-formula-tab="parameters" role="tab">全部参数</button>
      </div>
      <section class="formula-panel" data-formula-panel="debug" data-role="formula-debug">${formulaDebugHtml(f)}</section>
      <section class="formula-panel formula-reference" data-formula-panel="reference" data-role="formula-reference">${formulaReferenceHtml(f)}</section>
      <section class="formula-panel formula-parameters" data-formula-panel="parameters">${formulaParametersHtml(f)}</section>`;
    updateFormulaTabVisibility(dialog);
    scroll.scrollTop = 0;
  }

  function render(options = {}) {
    renderToolbar();
    renderScoreboard();
    if (options.liveOnly) paintBattlefieldLive(performance.now());
    else renderBattlefield();
    if (!options.liveOnly) renderEditor();
    renderInspector();
  }

  function updateScenarioFromEngine(persist = true) {
    state.scenario = normalizeSimulatorScenario(state.engine.scenario);
    replaceActiveScenario(state.scenario, persist);
  }

  function coerceInput(input) {
    if (input.type === 'checkbox') return input.checked;
    if (input.type === 'number') return number(input.value);
    return input.value;
  }

  function finishFieldRender(liveOnly) {
    if (liveOnly) render({liveOnly: true});
    else render();
  }

  function markFieldCommitted(input) {
    input.dataset.committedValue = input.type === 'checkbox' ? String(input.checked) : input.value;
  }

  function fieldAlreadyCommitted(input) {
    const value = input.type === 'checkbox' ? String(input.checked) : input.value;
    return input.dataset.committedValue === value;
  }

  function applyUnitInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const key = input.dataset.unitField;
    if (!key) return;
    if (unit.config.isSelf && (key === 'name' || key === 'type')) {
      toast('“自己”的名称与类型固定，不能修改', true);
      renderEditor();
      return;
    }
    const actorId = unit.config.id;
    const previousLockedTargetId = unit.config.lockedTargetId || '';
    try {
      const nextValue = coerceInput(input);
      const patch = {[key]: nextValue};
      state.engine.updateUnit(actorId, patch);
      updateScenarioFromEngine();
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
      if (key === 'lockedTargetId') {
        const actor = state.engine.getUnit(actorId);
        const nextTargetId = actor?.config.lockedTargetId || '';
        const target = state.engine.getUnit(nextTargetId);
        if (nextTargetId && nextTargetId !== previousLockedTargetId
          && target && target.config.team !== actor?.config.team
          && !['dead', 'escaped'].includes(target.runtime.state)) {
          const actorStyle = traceSourceStyle(actor);
          state.effectRuntime?.dispatch({
            id: `lock|${actorId}|${nextTargetId}|${performance.now()}`,
            kind: 'lock', actorId, targetId: nextTargetId, hand: 'lock',
            weaponType: 'fist', sourceStyle: actorStyle, requiresResult: false
          });
        }
      }
    } catch (error) {
      toast(error.message, true);
      renderEditor();
    }
  }

  function applyRuntimeInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    try {
      state.engine.setRuntime(unit.config.id, {[input.dataset.runtimeField]: coerceInput(input)});
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function applyHandInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const handName = input.hasAttribute('data-hand-mainhand-field') ? 'mainHand' : 'offHand';
    const key = input.getAttribute(`data-hand-${handName.toLowerCase()}-field`);
    if (!key) return;
    let next = {...unit.config[handName], [key]: coerceInput(input)};
    if (key === 'weaponType' && WEAPON_PRESETS[next.weaponType]) {
      const preset = WEAPON_PRESETS[next.weaponType];
      next = {...next, name: preset.name, interval: preset.interval, range: preset.range, breakLayers: preset.breakLayers};
    }
    try {
      state.engine.updateUnit(unit.config.id, {[handName]: next});
      updateScenarioFromEngine();
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function applyActionInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const attribute = [...input.attributes].find(item => /^data-action-\d+-field$/.test(item.name));
    if (!attribute) return;
    const index = Number(attribute.name.match(/\d+/)[0]);
    const key = attribute.value;
    const actions = clone(unit.config.actions);
    if (!actions[index]) return;
    actions[index][key] = coerceInput(input);
    try {
      state.engine.updateUnit(unit.config.id, {actions});
      updateScenarioFromEngine();
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function switchScenario(id) {
    const scenario = state.planning.scenarios.find(item => item.id === id);
    if (!scenario) return;
    state.planning.activeScenarioId = scenario.id;
    state.batchResult = null;
    state.batchProgress = 0;
    state.lastEventMessage = `已载入方案：${scenario.name}`;
    attachEngine(scenario);
    scheduleSave();
    render();
  }

  function newScenario() {
    const scenario = defaultScenario();
    scenario.id = makeId('scenario');
    scenario.name = `新战斗方案 ${state.planning.scenarios.length + 1}`;
    state.planning.scenarios.push(normalizeSimulatorScenario(scenario));
    switchScenario(scenario.id);
  }

  function duplicateScenario() {
    const scenario = clone(state.engine.scenario);
    scenario.id = makeId('scenario');
    scenario.name = `${scenario.name}（副本）`;
    scenario.units.forEach(unit => { unit.id = `${unit.id}_${Math.random().toString(36).slice(2, 6)}`; });
    state.planning.scenarios.push(normalizeSimulatorScenario(scenario));
    switchScenario(scenario.id);
  }

  function renameScenario() {
    showPrompt({title: '重命名战斗方案', label: '方案名称', value: state.engine.scenario.name}, name => {
      if (!name?.trim()) return;
      state.engine.scenario.name = name.trim();
      updateScenarioFromEngine();
      renderToolbar();
    });
  }

  function deleteScenario() {
    if (state.planning.scenarios.length <= 1) {
      toast('至少保留一个战斗方案', true);
      return;
    }
    showPrompt({title: '删除战斗方案', message: `确定删除“${state.engine.scenario.name}”吗？`, confirmText: '删除', hideInput: true}, () => {
      const index = activeScenarioIndex();
      state.planning.scenarios.splice(index, 1);
      const next = state.planning.scenarios[Math.max(0, index - 1)];
      state.planning.activeScenarioId = next.id;
      attachEngine(next);
      savePlanningNow();
      render();
    });
  }

  function addUnit(team, position) {
    try {
      const usedNames = state.engine.teamUnits(team).map(item => item.config.name);
      const isSelf = team === 'ally' && !state.engine.teamUnits('ally').some(item => item.config.isSelf);
      const unit = defaultUnit(team, position, state.engine.units.length, {usedNames, isSelf});
      unit.id = makeId(team);
      const added = state.engine.addUnit(unit);
      state.selectedUnitId = added.id;
      updateScenarioFromEngine();
      render();
    } catch (error) {
      toast(error.message, true);
    }
  }

  function duplicateUnit() {
    const source = state.engine.getUnit(state.selectedUnitId);
    if (!source) return;
    const open = POSITIONS.find(position => !state.engine.teamUnits(source.config.team).some(unit => unit.config.position === position));
    if (!open) return toast('本方九宫格没有空位', true);
    try {
      const copy = clone(source.config);
      copy.id = makeId(source.config.team);
      copy.isSelf = false;
      copy.name = pickUniqueUnitNamePreset(
        source.config.team,
        state.engine.teamUnits(source.config.team).map(item => item.config.name),
        {weaponType: source.config.mainHand.weaponType}
      ).name;
      copy.position = open;
      const added = state.engine.addUnit(copy);
      state.selectedUnitId = added.id;
      updateScenarioFromEngine();
      render();
    } catch (error) {
      toast(error.message, true);
    }
  }

  function deleteUnitById(unitId) {
    const unit = state.engine.getUnit(unitId);
    if (!unit) return;
    if (unit.config.isSelf) return toast('“自己”是我方固定单位，不能移除', true);
    try {
      state.engine.removeUnit(unit.config.id);
      state.selectedUnitId = state.engine.units[0]?.config.id || '';
      updateScenarioFromEngine();
      render();
    } catch (error) {
      toast(error.message, true);
    }
  }

  function deleteUnit() {
    deleteUnitById(state.selectedUnitId);
  }

  function restoreUnitHp(unitId) {
    const unit = state.engine.getUnit(unitId);
    if (!unit) return;
    const restored = Math.max(0, unit.config.maxHp - unit.runtime.hp);
    state.engine.setRuntime(unitId, {state: 'standing', hp: unit.config.maxHp, dyingHits: 0});
    state.lastEventMessage = `${unit.config.name}已恢复全部气血。`;
    render({liveOnly: true});
    renderEditor();
    if (restored > 0) spawnCombatFloat(unitId, 'heal', restored, `restore|${unitId}|${performance.now()}`);
  }

  function addAction() {
    openMartialLibrary(-1);
  }

  function deleteAction(index) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const actions = clone(unit.config.actions);
    actions.splice(index, 1);
    state.engine.updateUnit(unit.config.id, {actions});
    updateScenarioFromEngine();
    render();
  }

  function toggleRun() {
    if (state.engine.status === 'running') state.engine.pause();
    else if (state.engine.status === 'paused') state.engine.resume();
    else if (state.engine.status === 'finished') {
      attachEngine(state.engine.scenario, {keepSelection: true});
      state.engine.start();
    } else state.engine.start();
    render();
  }

  function resetBattle() {
    attachEngine(state.engine.scenario, {keepSelection: true});
    state.lastEventMessage = '本场已重置：所有单位恢复满气血、满内力和零护盾。';
    render();
  }

  function stepBattle() {
    if (state.engine.status === 'running') state.engine.pause();
    state.engine.stepToNextEvent();
    render({liveOnly: true});
    renderEditor();
  }

  function runToEnd() {
    if (state.engine.status === 'finished') resetBattle();
    if (state.engine.status === 'setup' || state.engine.status === 'paused') state.engine.start();
    const token = ++state.runToken;
    state.suppressCombatPresentation = true;
    const chunk = () => {
      const started = performance.now();
      while (state.engine.status === 'running' && performance.now() - started < 20) state.engine.advance(1, {snapshot: false});
      render({liveOnly: true});
      if (state.engine.status === 'running' && token === state.runToken) window.setTimeout(chunk, 0);
      else {
        state.suppressCombatPresentation = false;
        clearCombatPresentation();
        render();
      }
    };
    chunk();
  }

  function readFormulaDraft(form) {
    const patch = {};
    form.querySelectorAll('[data-formula-field]').forEach(input => {
      const key = input.dataset.formulaField;
      if (!key.startsWith('protection')) patch[key] = coerceInput(input);
    });
    patch.protectionMultipliers = [0, 1, 2].map(index => number(form.querySelector(`[data-formula-field="protection${index}"]`)?.value));
    return normalizeFormula({...state.engine.formula, ...patch});
  }

  function refreshFormulaReference(dialog) {
    const reference = dialog?.querySelector('[data-role="formula-reference"]');
    const form = dialog?.querySelector('form');
    if (!form) return;
    const draft = readFormulaDraft(form);
    if (reference) reference.innerHTML = formulaReferenceHtml(draft);
    renderFormulaDebug(dialog, draft);
  }

  function syncFormulaShortcut(input, dialog, refresh = true) {
    const key = input.dataset.formulaShortcut;
    if (!key) return;
    const canonical = dialog.querySelector(`[data-formula-field="${key}"]`);
    if (!canonical) return;
    if (canonical.type === 'checkbox') canonical.checked = input.checked;
    else canonical.value = input.value;
    if (refresh) refreshFormulaReference(dialog);
  }

  function applyFormula(form) {
    state.engine.updateFormula(readFormulaDraft(form));
    updateScenarioFromEngine();
    render();
  }

  function download(filename, content, type = 'application/json') {
    const blob = new Blob([content], {type});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportScenario() {
    download(`${state.engine.scenario.name.replace(/[^\w\u4e00-\u9fa5-]+/g, '-')}.combat.json`, JSON.stringify(state.engine.scenario, null, 2));
  }

  async function importScenario(file) {
    try {
      const parsed = JSON.parse(await file.text());
      const source = parsed.scenario || parsed;
      const scenario = normalizeSimulatorScenario(source);
      scenario.id = makeId('scenario');
      scenario.name = `${scenario.name}（导入）`;
      state.planning.scenarios.push(scenario);
      switchScenario(scenario.id);
      toast('战斗方案导入成功');
    } catch (error) {
      toast(`导入失败：${error.message}`, true);
    }
  }

  function exportLog() {
    const payload = {
      schemaVersion: 1,
      scenario: state.engine.scenario,
      seed: state.engine.seed,
      summary: state.engine.getSummary(),
      commands: state.engine.commandLog,
      events: state.engine.events
    };
    download(`${state.engine.scenario.name}-战斗日志.json`, JSON.stringify(payload, null, 2));
  }

  function csvCell(value) {
    return `"${String(value ?? '').replace(/"/g, '""')}"`;
  }

  function exportStats() {
    const summary = state.engine.getSummary();
    const header = ['单位', '阵营', '状态', '伤害', '承伤', '治疗', '攻击目标次数', '命中', '会心', '招架', '护盾吸收'];
    const rows = summary.units.map(unit => [unit.name, TEAM_LABELS[unit.team], STATUS_LABELS[unit.state], unit.damageDealt, unit.damageTaken, unit.effectiveHealing, unit.attacks, unit.hits, unit.crits, unit.parries, unit.shieldAbsorbed]);
    download(`${state.engine.scenario.name}-单场统计.csv`, `\ufeff${[header, ...rows].map(row => row.map(csvCell).join(',')).join('\n')}`, 'text/csv;charset=utf-8');
  }

  function exportBatch() {
    if (!state.batchResult) return;
    const header = ['单位', '阵营', '样本', '存活率', '场均伤害', '场均治疗', '命中率', '命中后会心率', '命中后招架率'];
    const rows = state.batchResult.units.map(unit => [unit.name, TEAM_LABELS[unit.team], unit.samples, unit.survivalRate, unit.averageDamage, unit.averageHealing, unit.hitRate, unit.critRateOnHit, unit.parryRateOnHit]);
    download(`${state.engine.scenario.name}-批量校准-${state.batchResult.count}场.csv`, `\ufeff${[header, ...rows].map(row => row.map(csvCell).join(',')).join('\n')}`, 'text/csv;charset=utf-8');
  }

  function runBatch() {
    const countInput = root.querySelector('[data-control="batch-count"]');
    const count = clamp(Math.round(number(countInput?.value, 1000)), 1, 100000);
    const scenario = clone(state.engine.scenario);
    const token = ++state.batchToken;
    const results = [];
    state.batchRunning = true;
    state.batchProgress = 0;
    state.batchResult = null;
    state.batchError = '';
    renderInspector();
    const chunk = () => {
      if (token !== state.batchToken) return;
      const started = performance.now();
      try {
        while (results.length < count && performance.now() - started < 24) {
          const result = simulateScenario(scenario, {seed: `${scenario.seed}|batch|${results.length + 1}`});
          results.push(result.summary);
        }
      } catch (error) {
        state.batchRunning = false;
        state.batchError = error.message;
        renderInspector();
        return;
      }
      state.batchProgress = results.length / count;
      renderInspector();
      if (results.length < count) window.setTimeout(chunk, 0);
      else {
        state.batchRunning = false;
        state.batchResult = summarizeBatch(results);
        renderInspector();
      }
    };
    window.setTimeout(chunk, 0);
  }

  function cancelBatch() {
    state.batchToken += 1;
    state.batchRunning = false;
    state.batchError = '批量模拟已取消。';
    renderInspector();
  }

  function editorFieldKind(input) {
    if (input.matches?.('[data-unit-field]')) return 'unit';
    if (input.matches?.('[data-runtime-field]')) return 'runtime';
    if ([...(input.attributes || [])].some(item => /^data-hand-(mainhand|offhand)-field$/.test(item.name))) return 'hand';
    if ([...(input.attributes || [])].some(item => /^data-action-\d+-field$/.test(item.name))) return 'action';
    return '';
  }

  function commitEditorField(input, liveOnly = false) {
    const kind = editorFieldKind(input);
    if (!kind) return false;
    if (fieldAlreadyCommitted(input)) {
      if (!liveOnly) renderEditor();
      return true;
    }
    if (input.type === 'number' && (input.value === '' || !input.checkValidity())) return true;
    if (kind === 'unit') applyUnitInput(input, liveOnly);
    else if (kind === 'runtime') applyRuntimeInput(input, liveOnly);
    else if (kind === 'hand') applyHandInput(input, liveOnly);
    else applyActionInput(input, liveOnly);
    return true;
  }

  function stepEditorNumber(button) {
    const input = button.closest('.combat-number-stepper')?.querySelector('input[type="number"]');
    if (!input || input.disabled) return;
    const direction = number(button.dataset.numberStep);
    const stepText = input.dataset.numberStepValue || input.getAttribute('step') || '1';
    const step = Math.abs(number(stepText, 1)) || 1;
    const decimals = stepText.includes('.') ? stepText.split('.')[1].length : 0;
    const minimum = input.getAttribute('min') === null ? -Infinity : number(input.min, -Infinity);
    const maximum = input.getAttribute('max') === null ? Infinity : number(input.max, Infinity);
    const current = input.value === '' ? Math.max(0, minimum) : number(input.value);
    input.value = String(round(clamp(current + direction * step, minimum, maximum), decimals));
    input.dispatchEvent(new Event('input', {bubbles: true}));
    input.dispatchEvent(new Event('change', {bubbles: true}));
  }

  function bindEvents() {
    document.addEventListener('pointerdown', event => {
      if (!event.target.closest?.('.combat-slot-menu')) closeGridContextMenu();
    });

    root.addEventListener('contextmenu', openGridContextMenu);

    root.addEventListener('transitionstart', event => {
      if (event.propertyName !== 'transform') return;
      const meter = event.target.closest?.('.combat-meter.hp');
      if (!meter) return;
      if (event.target.matches('.combat-hp-trail') && !meter.classList.contains('hp-trail-snap')) {
        meter.classList.add('hp-trail-moving');
      }
      if (event.target.matches('.combat-hp-current') && meter.classList.contains('hp-healing')) {
        meter.classList.add('hp-heal-moving');
      }
    });

    root.addEventListener('transitionend', event => {
      if (event.propertyName !== 'transform') return;
      const meter = event.target.closest?.('.combat-meter.hp');
      if (!meter) return;
      if (event.target.matches('.combat-hp-trail')) meter.classList.remove('hp-trail-moving');
      if (event.target.matches('.combat-hp-current')) meter.classList.remove('hp-healing', 'hp-heal-moving');
    });

    root.addEventListener('toggle', event => {
      const details = event.target;
      if (details.matches?.('[data-weapon-library-group]')) {
        const groupKey = details.dataset.weaponLibraryGroup;
        if (!groupKey) return;
        if (details.open) state.weaponLibraryCollapsedGroups.delete(groupKey);
        else state.weaponLibraryCollapsedGroups.add(groupKey);
        return;
      }
      if (details.matches?.('[data-martial-library-group]')) {
        const groupKey = details.dataset.martialLibraryGroup;
        if (!groupKey) return;
        if (details.open) state.martialLibraryCollapsedGroups.delete(groupKey);
        else state.martialLibraryCollapsedGroups.add(groupKey);
        return;
      }
      if (!details.matches?.('.combat-editor details[data-editor-section]')) return;
      const section = details.dataset.editorSection;
      if (!section) return;
      if (details.open) state.editorOpenSections.add(section);
      else state.editorOpenSections.delete(section);
    }, true);

    root.addEventListener('input', event => {
      const input = event.target;
      if (input.matches?.('[data-formula-shortcut]')) {
        const dialog = input.closest('.combat-formula-dialog');
        syncFormulaShortcut(input, dialog, false);
        window.clearTimeout(state.formulaRefreshTimer);
        state.formulaRefreshTimer = window.setTimeout(() => refreshFormulaReference(dialog), 350);
        return;
      }
      if (input.matches?.('[data-formula-field]')) {
        refreshFormulaReference(input.closest('.combat-formula-dialog'));
        return;
      }
      if (!input.matches?.('input:not([type="checkbox"])') || !editorFieldKind(input)) return;
      window.clearTimeout(state.fieldCommitTimer);
      state.fieldCommitTimer = window.setTimeout(() => {
        if (input.isConnected) commitEditorField(input, true);
      }, 350);
    });

    root.addEventListener('keydown', event => {
      if (event.key === 'Escape' && root.querySelector('.combat-slot-menu')) {
        event.preventDefault();
        closeGridContextMenu();
        return;
      }
      const input = event.target;
      const scopedField = input.matches?.('input[data-unit-field], input[data-runtime-field]')
        || [...(input.attributes || [])].some(item => /^data-(hand-(mainhand|offhand)|action-\d+)-field$/.test(item.name));
      if (event.key !== 'Enter' || !scopedField) return;
      event.preventDefault();
      input.blur();
    });

    root.addEventListener('change', event => {
      const input = event.target;
      if (input.matches?.('[data-control="weapon-library-type"]')) {
        state.weaponLibraryType = input.value;
        renderWeaponLibraryDialog();
        return;
      }
      if (input.matches?.('[data-control="martial-library-kind"]')) {
        state.martialLibraryKind = ['damage', 'heal', 'shield'].includes(input.value) ? input.value : 'all';
        renderMartialLibraryDialog();
        return;
      }
      if (input.matches?.('[data-control="martial-library-sort"]')) {
        state.martialLibrarySort = ['cooldown', 'mpCost', 'power'].includes(input.value) ? input.value : 'cooldown';
        renderMartialLibraryDialog();
        return;
      }
      if (input.matches?.('[data-formula-shortcut]')) {
        window.clearTimeout(state.formulaRefreshTimer);
        syncFormulaShortcut(input, input.closest('.combat-formula-dialog'));
        return;
      }
      if (input.matches?.('[data-formula-preview]')) {
        if (input.dataset.formulaPreview === 'attacker') state.formulaAttackerId = input.value;
        else if (input.dataset.formulaPreview === 'target') state.formulaTargetId = input.value;
        else state.formulaActionKey = input.value;
        const dialog = input.closest('.combat-formula-dialog');
        renderFormulaDebug(dialog, readFormulaDraft(dialog.querySelector('form')));
        return;
      }
      if (input.matches?.('[data-formula-field]')) {
        refreshFormulaReference(input.closest('.combat-formula-dialog'));
        return;
      }
      window.clearTimeout(state.fieldCommitTimer);
      if (commitEditorField(input, false)) return;
      if (input.matches('[data-control="scenario"]')) switchScenario(input.value);
      else if (input.matches('[data-control="effect-mode"]')) changeEffectMode(input.value);
      else if (input.matches('[data-control="speed"]')) state.speed = number(input.value, 1);
      else if (input.matches('[data-control="seed"]')) {
        state.engine.seed = input.value || 'jiuzhou-2026';
        state.engine.scenario.seed = state.engine.seed;
        state.engine.emit({type: 'hot_patch', patchType: 'seed', message: `随机种子已改为${state.engine.seed}，只影响后续随机判定；重置可从头复现`});
        updateScenarioFromEngine();
        render();
      } else if (input.matches('[data-control="log-filter"]')) {
        state.logFilter = input.value;
        renderInspector();
      } else if (input.matches('[data-control="stats-metric"]')) {
        state.statsMetric = STATS_METRICS[input.value] ? input.value : 'damageDealt';
        renderInspector();
      } else if (input.matches('[data-control="import-file"]') && input.files?.[0]) {
        importScenario(input.files[0]);
        input.value = '';
      }
    });

    root.addEventListener('pointerdown', event => {
      const handle = event.target.closest('[data-column-resizer]');
      if (handle) startColumnResize(event, handle);
    });
    root.addEventListener('pointermove', moveColumnResize);
    root.addEventListener('pointerup', endColumnResize);
    root.addEventListener('pointercancel', endColumnResize);

    root.addEventListener('click', event => {
      const martialMode = event.target.closest('[data-martial-library-mode]');
      if (martialMode) {
        state.martialLibraryMode = martialMode.dataset.martialLibraryMode === 'root' ? 'root' : 'role';
        renderMartialLibraryDialog();
        return;
      }
      const martialDirection = event.target.closest('[data-martial-library-direction]');
      if (martialDirection) {
        state.martialLibraryDirection = martialDirection.dataset.martialLibraryDirection === 'desc' ? 'desc' : 'asc';
        renderMartialLibraryDialog();
        return;
      }
      const martialPreset = event.target.closest('[data-martial-preset-id]');
      if (martialPreset) {
        state.martialLibrarySelectedId = martialPreset.dataset.martialPresetId;
        renderMartialLibraryDialog();
        root.querySelector(`[data-martial-preset-id="${CSS.escape(state.martialLibrarySelectedId)}"]`)?.focus();
        return;
      }
      const weaponMode = event.target.closest('[data-weapon-library-mode]');
      if (weaponMode) {
        state.weaponLibraryMode = weaponMode.dataset.weaponLibraryMode === 'dps' ? 'dps' : 'distance';
        renderWeaponLibraryDialog();
        return;
      }
      const weaponDirection = event.target.closest('[data-weapon-library-direction]');
      if (weaponDirection) {
        state.weaponLibraryDirection = weaponDirection.dataset.weaponLibraryDirection === 'desc' ? 'desc' : 'asc';
        renderWeaponLibraryDialog();
        return;
      }
      const weaponPreset = event.target.closest('[data-weapon-preset-id]');
      if (weaponPreset) {
        state.weaponLibrarySelectedId = weaponPreset.dataset.weaponPresetId;
        renderWeaponLibraryDialog();
        root.querySelector(`[data-weapon-preset-id="${CSS.escape(state.weaponLibrarySelectedId)}"]`)?.focus();
        return;
      }
      const formulaTab = event.target.closest('[data-formula-tab]');
      if (formulaTab) {
        state.formulaTab = formulaTab.dataset.formulaTab;
        const dialog = formulaTab.closest('.combat-formula-dialog');
        updateFormulaTabVisibility(dialog);
        dialog.querySelector('.combat-formula-scroll').scrollTop = 0;
        return;
      }
      const formulaStage = event.target.closest('[data-formula-stage]');
      if (formulaStage) {
        state.formulaStage = formulaStage.dataset.formulaStage;
        const dialog = formulaStage.closest('.combat-formula-dialog');
        renderFormulaDebug(dialog, readFormulaDraft(dialog.querySelector('form')));
        dialog.querySelector('.formula-stage-detail')?.scrollIntoView({block: 'nearest'});
        return;
      }
      const stepButton = event.target.closest('[data-number-step]');
      if (stepButton) {
        event.preventDefault();
        stepEditorNumber(stepButton);
        return;
      }
      const unitButton = event.target.closest('[data-unit-id]');
      if (unitButton) {
        state.selectedUnitId = unitButton.dataset.unitId;
        renderEditor();
        paintBattlefieldLive(performance.now());
        return;
      }
      const emptySlot = event.target.closest('.combat-slot.empty[data-slot]');
      if (emptySlot) {
        openGridContextMenu(event);
        return;
      }
      const button = event.target.closest('[data-action], [data-tab]');
      if (!button) return;
      if (button.closest('.combat-slot-menu')) closeGridContextMenu();
      if (button.dataset.tab) {
        state.inspectorTab = button.dataset.tab;
        renderInspector();
        return;
      }
      const actions = {
        'new-scenario': newScenario,
        'duplicate-scenario': duplicateScenario,
        'rename-scenario': renameScenario,
        'delete-scenario': deleteScenario,
        'save-scenario': () => savePlanningNow(true),
        'export-scenario': exportScenario,
        'import-scenario': () => root.querySelector('[data-control="import-file"]').click(),
        'toggle-run': toggleRun,
        'zoom-out': () => changeBattlefieldZoom(-1),
        'zoom-in': () => changeBattlefieldZoom(1),
        step: stepBattle,
        reset: resetBattle,
        'run-to-end': runToEnd,
        'open-weapon-library': () => openWeaponLibrary(button.dataset.hand),
        'cancel-weapon-library': () => root.querySelector('.combat-weapon-library-dialog').close(),
        'apply-weapon-preset': applyWeaponPreset,
        'open-martial-library': () => openMartialLibrary(Number(button.dataset.index)),
        'cancel-martial-library': () => root.querySelector('.combat-martial-library-dialog').close(),
        'apply-martial-preset': applyMartialPreset,
        'preview-martial-preset': previewMartialPreset,
        formula: () => {
          renderFormulaDialog();
          root.querySelector('.combat-formula-dialog').showModal();
        },
        'reset-formula': () => {
          const dialog = root.querySelector('.combat-formula-dialog');
          Object.entries(Engine.DEFAULT_FORMULA).forEach(([key, value]) => {
            if (key === 'protectionMultipliers') return;
            const input = dialog.querySelector(`[data-formula-field="${key}"]`);
            if (input) input.value = value;
          });
          Engine.DEFAULT_FORMULA.protectionMultipliers.forEach((value, index) => {
            const input = dialog.querySelector(`[data-formula-field="protection${index}"]`);
            if (input) input.value = value;
          });
          refreshFormulaReference(dialog);
          toast('表单已恢复新版安全预设；点击“应用”后才会生效');
        },
        'formula-jump-parameters': () => {
          const dialog = button.closest('.combat-formula-dialog');
          state.formulaTab = 'parameters';
          updateFormulaTabVisibility(dialog);
          dialog.querySelector('.combat-formula-scroll').scrollTop = 0;
        },
        'cancel-formula': () => root.querySelector('.combat-formula-dialog').close(),
        'cancel-prompt': () => closePrompt(false),
        'confirm-prompt': () => closePrompt(true),
        'apply-formula': () => {
          const dialog = root.querySelector('.combat-formula-dialog');
          applyFormula(dialog.querySelector('form'));
          dialog.close();
        },
        'add-unit': () => addUnit(button.dataset.team, button.dataset.position),
        'context-add-unit': () => addUnit(button.dataset.team, button.dataset.position),
        'context-delete-unit': () => deleteUnitById(button.dataset.contextUnitId),
        'context-restore-hp': () => restoreUnitHp(button.dataset.contextUnitId),
        'duplicate-unit': duplicateUnit,
        'delete-unit': deleteUnit,
        'add-action': addAction,
        'add-custom-action': addCustomAction,
        'delete-action': () => deleteAction(Number(button.dataset.index)),
        'export-log': exportLog,
        'clear-log': () => {
          state.engine.events = [];
          state.lastEventMessage = '本场日志显示已清空；战斗运行不受影响。';
          render();
        },
        'export-stats': exportStats,
        'run-batch': runBatch,
        'cancel-batch': cancelBatch,
        'export-batch': exportBatch
      };
      actions[button.dataset.action]?.();
    });

    root.querySelector('.combat-formula-dialog form').addEventListener('submit', event => {
      event.preventDefault();
      applyFormula(event.currentTarget);
      root.querySelector('.combat-formula-dialog').close();
    });
    root.querySelector('.combat-weapon-library-dialog form').addEventListener('submit', event => {
      event.preventDefault();
      applyWeaponPreset();
    });
    root.querySelector('.combat-martial-library-dialog form').addEventListener('submit', event => {
      event.preventDefault();
      applyMartialPreset();
    });
    root.querySelector('.combat-prompt-dialog form').addEventListener('submit', event => {
      event.preventDefault();
      closePrompt(true);
    });

    root.addEventListener('dragstart', event => {
      const card = event.target.closest('[data-unit-id]');
      if (!card) return;
      event.dataTransfer.setData('text/plain', card.dataset.unitId);
      event.dataTransfer.effectAllowed = 'move';
      card.classList.add('dragging');
    });
    root.addEventListener('dragend', event => event.target.closest('[data-unit-id]')?.classList.remove('dragging'));
    root.addEventListener('dragover', event => {
      const slot = event.target.closest('[data-slot]');
      if (!slot) return;
      event.preventDefault();
      slot.classList.add('drag-over');
    });
    root.addEventListener('dragleave', event => event.target.closest('[data-slot]')?.classList.remove('drag-over'));
    root.addEventListener('drop', event => {
      const slot = event.target.closest('[data-slot]');
      if (!slot) return;
      event.preventDefault();
      slot.classList.remove('drag-over');
      const id = event.dataTransfer.getData('text/plain');
      const unit = state.engine.getUnit(id);
      if (!unit || unit.config.team !== slot.dataset.team) return toast('单位只能在本方九宫格内移动', true);
      try {
        state.engine.moveUnit(id, slot.dataset.slot);
        updateScenarioFromEngine();
        render();
      } catch (error) {
        toast(error.message, true);
      }
    });

    document.querySelectorAll('[data-app-page]').forEach(button => {
      button.addEventListener('click', () => switchPage(button.dataset.appPage));
    });
  }

  function switchPage(page) {
    const next = page === 'combat' ? 'combat' : 'map';
    document.querySelectorAll('[data-app-page]').forEach(button => {
      const active = button.dataset.appPage === next;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('map-planning-page')?.classList.toggle('active', next === 'map');
    document.getElementById('combat-simulation-page')?.classList.toggle('active', next === 'combat');
    getStore()?.setPage?.(next);
    if (next === 'combat') {
      state.effectRuntime?.resume();
      state.martialRuntime?.resume();
      render();
      sizeBattlefieldStage(true);
    } else {
      state.effectRuntime?.pause();
      state.martialRuntime?.pause();
    }
  }

  function animationFrame(timestamp) {
    const delta = state.lastFrameAt ? Math.min(0.1, (timestamp - state.lastFrameAt) / 1000) : 0;
    state.lastFrameAt = timestamp;
    if (state.engine?.status === 'running' && delta > 0) {
      state.engine.advance(delta * state.speed, {snapshot: false});
      paintBattlefieldLive(timestamp);
      const finished = state.engine.status === 'finished';
      if (timestamp - state.lastPaintAt >= 120 || finished) {
        state.lastPaintAt = timestamp;
        renderScoreboard();
        if (finished) renderToolbar();
      }
      const choosingStatsMetric = state.inspectorTab === 'stats'
        && document.activeElement?.matches?.('[data-control="stats-metric"]');
      if ((timestamp - state.lastInspectorPaintAt >= 300 || finished) && (!choosingStatsMetric || finished)) {
        state.lastInspectorPaintAt = timestamp;
        renderInspector();
      }
    }
    state.effectRuntime?.frame({
      realNow: timestamp,
      battleTime: state.engine?.time || 0,
      delta,
      speed: state.speed,
      status: state.engine?.status || 'setup'
    });
    state.frameId = window.requestAnimationFrame(animationFrame);
  }

  function refreshFromStore() {
    if (!state.initialized) return;
    const incoming = readPlanningContainer();
    const currentSerialized = JSON.stringify(state.planning);
    if (JSON.stringify(incoming) === currentSerialized) return;
    state.planning = incoming;
    const scenario = incoming.scenarios.find(item => item.id === incoming.activeScenarioId) || incoming.scenarios[0];
    attachEngine(scenario);
    render();
  }

  function init() {
    initializeData();
    renderShell();
    initializeEffectRuntime();
    initializeMartialRuntime();
    bindEvents();
    render();
    state.initialized = true;
    state.resizeObserver = new ResizeObserver(() => sizeBattlefieldStage(true));
    const battlefield = root.querySelector('.combat-battlefield');
    if (battlefield) state.resizeObserver.observe(battlefield);
    state.frameId = window.requestAnimationFrame(animationFrame);
    window.addEventListener('mud:planning-loaded', refreshFromStore);
    window.addEventListener('mud-planning-loaded', refreshFromStore);
    window.addEventListener('beforeunload', () => {
      if (state.saveTimer) savePlanningNow(false);
      state.resizeObserver?.disconnect();
      window.cancelAnimationFrame(state.frameId);
      state.effectRuntime?.destroy();
      state.martialRuntime?.destroy();
    });
  }

  init();
})();

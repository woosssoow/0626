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
    POSITIONS, POSITION_LABELS, WEAPON_PRESETS, WEAPON_TYPE_LABELS,
    MARTIAL_TYPE_LABELS,
    formationDisplayRows, formationDisplayPositions,
    pickUniqueUnitNamePreset,
    clone, clamp, normalizeFormula, normalizeScenario, defaultScenario, defaultUnit,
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
  const CLIENT_UI_SPEC_VERSION = '3.19';
  const CLIENT_VIEWPORT = Object.freeze({id: '390x844', width: 390, height: 844, label: '390 × 844'});
  const CLIENT_SPEED_OPTIONS = Object.freeze([0.5, 1, 1.5, 2, 3, 4]);
  const COMBAT_FLOAT_MS = 620;
  const COMBAT_FLOAT_CLEANUP_MS = 760;
  const MOBILE_CRIT_FLOAT_MS = 960;
  const MOBILE_CRIT_FLOAT_CLEANUP_MS = 1140;
  const MOBILE_DAMAGE_FLOAT_MS = 660;
  const MOBILE_PARRY_FLOAT_MS = 580;
  const MOBILE_CRIT_SHAKE_MS = 130;
  const CLIENT_FORMATION_INTRO_MS = 1900;
  const CLIENT_FORMATION_CUE_MS = 1900;
  const CLIENT_STATUS_PAINT_INTERVAL_MS = 80;
  const CLIENT_STATS_REFRESH_MS = 400;
  const FORMATION_ROW_LABELS = Object.freeze(['前阵', '中阵', '后阵']);
  // 手机预览专用的表现测试状态。它们不进入引擎、方案存档、伤害或属性计算。
  const CLIENT_TEST_BUFF_NAMES = Object.freeze([
    '剑意', '轻身', '回春', '神明庇佑', '金钟护体', '铁衣', '聚气', '凝神', '清心', '护元',
    '罡气', '疾风', '灵巧', '强身', '坚韧', '洞察', '破势', '锐意', '战意', '热血',
    '守心', '归元', '生机', '活络', '明目', '稳息', '御风', '踏雪', '腾挪', '身轻',
    '神行', '守御', '护脉', '养神', '养气', '固本', '培元', '灵台', '清明', '武胆',
    '虎威', '龙吟', '凤鸣', '鹰眼', '迅捷', '勇武', '不屈', '镇定', '先机', '灵光'
  ]);
  const CLIENT_TEST_DEBUFF_NAMES = Object.freeze([
    '中毒', '破甲', '寒息', '迟滞', '流血', '灼烧', '内伤', '眩晕', '沉默', '定身',
    '击倒', '缴械', '虚弱', '易伤', '盲目', '混乱', '恐惧', '麻痹', '冰封', '缠绕',
    '失衡', '气滞', '经脉阻塞', '心神不宁', '脱力', '破防', '散功', '封穴', '断筋', '软骨',
    '腐蚀', '毒雾', '血咒', '阴寒', '烈毒', '火毒', '剧痛', '重创', '震慑', '迟缓',
    '疲惫', '昏沉', '失明', '失聪', '失神', '乱息', '逆气', '破绽', '锁脉', '气弱'
  ]);
  // 五十种增益和五十种减益分别复用同一分布：平均 6 秒，最长 20 秒。
  const CLIENT_TEST_STATUS_DURATIONS = Object.freeze([
    ...[3, 4, 5, 6, 7, 7, 8].flatMap(duration => Array(7).fill(duration)),
    20
  ]);
  const CLIENT_TEST_STATUS_POOL = Object.freeze([
    ...CLIENT_TEST_BUFF_NAMES.map((name, index) => Object.freeze({
      id: `client_buff_${String(index + 1).padStart(2, '0')}`,
      name, nature: 'buff', duration: CLIENT_TEST_STATUS_DURATIONS[index], target: 'targets'
    })),
    ...CLIENT_TEST_DEBUFF_NAMES.map((name, index) => Object.freeze({
      id: `client_debuff_${String(index + 1).padStart(2, '0')}`,
      name, nature: 'debuff', duration: CLIENT_TEST_STATUS_DURATIONS[index], target: 'targets'
    }))
  ]);
  const JINGHONG_RANDOM_STATUS_PRESET_ID = 'jinghong_sword';

  function clientTestStatusNamed(name) {
    return CLIENT_TEST_STATUS_POOL.find(item => item.name === name);
  }

  const CLIENT_TEST_STATUS_BY_PRESET = Object.freeze({
    cloud_piercing_sword: clientTestStatusNamed('破甲'),
    meteor_chasing_moon: clientTestStatusNamed('轻身'),
    soul_chasing_dart: clientTestStatusNamed('中毒'),
    frost_meridian_finger: clientTestStatusNamed('寒息'),
    spring_return_art: clientTestStatusNamed('回春'),
    flower_guard_bell: clientTestStatusNamed('神明庇佑'),
    golden_bell_guard: clientTestStatusNamed('神明庇佑')
  });
  const MAX_FLOATS_PER_TARGET = 6;
  const MAX_FLOATS_TOTAL = 48;
  const COMBAT_FLOAT_SLOTS = [
    {x: 0, y: -3}, {x: -27, y: -7}, {x: 29, y: -10},
    {x: -15, y: 14}, {x: 18, y: 17}, {x: -41, y: 10},
    {x: 42, y: 7}, {x: 1, y: 24}
  ];
  const MOBILE_FLOAT_FAN_SLOTS = Object.freeze([
    Object.freeze({x: -22, y: -12, driftX: -16}),
    Object.freeze({x: 2, y: -24, driftX: 0}),
    Object.freeze({x: 24, y: -10, driftX: 18}),
    Object.freeze({x: -14, y: 4, driftX: -12}),
    Object.freeze({x: 16, y: 4, driftX: 14}),
    Object.freeze({x: 0, y: -32, driftX: 0})
  ]);
  const cardEffectRevisions = new WeakMap();
  const clientLogUnitSnapshots = new WeakMap();
  const dyingHitFlashBoundActors = new WeakSet();
  const isStandalonePreview = Boolean(window.__mudCombatStandalonePreview);
  const hasStandaloneWindowBridge = typeof window.jiuzhouNative?.toggleCombatPreviewWindow === 'function';

  const state = {
    planning: {schemaVersion: 1, activeScenarioId: '', scenarios: [], scene: {layers: []}},
    scenario: null,
    engine: null,
    selectedUnitId: '',
    inspectorTab: 'stats',
    statsMetric: 'damageDealt',
    logFilter: 'all',
    speed: 1,
    battlefieldZoom: 1,
    effectMode: CombatEffects.DEFAULT_EFFECT_ID,
    clientPreview: isStandalonePreview,
    standaloneBridgeActive: false,
    standaloneWindowOpen: false,
    standaloneWindowPinned: true,
    lastPreviewSyncSignature: '',
    previewBridgeUnsubscribes: [],
    clientActorId: '',
    clientDebugMode: false,
    clientTargetId: '',
    clientActionRailSelectedId: '',
    clientActionRailLastStrikeKey: '',
    clientActionRailStrikeTimer: 0,
    clientStatsOpen: false,
    clientStatsMetric: 'damageDealt',
    lastClientStatsPaintAt: 0,
    effectRuntime: null,
    martialRuntime: null,
    paperdollPlayer: null,
    paperdollActions: [],
    paperdollLibraryReady: false,
    paperdollActiveExecutions: new Set(),
    paperdollCompletedPresentation: null,
    paperdollChangeUnsubscribe: null,
    sceneLayerController: null,
    pendingMartialExecutions: new Map(),
    martialFlushQueued: false,
    martialHpPresentation: new Map(),
    impactTimers: new Set(),
    presentationClock: {realAt: 0, virtualNow: 0},
    clientFormationIntroTimer: 0,
    clientFormationCueTimer: 0,
    clientFormationCueFrame: 0,
    clientFormationBreakRaf: 0,
    clientFormationBreakFx: null,
    clientFormationCue: null,
    clientFrontlines: {ally: -1, enemy: -1},
    lastClientFormationExecutionId: '',
    clientTestStatuses: new Map(),
    clientTestStatusApplications: new Set(),
    clientJinghongStatusExecutions: new Set(),
    clientTestStatusSequence: 0,
    lastClientStatusPaintAt: 0,
    clientStatusPointer: null,
    clientStatusSuppressClickUntil: 0,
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
    clientCombatLogEngine: null,
    clientCombatLogEvents: null,
    clientCombatLogLength: -1,
    clientCombatLogLastEvent: null,
    clientCombatLogHost: null,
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

  function normalizeCombatScene(source) {
    const raw = source && typeof source === 'object' && !Array.isArray(source) ? source : {};
    const validId = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;
    const sceneNumber = (value, fallback, minimum, maximum) => {
      const parsed = typeof value === 'number' ? value : typeof value === 'string' && value.trim() ? Number(value) : NaN;
      return Number.isFinite(parsed) ? Math.min(maximum, Math.max(minimum, parsed)) : fallback;
    };
    const normalizeLayerList = input => {
      const list = [];
      const seenIds = new Set();
      for (const item of Array.isArray(input) ? input : []) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
        const id = typeof item.id === 'string' ? item.id.trim() : '';
        const assetId = typeof item.assetId === 'string' ? item.assetId.trim() : '';
        if (!validId.test(id) || !validId.test(assetId) || seenIds.has(id)) continue;
        seenIds.add(id);
        const name = typeof item.name === 'string' ? item.name.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 120) : '';
        list.push({
          id, assetId, name: name || assetId,
          visible: item.visible !== false,
          locked: item.locked === true,
          x: sceneNumber(item.x, .5, -1, 2),
          y: sceneNumber(item.y, .5, -1, 2),
          scaleX: sceneNumber(item.scaleX, 1, .05, 20),
          scaleY: sceneNumber(item.scaleY, 1, .05, 20),
          rotation: sceneNumber(item.rotation, 0, -360, 360),
          fit: item.fit === 'contain' ? 'contain' : 'cover'
        });
      }
      return list;
    };
    const groups = [];
    const seenGroupIds = new Set();
    for (const item of Array.isArray(raw.groups) ? raw.groups : []) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
      const id = typeof item.id === 'string' ? item.id.trim() : '';
      if (!validId.test(id) || seenGroupIds.has(id)) continue;
      seenGroupIds.add(id);
      const name = typeof item.name === 'string' ? item.name.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 80) : '';
      groups.push({
        id,
        name: name || `场景 ${groups.length + 1}`,
        layers: normalizeLayerList(item.layers)
      });
    }
    let layers = normalizeLayerList(raw.layers);
    let activeGroupId = '';
    if (groups.length) {
      const requested = typeof raw.activeGroupId === 'string' ? raw.activeGroupId.trim() : '';
      const active = groups.find(group => group.id === requested) || groups[0];
      activeGroupId = active.id;
      layers = active.layers.map(layer => ({...layer}));
    }
    const formationAnchors = {};
    const sourceAnchors = raw.formationAnchors;
    for (const position of POSITIONS) {
      const point = sourceAnchors?.[position];
      if (!point || typeof point !== 'object') continue;
      const x = sceneNumber(point.x, NaN, .02, .48);
      const y = sceneNumber(point.y, NaN, .02, .98);
      if (Number.isFinite(x) && Number.isFinite(y)) formationAnchors[position] = {x, y};
    }
    const result = {layers};
    if (groups.length) {
      result.groups = groups;
      result.activeGroupId = activeGroupId;
    }
    if (Object.keys(formationAnchors).length === POSITIONS.length) result.formationAnchors = formationAnchors;
    return result;
  }

  function normalizePlanningContainer(source) {
    const input = source && typeof source === 'object' ? source : {};
    const scenarios = (Array.isArray(input.scenarios) ? input.scenarios : [])
      .map(item => normalizeSimulatorScenario(item));
    if (!scenarios.length) scenarios.push(defaultScenario());
    const activeScenarioId = scenarios.some(item => item.id === input.activeScenarioId)
      ? input.activeScenarioId
      : scenarios[0].id;
    return {schemaVersion: 1, activeScenarioId, scenarios, scene: normalizeCombatScene(input.scene)};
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

  function isStaticPlannerMode() {
    return !isStandalonePreview && state.standaloneBridgeActive;
  }

  function buildPreviewSyncPayload() {
    const payload = clone(state.planning);
    payload.__previewContext = {
      martialSystem: currentMartialStoreData(),
      buffSystem: currentBuffStoreData(),
      itemSimulation: currentItemStoreData(),
      formulaParameters: (() => {
        try { return clone(window.__mudFormulaStore?.peek?.() || window.__mudFormulaStore?.get?.() || null); }
        catch (_) { return null; }
      })()
    };
    return payload;
  }

  function hydrateStandalonePreviewStores(ctx) {
    if (!isStandalonePreview || !ctx || typeof ctx !== 'object') return false;
    const makeReadStore = value => ({
      get: () => clone(value),
      peek: () => value
    });
    if (ctx.martialSystem && Array.isArray(ctx.martialSystem.martialArts)) {
      window.__mudMartialStore = makeReadStore(ctx.martialSystem);
    }
    if (ctx.buffSystem && Array.isArray(ctx.buffSystem.buffs)) {
      window.__mudBuffStore = makeReadStore(ctx.buffSystem);
    }
    if (ctx.itemSimulation && Array.isArray(ctx.itemSimulation.items)) {
      window.__mudItemStore = makeReadStore(ctx.itemSimulation);
    }
    if (ctx.formulaParameters && typeof ctx.formulaParameters === 'object') {
      window.__mudFormulaStore = makeReadStore(ctx.formulaParameters);
    }
    return true;
  }

  function pushCombatPreviewSnapshot(force = false) {
    if (isStandalonePreview || !state.standaloneBridgeActive || !window.jiuzhouNative?.syncCombatPreviewSnapshot) return;
    try {
      const snapshot = buildPreviewSyncPayload();
      const signature = JSON.stringify(snapshot);
      if (!force && signature === state.lastPreviewSyncSignature) return;
      state.lastPreviewSyncSignature = signature;
      window.jiuzhouNative.syncCombatPreviewSnapshot(snapshot).catch(() => {});
    } catch (error) {
      console.warn('同步手机客户端预览窗口失败', error);
    }
  }

  function applyIncomingPreviewSnapshot(snapshot) {
    if (!isStandalonePreview || !snapshot || typeof snapshot !== 'object') return;
    const previewCtx = snapshot.__previewContext && typeof snapshot.__previewContext === 'object' ? snapshot.__previewContext : null;
    if (previewCtx) hydrateStandalonePreviewStores(previewCtx);
    const incoming = normalizePlanningContainer(snapshot);
    const ctxSig = previewCtx ? JSON.stringify(previewCtx) : '';
    const signature = JSON.stringify({incoming, ctxSig});
    if (signature === state.lastPreviewSyncSignature && state.initialized) return;
    const scenarioChanged = !state.initialized
      || ctxSig !== (state.lastPreviewCtxSignature || '')
      || state.planning.activeScenarioId !== incoming.activeScenarioId
      || JSON.stringify(state.planning.scenarios) !== JSON.stringify(incoming.scenarios);
    state.lastPreviewSyncSignature = signature;
    state.lastPreviewCtxSignature = ctxSig;
    state.planning = incoming;
    if (!scenarioChanged) {
      state.sceneLayerController?.refresh();
      return;
    }
    const scenario = incoming.scenarios.find(item => item.id === incoming.activeScenarioId) || incoming.scenarios[0];
    attachEngine(scenario, {keepSelection: true});
    render();
    state.sceneLayerController?.refresh();
  }

  function replaceActiveScenario(scenario, persist = true) {
    const normalized = normalizeSimulatorScenario(scenario);
    const index = activeScenarioIndex();
    if (index >= 0) state.planning.scenarios[index] = normalized;
    else state.planning.scenarios.push(normalized);
    state.planning.activeScenarioId = normalized.id;
    state.scenario = normalized;
    if (persist) scheduleSave();
    if (state.initialized) pushCombatPreviewSnapshot();
    return normalized;
  }

  function savePlanningNow(showMessage = false) {
    window.clearTimeout(state.saveTimer);
    state.saveTimer = 0;
    if (isStandalonePreview) return;
    if (state.engine) replaceActiveScenario(state.engine.scenario, false);
    const store = getStore();
    try {
      if (store?.save) store.save(clone(state.planning));
      else localStorage.setItem('mud-combat-simulation-fallback', JSON.stringify(state.planning));
      pushCombatPreviewSnapshot();
      if (showMessage) toast('战斗方案已保存；本场运行态与日志未写入存档');
    } catch (error) {
      toast(`保存失败：${error.message}`, true);
    }
  }

  function scheduleSave() {
    window.clearTimeout(state.saveTimer);
    state.saveTimer = window.setTimeout(() => savePlanningNow(false), 700);
  }

  function resolveSkillPaperdollBinding(action) {
    if (!action || action.presentationMode === 'svg') return null;
    const pb = action.paperdollBinding;
    if (!pb || typeof pb !== 'object') return null;
    const mode = pb.mode === 'combo' ? 'composed' : 'full';
    const hasSingle = mode === 'full' && typeof pb.clipId === 'string' && pb.clipId.trim();
    const comboList = Array.isArray(pb.strikeClipIds) && pb.strikeClipIds.length
      ? pb.strikeClipIds.filter(Boolean)
      : (Array.isArray(pb.comboClipIds) ? pb.comboClipIds.filter(Boolean) : []);
    const hasComposed = mode === 'composed' && (comboList.length > 0 || Boolean(pb.startupClipId) || Boolean(pb.recoveryClipId) || Boolean(pb.clipId));
    if (!hasSingle && !hasComposed) return null;
    const binding = {
      attackMode: mode,
      attack: String(pb.clipId || comboList[0] || ''),
      attackStartup: mode === 'composed' ? String(pb.startupClipId || '') : '',
      attackRecovery: mode === 'composed' ? String(pb.recoveryClipId || '') : ''
    };
    const rawSegments = Array.isArray(action.segments) && action.segments.length
      ? action.segments
      : [{ powerRatio: 1, markerId: String(pb.impactMarkerId || '') }];
    const segments = mode === 'composed' && comboList.length
      ? comboList.map((clipId, idx) => ({
          power: rawSegments[idx]?.powerRatio ?? rawSegments[idx]?.power ?? (1 / comboList.length),
          clipId: String(clipId),
          markerId: String(rawSegments[idx]?.markerId || '')
        }))
      : rawSegments.map(seg => ({
          power: seg?.powerRatio ?? seg?.power ?? 1,
          markerId: String(seg?.markerId || '')
        }));
    return { binding, segments, presentationMode: action.presentationMode || 'paperdoll' };
  }

  function planBattlePresentation(payload) {
    if (payload.source !== 'skill') return state.paperdollPlayer?.planFor(payload);
    const skillBind = resolveSkillPaperdollBinding(payload.action);
    if (skillBind && state.paperdollPlayer?.planFor) {
      const plan = state.paperdollPlayer.planFor({
        ...payload,
        segments: skillBind.segments,
        bindingOverride: skillBind.binding
      });
      if (plan && (plan.clipId || plan.composed)) return plan;
    }
    const profile = MartialEffects.getPerformance(payload.action?.presentationId);
    const count = clamp(number(payload.action?.targetCount, 1), 1, 9);
    const impactDelay = number(profile?.impactDelay, 260);
    const stagger = number(profile?.stagger, 45);
    const durationMs = Math.max(
      600,
      number(profile?.duration, 900) + 260,
      number(profile?.titleDuration, 0) + 120,
      impactDelay + (count - 1) * stagger + COMBAT_FLOAT_MS
    );
    return {durationMs, impacts: [{segmentIndex: 0, atMs: 0}]};
  }

  function attachEngine(scenario, options = {}) {
    state.runToken += 1;
    state.suppressCombatPresentation = false;
    state.paperdollPlayer?.resetPlayback();
    resetPaperdollHudPositions();
    clearCombatPresentation();
    clearClientFormationPresentation();
    clearClientTestStatuses();
    state.paperdollActiveExecutions.clear();
    state.paperdollCompletedPresentation = null;
    state.clientActionRailSelectedId = '';
    clearClientActionRailStrike();
    state.scenario = normalizeSimulatorScenario(scenario);
    state.engine = new BattleSimulation(state.scenario, {
      presentationPlanner: planBattlePresentation
    });
    state.clientFrontlines = {
      ally: state.engine.effectiveRow('ally'),
      enemy: state.engine.effectiveRow('enemy')
    };
    state.engine.onEvent(event => {
      const logUnits = {};
      for (const id of [event.actorId, event.targetId]) {
        if (!id || logUnits[id]) continue;
        const config = state.engine.getUnit(id)?.config;
        if (config) logUnits[id] = {config: {name: config.name, team: config.team}};
      }
      clientLogUnitSnapshots.set(event, logUnits);
      state.lastEventMessage = event.message || event.type;
      const suppressVisualCombat = state.suppressCombatPresentation || isStaticPlannerMode();
      if (event.type === 'battle_start') showClientFormationIntro();
      if (!suppressVisualCombat && event.type === 'action_start') {
        if (state.clientPreview && event.source === 'basic_main') {
          const actorTeam = state.engine.getUnit(event.actorId)?.config.team || 'ally';
          triggerClientActionRailStrike(actorTeam, `${event.executionId || ''}:${event.actorId || ''}`);
        }
        let skillBind = null;
        if (event.source === 'skill') {
          const actor = state.engine.getUnit(event.actorId);
          const action = actor?.config.actions.find(item => item.id === event.actionId);
          skillBind = resolveSkillPaperdollBinding(action);
        }
        const played = skillBind
          ? state.paperdollPlayer?.playAction({ ...event, segments: skillBind.segments }, skillBind.binding)
          : state.paperdollPlayer?.playAction(event);
        if (played) {
          state.paperdollActiveExecutions.add(event.executionId);
        }
      }
      const paperdollExecution = event.executionId && state.paperdollActiveExecutions.has(event.executionId);
      if (!suppressVisualCombat && event.type === 'damage' && (event.source === 'basic_main' || paperdollExecution) && event.targetId) {
        state.paperdollPlayer?.playReaction(event);
      }
      if (!suppressVisualCombat && event.type === 'damage' && event.dyingHit) {
        flashPaperdollDyingHit(event.targetId);
      }
      if (!suppressVisualCombat && state.clientPreview && ['status_applied', 'status_refreshed', 'status_expired', 'status_dispelled', 'status_tick'].includes(event.type) && event.targetId) {
        renderClientTestStatusArea(event.targetId, presentationNow(), event.type === 'status_applied');
      }
      if (!suppressVisualCombat
        && (event.type === 'cast_start' || (event.source === 'skill' && ['damage', 'heal', 'shield'].includes(event.type)))) {
        const actor = state.engine.getUnit(event.actorId);
        const action = actor?.config.actions.find(item => item.id === event.actionId);
        presentClientFormationActionCue(actor, action, event.executionId, event.primaryTargetId || event.targetId);
      }
      if (!suppressVisualCombat && state.clientPreview
        && event.source === 'skill' && ['damage', 'heal', 'shield'].includes(event.type)) {
        const actor = state.engine.getUnit(event.actorId);
        const action = actor?.config.actions.find(item => item.id === event.actionId);
        const target = state.engine.getUnit(event.targetId);
        applyClientActionTestStatuses(actor, action, target ? [target] : [], event.executionId || event.id);
      }
      if (!suppressVisualCombat && event.type === 'damage' && event.actorId && event.targetId) {
        const actor = state.engine.getUnit(event.actorId);
        const action = event.source === 'skill' ? actor?.config.actions.find(item => item.id === event.actionId) : null;
        if (paperdollExecution) {
          presentCombatResult(event);
          if (action?.presentationMode === 'paperdoll_plus_svg' && (event.segmentIndex ?? 0) === 0) {
            queueMartialOutcome(event, {visualOnly: true});
          }
        }
        else if (event.source === 'skill') queueMartialOutcome(event);
        else presentDamageEvent(event);
      }
      if (!suppressVisualCombat
        && (event.type === 'no_target' || event.type === 'action_failed')
        && event.actorId && ['main', 'off', 'fist'].includes(event.hand)) {
        presentNoTargetEvent(event);
      }
      if (!suppressVisualCombat && ['heal', 'shield'].includes(event.type) && event.targetId) {
        const actor = state.engine.getUnit(event.actorId);
        const action = event.source === 'skill' ? actor?.config.actions.find(item => item.id === event.actionId) : null;
        if (paperdollExecution) {
          presentCombatResult(event);
          if (action?.presentationMode === 'paperdoll_plus_svg' && (event.segmentIndex ?? 0) === 0) {
            queueMartialOutcome(event, {visualOnly: true});
          }
        }
        else if (event.source === 'skill') queueMartialOutcome(event);
        else presentCombatResult(event);
      }
      if (!suppressVisualCombat && event.type === 'cast_start' && event.executionId) {
        const actor = state.engine.getUnit(event.actorId);
        const action = actor?.config.actions.find(item => item.id === event.actionId);
        if (!paperdollExecution || action?.presentationMode === 'paperdoll_plus_svg') {
          presentMartialCast(event);
        }
      }
      if (['action_failed', 'action_interrupted'].includes(event.type) && event.executionId) {
        state.martialRuntime?.cancel(event.executionId, false);
      }
      syncClientFrontlineCue(event);
      if (event.type === 'action_complete' && event.executionId) {
        state.paperdollPlayer?.completeAction?.(event);
        paintPaperdollHudPositions();
        if (event.source === 'basic_main') {
          state.paperdollCompletedPresentation = {
            executionId: event.executionId,
            elapsedMs: event.durationMs,
            durationMs: event.durationMs,
            complete: true
          };
        }
        state.paperdollActiveExecutions.delete(event.executionId);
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
      <div class="combat-client-preview-tools" aria-label="手机客户端预览工具">
        <div class="combat-client-preview-control-row">
          <button type="button" class="combat-client-preview-primary" data-action="toggle-run">开始</button>
          <button type="button" data-action="reset">重置本场</button>
          <button type="button" class="combat-client-preview-pin active" data-action="toggle-preview-pin" aria-pressed="true" title="窗口置顶，方便边编辑边观察" hidden>📌 已置顶</button>
          <button type="button" data-action="exit-client-preview">退出预览</button>
          <button type="button" class="combat-client-debug-toggle" data-action="toggle-client-debug" aria-pressed="false" title="调试模式：未开战也能释放招式并触发真实动作、特效、Buff 与扣血">调试模式</button>
        </div>
        <button type="button" class="combat-client-martial-auto" data-action="toggle-client-martial-auto" aria-pressed="true"><span>武学自动释放</span><strong data-role="client-martial-auto-state">已开启</strong></button>
        <label class="combat-client-speed">整体播放速度
          <select data-control="client-speed" aria-label="手机客户端预览整体播放速度">${optionList(CLIENT_SPEED_OPTIONS.map(value => String(value)), '1', Object.fromEntries(CLIENT_SPEED_OPTIONS.map(value => [String(value), `${value}×`])) )}</select>
        </label>
        <div class="combat-client-actor-bar" data-role="client-actor-bar" role="group" aria-label="切换操作单位" hidden></div>
        <div class="combat-client-debug-bar" data-role="client-debug-bar" hidden>
          <span class="combat-client-debug-badge">调试中 · 无CD/免蓝耗限制</span>
          <div class="combat-client-debug-actions">
            <button type="button" data-action="debug-restore-all">全员满血满蓝</button>
            <button type="button" data-action="debug-clear-statuses">清空状态</button>
          </div>
        </div>
      </div>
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
        <button type="button" data-action="reset">重置本场</button>
        <button type="button" class="combat-client-preview-toggle" data-action="toggle-client-preview" aria-pressed="false">手机客户端预览</button>
        <button type="button" data-action="step">单步到事件</button>
        <button type="button" class="combat-quick-resolve" data-action="run-to-end">快速结算</button>
        <label class="combat-speed-control">速度
          <select data-control="speed">${optionList(['0.25', '0.5', '1', '1.5', '2', '3', '4', '5', '10', '20'], '1', {'0.25': '0.25×', '0.5': '0.5×', '1': '1×', '1.5': '1.5×', '2': '2×', '3': '3×', '4': '4×', '5': '5×', '10': '10×', '20': '20×'})}</select>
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
            <div class="combat-client-action-rail" role="group" aria-label="全员普攻行动进度">
              <span class="combat-client-action-rail-readout is-idle" data-role="client-action-rail-readout" aria-live="polite"></span>
              <div class="combat-client-action-track" data-role="client-action-track"></div>
            </div>
            <div class="combat-battlefield"></div>
            <section class="combat-client-stats-drawer" aria-label="手机客户端实时统计"></section>
          </div>
          <section class="combat-client-battle-log" role="log" aria-label="战斗文字记录" aria-live="off"></section>
          <section class="combat-client-action-dock" aria-label="手机客户端战斗操作"></section>
          <div class="combat-live-events" aria-live="polite"></div>
        </main>
        <div class="combat-column-resizer" data-column-resizer="right" role="separator" aria-orientation="vertical" aria-label="调整战斗布局与统计区域宽度" title="左右拖动调整区域宽度"></div>
        <aside class="combat-inspector-panel">
          <div class="combat-inspector-tabs">
            <button type="button" data-tab="scene">场景图层</button>
            <button type="button" data-tab="stats">实时统计</button>
            <button type="button" data-tab="log">事件日志</button>
            <button type="button" data-tab="batch">批量校准</button>
          </div>
          <div class="combat-inspector-scene-pane" hidden></div>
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

  function clientPreviewState() {
    return {
      enabled: state.clientPreview,
      viewport: CLIENT_VIEWPORT.id,
      width: CLIENT_VIEWPORT.width,
      height: CLIENT_VIEWPORT.height,
      specVersion: CLIENT_UI_SPEC_VERSION,
      speed: state.speed
    };
  }

  function syncStandaloneWindowButtons() {
    const staticMode = isStaticPlannerMode();
    const toggle = root.querySelector('[data-action="toggle-client-preview"]');
    if (toggle) {
      const active = staticMode ? state.standaloneWindowOpen : state.clientPreview;
      toggle.classList.toggle('active', active);
      toggle.setAttribute('aria-pressed', String(active));
      if (staticMode) {
        toggle.textContent = active ? '隐藏手机预览' : '手机客户端预览';
        toggle.title = active ? '点击隐藏独立手机预览窗口（保留位置与状态）' : '弹出独立常驻的手机客户端预览窗口';
      }
    }
    const pinBtn = root.querySelector('[data-action="toggle-preview-pin"]');
    if (pinBtn) {
      pinBtn.hidden = !isStandalonePreview;
      pinBtn.classList.toggle('active', state.standaloneWindowPinned);
      pinBtn.setAttribute('aria-pressed', String(state.standaloneWindowPinned));
      pinBtn.textContent = state.standaloneWindowPinned ? '📌 已置顶' : '📌 置顶';
    }
    const exitBtn = root.querySelector('[data-action="exit-client-preview"]');
    if (exitBtn && isStandalonePreview) {
      exitBtn.textContent = '隐藏窗口';
      exitBtn.title = '隐藏预览窗口（保留位置，再次点击主窗口按钮可重新显示）';
    }
  }

  function applyClientPreview(recenter = true) {
    root.classList.toggle('client-preview-active', state.clientPreview);
    root.classList.toggle('combat-planner-static-mode', isStaticPlannerMode());
    if (!state.clientPreview) resetPaperdollHudPositions();
    root.style.setProperty('--client-preview-width', `${CLIENT_VIEWPORT.width}px`);
    root.style.setProperty('--client-preview-height', `${CLIENT_VIEWPORT.height}px`);
    const clientSpeedInput = root.querySelector('[data-control="client-speed"]');
    if (clientSpeedInput && CLIENT_SPEED_OPTIONS.includes(state.speed)) clientSpeedInput.value = String(state.speed);
    syncStandaloneWindowButtons();
    sizeBattlefieldStage(recenter);
    window.requestAnimationFrame(() => {
      invalidateBattlefieldGeometry();
      syncEffectSurfaceGeometry();
      state.effectRuntime?.resize(readBattlefieldGeometry());
      state.martialRuntime?.resize(readBattlefieldGeometry());
      if (state.clientFormationCue?.kind === 'break') paintClientFormationBreak(state.clientFormationCue);
    });
  }

  function clearClientFormationIntro() {
    cancelCombatPresentationTimer(state.clientFormationIntroTimer);
    state.clientFormationIntroTimer = 0;
    root.classList.remove('client-formation-intro');
  }

  function resetClientFormationCamera() {
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!stage) return;
    stage.style.removeProperty('--formation-cam-x');
    stage.style.removeProperty('--formation-cam-y');
    stage.style.removeProperty('--formation-cam-scale');
    stage.style.removeProperty('--formation-cam-ox');
    stage.style.removeProperty('--formation-cam-oy');
  }

  function stopClientFormationBreakFx() {
    if (state.clientFormationBreakRaf) {
      window.cancelAnimationFrame(state.clientFormationBreakRaf);
      state.clientFormationBreakRaf = 0;
    }
    state.clientFormationBreakFx = null;
    resetClientFormationCamera();
    const layer = root.querySelector('[data-role="client-formation-break-layer"]');
    if (layer) {
      const fxCanvas = layer.querySelector('[data-role="client-formation-fx-canvas"]');
      if (fxCanvas) {
        const ctx = fxCanvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      }
      const vig = layer.querySelector('[data-role="client-formation-vignette"]');
      if (vig) vig.style.opacity = '0';
      const seal = layer.querySelector('[data-role="client-formation-seal"]');
      if (seal) seal.innerHTML = '';
      const shields = layer.querySelector('[data-role="client-formation-shields"]');
      if (shields) shields.innerHTML = '';
    }
  }

  function clearClientFormationCue() {
    cancelCombatPresentationTimer(state.clientFormationCueTimer);
    window.cancelAnimationFrame(state.clientFormationCueFrame);
    state.clientFormationCueTimer = 0;
    state.clientFormationCueFrame = 0;
    state.clientFormationCue = null;
    stopClientFormationBreakFx();
    const notice = root.querySelector('[data-role="client-formation-notice"]');
    if (notice) {
      notice.textContent = '';
      notice.className = 'combat-formation-notice';
    }
    const layer = root.querySelector('[data-role="client-formation-break-layer"]');
    if (layer) {
      layer.className = 'combat-formation-break-layer';
      layer.removeAttribute('style');
    }
    root.querySelectorAll('.combat-slot.client-line-cue, .combat-slot.client-line-exposed')
      .forEach(slot => {
        slot.classList.remove('client-line-cue', 'client-line-exposed');
        slot.style.removeProperty('--formation-slot-index');
        slot.style.removeProperty('--formation-entry-x');
        slot.style.removeProperty('--formation-accent');
      });
  }

  function clearClientFormationPresentation() {
    clearClientFormationIntro();
    clearClientFormationCue();
    state.lastClientFormationExecutionId = '';
  }

  function showClientFormationIntro() {
    if (!state.clientPreview) return;
    clearClientFormationIntro();
    void root.offsetWidth;
    root.classList.add('client-formation-intro');
    state.clientFormationIntroTimer = scheduleCombatPresentation(clearClientFormationIntro, CLIENT_FORMATION_INTRO_MS);
  }

  function paintClientFormationCue() {
    const cue = state.clientFormationCue;
    const notice = root.querySelector('[data-role="client-formation-notice"]');
    const layer = root.querySelector('[data-role="client-formation-break-layer"]');
    window.cancelAnimationFrame(state.clientFormationCueFrame);
    state.clientFormationCueFrame = 0;
    root.querySelectorAll('.combat-slot.client-line-cue, .combat-slot.client-line-exposed')
      .forEach(slot => {
        slot.classList.remove('client-line-cue', 'client-line-exposed');
        slot.style.removeProperty('--formation-slot-index');
        slot.style.removeProperty('--formation-entry-x');
        slot.style.removeProperty('--formation-accent');
      });
    if (layer) {
      layer.className = 'combat-formation-break-layer';
      layer.removeAttribute('style');
    }
    if (!notice) return;
    notice.textContent = cue?.message || '';
    notice.className = 'combat-formation-notice';
    notice.removeAttribute('style');
    if (!cue) return;
    void notice.offsetWidth;
    notice.className = `combat-formation-notice active team-${cue.team} cue-${cue.kind}`;
    const row = ['front', 'middle', 'back'][cue.rowIndex];
    const exposedSlots = [...root.querySelectorAll(`.combat-slot[data-team="${cue.team}"][data-slot^="${row}_"]`)];
    exposedSlots.forEach(slot => slot.classList.add('client-line-cue'));
    if (cue.kind !== 'break' || !layer) return;
    const brokenRow = ['front', 'middle', 'back'][cue.brokenRowIndex];
    if (!brokenRow) return;
    exposedSlots
      .sort((upper, lower) => upper.getBoundingClientRect().top - lower.getBoundingClientRect().top)
      .forEach((slot, index) => {
        slot.classList.add('client-line-exposed');
        slot.style.setProperty('--formation-slot-index', index);
        slot.style.setProperty('--formation-entry-x', cue.team === 'enemy' ? '-7px' : '7px');
        slot.style.setProperty('--formation-accent', cue.team === 'enemy' ? '#f0d496' : '#ee746d');
      });
    state.clientFormationCueFrame = window.requestAnimationFrame(() => paintClientFormationBreak(cue));
  }

  function formationRowBounds(team, rowIndex, stageRect, zoom = 1) {
    const row = ['front', 'middle', 'back'][rowIndex];
    if (!row) return null;
    const rects = [...root.querySelectorAll(`.combat-slot[data-team="${team}"][data-slot^="${row}_"]`)]
      .map(slot => slot.getBoundingClientRect())
      .filter(rect => rect.width > 0 && rect.height > 0);
    if (!rects.length) return null;
    const left = (Math.min(...rects.map(rect => rect.left)) - stageRect.left) / zoom;
    const right = (Math.max(...rects.map(rect => rect.right)) - stageRect.left) / zoom;
    const top = (Math.min(...rects.map(rect => rect.top)) - stageRect.top) / zoom;
    const bottom = (Math.max(...rects.map(rect => rect.bottom)) - stageRect.top) / zoom;
    return {top, bottom, centerX: (left + right) / 2};
  }

  function paintClientFormationBreak(cue) {
    state.clientFormationCueFrame = 0;
    if (state.clientFormationCue !== cue || cue.kind !== 'break') return;
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    const layer = root.querySelector('[data-role="client-formation-break-layer"]');
    const notice = root.querySelector('[data-role="client-formation-notice"]');
    if (!stage || !layer) return;
    const zoom = state.battlefieldZoom || 1;
    const stageRect = stage.getBoundingClientRect();
    const broken = formationRowBounds(cue.team, cue.brokenRowIndex, stageRect, zoom);
    const exposed = formationRowBounds(cue.team, cue.rowIndex, stageRect, zoom);
    if (!broken || !exposed) return;
    const stageW = Math.max(1, stage.offsetWidth || stageRect.width / zoom);
    const stageH = Math.max(1, stage.offsetHeight || stageRect.height / zoom);
    const top = Math.max(4, Math.min(broken.top, exposed.top) - 3);
    const bottom = Math.min(stageH - 4, Math.max(broken.bottom, exposed.bottom) + 3);
    const height = Math.max(40, bottom - top);
    const travelX = exposed.centerX - broken.centerX;
    layer.style.setProperty('--formation-top', `${top}px`);
    layer.style.setProperty('--formation-height', `${height}px`);
    layer.style.setProperty('--formation-break-x', `${broken.centerX}px`);
    layer.style.setProperty('--formation-travel-x', `${travelX}px`);
    layer.style.setProperty('--formation-travel-20', `${travelX * .2}px`);
    layer.style.setProperty('--formation-travel-82', `${travelX * .82}px`);
    layer.className = `combat-formation-break-layer active combo-fx team-${cue.team}`;
    if (notice) {
      notice.style.setProperty('--formation-notice-x', `${broken.centerX + travelX * .52}px`);
      notice.classList.add('combo-seal-active');
    }

    // Launch Scheme F ("王炸混搭") 1:1 Demo hi-DPI Canvas + Camera + Vermilion Seal + Split Shield FX
    const fxCanvas = layer.querySelector('[data-role="client-formation-fx-canvas"]');
    const vig = layer.querySelector('[data-role="client-formation-vignette"]');
    const sealHost = layer.querySelector('[data-role="client-formation-seal"]');
    const shieldHost = layer.querySelector('[data-role="client-formation-shields"]');
    if (!fxCanvas) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    fxCanvas.width = Math.round(stageW * dpr);
    fxCanvas.height = Math.round(stageH * dpr);
    const ctx = fxCanvas.getContext('2d');
    if (!ctx) return;

    const isEnemy = cue.team === 'enemy';
    const dir = travelX >= 0 ? 1 : -1;
    const accent = isEnemy ? '#f0c96e' : '#f87171';
    const hot = isEnemy ? '#fff7db' : '#ffe4e6';
    const bx = broken.centerX;
    const ex = exposed.centerX;
    const midY = (top + bottom) * 0.5;
    const scaleK = Math.max(0.82, Math.min(1.5, stageW / 390));

    // Angle-locked heroic 16.5° diagonal slash geometry matching Demo proportions
    const slashH = Math.min(stageH - 46 * scaleK, Math.max(255 * scaleK, height * 0.84));
    const slashY1 = clamp(midY - slashH * 0.52, 24 * scaleK, stageH * 0.34);
    const slashY2 = Math.min(stageH - 12 * scaleK, slashY1 + slashH);
    const slashDy = Math.max(120, slashY2 - slashY1);
    const slant = slashDy * 0.285;
    const slashX1 = bx - dir * slant * 0.48;
    const slashX2 = bx + dir * slant * 0.52;

    // Build Vermilion/Gold Calligraphy Seal ("破阵" / "阵溃") in clear upper band below progress rail
    if (sealHost) {
      const mainTitle = isEnemy ? '破阵' : '阵溃';
      const sealX = clamp((stageW * 0.5 + bx) * 0.5, stageW * 0.34, stageW * 0.66);
      const sealY = clamp(top - 22 * scaleK, 68 * scaleK, Math.max(72 * scaleK, top - 16 * scaleK));
      sealHost.innerHTML = `<div class="combat-formation-seal-box team-${cue.team}" style="left:${sealX.toFixed(1)}px;top:${sealY.toFixed(1)}px">
        <div class="combat-formation-seal-main">${mainTitle}</div>
        <div class="combat-formation-seal-sub">${escapeHtml(cue.message || '')}</div>
      </div>`;
    }

    // Build Split-Shield Badges ("失护暴露") strictly above living standing units in newly exposed row
    const exposedRowKey = ['front', 'middle', 'back'][cue.rowIndex];
    const exposedSlotCenters = [];
    if (shieldHost && exposedRowKey) {
      const aliveSlotSet = state.engine && typeof state.engine.standingUnits === 'function'
        ? new Set(
          state.engine.standingUnits(cue.team)
            .filter(u => String(u.config?.position || '').startsWith(`${exposedRowKey}_`))
            .map(u => u.config.position)
        )
        : null;
      const slots = [...root.querySelectorAll(`.combat-slot[data-team="${cue.team}"][data-slot^="${exposedRowKey}_"]`)];
      const badgesHtml = [];
      for (const slot of slots) {
        const slotKey = slot.dataset.slot || '';
        if (aliveSlotSet ? !aliveSlotSet.has(slotKey) : !slot.querySelector('.combat-unit-card:not(.dead):not(.downed)')) continue;
        const r = slot.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        const sx = (r.left + r.width * 0.5 - stageRect.left) / zoom;
        const syTop = Math.max(28, (r.top - stageRect.top) / zoom - 2);
        const syFoot = (r.bottom - stageRect.top) / zoom - 6;
        exposedSlotCenters.push({x: sx, footY: syFoot});
        badgesHtml.push(`<div class="combat-formation-shield-badge team-${cue.team}" data-role="formation-shield-badge" style="left:${sx.toFixed(1)}px;top:${syTop.toFixed(1)}px">
          <svg width="26" height="24" viewBox="0 0 26 24" style="overflow:visible">
            <path class="sh-l" d="M12 2 L3 5 V12 C3 17 7 20.5 12 22 Z" fill="rgba(255,245,215,.22)" stroke="${accent}" stroke-width="1.6"/>
            <path class="sh-r" d="M14 2 L23 5 V12 C23 17 19 20.5 14 22 Z" fill="rgba(255,245,215,.22)" stroke="${accent}" stroke-width="1.6"/>
          </svg>
          <span class="combat-formation-shield-tag">失护暴露</span>
        </div>`);
      }
      shieldHost.innerHTML = badgesHtml.join('');
    }

    // High-contrast Demo Scheme F particle bursts concentrated along the diagonal cut
    const particles = [];
    for (let i = 0; i < 48; i++) {
      const isEmber = i % 3 === 0;
      const tSlash = 0.08 + Math.random() * 0.84;
      const baseX = slashX1 + (slashX2 - slashX1) * tSlash;
      const baseY = slashY1 + (slashY2 - slashY1) * tSlash;
      const spd = (75 + Math.random() * 225) * scaleK * (isEmber ? 1.25 : 0.92);
      const ang = (Math.random() - 0.5) * 1.45;
      particles.push({
        x: baseX + (Math.random() - 0.5) * 16 * scaleK,
        y: baseY + (Math.random() - 0.5) * 18 * scaleK,
        vx: Math.cos(ang) * spd * dir + (Math.random() - 0.5) * 28 * scaleK,
        vy: Math.sin(ang) * spd * 0.65 - Math.random() * 44 * scaleK,
        r: (isEmber ? (2.0 + Math.random() * 2.6) : (3.0 + Math.random() * 7.2)) * scaleK,
        ink: !isEmber,
        life: 0.48 + Math.random() * 0.74,
        delay: Math.random() * 0.14
      });
    }
    const shards = [];
    for (let i = 0; i < 34; i++) {
      const z = 0.65 + Math.random() * 1.1;
      const tSlash = 0.08 + Math.random() * 0.84;
      const baseX = slashX1 + (slashX2 - slashX1) * tSlash;
      const baseY = slashY1 + (slashY2 - slashY1) * tSlash;
      const ang = (Math.random() - 0.5) * 2.0;
      const spd = (95 + Math.random() * 225) * z * scaleK;
      shards.push({
        x: baseX + (Math.random() - 0.5) * 14 * scaleK,
        y: baseY + (Math.random() - 0.5) * 14 * scaleK,
        vx: Math.cos(ang) * spd * dir + (Math.random() - 0.5) * 52 * scaleK,
        vy: Math.sin(ang) * spd * 0.82,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        w: 11.2 * z * scaleK,
        h: 7.0 * z * scaleK,
        z,
        delay: 0.06 + Math.random() * 0.16,
        life: 0.55 + Math.random() * 0.65
      });
    }
    const wind = [];
    for (let i = 0; i < 38; i++) {
      wind.push({
        x: isEnemy ? (-48 * scaleK + Math.random() * stageW * 0.56) : (stageW + 48 * scaleK - Math.random() * stageW * 0.56),
        y: slashY1 + slashDy * Math.random(),
        len: (40 + Math.random() * 102) * scaleK,
        spd: (400 + Math.random() * 450) * scaleK * dir,
        w: (1.0 + Math.random() * 1.7) * scaleK,
        hot: i % 4 === 0,
        delay: Math.random() * 0.34,
        life: 0.45 + Math.random() * 0.55
      });
    }

    if (state.clientFormationBreakRaf) window.cancelAnimationFrame(state.clientFormationBreakRaf);
    const fx = {
      cue,
      startMs: performance.now(),
      durationMs: 1650,
      stageW, stageH, dpr, bx, ex, top, bottom, height, midY, dir, scaleK,
      slashX1, slashY1, slashX2, slashY2,
      accent, hot, particles, shards, wind, exposedSlotCenters
    };
    state.clientFormationBreakFx = fx;

    const drawTaperedSlash = (x1, y1, x2, y2, halfW, fill, blur, blurCol) => {
      const dx = x2 - x1, dy = y2 - y1, len = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / len, ny = dx / len;
      const mx = (x1 + x2) * 0.5 + nx * (dir * 11 * scaleK);
      const my = (y1 + y2) * 0.5 + ny * (dir * 11 * scaleK);
      ctx.save();
      ctx.fillStyle = fill;
      if (blur) { ctx.shadowColor = blurCol || fill; ctx.shadowBlur = blur; }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx + nx * halfW, my + ny * halfW, x2, y2);
      ctx.quadraticCurveTo(mx - nx * halfW, my - ny * halfW, x1, y1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const stepFx = now => {
      if (state.clientFormationBreakFx !== fx || state.clientFormationCue !== cue) {
        state.clientFormationBreakRaf = 0;
        return;
      }
      // Keep formation-break playback dramatic even at 2x/3x combat speed (never truncated!)
      const speedMul = Math.max(0.5, Math.min(1.35, state.speed || 1));
      const elapsed = (now - fx.startMs) * speedMul;
      const sec = elapsed / 1000;
      const p = elapsed / fx.durationMs;
      if (p >= 1) {
        stopClientFormationBreakFx();
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, stageW, stageH);

      // 1. Camera micro-zoom + damped impact shake + radial focus vignette
      let shakeX = 0, shakeY = 0, camScale = 1;
      if (p < 0.26) {
        const k = Math.pow(1 - p / 0.26, 1.7);
        shakeX = Math.sin(sec * 78) * 5.2 * k;
        shakeY = Math.cos(sec * 94) * 2.2 * k;
      }
      if (p < 0.65) {
        const zp = p < 0.14 ? (p / 0.14) : (1 - (p - 0.14) / 0.51);
        camScale = 1 + Math.max(0, zp) * 0.045;
      }
      stage.style.setProperty('--formation-cam-ox', `${((bx / stageW) * 100).toFixed(1)}%`);
      stage.style.setProperty('--formation-cam-oy', `${((midY / stageH) * 100).toFixed(1)}%`);
      stage.style.setProperty('--formation-cam-x', `${shakeX.toFixed(2)}px`);
      stage.style.setProperty('--formation-cam-y', `${shakeY.toFixed(2)}px`);
      stage.style.setProperty('--formation-cam-scale', camScale.toFixed(4));

      if (vig) {
        const vigAlpha = p < 0.12 ? (p / 0.12) * 0.74 : Math.max(0, (1 - (p - 0.12) / 0.64) * 0.74);
        vig.style.setProperty('--vx', `${((bx / stageW) * 100).toFixed(1)}%`);
        vig.style.setProperty('--vy', `${((midY / stageH) * 100).toFixed(1)}%`);
        vig.style.opacity = vigAlpha.toFixed(3);
      }

      // 2. Brief curved flash arc right as the blade shatters the frontline
      if (p < 0.14) {
        const a = p < 0.07 ? Math.min(1, p / 0.05) : Math.max(0, 1 - (p - 0.07) / 0.07);
        ctx.save();
        ctx.globalAlpha = a * 0.62;
        ctx.strokeStyle = hot;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 16;
        ctx.lineWidth = 2.8 * scaleK;
        ctx.beginPath();
        ctx.moveTo(bx, slashY1 + 14);
        ctx.quadraticCurveTo(bx - dir * 24 * scaleK, midY, bx, slashY2 - 14);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Sleek translucent crescent sword-qi arc sweeping toward newly exposed row
      if (p > 0.10 && p < 0.62) {
        const wp = (p - 0.10) / 0.52;
        const ease = 1 - Math.pow(1 - wp, 3);
        const wx = bx + (ex - bx) * ease;
        ctx.save();
        ctx.globalAlpha = Math.sin(wp * Math.PI) * 0.44;
        const grad = ctx.createLinearGradient(wx - dir * 18 * scaleK, 0, wx + dir * 26 * scaleK, 0);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(0.58, accent);
        grad.addColorStop(1, hot);
        ctx.fillStyle = grad;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(wx, slashY1 + 16);
        ctx.quadraticCurveTo(wx + dir * 28 * scaleK, midY, wx, slashY2 - 16);
        ctx.quadraticCurveTo(wx + dir * 8 * scaleK, midY, wx, slashY1 + 16);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 4. Tapered ink sword slash ripping diagonally across the frontline (hero focal element)
      if (p < 0.62) {
        const sp = Math.min(1, p / 0.11);
        const fade = p < 0.30 ? 1 : Math.max(0, 1 - (p - 0.30) / 0.32);
        const cx2 = slashX1 + (slashX2 - slashX1) * sp;
        const cy2 = slashY1 + (slashY2 - slashY1) * sp;
        ctx.save();
        ctx.globalAlpha = fade;
        drawTaperedSlash(slashX1, slashY1, cx2, cy2, 18 * scaleK * (1 - p * 0.40), '#05070b', 10, '#000');
        drawTaperedSlash(slashX1 + dir * 7 * scaleK, slashY1 + 16 * scaleK, cx2 - dir * 5 * scaleK, cy2 - 12 * scaleK, 10 * scaleK * (1 - p * 0.48), accent, 16, accent);
        drawTaperedSlash(slashX1 + dir * 2 * scaleK, slashY1 + 5 * scaleK, cx2, cy2, 3.8 * scaleK * (1 - p * 0.58), '#ffffff', 10, hot);
        ctx.restore();
      }

      // 5. Exposed ground warning rings under newly exposed living units
      if (p > 0.18 && p < 0.72) {
        const rp = (p - 0.18) / 0.54;
        const glow = Math.sin(rp * Math.PI);
        ctx.save();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4 * scaleK;
        ctx.globalAlpha = glow * 0.85;
        for (const pt of exposedSlotCenters) {
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.footY, (22 + rp * 16) * scaleK, (6 + rp * 4.5) * scaleK, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 6. High-contrast ink splatter drops + glowing embers (1:1 Demo style)
      for (const pt of particles) {
        const tp = (sec - pt.delay) / pt.life;
        if (tp <= 0 || tp >= 1) continue;
        const ease = 1 - Math.pow(1 - tp, 2.2);
        const px = pt.x + pt.vx * ease * 0.55;
        const py = pt.y + pt.vy * ease * 0.55 + tp * tp * 28 * scaleK;
        ctx.save();
        ctx.globalAlpha = (1 - tp) * (pt.ink ? 0.90 : 0.96);
        ctx.fillStyle = pt.ink ? '#07090e' : hot;
        if (!pt.ink) {
          ctx.shadowColor = accent;
          ctx.shadowBlur = 10;
        }
        ctx.beginPath();
        ctx.ellipse(px, py, pt.r * (1.3 - tp * 0.5), pt.r * 0.65, Math.atan2(pt.vy, pt.vx), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 7. Sharp 3D-depth qi shards blasting toward exposed column
      if (p >= 0.05) {
        for (const s of shards) {
          const sp = (sec - s.delay) / s.life;
          if (sp <= 0 || sp >= 1) continue;
          const ease = 1 - Math.pow(1 - sp, 2.4);
          const sx = s.x + s.vx * ease * 0.68;
          const sy = s.y + s.vy * ease * 0.68;
          ctx.save();
          ctx.globalAlpha = (1 - sp) * 0.92;
          ctx.translate(sx, sy);
          ctx.rotate(s.rot + s.vrot * sp);
          ctx.fillStyle = s.z > 1.15 ? '#ffffff' : accent;
          ctx.shadowColor = accent;
          ctx.shadowBlur = 10 * s.z;
          ctx.beginPath();
          ctx.moveTo(-s.w * 0.6, -s.h * 0.3);
          ctx.lineTo(s.w * 0.72, 0);
          ctx.lineTo(-s.w * 0.2, s.h * 0.68);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      // 8. Full-battlefield directional gale & embers
      const galeFade = p < 0.14 ? p / 0.14 : Math.max(0, 1 - (p - 0.14) / 0.74);
      for (const w of wind) {
        const wp = (sec - w.delay) / w.life;
        if (wp <= 0 || wp >= 1) continue;
        const wx = w.x + w.spd * wp * 0.85;
        ctx.save();
        ctx.globalAlpha = Math.sin(wp * Math.PI) * galeFade * (w.hot ? 0.92 : 0.48);
        const grad = ctx.createLinearGradient(wx - w.len * dir, w.y, wx, w.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, w.hot ? hot : accent);
        ctx.strokeStyle = grad;
        ctx.lineWidth = w.w;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(wx - w.len * dir, w.y);
        ctx.lineTo(wx, w.y);
        ctx.stroke();
        ctx.restore();
      }

      // 9. Animate Vermilion Seal stamp drop & Split Shield badges
      const sealBox = sealHost?.querySelector('.combat-formation-seal-box');
      if (sealBox) {
        if (p < 0.06) {
          sealBox.style.opacity = '0';
        } else if (p < 0.18) {
          const sp = (p - 0.06) / 0.12;
          const sc = 2.35 - 1.42 * (1 - Math.pow(1 - sp, 3));
          sealBox.style.opacity = String(Math.min(1, sp * 1.5));
          sealBox.style.transform = `translate(-50%, -50%) scale(${sc.toFixed(3)}) rotate(-4deg)`;
        } else if (p < 0.72) {
          const sc = 0.93 + Math.min(1, (p - 0.18) / 0.08) * 0.07;
          sealBox.style.opacity = '1';
          sealBox.style.transform = `translate(-50%, -50%) scale(${sc.toFixed(3)}) rotate(-4deg)`;
        } else {
          const fp = (p - 0.72) / 0.28;
          sealBox.style.opacity = String(Math.max(0, 1 - fp));
          sealBox.style.transform = `translate(-50%, ${(-50 - fp * 14).toFixed(1)}%) scale(1.04) rotate(-4deg)`;
        }
      }

      if (shieldHost) {
        shieldHost.querySelectorAll('[data-role="formation-shield-badge"]').forEach(b => {
          const sl = b.querySelector('.sh-l');
          const sr = b.querySelector('.sh-r');
          if (p < 0.16) {
            b.style.opacity = '0';
          } else if (p < 0.88) {
            const bp = (p - 0.16) / 0.72;
            const split = Math.min(1, bp / 0.35);
            const fade = bp < 0.68 ? 1 : Math.max(0, 1 - (bp - 0.68) / 0.32);
            b.style.opacity = fade.toFixed(3);
            if (sl) sl.setAttribute('transform', `translate(${(-split * 6).toFixed(1)} ${(split * 2).toFixed(1)}) rotate(${(-split * 24).toFixed(1)} 12 12)`);
            if (sr) sr.setAttribute('transform', `translate(${(split * 6).toFixed(1)} ${(split * 2).toFixed(1)}) rotate(${(split * 24).toFixed(1)} 14 12)`);
          } else {
            b.style.opacity = '0';
          }
        });
      }

      state.clientFormationBreakRaf = window.requestAnimationFrame(stepFx);
    };
    state.clientFormationBreakRaf = window.requestAnimationFrame(stepFx);
  }

  function showClientFormationCue(message, team, rowIndex, options = {}) {
    if (!state.clientPreview || !['ally', 'enemy'].includes(team) || rowIndex < 0 || rowIndex > 2) return;
    const kind = options.kind === 'break' ? 'break' : 'pressure';
    if (state.clientFormationCue?.kind === 'break' && kind !== 'break') return;
    clearClientFormationCue();
    state.clientFormationCue = {message, team, rowIndex, kind, brokenRowIndex: Number(options.brokenRowIndex)};
    paintClientFormationCue();
    const curSpeed = Math.max(0.5, state.speed || 1);
    const fxSpeed = Math.min(1.35, curSpeed);
    const cueDelayMs = kind === 'break'
      ? Math.round(CLIENT_FORMATION_CUE_MS * (curSpeed / fxSpeed))
      : CLIENT_FORMATION_CUE_MS;
    state.clientFormationCueTimer = scheduleCombatPresentation(clearClientFormationCue, cueDelayMs);
  }

  function syncClientFrontlineCue(event = {}) {
    if (!state.engine) return;
    ['ally', 'enemy'].forEach(team => {
      const previous = state.clientFrontlines[team];
      const current = state.engine.effectiveRow(team);
      state.clientFrontlines[team] = current;
      if (!state.clientPreview || state.suppressCombatPresentation || event.type === 'battle_start') return;
      if (previous >= 0 && current > previous) {
        const broken = current - previous > 1
          ? `${FORMATION_ROW_LABELS[previous]}、${FORMATION_ROW_LABELS[current - 1]}`
          : FORMATION_ROW_LABELS[previous];
        showClientFormationCue(`${TEAM_LABELS[team]}${broken}已破 · ${FORMATION_ROW_LABELS[current]}暴露`, team, current, {
          kind: 'break',
          brokenRowIndex: previous
        });
      }
    });
  }

  function presentClientFormationActionCue(actor, action, executionId = '', targetId = '') {
    if (!state.clientPreview || !actor || action?.area !== 'frontline') return;
    if (executionId && executionId === state.lastClientFormationExecutionId) return;
    if (executionId) state.lastClientFormationExecutionId = executionId;
    const team = action.kind === 'damage'
      ? (actor.config.team === 'ally' ? 'enemy' : 'ally')
      : actor.config.team;
    const target = state.engine.getUnit(targetId);
    const rowIndex = target
      ? ['front', 'middle', 'back'].indexOf(String(target.config.position).split('_')[0])
      : state.engine.effectiveRow(team);
    if (rowIndex < 0) return;
    showClientFormationCue(`${TEAM_LABELS[team]}${FORMATION_ROW_LABELS[rowIndex]} · ${shortClientLabel(action.name)}`, team, rowIndex);
  }

  function setClientPreview(options = {}) {
    const wasEnabled = state.clientPreview;
    if (options.viewport !== undefined && options.viewport !== CLIENT_VIEWPORT.id) throw new Error('手机客户端预览尺寸固定为 390x844');
    if (options.enabled !== undefined) state.clientPreview = Boolean(options.enabled);
    if (!wasEnabled && state.clientPreview && !CLIENT_SPEED_OPTIONS.includes(state.speed)) setPlaybackSpeed(1);
    if (!wasEnabled && state.clientPreview) state.clientStatsOpen = false;
    if (!state.clientPreview) {
      state.clientStatsOpen = false;
      clearClientFormationPresentation();
      clearClientTestStatuses();
    }
    if (state.clientPreview && !document.getElementById('combat-simulation-page')?.classList.contains('active')) switchPage('combat');
    applyClientPreview(true);
    paintClientActionRail();
    state.sceneLayerController?.refresh();
    renderClientCombatLog();
    renderClientActionDock();
    renderClientStatsDrawer();
    return clientPreviewState();
  }

  function toggleClientPreview(enabled = !state.clientPreview) {
    if (isStaticPlannerMode() && window.jiuzhouNative?.toggleCombatPreviewWindow) {
      const snapshot = buildPreviewSyncPayload();
      state.lastPreviewSyncSignature = JSON.stringify(snapshot);
      window.jiuzhouNative.toggleCombatPreviewWindow(snapshot)
        .then(info => {
          if (!info) return;
          state.standaloneWindowOpen = Boolean(info.open);
          state.standaloneWindowPinned = Boolean(info.pinned);
          syncStandaloneWindowButtons();
        })
        .catch(error => toast(`手机客户端预览窗口切换失败：${error.message}`, true));
      return;
    }
    setClientPreview({enabled});
  }

  function exitClientPreview() {
    if (isStandalonePreview && window.jiuzhouNative?.hideCombatPreviewWindow) {
      if (state.engine?.status === 'running') {
        state.engine.pause();
        renderToolbar();
      }
      window.jiuzhouNative.hideCombatPreviewWindow().catch(() => {});
      return;
    }
    setClientPreview({enabled: false});
  }

  function togglePreviewWindowPin() {
    if (!isStandalonePreview || !window.jiuzhouNative?.setCombatPreviewPinned) return;
    window.jiuzhouNative.setCombatPreviewPinned(!state.standaloneWindowPinned)
      .then(info => {
        if (!info) return;
        state.standaloneWindowPinned = Boolean(info.pinned);
        syncStandaloneWindowButtons();
      })
      .catch(() => {});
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
    const clientSpeedInput = root.querySelector('[data-control="client-speed"]');
    if (clientSpeedInput && CLIENT_SPEED_OPTIONS.includes(state.speed)) clientSpeedInput.value = String(state.speed);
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
    applyClientPreview(false);
    root.querySelector('.combat-formula-source').textContent = `${PROFILE_LABELS[state.engine.formula.profile]} · 老案命中/会心/招架曲线 · 新案九宫格结算 · ${getStore() ? '主存档已连接' : '临时存档'}`;
    const status = root.querySelector('.combat-status');
    status.className = `combat-status ${state.engine.status}`;
    status.textContent = state.engine.status === 'finished'
      ? `${STATUS_LABELS.finished} · ${state.engine.winner === 'ally' ? '我方胜' : state.engine.winner === 'enemy' ? '敌方胜' : '平局'}`
      : STATUS_LABELS[state.engine.status];
    const runLabel = state.engine.status === 'running' ? '暂停' : state.engine.status === 'paused' ? '继续' : state.engine.status === 'finished' ? '重开' : '开始';
    root.querySelectorAll('[data-action="toggle-run"]').forEach(run => { run.textContent = runLabel; });
    paintClientMartialAutoToggle();
    const zoomValue = root.querySelector('[data-role="battlefield-zoom"]');
    if (zoomValue) zoomValue.textContent = `${Math.round(state.battlefieldZoom * 100)}%`;
    const zoomOut = root.querySelector('[data-action="zoom-out"]');
    const zoomIn = root.querySelector('[data-action="zoom-in"]');
    if (zoomOut) zoomOut.disabled = state.battlefieldZoom <= BATTLEFIELD_ZOOM_MIN + 1e-9;
    if (zoomIn) zoomIn.disabled = state.battlefieldZoom >= BATTLEFIELD_ZOOM_MAX - 1e-9;
    state.sceneLayerController?.refreshPositionInteractivity();
  }

  function clientMartialAutoEnabled(actor = clientActionActor()) {
    const actions = actor?.config.actions.filter(action => action.enabled) || [];
    return Boolean(actions.length) && actions.every(action => action.auto);
  }

  function paintClientMartialAutoToggle() {
    const button = root.querySelector('[data-action="toggle-client-martial-auto"]');
    if (!button) return;
    const actor = clientActionActor();
    const hasActions = Boolean(actor?.config.actions.some(action => action.enabled));
    const enabled = hasActions && clientMartialAutoEnabled(actor);
    button.disabled = !hasActions;
    button.classList.toggle('active', enabled);
    button.setAttribute('aria-pressed', String(enabled));
    setText(button.querySelector('[data-role="client-martial-auto-state"]'), hasActions ? (enabled ? '已开启' : '已关闭') : '无招式');
  }

  function toggleClientMartialAuto() {
    const actor = clientActionActor();
    if (!actor) return;
    const actions = clone(actor.config.actions);
    const enabledActions = actions.filter(action => action.enabled);
    if (!enabledActions.length) return;
    const nextEnabled = !enabledActions.every(action => action.auto);
    actions.forEach(action => { if (action.enabled) action.auto = nextEnabled; });
    const patch = {actions};
    const MartialCore = window.MudMartialCore;
    if (MartialCore?.normalizeUnitMartialLoadout && (actor.config.martialDriven || MartialCore.hasExcitedMartialLoadout?.(actor.config.martialLoadout))) {
      const nextLoadout = MartialCore.normalizeUnitMartialLoadout(actor.config.martialLoadout);
      enabledActions.forEach(action => {
        const moveKey = action.moveKey || (action.martialArtId && action.presetId ? `${action.martialArtId}::${action.presetId}` : '');
        if (!moveKey) return;
        nextLoadout.moveOverrides[moveKey] = {
          ...(nextLoadout.moveOverrides[moveKey] || {}),
          auto: nextEnabled
        };
      });
      patch.martialLoadout = nextLoadout;
    }
    state.engine.updateUnit(actor.config.id, patch);
    updateScenarioFromEngine();
    render();
    toast(`${actor.config.name}武学自动释放已${nextEnabled ? '开启' : '关闭'}`);
  }

  function paintClientDebugControls() {
    const toggleBtn = root.querySelector('[data-action="toggle-client-debug"]');
    if (toggleBtn) {
      toggleBtn.classList.toggle('active', state.clientDebugMode);
      toggleBtn.setAttribute('aria-pressed', String(state.clientDebugMode));
    }
    const debugBar = root.querySelector('[data-role="client-debug-bar"]');
    if (debugBar) debugBar.hidden = !state.clientDebugMode;
    root.classList.toggle('client-debug-mode', state.clientDebugMode);
  }

  function toggleClientDebugMode() {
    state.clientDebugMode = !state.clientDebugMode;
    if (state.clientDebugMode) {
      state.martialRuntime?.resume?.();
    } else if (state.clientActorId) {
      const current = state.engine?.getUnit(state.clientActorId);
      if (current && current.config.team !== 'ally') state.clientActorId = '';
    }
    paintClientDebugControls();
    renderClientActionDock();
    toast(state.clientDebugMode ? '调试模式已开启：未开战也可随时施放招式并正常扣血' : '调试模式已关闭');
  }

  function debugRestoreAllUnits() {
    if (!state.engine?.debugRestoreAllUnits) return;
    state.martialHpPresentation.clear();
    state.engine.debugRestoreAllUnits();
    paintBattlefieldLive(performance.now());
    renderClientCombatLog();
    renderScoreboard();
    renderToolbar();
    paintClientActionDock();
    toast('已恢复全员满血满蓝并复位倒地/死亡单位');
  }

  function debugClearAllStatuses() {
    if (!state.engine?.debugClearAllStatuses) return;
    clearClientTestStatuses();
    state.engine.debugClearAllStatuses();
    paintBattlefieldLive(performance.now());
    renderClientCombatLog();
    paintClientActionDock();
    toast('已清空全场状态');
  }

  function closeClientStatsForExternalButton(event) {
    if (!state.clientPreview || !state.clientStatsOpen || !event.target.closest?.('button')) return;
    if (event.target.closest('.combat-client-stats-panel, .combat-client-stats-handle, .combat-client-preview-tools')) return;
    state.clientStatsOpen = false;
    state.lastClientStatsPaintAt = 0;
    renderClientStatsDrawer();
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

  function clientCombatLogEntry(event, lookupUnit) {
    const fragments = [];
    const add = (value, tone = '') => fragments.push({text: String(value), tone});
    const unit = id => {
      const config = lookupUnit(id)?.config;
      const tone = config?.team === 'enemy' ? 'enemy' : config?.team === 'ally' ? 'ally' : 'system';
      return {name: String(config?.name || id || '未知单位'), tone};
    };
    const addUnit = id => {
      const value = unit(id);
      add(value.name, value.tone);
    };
    const amount = value => String(Math.round(Math.max(0, Number(value) || 0) * 10) / 10);
    if (event?.type === 'damage') {
      addUnit(event.actorId);
      add('以');
      add(String(event.actionName || '普攻'), 'action');
      if (Number(event.segmentCount) > 1) add(`（第${Number(event.segmentIndex) + 1}击）`, 'segment');
      add('攻击');
      addUnit(event.targetId);
      add('，');
      if (!event.hit?.success) {
        add('攻击被闪避', 'dodge');
      } else {
        const hpDamage = Math.max(0, Number(event.damage?.hpDamage) || 0);
        const shieldAbsorbed = Math.max(0, Number(event.damage?.shieldAbsorbed) || 0);
        add(event.crit?.success ? '会心命中' : '命中', event.crit?.success ? 'crit' : 'hit');
        if (event.parry?.success) add('，但遭到招架', 'parry');
        if (hpDamage > 0) {
          add(event.parry?.success ? '，仍造成' : '，造成');
          add(amount(hpDamage), 'damage');
          add('点气血伤害');
        } else if (shieldAbsorbed <= 0) {
          add('，未造成气血伤害');
        }
        if (shieldAbsorbed > 0) {
          add('，护盾吸收');
          add(amount(shieldAbsorbed), 'shield');
          add('点伤害');
        }
      }
      add('。');
      return {category: 'damage', fragments};
    }
    if (event?.type === 'heal' || event?.type === 'shield') {
      addUnit(event.actorId);
      add('以');
      add(String(event.actionName || '招式'), 'action');
      add('为');
      addUnit(event.targetId);
      const effective = Math.max(0, Number(event.effectiveAmount) || 0);
      if (event.type === 'heal') {
        if (effective > 0) { add('恢复'); add(amount(effective), 'heal'); add('点气血'); }
        else add('治疗，但未产生有效恢复');
      } else if (effective > 0) {
        add('提供'); add(amount(effective), 'shield'); add('点护盾');
      } else add('施加护盾，但未增加护盾值');
      add('。');
      return {category: event.type, fragments};
    }
    if (event?.type === 'downed' || event?.type === 'death') {
      addUnit(event.targetId);
      add(event.type === 'downed' ? '倒地了。' : '死亡了。', event.type);
      return {category: event.type, fragments};
    }
    if (event?.type === 'battle_end') {
      add(String(event.message || '战斗结束'), event.winner === 'ally' ? 'ally' : event.winner === 'enemy' ? 'enemy' : 'system');
      return {category: 'system', fragments};
    }
    if (event?.type === 'battle_start') {
      add('战斗开始。', 'system');
      return {category: 'system', fragments};
    }
    if (event?.type === 'no_target') {
      addUnit(event.actorId);
      add('的普攻没有合法目标，攻击落空。', 'dodge');
      return {category: 'system', fragments};
    }
    if (event?.type === 'action_failed' || event?.type === 'action_interrupted'
      || event?.type === 'debug_restore' || event?.type === 'debug_clear_statuses') {
      add(String(event.message || '本次行动未能完成。'), 'system');
      return {category: 'system', fragments};
    }
    return null;
  }

  function renderClientCombatLog() {
    if (!state.clientPreview) return;
    const host = root.querySelector('.combat-client-battle-log');
    const events = state.engine?.events || [];
    if (!host) return;
    const lastEvent = events[events.length - 1] || null;
    if (state.clientCombatLogEngine === state.engine
      && state.clientCombatLogEvents === events
      && state.clientCombatLogLength === events.length
      && state.clientCombatLogLastEvent === lastEvent
      && state.clientCombatLogHost === host) return;

    const nearBottom = host.scrollHeight - host.scrollTop - host.clientHeight <= 28;
    const oldTop = host.scrollTop;
    const sameStream = state.clientCombatLogEngine === state.engine
      && state.clientCombatLogEvents === events
      && state.clientCombatLogHost === host;
    const previousIndex = sameStream && state.clientCombatLogLastEvent
      ? events.indexOf(state.clientCombatLogLastEvent) : -1;
    const append = previousIndex >= 0 && state.clientCombatLogLength <= events.length;
    const anchor = !append && !nearBottom
      ? [...host.querySelectorAll('[data-client-log-event-id]')].find(row => row.offsetTop + row.offsetHeight > oldTop)
      : null;
    const anchorId = anchor?.dataset.clientLogEventId || '';
    const anchorOffset = anchor ? anchor.offsetTop - oldTop : 0;
    const source = append ? events.slice(previousIndex + 1) : events;
    const entries = source.map(event => ({event, entry: clientCombatLogEntry(event, id => clientLogUnitSnapshots.get(event)?.[id] || state.engine.getUnit(id))}))
      .filter(item => item.entry);
    const html = entries.map(({event, entry}) => {
      const fragments = entry.fragments.map(fragment => {
        const content = escapeHtml(fragment.text);
        return fragment.tone ? `<span class="combat-client-log-${fragment.tone}">${content}</span>` : content;
      }).join('');
      return `<div class="combat-client-log-line ${entry.category}" data-client-log-event-id="${escapeHtml(event.id)}">${fragments}</div>`;
    }).join('');
    if (append) {
      if (html) {
        host.querySelector('.combat-client-log-empty')?.remove();
        host.insertAdjacentHTML('beforeend', html);
      }
      if (events.length >= 5000) {
        const retained = new Set(events.map(event => event.id));
        while (host.firstElementChild?.dataset.clientLogEventId
          && !retained.has(host.firstElementChild.dataset.clientLogEventId)) {
          const removed = host.firstElementChild;
          const height = removed.offsetHeight;
          removed.remove();
          if (!nearBottom) host.scrollTop = Math.max(0, host.scrollTop - height);
        }
      }
    } else {
      host.innerHTML = html || '<div class="combat-client-log-empty">战斗信息将在这里出现</div>';
    }
    if (nearBottom) host.scrollTop = host.scrollHeight;
    else if (!append) {
      const nextAnchor = [...host.querySelectorAll('[data-client-log-event-id]')]
        .find(row => row.dataset.clientLogEventId === anchorId);
      host.scrollTop = nextAnchor ? nextAnchor.offsetTop - anchorOffset : oldTop;
    }
    state.clientCombatLogEngine = state.engine;
    state.clientCombatLogEvents = events;
    state.clientCombatLogLength = events.length;
    state.clientCombatLogLastEvent = lastEvent;
    state.clientCombatLogHost = host;
  }

  function targetName(targetId) {
    return targetId ? state.engine.getUnit(targetId)?.config.name || '已离场' : '';
  }

  function lockedTargetId(unit) {
    return unit.config.targetPolicy === 'locked' ? unit.config.lockedTargetId : '';
  }

  function actionTarget(unit) {
    const actualTargetId = unit.runtime.lastTargetId || '';
    const intendedTargetId = actualTargetId ? '' : lockedTargetId(unit);
    const targetId = actualTargetId || intendedTargetId;
    const mode = actualTargetId ? 'last' : intendedTargetId ? 'locked' : 'pending';
    const name = targetName(targetId);
    return {
      id: targetId,
      mode,
      label: targetId ? `→${name}` : '→待选',
      title: actualTargetId
        ? `上次行动目标：${name}`
        : intendedTargetId
          ? `锁定目标：${name}；实际出手时仍会重新检查距离与阵线`
          : '行动条完成时选择合法目标'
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

  function visibleClientTestStatuses(unitId) {
    return (state.clientTestStatuses.get(unitId) || [])
      .slice()
      .sort((left, right) => left.startedAt - right.startedAt);
  }

  function resolveStatusAccentColor(def, polarity) {
    const raw = typeof def?.color === 'string' ? def.color.trim() : '';
    if (/^#[0-9a-fA-F]{3,8}$/.test(raw)) return raw;
    if (polarity === 'debuff') return '#d54a48';
    if (polarity === 'neutral') return '#c28b3c';
    return '#2f86cf';
  }

  const MAX_CLIENT_FORMAL_SEALS = 5;

  function formalEngineStatusMarkup(unitId) {
    const unit = state.engine?.getUnit(unitId);
    const list = Array.isArray(unit?.runtime?.statuses) ? unit.runtime.statuses : [];
    if (!list.length) return '';
    const battleTime = state.engine?.time || 0;
    const visible = list.slice(0, MAX_CLIENT_FORMAL_SEALS);
    const hidden = list.slice(MAX_CLIENT_FORMAL_SEALS);
    const sealsHtml = visible.map(inst => {
      const def = state.engine.resolveBuffDef?.(inst.buffId) || {};
      const polRaw = inst.polarity || def.polarity;
      const polarity = polRaw === 'debuff' ? 'debuff' : polRaw === 'neutral' ? 'neutral' : 'buff';
      const permanent = !Number.isFinite(inst.expiresAt) || def.durationType === 'permanent';
      const total = Math.max(0.1, Number(inst.duration) || Number(def.duration) || 1);
      const remaining = permanent ? total : Math.max(0, Number(inst.expiresAt) - battleTime);
      const ratio = permanent ? 1 : clamp(remaining / total, 0, 1);
      const stacks = Math.max(1, Math.round(Number(inst.stacks) || 1));
      const stackText = stacks > 1 ? `×${stacks}` : '';
      const secNum = Math.max(1, Math.ceil(remaining));
      const secText = permanent ? '常驻' : `${secNum}秒`;
      const name = inst.name || def.name || inst.buffId;
      const glyph = String(def.badgeText || name || '状').trim().slice(0, 1) || '状';
      const accent = resolveStatusAccentColor(def, polarity);
      const key = inst.instanceId || inst.buffId;
      const title = `${name}${stackText} · 剩余${secText}${def.description ? ' · ' + def.description : ''}`;
      return `<span class="combat-client-status ${polarity} is-formal is-seal${permanent ? ' is-permanent' : ''}" data-formal-status-key="${escapeHtml(key)}" data-unit-id="${escapeHtml(unitId)}" data-stacks="${stacks}" aria-label="${escapeHtml(title)}" title="${escapeHtml(title)}" style="--client-status-ratio:${ratio};--status-accent:${escapeHtml(accent)}"><i></i>${!permanent ? '<b class="combat-seal-edge" aria-hidden="true"></b>' : ''}<span class="combat-seal-ch">${escapeHtml(glyph)}</span>${stacks > 1 ? `<em class="combat-seal-st">${stacks}</em>` : ''}</span>`;
    }).join('');
    if (!hidden.length) return sealsHtml;
    const hiddenTitle = hidden.map(inst => {
      const def = state.engine.resolveBuffDef?.(inst.buffId) || {};
      const stacks = Math.max(1, Math.round(Number(inst.stacks) || 1));
      return `${inst.name || def.name || inst.buffId}${stacks > 1 ? `×${stacks}` : ''}`;
    }).join('、');
    return `${sealsHtml}<span class="combat-seal-more" data-formal-overflow="${hidden.length}" title="其余状态：${escapeHtml(hiddenTitle)}">+${hidden.length}</span>`;
  }

  function clientTestStatusMarkup(unitId, now = presentationNow()) {
    const formalHtml = formalEngineStatusMarkup(unitId);
    const testHtml = visibleClientTestStatuses(unitId).map(status => {
      const remaining = Math.max(0, status.expiresAt - now);
      const ratio = clamp(remaining / status.durationMs, 0, 1);
      const seconds = Math.max(1, Math.ceil(remaining / 1000));
      const title = `${status.name} · 剩余${seconds}秒 · 点击移除测试状态`;
      return `<span class="combat-client-status ${status.nature}" role="button" data-action="remove-client-status" data-unit-id="${escapeHtml(unitId)}" data-status-instance-id="${escapeHtml(status.instanceId)}" aria-label="${escapeHtml(title)}" title="${escapeHtml(title)}" style="--client-status-ratio:${ratio}"><i></i><span>${escapeHtml(status.name)}</span></span>`;
    }).join('');
    return formalHtml + testHtml;
  }

  function renderClientTestStatusArea(unitId, now = presentationNow(), scrollToNewest = false) {
    const area = root.querySelector(`[data-client-statuses="${CSS.escape(unitId)}"]`);
    if (!area) return;
    const previousScroll = area.scrollLeft;
    area.innerHTML = clientTestStatusMarkup(unitId, now);
    if (scrollToNewest) {
      window.requestAnimationFrame(() => {
        if (area.isConnected) area.scrollLeft = area.scrollWidth;
      });
    } else area.scrollLeft = Math.min(previousScroll, Math.max(0, area.scrollWidth - area.clientWidth));
  }

  function clearClientTestStatuses() {
    state.clientTestStatuses.clear();
    state.clientTestStatusApplications.clear();
    state.clientJinghongStatusExecutions.clear();
    state.clientTestStatusSequence = 0;
    state.lastClientStatusPaintAt = 0;
    state.clientStatusPointer = null;
    state.clientStatusSuppressClickUntil = 0;
    root.querySelectorAll('[data-client-statuses]').forEach(area => { area.innerHTML = ''; });
  }

  function clearClientTestStatusesForUnit(unitId) {
    if (!unitId) return false;
    const removed = state.clientTestStatuses.delete(unitId);
    const area = root.querySelector(`[data-client-statuses="${CSS.escape(unitId)}"]`);
    if (area) area.innerHTML = '';
    return removed;
  }

  function applyClientTestStatus(unitId, definition, executionId) {
    if (!unitId || !definition) return;
    const unit = state.engine?.getUnit(unitId);
    if (!unit || unit.runtime.state !== 'standing') return;
    const applicationKey = `${executionId || 'manual'}|${definition.id}|${unitId}`;
    if (state.clientTestStatusApplications.has(applicationKey)) return;
    state.clientTestStatusApplications.add(applicationKey);
    const now = presentationNow();
    const statuses = state.clientTestStatuses.get(unitId) || [];
    const current = statuses.find(item => item.id === definition.id);
    const durationMs = definition.duration * 1000;
    if (current) {
      Object.assign(current, {startedAt: now, expiresAt: now + durationMs, durationMs, nature: definition.nature, name: definition.name});
    } else {
      statuses.push({
        ...definition,
        instanceId: `client-status-${++state.clientTestStatusSequence}`,
        durationMs,
        startedAt: now,
        expiresAt: now + durationMs
      });
      state.clientTestStatuses.set(unitId, statuses);
    }
    renderClientTestStatusArea(unitId, now, true);
  }

  function randomClientTestStatus() {
    return CLIENT_TEST_STATUS_POOL[Math.floor(Math.random() * CLIENT_TEST_STATUS_POOL.length)];
  }

  function applyClientActionTestStatuses(actor, action, targets, executionId) {
    if (!state.clientPreview || !actor || !action) return;
    if (action.presetId === JINGHONG_RANDOM_STATUS_PRESET_ID) {
      const executionKey = executionId || `jinghong|${performance.now()}`;
      if (state.clientJinghongStatusExecutions.has(executionKey)) return;
      const recipient = targets.find(Boolean);
      if (!recipient || recipient.runtime.state !== 'standing') return;
      state.clientJinghongStatusExecutions.add(executionKey);
      applyClientTestStatus(recipient.config.id, randomClientTestStatus(), executionKey);
      return;
    }
    const definition = CLIENT_TEST_STATUS_BY_PRESET[action.presetId];
    if (!definition) return;
    const recipients = definition.target === 'actor' ? [actor] : targets;
    recipients.forEach(unit => {
      if (unit?.runtime.state === 'standing') {
        applyClientTestStatus(unit.config.id, definition, executionId);
      }
    });
  }

  function removeClientTestStatus(unitId, instanceId) {
    const statuses = state.clientTestStatuses.get(unitId) || [];
    const next = statuses.filter(item => item.instanceId !== instanceId);
    if (next.length) state.clientTestStatuses.set(unitId, next);
    else state.clientTestStatuses.delete(unitId);
    renderClientTestStatusArea(unitId);
  }

  function clientDesignatedStatusTarget(fallback) {
    const selected = state.engine?.getUnit(state.clientTargetId);
    return selected?.runtime.state === 'standing' ? selected : fallback;
  }

  function beginClientStatusPointer(event) {
    if (!state.clientPreview || !event.target.closest?.('[data-client-statuses]')) return;
    state.clientStatusPointer = {pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, dragged: false};
  }

  function moveClientStatusPointer(event) {
    const pointer = state.clientStatusPointer;
    if (!pointer || pointer.pointerId !== event.pointerId || pointer.dragged) return;
    if (Math.abs(event.clientX - pointer.startX) > 5 || Math.abs(event.clientY - pointer.startY) > 5) pointer.dragged = true;
  }

  function endClientStatusPointer(event) {
    const pointer = state.clientStatusPointer;
    if (!pointer || pointer.pointerId !== event.pointerId) return;
    if (pointer.dragged) state.clientStatusSuppressClickUntil = performance.now() + 350;
    state.clientStatusPointer = null;
  }

  function paintClientTestStatuses(realNow = performance.now()) {
    if (!state.clientPreview || realNow - state.lastClientStatusPaintAt < CLIENT_STATUS_PAINT_INTERVAL_MS) return;
    state.lastClientStatusPaintAt = realNow;
    const now = presentationNow(realNow);
    for (const [unitId, statuses] of state.clientTestStatuses) {
      const unit = state.engine?.getUnit(unitId);
      if (!unit || unit.runtime.state !== 'standing') {
        clearClientTestStatusesForUnit(unitId);
        continue;
      }
      const active = statuses.filter(item => item.expiresAt > now);
      if (active.length !== statuses.length) {
        if (active.length) state.clientTestStatuses.set(unitId, active);
        else state.clientTestStatuses.delete(unitId);
        renderClientTestStatusArea(unitId, now);
      }
    }
    root.querySelectorAll('.combat-client-status[data-status-instance-id]').forEach(bar => {
      const status = (state.clientTestStatuses.get(bar.dataset.unitId) || [])
        .find(item => item.instanceId === bar.dataset.statusInstanceId);
      if (!status) return;
      const remaining = Math.max(0, status.expiresAt - now);
      const ratio = clamp(remaining / status.durationMs, 0, 1);
      const seconds = Math.max(1, Math.ceil(remaining / 1000));
      bar.style.setProperty('--client-status-ratio', ratio);
      const title = `${status.name} · 剩余${seconds}秒 · 点击移除测试状态`;
      bar.title = title;
      bar.setAttribute('aria-label', title);
    });
    const battleTime = state.engine?.time || 0;
    for (const unit of state.engine?.units || []) {
      const uid = unit.config.id;
      const area = root.querySelector(`[data-client-statuses="${CSS.escape(uid)}"]`);
      if (!area) continue;
      const formalNodes = [...area.querySelectorAll('.combat-client-status[data-formal-status-key]')];
      const formalList = Array.isArray(unit.runtime?.statuses) ? unit.runtime.statuses : [];
      const visibleList = formalList.slice(0, MAX_CLIENT_FORMAL_SEALS);
      const expectedOverflow = Math.max(0, formalList.length - MAX_CLIENT_FORMAL_SEALS);
      const actualOverflow = Number(area.querySelector('[data-formal-overflow]')?.dataset.formalOverflow || 0);
      const structureChanged = formalNodes.length !== visibleList.length
        || actualOverflow !== expectedOverflow
        || visibleList.some((inst, idx) => {
          const node = formalNodes[idx];
          const key = String(inst.instanceId || inst.buffId);
          const stacks = String(Math.max(1, Math.round(Number(inst.stacks) || 1)));
          return !node || node.dataset.formalStatusKey !== key || node.dataset.stacks !== stacks;
        });
      if (structureChanged) {
        renderClientTestStatusArea(uid, now);
        continue;
      }
      formalNodes.forEach((node, idx) => {
        const inst = visibleList[idx];
        if (!inst) return;
        const def = state.engine.resolveBuffDef?.(inst.buffId) || {};
        const permanent = !Number.isFinite(inst.expiresAt) || def.durationType === 'permanent';
        const total = Math.max(0.1, Number(inst.duration) || Number(def.duration) || 1);
        const remaining = permanent ? total : Math.max(0, Number(inst.expiresAt) - battleTime);
        const ratio = permanent ? 1 : clamp(remaining / total, 0, 1);
        node.style.setProperty('--client-status-ratio', ratio);
        if (!permanent) {
          const secNum = Math.max(1, Math.ceil(remaining));
          const stacks = Math.max(1, Math.round(Number(inst.stacks) || 1));
          const name = inst.name || def.name || inst.buffId;
          const title = `${name}${stacks > 1 ? `×${stacks}` : ''} · 剩余${secNum}秒${def.description ? ' · ' + def.description : ''}`;
          if (node.title !== title) {
            node.title = title;
            node.setAttribute('aria-label', title);
          }
        }
      });
    }
  }

  function unitMaxHp(unit) {
    return unit?.effective?.maxHp ?? unit?.config?.maxHp ?? 1;
  }

  function unitMaxMp(unit) {
    return unit?.effective?.maxMp ?? unit?.config?.maxMp ?? 0;
  }

  function currentItemStoreData() {
    try { return window.__mudItemStore?.peek?.() || window.__mudItemStore?.get?.() || {items: [], sets: [], equipped: {}, equippedInstances: {}}; }
    catch (_) { return {items: [], sets: [], equipped: {}, equippedInstances: {}}; }
  }

  function presentedHp(unit) {
    const pending = state.martialHpPresentation.get(unit.config.id);
    return pending ? clamp(pending.hp, 0, unitMaxHp(unit)) : unit.runtime.hp;
  }

  function unitCard(unit) {
    const {config, runtime} = unit;
    const maxHp = unitMaxHp(unit);
    const maxMp = unitMaxMp(unit);
    const visibleHp = presentedHp(unit);
    const lifeState = presentedLifeState(unit);
    const defeated = runtime.state === 'downed' || runtime.state === 'dead';
    const hpRatio = clamp(visibleHp / maxHp, 0, 1);
    const mpRatio = maxMp ? clamp(runtime.mp / maxMp, 0, 1) : 0;
    const actionTimer = progress => {
      const ratio = clamp(progress, 0, 1);
      const percent = Math.round(ratio * 100);
      return `<span class="combat-attack-timer" title="行动进度 ${percent}%">
        <span class="combat-meter attack" data-action-progress="${percent}" role="progressbar" aria-label="行动进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" style="--meter-ratio:${ratio}"><i></i></span>
      </span>`;
    };
    return `<button type="button" draggable="true" data-unit-id="${escapeHtml(config.id)}" class="combat-unit-card${config.team === 'enemy' ? ' enemy' : ''}${config.isSelf ? ' self' : ''} ${lifeState}${defeated ? ' combat-defeated' : ''}${config.id === state.selectedUnitId ? ' selected' : ''}${config.id === state.clientTargetId ? ' client-targeted' : ''}" title="左键编辑；右键打开操作菜单；可拖到本方其他阵位">
      <span class="combat-card-hud">
      <span class="combat-card-top"><span class="combat-card-name" data-card-name>${escapeHtml(config.name)}</span></span>
      <span class="combat-meter hp" data-meter="hp" data-hp-ratio="${hpRatio}" role="progressbar" aria-label="气血" aria-valuemin="0" aria-valuemax="${maxHp}" aria-valuenow="${visibleHp}" style="--hp-current-ratio:${hpRatio};--hp-trail-ratio:${hpRatio};--hp-heal-ratio:${hpRatio}"><i class="combat-hp-trail"></i><i class="combat-hp-heal"></i><i class="combat-hp-current"></i><span class="combat-hp-value" data-card-hp>${round(visibleHp, 0)}/${round(maxHp, 0)}</span></span>
      <span class="combat-meter mp" data-meter="mp" style="--meter-ratio:${mpRatio}"><i></i></span>
      ${actionTimer(runtime.mainProgress)}
      <span class="combat-client-statuses" data-client-statuses="${escapeHtml(config.id)}" aria-label="增益与减益">${clientTestStatusMarkup(config.id)}</span>
      </span>
    </button>`;
  }

  function gridForTeam(team) {
    const units = state.engine.teamUnits(team);
    // 我方位于左侧、敌方位于右侧，双方前阵都朝向中央。
    // 每个屏幕横行是同一侧向列，上中下对应稳定阵位的 left/center/right；
    // 只转换显示顺序，不改变 front/middle/back 的距离与保护层语义。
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
    return `<section class="combat-team-zone" data-team="${team}">
      <div class="combat-team-heading"><strong>${TEAM_LABELS[team]}九宫格</strong><span>${count}/${team === 'ally' && !state.engine.scenario.allowAllyOverflow ? 5 : 9} 人 · 倒地占位但不保护阵线</span></div>
      <div class="combat-grid-wrap">
        <div class="combat-row-labels" aria-label="${TEAM_LABELS[team]}阵线提示">${displayRows.map(row => `<span>${row === 'front' ? '前阵' : row === 'middle' ? '中阵' : '后阵'}</span>`).join('')}</div>
        <div class="combat-grid">${slots}</div>
      </div>
    </section>`;
  }

  function shortClientLabel(value, maximum = 6) {
    const glyphs = Array.from(String(value || '招式'));
    return glyphs.length <= maximum ? glyphs.join('') : `${glyphs.slice(0, maximum - 1).join('')}…`;
  }

  function clientActionActor() {
    const allies = state.engine?.teamUnits('ally') || [];
    if (state.clientActorId) {
      if (state.clientDebugMode) {
        const picked = state.engine?.getUnit(state.clientActorId);
        if (picked) return picked;
      } else {
        const picked = allies.find(unit => unit.config.id === state.clientActorId);
        if (picked) return picked;
      }
    }
    return allies.find(unit => unit.config.isSelf)
      || allies[0]
      || (state.clientDebugMode ? (state.engine?.teamUnits('enemy') || [])[0] : null)
      || null;
  }

  function clientPreviewTarget(actor, action = null) {
    const selected = state.engine?.getUnit(state.clientTargetId);
    const friendly = action?.kind && action.kind !== 'damage';
    const selectedLegal = selected && !['dead', 'escaped'].includes(selected.runtime.state)
      && (friendly ? selected.config.team === actor?.config.team : selected.config.team !== actor?.config.team);
    if (selectedLegal) return selected;
    return actor && action ? state.engine.selectTarget(actor, action) : null;
  }

  function clientActionTooltip(action) {
    const kindLabel = action.rescue ? '救治' : (MARTIAL_MOVE_KIND_LABELS[action.kind] || action.kind || '伤害');
    const src = action.martialArtName
      ? `${action.martialArtName}${action.martialLevel ? ` Lv.${action.martialLevel}` : ''}`
      : '主动武学';
    const triggerText = action.triggerMode === 'on_bar'
      ? `随行动条发动（${({basic_then_skill: '普攻后技能', skill_then_basic: '技能后普攻', replace_basic: '替代普攻', enhance_basic: '强化普攻'})[action.barRelation] || '替代普攻'}）`
      : '点击立即发动';
    const powerText = `${action.kind === 'damage' ? '倍率' : '系数'} ${round(action.power, 2)}${Number(action.fixedValue) > 0 ? ` +${round(action.fixedValue, 0)}` : ''}`;
    const mpText = action.mpCostMode === 'percent_max' ? `${round(action.mpCost, 1)}% 内力` : `${round(action.mpCost, 0)} 内力`;
    const rangeText = action.ignoreDistance || action.distanceSource === 'ignore'
      ? '无视距离'
      : action.distanceSource === 'weapon' ? '继承兵器距离' : `距 ${action.minRange}~${action.maxRange}`;
    const buffList = currentBuffStoreData().buffs || [];
    const buffMap = new Map(buffList.map(b => [b.id, b.name]));
    const statuses = (action.statusApplications || []).map(a => buffMap.get(a.buffId) || a.buffId);
    const lines = [
      `${action.name}（${kindLabel}）· ${src}`,
      `${triggerText}`,
      `${powerText} · ${mpText} · CD ${round(action.cooldown, 1)}s · ${rangeText}`
    ];
    if (statuses.length) lines.push(`附带状态：${statuses.join('、')}`);
    return lines.join('\n');
  }

  function clientActionButton(action) {
    const kind = action.kind || 'damage';
    const mpLabel = action.mpCostMode === 'percent_max' ? `${round(action.mpCost, 0)}%内` : `${round(action.mpCost, 0)} 内力`;
    return `<button type="button" class="combat-client-action kind-${kind}" data-action="client-preview-action" data-client-action-id="${escapeHtml(action.id)}" title="${escapeHtml(clientActionTooltip(action))}">
      <span class="combat-client-action-name">${escapeHtml(shortClientLabel(action.name))}</span><small class="combat-client-action-meta" data-client-action-status="${escapeHtml(action.id)}">${escapeHtml(mpLabel)}</small>
    </button>`;
  }

  function renderClientActionDock() {
    const dock = root.querySelector('.combat-client-action-dock');
    const actorBar = root.querySelector('[data-role="client-actor-bar"]');
    if (!dock || !state.engine) return;
    paintClientDebugControls();
    const allies = [...(state.engine.teamUnits('ally') || [])].sort((a, b) => Number(b.config.isSelf) - Number(a.config.isSelf));
    const enemies = state.clientDebugMode ? [...(state.engine.teamUnits('enemy') || [])] : [];
    const candidates = [...allies, ...enemies];
    const actor = clientActionActor();
    if (actorBar) {
      if (!candidates.length) {
        actorBar.hidden = true;
        actorBar.innerHTML = '';
      } else {
        const actorTabs = candidates.map(u => {
          const count = u.config.actions.filter(a => a.enabled).length;
          const active = actor && u.config.id === actor.config.id;
          const isEnemy = u.config.team === 'enemy';
          return `<button type="button" class="combat-client-actor-pill${active ? ' active' : ''}${isEnemy ? ' is-enemy' : ''}${count > 0 ? ' has-skills' : ''}" data-action="select-client-actor" data-client-actor-id="${escapeHtml(u.config.id)}" aria-pressed="${Boolean(active)}" title="切换操作单位为「${escapeHtml(u.config.name)}」（${isEnemy ? '敌方' : '我方'} · 已解锁 ${count} 招）"><span>${escapeHtml(shortClientLabel(u.config.name, 5))}</span></button>`;
        }).join('');
        actorBar.hidden = false;
        actorBar.innerHTML = `<span class="combat-client-actor-label">操作单位</span><div class="combat-client-actor-list">${actorTabs}</div>`;
      }
    }
    if (!actor) {
      dock.innerHTML = '<p class="combat-client-action-empty">当前方案没有可操作的单位。</p>';
      paintClientMartialAutoToggle();
      return;
    }
    const actions = actor.config.actions.filter(action => action.enabled).slice(0, 16);
    const actionButtons = actions.map(clientActionButton).join('');
    const placeholders = Array.from({length: Math.max(0, 16 - actions.length)}, () => '<button type="button" class="combat-client-action empty" disabled aria-label="未配置技能位"><span class="combat-client-action-name"></span><small class="combat-client-action-meta"></small></button>').join('');
    dock.innerHTML = `${actionButtons}${placeholders}`;
    paintClientActionDock();
    paintClientMartialAutoToggle();
  }

  function clientStatsValue(unit, metric, duration) {
    if (metric === 'damageTaken') return Math.max(0, number(unit.damageTaken));
    if (metric === 'dps') return duration > 0 ? Math.max(0, number(unit.damageDealt)) / duration : 0;
    return Math.max(0, number(unit.damageDealt));
  }

  function formatClientStatsValue(value) {
    const amount = Math.max(0, number(value));
    if (amount > 1000) return `${(amount / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    return String(Math.round(amount));
  }

  function renderClientStatsTeam(summary, team, metric) {
    const entries = summary.units
      .filter(unit => unit.team === team)
      .map(unit => ({unit, value: clientStatsValue(unit, metric, summary.duration)}))
      .sort((a, b) => b.value - a.value || a.unit.name.localeCompare(b.unit.name, 'zh-CN'));
    const maximum = entries[0]?.value || 0;
    const rows = entries.map(entry => {
      const ratio = maximum > 0 ? clamp(entry.value / maximum, 0, 1) : 0;
      const percentage = Math.round(ratio * 100);
      const metricLabel = metric === 'damageTaken' ? '承伤' : metric === 'dps' ? '秒伤' : '伤害';
      return `<div class="combat-client-stat-bar" role="progressbar" aria-label="${escapeHtml(entry.unit.name)} ${metricLabel} ${formatClientStatsValue(entry.value)} ${percentage}%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percentage}" style="--client-stat-ratio:${ratio}">
        <i></i><span class="combat-client-stat-name">${escapeHtml(entry.unit.name)}</span><strong>${formatClientStatsValue(entry.value)}</strong><small>${percentage}%</small>
      </div>`;
    }).join('');
    return `<section class="combat-client-stat-team ${team}"><h3>${TEAM_LABELS[team]}</h3><div class="combat-client-stat-list">${rows || '<p>暂无单位</p>'}</div></section>`;
  }

  function renderClientStatsDrawer() {
    const drawer = root.querySelector('.combat-client-stats-drawer');
    if (!drawer || !state.engine) return;
    const metric = ['damageDealt', 'damageTaken', 'dps'].includes(state.clientStatsMetric) ? state.clientStatsMetric : 'damageDealt';
    const summary = state.engine.getSummary();
    drawer.classList.toggle('open', state.clientStatsOpen);
    drawer.innerHTML = `<button type="button" class="combat-client-stats-handle" data-action="toggle-client-stats" aria-expanded="${state.clientStatsOpen}" aria-label="${state.clientStatsOpen ? '收起' : '展开'}实时统计面板"><b>${state.clientStatsOpen ? '›' : '‹'}</b><span>统计</span></button>
      <div class="combat-client-stats-panel" aria-hidden="${!state.clientStatsOpen}"${state.clientStatsOpen ? '' : ' inert'}>
        <header><strong>实时统计</strong><div class="combat-client-stats-metrics" role="group" aria-label="统计指标">
          <button type="button" data-client-stats-metric="damageDealt" class="${metric === 'damageDealt' ? 'active' : ''}" aria-pressed="${metric === 'damageDealt'}">伤害</button>
          <button type="button" data-client-stats-metric="damageTaken" class="${metric === 'damageTaken' ? 'active' : ''}" aria-pressed="${metric === 'damageTaken'}">承伤</button>
          <button type="button" data-client-stats-metric="dps" class="${metric === 'dps' ? 'active' : ''}" aria-pressed="${metric === 'dps'}">秒伤</button>
        </div></header>
        <div class="combat-client-stats-body">${renderClientStatsTeam(summary, 'ally', metric)}${renderClientStatsTeam(summary, 'enemy', metric)}</div>
      </div>`;
  }

  function paintClientActionDock() {
    const dock = root.querySelector('.combat-client-action-dock');
    const actor = clientActionActor();
    if (!dock || !actor) return;
    actor.config.actions.forEach(action => {
      const button = dock.querySelector(`[data-client-action-id="${CSS.escape(action.id)}"]`);
      if (!button) return;
      const readyAt = actor.runtime.actionStates[action.id]?.readyAt || 0;
      const remaining = state.clientDebugMode ? 0 : Math.max(0, readyAt - state.engine.time);
      const ratio = action.cooldown > 0 ? clamp(remaining / action.cooldown, 0, 1) : 0;
      button.style.setProperty('--client-cooldown-ratio', ratio);
      button.classList.toggle('cooling', remaining > 0.01);
      button.classList.toggle('insufficient', !state.clientDebugMode && state.engine.availableMp(actor) < action.mpCost);
      const isQueued = !state.clientDebugMode && actor.runtime.queuedBarActionId === action.id;
      button.classList.toggle('queued', isQueued);
      const label = button.querySelector(`[data-client-action-status="${CSS.escape(action.id)}"]`);
      const mpLabel = action.mpCostMode === 'percent_max' ? `${round(action.mpCost, 0)}%内` : `${round(action.mpCost, 0)} 内力`;
      setText(label, isQueued ? '已预约' : (remaining > 0.01 ? `${remaining.toFixed(1)}秒` : mpLabel));
    });
  }

  function closeGridContextMenu() {
    root.querySelector('.combat-slot-menu')?.remove();
  }

  function openGridContextMenu(event) {
    if (state.clientPreview) return;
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
          ${gridForTeam('ally')}
          <div class="combat-facing"><span class="combat-facing-planner">我方前阵 →　交战方向　← 敌方前阵</span><span class="combat-facing-client" aria-hidden="true"></span></div>
          ${gridForTeam('enemy')}
        </div>
        <div class="combat-paperdoll-layer" data-role="paperdoll-layer" aria-hidden="true"></div>
        <div class="combat-formation-break-layer" data-role="client-formation-break-layer" aria-hidden="true">
          <canvas class="combat-formation-fx-canvas" data-role="client-formation-fx-canvas"></canvas>
          <div class="combat-formation-vignette" data-role="client-formation-vignette"></div>
          <div class="combat-formation-seal" data-role="client-formation-seal"></div>
          <div class="combat-formation-shields" data-role="client-formation-shields"></div>
          <div class="combat-formation-fracture">
            <span class="combat-formation-burst"></span>
            <svg class="combat-formation-cracks" viewBox="0 0 180 1000" preserveAspectRatio="none" focusable="false">
              <path class="combat-formation-ward ward-top" d="M90 18 L88 118 L92 222 L88 328 L92 430 L89 488" />
              <path class="combat-formation-ward ward-bottom" d="M91 512 L87 574 L92 680 L88 786 L92 892 L89 982" />
              <path class="combat-formation-crack crack-core" d="M72 501 L93 486 L108 505 L127 489 L143 502 L168 475" />
              <path class="combat-formation-crack crack-top-one" d="M94 489 L80 447 L88 416 L67 376 L73 330" />
              <path class="combat-formation-crack crack-top-two" d="M126 489 L139 448 L128 407 L151 361 L144 312" />
              <path class="combat-formation-crack crack-bottom-one" d="M107 504 L91 548 L101 586 L77 628 L85 679" />
              <path class="combat-formation-crack crack-bottom-two" d="M143 500 L151 542 L137 579 L158 621 L149 675" />
              <path class="combat-formation-crack crack-fine" d="M80 448 L53 431 M128 407 L108 387 M91 548 L61 566 M137 579 L116 601" />
            </svg>
            <span class="combat-formation-shard shard-1"></span><span class="combat-formation-shard shard-2"></span>
            <span class="combat-formation-shard shard-3"></span><span class="combat-formation-shard shard-4"></span>
            <span class="combat-formation-shard shard-5"></span><span class="combat-formation-shard shard-6"></span>
            <span class="combat-formation-shard shard-7"></span><span class="combat-formation-shard shard-8"></span>
            <span class="combat-formation-shard shard-9"></span><span class="combat-formation-shard shard-10"></span>
            <span class="combat-formation-shard shard-11"></span><span class="combat-formation-shard shard-12"></span>
          </div>
          <span class="combat-formation-surge"></span>
        </div>
        <div class="combat-formation-notice" data-role="client-formation-notice" role="status" aria-live="polite"></div>
        <div class="combat-float-layer" data-role="combat-float-layer" aria-hidden="true"></div>
      </div>
    </div>`;
    paintClientFormationCue();
    invalidateBattlefieldGeometry();
    sizeBattlefieldStage(true);
    syncPaperdollScene();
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

  function resetPaperdollHudPositions() {
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!stage) return;
    stage.querySelectorAll('.combat-card-hud').forEach(hud => {
      hud.style.removeProperty('--paperdoll-hud-shift-x');
      hud.style.removeProperty('--paperdoll-hud-shift-y');
    });
    stage.querySelectorAll('.combat-paperdoll-traveling').forEach(node =>
      node.classList.remove('combat-paperdoll-traveling'));
  }

  function paintPaperdollHudPositions() {
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!stage) return;
    const enabled = state.clientPreview && stage.classList.contains('combat-paperdoll-ready');
    const positions = enabled ? new Map((state.paperdollPlayer?.positions?.() || [])
      .map(item => [String(item.unitId), item])) : new Map();
    const travelingGrids = new Set();
    stage.querySelectorAll('.combat-unit-card[data-unit-id]').forEach(card => {
      const hud = card.querySelector('.combat-card-hud');
      if (!hud) return;
      const position = positions.get(card.dataset.unitId);
      const dx = enabled && Number.isFinite(position?.dx) ? Math.round(position.dx * 100) / 100 : 0;
      const dy = enabled && Number.isFinite(position?.dy) ? Math.round(position.dy * 100) / 100 : 0;
      const x = `${dx}px`, y = `${dy}px`;
      if (hud.style.getPropertyValue('--paperdoll-hud-shift-x') !== x)
        hud.style.setProperty('--paperdoll-hud-shift-x', x);
      if (hud.style.getPropertyValue('--paperdoll-hud-shift-y') !== y)
        hud.style.setProperty('--paperdoll-hud-shift-y', y);
      const traveling = Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01;
      card.closest('.combat-slot')?.classList.toggle('combat-paperdoll-traveling', traveling);
      if (traveling) travelingGrids.add(card.closest('.combat-grid'));
    });
    stage.querySelectorAll('.combat-grid').forEach(grid =>
      grid.classList.toggle('combat-paperdoll-traveling', travelingGrids.has(grid)));
  }

  function readBattlefieldGeometry() {
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!stage) return null;
    const cached = state.battlefieldGeometry;
    if (cached?.version === state.battlefieldGeometryVersion && cached.stage === stage) return cached;
    const zoom = state.battlefieldZoom || 1;
    const stageRect = stage.getBoundingClientRect();
    const cards = new Map();
    const actors = new Map();
    root.querySelectorAll('.combat-unit-card').forEach(card => {
      const rect = card.getBoundingClientRect();
      const slotRect = card.closest('.combat-slot')?.getBoundingClientRect() || rect;
      const unit = state.engine?.getUnit(card.dataset.unitId);
      cards.set(card.dataset.unitId, {
        x: (rect.left + rect.width / 2 - stageRect.left) / zoom,
        y: (rect.top + rect.height / 2 - stageRect.top) / zoom,
        radius: Math.max(8, Math.min(rect.width, rect.height) / zoom * 0.43)
      });
      const bodyHeight = Math.max(28, Math.min(100, slotRect.height / zoom - 36));
      actors.set(card.dataset.unitId, {
        x: (slotRect.left + slotRect.width / 2 - stageRect.left) / zoom,
        y: (slotRect.bottom - stageRect.top - 5) / zoom,
        bodyHeight: bodyHeight * (state.clientPreview ? 0.7 : 1),
        facing: unit?.config.team === 'enemy' ? -1 : 1
      });
    });
    const formationCenters = {};
    ['ally', 'enemy'].forEach(team => {
      const centerSlot = root.querySelector(`.combat-slot[data-team="${team}"][data-slot="middle_center"]`);
      if (centerSlot) {
        const slotRect = centerSlot.getBoundingClientRect();
        const bodyHeight = Math.max(28, Math.min(100, slotRect.height / zoom - 36));
        formationCenters[team] = {
          x: (slotRect.left + slotRect.width / 2 - stageRect.left) / zoom,
          y: (slotRect.bottom - stageRect.top - 5) / zoom,
          bodyHeight: bodyHeight * (state.clientPreview ? 0.7 : 1),
          facing: team === 'enemy' ? -1 : 1
        };
      }
    });
    state.battlefieldGeometry = {
      version: state.battlefieldGeometryVersion,
      stage,
      width: stageRect.width / zoom,
      height: stageRect.height / zoom,
      cards,
      actors,
      formationCenters
    };
    return state.battlefieldGeometry;
  }

  function syncPaperdollScene() {
    const player = state.paperdollPlayer;
    const stage = root.querySelector('[data-role="battlefield-stage"]');
    if (!player || !stage || !state.engine) return;
    stage.classList.add('combat-paperdoll-ready');
    player.setStage(stage);
    player.syncUnits(state.engine.units, readBattlefieldGeometry());
  }

  async function loadPaperdollActions() {
    const player = state.paperdollPlayer;
    if (!player) return;
    try {
      await player.load();
      state.paperdollActions = player.actions();
      state.paperdollLibraryReady = true;
      window.__mudPaperdollLibrary = {
        peek: () => ({ timelineActions: state.paperdollActions || [] }),
        get: () => ({ timelineActions: state.paperdollActions || [] }),
        pickerData: () => player.pickerData?.() || { library: null, assets: null }
      };
      window.dispatchEvent(new CustomEvent('mud-paperdoll-library-ready', { detail: { count: state.paperdollActions.length } }));
      if (state.pendingWeaponPaperdollSyncIds?.size && state.engine) {
        const ids = [...state.pendingWeaponPaperdollSyncIds];
        state.pendingWeaponPaperdollSyncIds.clear();
        let anySynced = false;
        for (const id of ids) {
          const unit = state.engine.getUnit(id);
          if (!unit) continue;
          const synced = syncPaperdollPatchForWeaponChange(unit, unit.config.mainHand, unit.config.offHand);
          if (synced.changed) {
            const p = {};
            if (synced.paperdoll) p.paperdoll = synced.paperdoll;
            if (synced.basicSegments) p.basicSegments = synced.basicSegments;
            state.engine.updateUnit(id, p);
            if (p.paperdoll) player.setBindings(id, p.paperdoll);
            anySynced = true;
          }
        }
        if (anySynced) updateScenarioFromEngine(false);
      }
      syncPaperdollScene();
      if (state.initialized) renderEditor();
    } catch (error) {
      console.error('读取纸娃娃动作库失败', error);
      state.paperdollActions = [];
      state.paperdollLibraryReady = false;
      if (state.initialized) toast(`读取纸娃娃动作库失败：${error.message}`, true);
    }
  }

  function initializePaperdollPlayer() {
    const adapter = window.Paperdoll2Battle;
    if (!adapter?.create) return;
    state.paperdollPlayer = adapter.create({
      stage: root.querySelector('[data-role="battlefield-stage"]'),
      native: window.jiuzhouNative,
      core: window.Paperdoll2Core
    });
    loadPaperdollActions();
    if (typeof window.jiuzhouNative?.onPaperdoll2Changed === 'function') {
      state.paperdollChangeUnsubscribe = window.jiuzhouNative.onPaperdoll2Changed(() => loadPaperdollActions());
    }
  }

  function paintActionProgress(unit, card) {
    const progress = unit.runtime.mainProgress;
    const meter = card.querySelector('[data-action-progress]');
    if (!meter) return;
    const ratio = clamp(progress, 0, 1);
    const percent = Math.round(ratio * 100);
    setMeter(meter, ratio);
    if (meter.dataset.actionProgress !== String(percent)) meter.dataset.actionProgress = String(percent);
    if (meter.getAttribute('aria-valuenow') !== String(percent)) meter.setAttribute('aria-valuenow', String(percent));
    const timer = meter.closest('.combat-attack-timer');
    if (timer) timer.title = `行动进度 ${percent}%`;
    const target = actionTarget(unit);
    const targetNode = card.querySelector('[data-action-target]');
    if (targetNode) {
      setText(targetNode, target.label);
      targetNode.className = `combat-attack-target ${target.mode}`;
      targetNode.title = target.title;
    }
  }

  function clientActionRailItems(units, presentation) {
    const actingBasicId = presentation?.source === 'basic_main' ? presentation.actorId : '';
    const actingExecutionId = presentation?.source === 'basic_main' ? (presentation.executionId || '') : '';
    const items = (units || []).filter(unit => unit.runtime?.state === 'standing').map(unit => {
      const actual = Number(unit.runtime.mainProgress);
      const acting = unit.config.id === actingBasicId;
      const ratio = acting ? 1 : Math.max(0, Math.min(1, Number.isFinite(actual) ? actual : 0));
      return {
        id: unit.config.id,
        name: unit.config.name,
        team: unit.config.team,
        isSelf: Boolean(unit.config.isSelf),
        acting,
        strikeKey: acting ? `${actingExecutionId}:${unit.config.id}` : '',
        ratio,
        percent: Math.round(ratio * 100)
      };
    }).sort((a, b) => Number(a.team === 'enemy') - Number(b.team === 'enemy') || a.id.localeCompare(b.id));
    return items;
  }

  function clearClientActionRailStrike() {
    if (state.clientActionRailStrikeTimer) {
      window.clearTimeout(state.clientActionRailStrikeTimer);
      state.clientActionRailStrikeTimer = 0;
    }
    state.clientActionRailLastStrikeKey = '';
    const track = root.querySelector('.combat-client-action-rail [data-role="client-action-track"]');
    if (track) {
      track.classList.remove('is-striking');
      delete track.dataset.strikeTeam;
    }
  }

  function triggerClientActionRailStrike(team, strikeKey) {
    if (!state.clientPreview || !strikeKey || strikeKey === state.clientActionRailLastStrikeKey) return;
    const track = root.querySelector('.combat-client-action-rail [data-role="client-action-track"]');
    if (!track) return;
    state.clientActionRailLastStrikeKey = strikeKey;
    if (state.clientActionRailStrikeTimer) {
      window.clearTimeout(state.clientActionRailStrikeTimer);
      state.clientActionRailStrikeTimer = 0;
    }
    track.classList.remove('is-striking');
    track.dataset.strikeTeam = team === 'enemy' ? 'enemy' : 'ally';
    void track.offsetWidth;
    track.classList.add('is-striking');
    state.clientActionRailStrikeTimer = window.setTimeout(() => {
      state.clientActionRailStrikeTimer = 0;
      if (track.isConnected) track.classList.remove('is-striking');
    }, 300);
  }

  function paintClientActionRail() {
    if (!state.clientPreview || !state.engine) return;
    const rail = root.querySelector('.combat-client-action-rail');
    const track = rail?.querySelector('[data-role="client-action-track"]');
    if (!track) return;
    const items = clientActionRailItems(state.engine.units, state.engine.getPresentation());
    const dots = [...track.querySelectorAll('.combat-client-action-dot')];
    if (dots.length !== items.length || dots.some((dot, index) => dot.dataset.railUnitId !== items[index].id)) {
      track.innerHTML = items.map(item => `<button type="button" class="combat-client-action-dot" data-rail-unit-id="${escapeHtml(item.id)}" data-team="${escapeHtml(item.team)}" data-self="${item.isSelf ? 'true' : 'false'}" data-progress="${item.percent}"></button>`).join('');
    }
    const actingItem = items.find(item => item.acting) || null;
    if (actingItem) {
      triggerClientActionRailStrike(actingItem.team, actingItem.strikeKey);
    }
    [...track.querySelectorAll('.combat-client-action-dot')].forEach((dot, index) => {
      const item = items[index];
      dot.style.setProperty('--client-rail-progress', `${item.ratio * 100}%`);
      const tailFactor = item.ratio <= 0.01 ? 0 : Math.min(1, item.ratio / 0.16);
      dot.style.setProperty('--client-rail-tail', tailFactor.toFixed(3));
      const selfValue = item.isSelf ? 'true' : 'false';
      if (dot.dataset.self !== selfValue) dot.dataset.self = selfValue;
      if (dot.dataset.progress !== String(item.percent)) dot.dataset.progress = String(item.percent);
      const label = `${TEAM_LABELS[item.team] || item.team} · ${item.name} · 普攻 ${item.percent}%`;
      if (dot.title !== label) dot.title = label;
      if (dot.getAttribute('aria-label') !== label) dot.setAttribute('aria-label', label);
      dot.classList.toggle('is-moving', item.ratio > 0.01);
      dot.classList.toggle('is-ready', item.ratio >= 0.85);
      dot.classList.toggle('is-acting', item.acting);
      dot.classList.toggle('is-selected', item.id === state.clientActionRailSelectedId);
    });
    const selected = items.find(item => item.id === state.clientActionRailSelectedId);
    if (!selected) state.clientActionRailSelectedId = '';
    const readout = rail.querySelector('[data-role="client-action-rail-readout"]');
    if (readout) {
      readout.classList.toggle('is-idle', !selected);
      setText(readout, selected
        ? `${TEAM_LABELS[selected.team] || selected.team} · ${selected.name} · 普攻 ${selected.percent}%`
        : '');
    }
  }

  function presentNoTargetEvent(event) {
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === event.actorId);
    const meter = card?.querySelector('[data-action-progress]');
    if (!meter) return;
    const revision = number(meter.dataset.noTargetRevision) + 1;
    meter.dataset.noTargetRevision = String(revision);
    meter.classList.remove('no-target');
    window.requestAnimationFrame(() => {
      if (!meter.isConnected || meter.dataset.noTargetRevision !== String(revision)) return;
      meter.classList.add('no-target');
      scheduleCombatPresentation(() => {
        if (meter.isConnected && meter.dataset.noTargetRevision === String(revision)) {
          meter.classList.remove('no-target');
        }
      }, 520);
    });
  }

  function paintUnitCard(unit, card) {
    if (unit.runtime.state !== 'standing') clearClientTestStatusesForUnit(unit.config.id);
    setText(card.querySelector('[data-card-name]'), unit.config.name);
    const visibleHp = presentedHp(unit);
    const lifeState = presentedLifeState(unit);
    const maxHp = unitMaxHp(unit);
    const maxMp = unitMaxMp(unit);
    setText(card.querySelector('[data-card-hp]'), `${round(visibleHp, 0)}/${round(maxHp, 0)}`);
    setHpMeter(card.querySelector('[data-meter="hp"]'), visibleHp, maxHp);
    setMeter(card.querySelector('[data-meter="mp"]'), maxMp ? unit.runtime.mp / maxMp : 0);
    ['standing', 'downed', 'dead', 'escaped'].forEach(value => card.classList.toggle(value, lifeState === value));
    card.classList.toggle('combat-defeated', unit.runtime.state === 'downed' || unit.runtime.state === 'dead');
    card.classList.toggle('selected', unit.config.id === state.selectedUnitId);
    card.classList.toggle('client-targeted', unit.config.id === state.clientTargetId);
    card.classList.toggle('self', unit.config.isSelf);
    paintActionProgress(unit, card);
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
    const minimumWidth = state.clientPreview ? 0 : 760;
    const horizontalPadding = state.clientPreview ? 12 : 28;
    const width = `${Math.max(minimumWidth, viewport.clientWidth - horizontalPadding)}px`;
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
    const candidate = (actor && state.engine?.primaryBasicHand(actor)?.hand?.weaponType)
      || (hand === 'off' ? actor?.config.offHand?.weaponType : actor?.config.mainHand?.weaponType);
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
    cancelCombatPresentationTimer(entry.cleanupTimer);
    entry.node?.remove();
    const index = state.combatFloats.indexOf(entry);
    if (index >= 0) state.combatFloats.splice(index, 1);
  }

  function clearCombatFloats() {
    [...state.combatFloats].forEach(removeCombatFloat);
    state.combatFloats = [];
  }

  function clearCombatPresentation() {
    state.impactTimers.forEach(timer => window.clearTimeout(timer.handle));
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
    root.querySelectorAll('.paperdoll-battle-actor.dying-hit-flash')
      .forEach(actor => actor.classList.remove('dying-hit-flash'));
    root.querySelectorAll('.combat-battlefield-stage.is-crit-shaking')
      .forEach(stage => stage.classList.remove('is-crit-shaking'));
  }

  function scheduleCombatPresentation(callback, delay) {
    const timer = {callback, remaining: Math.max(0, number(delay)), startedAt: 0, speed: state.speed, handle: 0};
    state.impactTimers.add(timer);
    armCombatPresentationTimer(timer);
    return timer;
  }

  function armCombatPresentationTimer(timer) {
    timer.startedAt = performance.now();
    timer.speed = state.speed;
    timer.handle = window.setTimeout(() => {
      state.impactTimers.delete(timer);
      timer.handle = 0;
      timer.callback();
    }, timer.remaining / state.speed);
  }

  function cancelCombatPresentationTimer(timer) {
    if (!timer) return;
    window.clearTimeout(timer.handle);
    state.impactTimers.delete(timer);
  }

  function presentationNow(realNow = performance.now()) {
    const clock = state.presentationClock;
    if (!clock.realAt) {
      clock.realAt = realNow;
      clock.virtualNow = realNow;
    } else {
      clock.virtualNow += Math.max(0, realNow - clock.realAt) * state.speed;
      clock.realAt = realNow;
    }
    return clock.virtualNow;
  }

  function setPlaybackSpeed(value) {
    const next = number(value, 1);
    if (!Number.isFinite(next) || next <= 0 || next === state.speed) return;
    const now = performance.now();
    presentationNow(now);
    state.impactTimers.forEach(timer => {
      window.clearTimeout(timer.handle);
      timer.remaining = Math.max(0, timer.remaining - (now - timer.startedAt) * timer.speed);
    });
    state.speed = next;
    state.impactTimers.forEach(armCombatPresentationTimer);
    state.effectRuntime?.setSpeed?.(next);
    state.martialRuntime?.setSpeed?.(next);
    root.querySelectorAll('[data-control="speed"], [data-control="client-speed"]').forEach(input => {
      if ([...input.options].some(option => Number(option.value) === next)) input.value = String(next);
    });
    syncCombatAnimationSpeed();
  }

  function setClientPlaybackSpeed(value) {
    const speed = Number(value);
    if (!CLIENT_SPEED_OPTIONS.includes(speed)) throw new Error('手机客户端整体播放速度只支持 0.5、1、1.5、2、3、4 倍');
    setPlaybackSpeed(speed);
    return clientPreviewState();
  }

  function syncCombatAnimationSpeed() {
    if (!state.clientPreview) return;
    root.querySelectorAll('.combat-battlefield-stage').forEach(surface => {
      surface.getAnimations?.({subtree: true}).forEach(animation => {
        if (animation.playbackRate !== state.speed) animation.playbackRate = state.speed;
      });
    });
  }

  function formatFloatValue(value) {
    return String(round(Math.max(0, number(value)), 1));
  }

  function triggerMobileCritShake(stage) {
    if (!stage || !state.clientPreview) return;
    const revision = number(stage.dataset.critShakeRevision) + 1;
    stage.dataset.critShakeRevision = String(revision);
    stage.classList.remove('is-crit-shaking');
    window.requestAnimationFrame(() => {
      if (!stage.isConnected || stage.dataset.critShakeRevision !== String(revision)) return;
      stage.classList.add('is-crit-shaking');
      scheduleCombatPresentation(() => {
        if (stage.isConnected && stage.dataset.critShakeRevision === String(revision)) {
          stage.classList.remove('is-crit-shaking');
        }
      }, MOBILE_CRIT_SHAKE_MS + 40);
    });
  }

  function spawnCombatFloat(targetId, kind, value, eventId) {
    const layer = root.querySelector('[data-role="combat-float-layer"]');
    const geometry = readBattlefieldGeometry();
    const targetGeometry = geometry?.cards.get(targetId);
    if (!layer || !targetGeometry) return;

    const isMobile = Boolean(state.clientPreview);
    [...state.combatFloats].forEach(entry => {
      if (!entry.node?.isConnected || entry.expiresAt <= presentationNow()) removeCombatFloat(entry);
    });
    const targetFloats = () => state.combatFloats.filter(entry => entry.targetId === targetId);
    while (targetFloats().length >= MAX_FLOATS_PER_TARGET) {
      const list = targetFloats();
      const victim = isMobile ? (list.find(item => item.kind !== 'crit') || list[0]) : list[0];
      removeCombatFloat(victim);
    }
    while (state.combatFloats.length >= MAX_FLOATS_TOTAL) {
      const victim = isMobile
        ? (state.combatFloats.find(item => item.kind !== 'crit') || state.combatFloats[0])
        : state.combatFloats[0];
      removeCombatFloat(victim);
    }

    const sequence = state.combatFloatSequence += 1;
    const hash = hashText(`${eventId}|${targetId}|${kind}|${sequence}`);
    const occupied = new Set(targetFloats().map(entry => entry.slotIndex));
    const slotPool = isMobile ? MOBILE_FLOAT_FAN_SLOTS : COMBAT_FLOAT_SLOTS;
    const start = isMobile ? ((sequence - 1) % slotPool.length) : (hash % slotPool.length);
    let slotIndex = start;
    for (let offset = 0; offset < slotPool.length; offset += 1) {
      const candidate = (start + offset) % slotPool.length;
      if (!occupied.has(candidate)) {
        slotIndex = candidate;
        break;
      }
    }
    const slot = slotPool[slotIndex];
    const formattedValue = formatFloatValue(value);
    const displayText = kind === 'dodge'
      ? '闪避'
      : kind === 'absorb'
        ? `吸收 ${formattedValue}`
        : kind === 'heal'
          ? `+${formattedValue}`
          : kind === 'shield'
            ? `护盾 +${formattedValue}`
            : `-${formattedValue}`;

    let leftPx;
    let topPx;
    let driftX;
    if (isMobile) {
      const jitterX = ((hash >>> 7) % 5) - 2;
      const jitterY = ((hash >>> 13) % 5) - 2;
      const stageWidth = Math.max(120, number(geometry.width, 378));
      const stageHeight = Math.max(120, number(geometry.height, 260));
      const halfSafeX = kind === 'crit'
        ? Math.min(stageWidth * 0.44, Math.max(60, (displayText.length + 0.5) * 13 + 16))
        : kind === 'parry' || kind === 'absorb' || kind === 'shield'
          ? Math.min(stageWidth * 0.42, Math.max(48, displayText.length * 8 + 20))
          : Math.min(stageWidth * 0.4, Math.max(36, displayText.length * 8.5 + 12));
      const minX = halfSafeX;
      const maxX = Math.max(minX, stageWidth - halfSafeX);
      const safeTop = Math.min(stageHeight * 0.48, kind === 'crit' ? 52 : 44);
      const safeBottom = Math.max(safeTop, stageHeight - (kind === 'crit' ? 30 : 22));
      const rawX = targetGeometry.x + slot.x + jitterX;
      const rawY = targetGeometry.y + slot.y + jitterY;
      leftPx = clamp(rawX, minX, maxX);
      topPx = clamp(rawY, safeTop, safeBottom);
      const preferredDriftX = kind === 'parry'
        ? (targetGeometry.x >= stageWidth * 0.5 ? 16 : -16)
        : slot.driftX;
      const driftScale = kind === 'parry' ? 1.4 : kind === 'crit' ? 1 : 1.15;
      const minDrift = (minX - leftPx) / driftScale;
      const maxDrift = (maxX - leftPx) / driftScale;
      driftX = round(clamp(preferredDriftX, minDrift, maxDrift), 2);
    } else {
      const jitterX = ((hash >>> 7) % 7) - 3;
      const jitterY = ((hash >>> 13) % 7) - 3;
      driftX = ((hash >>> 19) % 11) - 5;
      leftPx = targetGeometry.x + slot.x + jitterX;
      topPx = targetGeometry.y + slot.y + jitterY;
    }

    const node = document.createElement('span');
    node.className = `combat-float combat-float-${kind} ${kind}`;
    node.dataset.floatKind = kind;
    node.dataset.floatTargetId = targetId;
    node.style.left = `${round(leftPx, 2)}px`;
    node.style.top = `${round(topPx, 2)}px`;
    node.style.setProperty('--float-drift-x', `${driftX}px`);
    const motion = document.createElement('span');
    motion.className = 'combat-float-motion';
    const pop = document.createElement('span');
    pop.className = 'combat-float-pop';

    if (isMobile && kind === 'crit') {
      const num = document.createElement('span');
      num.className = 'combat-crit-num';
      num.textContent = displayText;
      pop.append(num);
      triggerMobileCritShake(geometry.stage);
    } else if (isMobile && kind === 'parry') {
      const tag = document.createElement('span');
      tag.className = 'combat-parry-tag';
      tag.textContent = '招架';
      const label = document.createElement('span');
      label.className = 'combat-parry-num';
      label.textContent = displayText;
      pop.append(tag, label);
    } else {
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
      label.textContent = displayText;
      pop.append(label);
    }
    motion.append(pop);
    node.append(motion);
    layer.append(node);

    const floatMs = isMobile
      ? (kind === 'crit'
        ? MOBILE_CRIT_FLOAT_MS
        : kind === 'parry'
          ? MOBILE_PARRY_FLOAT_MS
          : kind === 'damage' || kind === 'heal'
            ? MOBILE_DAMAGE_FLOAT_MS
            : COMBAT_FLOAT_MS)
      : COMBAT_FLOAT_MS;
    const cleanupMs = isMobile && kind === 'crit'
      ? MOBILE_CRIT_FLOAT_CLEANUP_MS
      : Math.max(COMBAT_FLOAT_CLEANUP_MS, floatMs + 140);
    const entry = {
      node, targetId, kind, slotIndex, createdAt: presentationNow(),
      expiresAt: presentationNow() + floatMs, cleanupTimer: 0
    };
    state.combatFloats.push(entry);
    motion.addEventListener('animationend', event => {
      if (event.target === motion && event.animationName.startsWith('combat-float-rise')) removeCombatFloat(entry);
    });
    entry.cleanupTimer = scheduleCombatPresentation(() => removeCombatFloat(entry), cleanupMs);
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
      const floatKind = state.clientPreview && !event.crit?.success && event.parry?.success
        ? 'parry'
        : (event.crit?.success ? 'crit' : 'damage');
      spawnCombatFloat(event.targetId, floatKind, hpDamage, event.id);
    }
  }

  function flashPaperdollDyingHit(targetId) {
    const actor = [...root.querySelectorAll('.paperdoll-battle-actor[data-paperdoll-unit]')]
      .find(node => node.getAttribute('data-paperdoll-unit') === targetId);
    if (!actor) return;
    actor.classList.remove('dying-hit-flash');
    void actor.getBoundingClientRect().width;
    actor.classList.add('dying-hit-flash');
    if (!dyingHitFlashBoundActors.has(actor)) {
      actor.addEventListener('animationend', event => {
        if (event.target === actor && event.animationName === 'paperdoll-dying-hit-flash') {
          actor.classList.remove('dying-hit-flash');
        }
      });
      dyingHitFlashBoundActors.add(actor);
    }
  }

  function presentDamageEvent(event) {
    const actor = state.engine?.getUnit(event.actorId);
    const target = state.engine?.getUnit(event.targetId);
    const hand = event.hand || traceHand(event.source);
    const sourceStyle = traceSourceStyle(actor);
    const handConfig = actor ? state.engine.primaryBasicHand(actor).hand : null;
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
        hp: clamp(readCardHp(event.targetId, target.runtime.hp - delta), 0, unitMaxHp(target)),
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
    else if (target) entry.hp = clamp(entry.hp + delta, 0, unitMaxHp(target));
    const card = [...root.querySelectorAll('.combat-unit-card')]
      .find(item => item.dataset.unitId === event.targetId);
    if (target && card) paintUnitCard(target, card);
  }

  function queueMartialOutcome(event, options = {}) {
    const visualOnly = Boolean(options?.visualOnly);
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
    if (!visualOnly) stageMartialHp(event);
    execution.outcomes.push({...event, requiresResult: !visualOnly, sourceStyle: execution.sourceStyle});
    if (state.martialFlushQueued) return;
    state.martialFlushQueued = true;
    queueMicrotask(() => {
      state.martialFlushQueued = false;
      const pending = [...state.pendingMartialExecutions.values()];
      state.pendingMartialExecutions.clear();
      pending.forEach(item => {
        item.outcomes.sort((a, b) => number(a.targetIndex) - number(b.targetIndex));
        if (state.martialRuntime) state.martialRuntime.dispatch(item);
        else item.outcomes.filter(o => o.requiresResult !== false).forEach(presentCombatResult);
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
    if (event.preview) return;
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
        spear: 'M -9 -1.2 L 2 -1.2 L 2 -3 L 9 0 L 2 3 L 2 1.2 L -9 1.2 Z',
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
    state.effectRuntime.setSpeed?.(state.speed);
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
    state.martialRuntime.setSpeed?.(state.speed);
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
    paintClientActionRail();
    paintClientActionDock();
    if (state.clientPreview && state.clientStatsOpen && now - state.lastClientStatsPaintAt >= CLIENT_STATS_REFRESH_MS) {
      state.lastClientStatsPaintAt = now;
      renderClientStatsDrawer();
    }
  }

  const WEAPON_HAND_FIELDS = [
    'weaponType', 'name', 'interval', 'range', 'breakLayers', 'power',
    'externalPower', 'internalPower', 'externalRatio', 'internalRatio',
    'area', 'targetCount', 'secondaryMultiplier', 'canCrit', 'canParry'
  ];

  function openEquipmentSlotPicker(slotKey) {
    const Equipment = window.MudCombatEquipment;
    const Picker = window.MudEquipmentPicker;
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit || !Equipment || !Picker) return;
    const itemStore = currentItemStoreData();
    const summary = unit.equipmentSummary || Equipment.computeUnitEffectiveStats(unit.config, itemStore);
    if (slotKey === 'offWeapon' && Equipment.isTwoHandedWeapon(summary.equippedBySlot?.mainWeapon)) {
      toast('当前主武器为双手武器，已占用副武器槽', true);
      return;
    }
    const currentItemId = unit.config.equipped?.[slotKey] || '';
    const currentItem = summary.equippedBySlot?.[slotKey] || null;
    Picker.open({
      slotKey,
      slotLabel: Equipment.ROLE_SLOT_LABELS?.[slotKey] || slotKey,
      items: Array.isArray(itemStore.items) ? itemStore.items : [],
      icons: Array.isArray(itemStore.icons) ? itemStore.icons : [],
      sets: Array.isArray(itemStore.sets) ? itemStore.sets : [],
      itemStoreData: itemStore,
      unitConfig: unit.config,
      formula: state.engine.formula,
      characterLevel: unit.config.level,
      characterLabel: `${TEAM_LABELS[unit.config.team]} · ${unit.config.name} (LV${unit.config.level})`,
      currentItemId,
      currentItem,
      onEquip: item => applyEquipSlotChange(slotKey, item.id),
      onUnequip: () => applyEquipSlotChange(slotKey, ''),
      onEditInItemSim: item => {
        switchPage('items');
        window.requestAnimationFrame(() => window.__mudOpenItemInEditor?.(item.id));
      }
    });
  }

  const MARTIAL_SLOT_DEFS = Object.freeze([
    {slot: 'routine', label: '套路', short: '套'},
    {slot: 'internal', label: '内功', short: '内'},
    {slot: 'lightness', label: '轻功', short: '轻'},
    {slot: 'special', label: '奇门', short: '奇'}
  ]);
  const MARTIAL_MOVE_KIND_LABELS = Object.freeze({
    damage: '伤害', heal: '治疗', rescue: '救治', shield: '护盾', utility: '功能'
  });

  function currentMartialStoreData() {
    try {
      const data = window.__mudMartialStore?.peek?.() || window.__mudMartialStore?.get?.();
      if (data && Array.isArray(data.martialArts)) return data;
    } catch (_) {}
    return window.MudMartialCore?.createStarterMartialSystem?.() || {martialArts: [], foundations: []};
  }

  function currentBuffStoreData() {
    try {
      const data = window.__mudBuffStore?.peek?.() || window.__mudBuffStore?.get?.();
      if (data && Array.isArray(data.buffs)) return data;
    } catch (_) {}
    return {buffs: []};
  }

  function unitPrimaryWeaponCategory(unit) {
    const MartialCore = window.MudMartialCore;
    if (unit?.martialSummary?.primaryWeaponCat) return unit.martialSummary.primaryWeaponCat;
    const eqMain = unit?.equipmentSummary?.equippedBySlot?.mainWeapon || null;
    if (eqMain?.weaponCategory) return eqMain.weaponCategory === '空手' ? '拳套' : eqMain.weaponCategory;
    const hand = state.engine?.primaryBasicHand?.(unit)?.hand || unit?.config?.mainHand;
    if (hand?.weaponCategory) return hand.weaponCategory === '空手' ? '拳套' : hand.weaponCategory;
    return MartialCore?.ENGINE_TO_WEAPON_CATEGORY?.[hand?.weaponType] || '拳套';
  }

  function updateUnitMartialLoadout(mutator, {liveOnly = false, toastMsg = ''} = {}) {
    const unit = state.engine?.getUnit(state.selectedUnitId);
    const MartialCore = window.MudMartialCore;
    if (!unit || !MartialCore) return;
    const nextLoadout = MartialCore.normalizeUnitMartialLoadout(unit.config.martialLoadout);
    mutator(nextLoadout, unit);
    try {
      state.engine.updateUnit(unit.config.id, {martialLoadout: nextLoadout, martialBuildId: ''});
      updateScenarioFromEngine();
      render({liveOnly});
      if (!liveOnly) renderEditor();
      if (toastMsg) toast(toastMsg);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function openUnitMartialPicker(slot) {
    const unit = state.engine?.getUnit(state.selectedUnitId);
    const Pickers = window.MudMartialPickers;
    const MartialCore = window.MudMartialCore;
    if (!unit || !Pickers?.openMartialPicker || !MartialCore) return;
    const sys = currentMartialStoreData();
    const buffSys = currentBuffStoreData();
    const loadout = MartialCore.normalizeUnitMartialLoadout(unit.config.martialLoadout);
    const slotDef = MARTIAL_SLOT_DEFS.find(s => s.slot === slot) || MARTIAL_SLOT_DEFS[0];
    const currentEntry = loadout.slots[slot] || {martialArtId: '', level: 100};
    const mainWeaponCategory = unitPrimaryWeaponCategory(unit);

    Pickers.openMartialPicker({
      martialArts: sys.martialArts || [],
      buffCatalog: buffSys.buffs || [],
      category: slot,
      selectedId: currentEntry.martialArtId,
      playerSectId: 'auto',
      exiled: loadout.exiled,
      mainWeaponCategory,
      effectiveLevel: currentEntry.level || 100,
      title: `为「${unit.config.name}」选择${slotDef.label}武学`,
      emptyLabel: `清空${slotDef.label}槽位`,
      confirmLabel: `激发到此${slotDef.label}槽位`,
      allowEmpty: true,
      showPreview: true,
      onSelect: (pickedId) => {
        const picked = (sys.martialArts || []).find(m => m.id === pickedId) || null;
        updateUnitMartialLoadout(next => {
          next.slots[slot].martialArtId = picked ? picked.id : '';
          if (picked && (!Number.isFinite(next.slots[slot].level) || next.slots[slot].level < 1)) {
            next.slots[slot].level = 100;
          }
        }, {
          toastMsg: picked ? `已为「${unit.config.name}」激发${slotDef.label}：${picked.name}` : `已清空「${unit.config.name}」的${slotDef.label}槽位`
        });
      }
    });
  }

  function clearUnitMartialSlot(slot) {
    const slotDef = MARTIAL_SLOT_DEFS.find(s => s.slot === slot);
    updateUnitMartialLoadout(next => {
      if (next.slots[slot]) next.slots[slot].martialArtId = '';
    }, {toastMsg: slotDef ? `已清空${slotDef.label}槽位` : '已清空槽位'});
  }

  function toggleUnitExiled() {
    updateUnitMartialLoadout(next => {
      next.exiled = !next.exiled;
    });
  }

  function applyMartialSlotLevelInput(input, liveOnly = false) {
    const slot = input.dataset.martialSlotLevel;
    if (!slot) return;
    const raw = Math.round(Number(input.value));
    if (!Number.isFinite(raw)) return;
    const level = clamp(raw, 1, 1000);
    updateUnitMartialLoadout(next => {
      if (next.slots[slot]) next.slots[slot].level = level;
    }, {liveOnly});
  }

  function applyMartialMoveToggle(input) {
    const prop = input.dataset.martialMoveToggle;
    const moveKey = input.dataset.moveKey;
    if (!moveKey || (prop !== 'enabled' && prop !== 'auto')) return;
    const checked = input.checked === true;
    updateUnitMartialLoadout(next => {
      next.moveOverrides[moveKey] = {
        ...(next.moveOverrides[moveKey] || {}),
        [prop]: checked
      };
    });
  }

  function syncUnitsAfterMartialOrBuffChange() {
    if (!state.engine) return;
    state.engine.refreshAllUnitEquipment({martialSystem: currentMartialStoreData()});
    updateScenarioFromEngine(false);
    pushCombatPreviewSnapshot(true);
    if (isCombatPageActive()) render();
  }

  function previewClientBasicAttack() {
    const actor = clientActionActor();
    if (!actor) return;
    const action = state.engine.basicAction(actor);
    const target = clientPreviewTarget(actor, action);
    if (!target) return toast('当前没有可攻击的目标', true);
    const {hand, slot} = state.engine.primaryBasicHand(actor);
    state.effectRuntime?.dispatch({
      id: `client-basic|${actor.config.id}|${target.config.id}|${performance.now()}`,
      preview: true,
      kind: 'attack', type: 'damage', hand: slot,
      actorId: actor.config.id, targetId: target.config.id,
      actorName: actor.config.name, targetName: target.config.name,
      weaponType: hand.weaponType || 'fist', weaponName: hand.name || '', range: hand.range || 0,
      sourceStyle: traceSourceStyle(actor), requiresResult: false,
      hit: {success: true}, crit: {success: false}, parry: {success: false},
      damage: {hpDamage: 0, shieldAbsorbed: 0}
    });
  }

  function previewClientAction(actionId) {
    const actor = clientActionActor();
    const action = actor?.config.actions.find(item => item.id === actionId && item.enabled);
    if (!actor || !action) return;
    const lockedTarget = state.clientTargetId ? state.engine?.getUnit(state.clientTargetId) : null;
    const lockedId = lockedTarget && state.engine?.actionCanTarget?.(actor, lockedTarget, action)
      ? lockedTarget.config.id
      : '';
    if (state.clientDebugMode && typeof state.engine?.triggerDebugSkill === 'function') {
      state.martialRuntime?.resume?.();
      const res = state.engine.triggerDebugSkill(actor.config.id, action.id, lockedId);
      paintBattlefieldLive(performance.now());
      paintClientActionDock();
      renderClientCombatLog();
      renderScoreboard();
      if (!res?.ok && res?.reason) toast(`无法施放「${action.name}」：${res.reason}`, true);
      return;
    }
    if (state.engine?.status === 'running' && typeof state.engine.queueOrTriggerSkill === 'function') {
      const res = state.engine.queueOrTriggerSkill(actor.config.id, action.id, lockedId);
      paintClientActionDock();
      renderClientCombatLog();
      if (!res?.ok && res?.reason) toast(`无法施放「${action.name}」：${res.reason}`, true);
      else if (res?.mode === 'queued') toast(res.queuedActionId ? `已预约「${action.name}」，等待读条满格随招` : `已取消预约「${action.name}」`);
      return;
    }
    let primary = clientPreviewTarget(actor, action);
    const friendly = action.kind !== 'damage';
    const team = friendly ? actor.config.team : (actor.config.team === 'ally' ? 'enemy' : 'ally');
    if (!primary) primary = state.engine.activeUnits(team)[0] || null;
    if (!primary) return toast('当前没有可用于预演的目标', true);
    let targets = state.engine.areaTargets(actor, primary, action, `client-preview|${action.id}`);
    if (!targets.length) targets = [primary];
    const executionId = `client-preview|${action.id}|${performance.now()}`;
    presentClientFormationActionCue(actor, action, executionId, primary.config.id);
    const statusTargets = action.presetId === JINGHONG_RANDOM_STATUS_PRESET_ID
      ? [clientDesignatedStatusTarget(primary)]
      : targets.slice(0, action.targetCount);
    applyClientActionTestStatuses(actor, action, statusTargets, executionId);
    const outcomes = targets.slice(0, action.targetCount).map((target, index) => ({
      id: `${executionId}|${index}`, type: action.kind,
      actorId: actor.config.id, targetId: target.config.id,
      actionId: action.id, actionName: action.name, executionId,
      targetIndex: index, targetCount: targets.length,
      isPrimary: target.config.id === primary.config.id,
      hit: {success: true}, crit: {success: false}, parry: {success: false},
      damage: {hpDamage: 0, shieldAbsorbed: 0}, amount: 0, effectiveAmount: 0,
      preview: true, requiresResult: false
    }));
    state.martialRuntime?.dispatch({
      executionId, preview: true, phase: 'resolve', kind: action.kind,
      actorId: actor.config.id, primaryTargetId: primary.config.id,
      actionId: action.id, actionName: action.name,
      presetId: action.presetId || '', presentationId: action.presentationId || 'martial-custom',
      martialArtId: action.martialArtId || '', martialArtName: action.martialArtName || '自定义武学',
      martialType: action.martialType || 'routine', rootType: action.rootType || 'fist',
      weaponUsage: action.weaponUsage || 'none', sourceStyle: traceSourceStyle(actor), outcomes
    });
  }

  function basicAttackSummaryEditor(unit) {
    const Equipment = window.MudCombatEquipment;
    const primary = state.engine.primaryBasicHand(unit);
    const hand = primary.hand;
    const sourceBadge = primary.slot === 'main'
      ? '主武器生效'
      : primary.slot === 'off'
        ? '副武器接替'
        : '裸手拳脚';
    const expectedSeg = hand.attackSegments && Equipment?.expectedAttackSegments
      ? Equipment.expectedAttackSegments(hand.attackSegments)
      : 1;
    const segLabel = hand.attackSegments && Equipment?.formatAttackSegmentsSummary
      ? Equipment.formatAttackSegmentsSummary(hand.attackSegments)
      : '1段';
    const rawDps = estimateWeaponDps(hand, state.engine.formula, {
      attackerConfig: {...unit.config, ...(unit.effective || {})},
      hand: primary.slot === 'off' ? 'off' : 'main'
    }).dps * expectedSeg;
    const hasOverride = Boolean(unit.config.basicAttackOverride && Object.keys(unit.config.basicAttackOverride).length);
    const weaponCatLabel = hand.weaponCategory || WEAPON_TYPE_LABELS[hand.weaponType] || '拳脚';
    const areaLabel = AREA_LABELS[hand.area] || hand.area;
    return `<details data-editor-section="basic-attack">
      <summary class="combat-hand-summary">
        <span>当前普攻 · ${escapeHtml(hand.name)}</span>
        <span class="combat-basic-badges">
          <em class="combat-basic-source">${sourceBadge}</em>
          ${hasOverride ? '<em class="combat-basic-override-tag">已临时覆盖</em>' : ''}
        </span>
      </summary>
      <div class="combat-basic-summary-body">
        <div class="combat-basic-spec-grid">
          <div><small>兵器类别</small><b>${escapeHtml(weaponCatLabel)}</b></div>
          <div><small>攻速间隔</small><b>${round(hand.interval, 2)}s</b></div>
          <div><small>攻击距离</small><b>${hand.range} 格</b></div>
          <div><small>攻击段数</small><b>${escapeHtml(segLabel)}</b></div>
          <div><small>破阵 / 形态</small><b>破${hand.breakLayers} · ${escapeHtml(areaLabel)}</b></div>
          <div><small>预估非会心DPS</small><b>${round(rawDps, 1)}/s</b></div>
        </div>
        <div class="combat-basic-summary-actions">
          <button type="button" data-action="open-equip-picker" data-equip-slot="mainWeapon">${primary.slot === 'main' ? '更换主武器' : '去穿戴主武器'}</button>
          ${hand.sourceItemId ? `<button type="button" data-action="edit-equipped-item" data-item-id="${escapeHtml(hand.sourceItemId)}">✎ 在物品模拟中编辑</button>` : ''}
        </div>
        <details class="combat-basic-override-drawer" data-editor-section="basic-override"${hasOverride ? ' open' : ''}>
          <summary>高级：临时覆盖普攻参数${hasOverride ? '（已生效 · 换武器自动清空）' : '（不改物品库）'}</summary>
          <div class="combat-field-grid">
            ${field('基础间隔（秒）', 'interval', hand.interval, {scope: 'basic-override', min: 0.05, step: 0.05})}
            ${field('攻击距离', 'range', hand.range, {scope: 'basic-override', min: 1, max: 5, step: 1})}
            ${field('破阵层数', 'breakLayers', hand.breakLayers, {scope: 'basic-override', min: 0, max: 2, step: 1})}
            ${field('伤害系数', 'power', hand.power, {scope: 'basic-override', min: 0, step: 0.05})}
            ${field('外功构成 %', 'externalRatio', hand.externalRatio, {scope: 'basic-override', min: 0, step: 1})}
            ${field('内功构成 %', 'internalRatio', hand.internalRatio, {scope: 'basic-override', min: 0, step: 1})}
            ${field('额外外攻', 'externalPower', hand.externalPower, {scope: 'basic-override', step: 1})}
            ${field('额外内攻', 'internalPower', hand.internalPower, {scope: 'basic-override', step: 1})}
            ${field('范围', 'area', hand.area, {scope: 'basic-override', values: Object.keys(AREA_LABELS), labels: AREA_LABELS})}
            ${field('最多目标', 'targetCount', hand.targetCount, {scope: 'basic-override', min: 1, max: 9, step: 1})}
            ${field('次目标倍率', 'secondaryMultiplier', hand.secondaryMultiplier, {scope: 'basic-override', min: 0, step: 0.05})}
            ${checkField('可以会心', 'canCrit', hand.canCrit, 'basic-override')}
            ${checkField('可以招架', 'canParry', hand.canParry, 'basic-override')}
            <div class="combat-field wide"><button type="button" data-action="clear-basic-override"${hasOverride ? '' : ' disabled'}>↺ 恢复装备原参数</button></div>
            <p class="combat-field-note">此处的修改仅作用于当前战斗模拟的临时实验，不会修改「物品与装备」数据；更换或卸下武器时自动恢复为新武器参数。</p>
          </div>
        </details>
      </div>
    </details>`;
  }

  function renderMartialLoadoutEditor(unit) {
    const MartialCore = window.MudMartialCore;
    const sys = currentMartialStoreData();
    const buffSys = currentBuffStoreData();
    const maMap = new Map((sys.martialArts || []).map(m => [m.id, m]));
    const buffMap = new Map((buffSys.buffs || []).map(b => [b.id, b]));
    const loadout = MartialCore?.normalizeUnitMartialLoadout
      ? MartialCore.normalizeUnitMartialLoadout(unit.config.martialLoadout)
      : {exiled: false, slots: {routine: {martialArtId: '', level: 100}, internal: {martialArtId: '', level: 100}, lightness: {martialArtId: '', level: 100}, special: {martialArtId: '', level: 100}}, moveOverrides: {}};
    const martialSummary = unit.martialSummary || null;
    const primaryWeaponCat = unitPrimaryWeaponCategory(unit);
    const primaryWeaponKey = MartialCore?.WEAPON_CATEGORY_TO_ENGINE?.[primaryWeaponCat] || 'fist';

    let excitedCount = 0;
    const slotRows = MARTIAL_SLOT_DEFS.map(({slot, label, short}) => {
      const entry = loadout.slots[slot] || {martialArtId: '', level: 100};
      const ma = entry.martialArtId ? maMap.get(entry.martialArtId) : null;
      if (ma) excitedCount += 1;
      const tier = ma ? (MartialCore?.TIER_MAP?.[ma.tier] || {short: '', color: '#94a3b8'}) : null;
      const sectName = ma ? (MartialCore?.SECT_MAP?.[ma.sectId]?.name?.replace(' / 无门派', '') || '通用') : '';
      const isExiledAffected = Boolean(ma && loadout.exiled && ma.sectId && ma.sectId !== 'none');
      const isCompat = !ma || slot !== 'routine' || !MartialCore?.isRoutineCompatibleWithWeapon
        ? true
        : MartialCore.isRoutineCompatibleWithWeapon(ma, primaryWeaponKey);
      const missingRef = Boolean(entry.martialArtId && !ma);

      return `<div class="combat-ma-slot-row ${ma ? 'is-equipped' : 'is-empty'} ${!isCompat ? 'is-incompat' : ''}" data-martial-slot-row="${slot}">
        <span class="combat-ma-slot-tag" title="${label}槽位">${short}</span>
        <button type="button" class="combat-ma-pick-btn ${ma ? '' : 'is-empty'}" data-action="open-unit-martial-picker" data-martial-slot="${slot}" title="点击打开武学图鉴选择器">
          ${ma ? `
            <span class="combat-ma-pick-stack">
              <span class="combat-ma-pick-top">
                <i class="combat-ma-tier-dot" style="background:${tier.color}"></i>
                <strong title="${escapeHtml(ma.name)}">${escapeHtml(ma.name)}</strong>
              </span>
              <span class="combat-ma-pick-sub">
                <small>${escapeHtml(tier.short)} · ${escapeHtml(sectName)} · ${(ma.moves || []).length}招</small>
                ${!isCompat ? '<em class="combat-ma-badge danger">兵器不匹配</em>' : ''}
                ${isExiledAffected ? '<em class="combat-ma-badge warn">×75%</em>' : ''}
              </span>
            </span>
          ` : `
            <span class="combat-ma-pick-main">
              <strong class="is-placeholder">${missingRef ? '武学已删除（点击重选）' : `选择${label}武学…`}</strong>
            </span>
          `}
        </button>
        <label class="combat-ma-lv-field" title="${label}有效激发等级（1～1000），决定公式数值与招式解锁">
          <span>Lv</span>
          <input type="number" min="1" max="1000" step="1" value="${entry.level}" data-martial-slot-level="${slot}"${ma ? '' : ' disabled'}>
        </label>
        <div class="combat-ma-slot-ops">
          ${ma ? `<button type="button" class="combat-ma-mini-btn" data-action="edit-unit-martial" data-martial-id="${escapeHtml(ma.id)}" title="跳转到「武学系统」页编辑「${escapeHtml(ma.name)}」">✎</button>` : ''}
          ${entry.martialArtId ? `<button type="button" class="combat-ma-mini-btn is-clear" data-action="clear-unit-martial-slot" data-martial-slot="${slot}" title="清空${label}槽位">×</button>` : ''}
        </div>
      </div>`;
    }).join('');

    const rtResolved = martialSummary?.resolvedSlots?.routine;
    const weaponWarning = rtResolved && !rtResolved.compatible && rtResolved.fallbackReason
      ? `<div class="combat-ma-warning">⚠ ${escapeHtml(rtResolved.fallbackReason)}</div>`
      : '';

    const auras = martialSummary?.passiveAuraBuffIds || [];
    const auraMarkup = auras.length
      ? `<div class="combat-ma-auras"><span>开战光环</span>${auras.map(a => {
        const b = buffMap.get(a.buffId);
        return `<em class="combat-ma-aura-chip" title="${escapeHtml(b?.description || a.buffId)}">${escapeHtml(b?.name || a.buffId)}</em>`;
      }).join('')}</div>`
      : '';

    const allMoves = martialSummary?.allMoves || [];
    const actionByKey = new Map((unit.config.actions || []).map(a => [a.moveKey || a.id, a]));
    const unlockedEntries = allMoves.filter(entry => entry.unlocked && !entry.weaponBlocked);
    const lockedEntries = allMoves.filter(entry => !entry.unlocked || entry.weaponBlocked);

    const unlockedHtml = unlockedEntries.length
      ? unlockedEntries.map(entry => {
        const mv = entry.move;
        const ev = entry.evaluated;
        const moveKey = `${entry.martialArtId}::${mv.id}`;
        const act = actionByKey.get(moveKey);
        const enabled = act ? act.enabled !== false : true;
        const auto = act ? act.auto !== false : true;
        const kindLabel = MARTIAL_MOVE_KIND_LABELS[mv.kind] || mv.kind;
        const kindClass = mv.kind === 'heal' || mv.kind === 'rescue' ? 'heal' : mv.kind === 'shield' ? 'shield' : mv.kind === 'utility' ? 'utility' : 'damage';
        const rangeText = mv.distanceSource === 'ignore'
          ? '无视距离'
          : mv.distanceSource === 'weapon' ? '继承兵器距' : `距 ${mv.minRange}~${mv.maxRange}`;
        const statusNames = (mv.statusApplications || []).map(app => buffMap.get(app.buffId)?.name || app.buffId);
        const metaParts = [
          mv.kind === 'damage' ? `倍率 ${round(ev.power, 2)}` : `系数 ${round(ev.power, 2)}`,
          ev.fixedValue > 0 ? `+${round(ev.fixedValue, 0)}` : '',
          `${mv.mpCost || 0}${mv.mpCostMode === 'percent_max' ? '%内力' : '内力'}`,
          `CD ${round(mv.cooldown || 0, 1)}s`,
          rangeText
        ].filter(Boolean);
        return `<div class="combat-ma-move-card ${enabled ? '' : 'is-disabled'}" data-martial-move-card="${escapeHtml(moveKey)}">
          <div class="combat-ma-move-top">
            <div class="combat-ma-move-title">
              <strong title="${escapeHtml(mv.name)}">${escapeHtml(mv.name)}</strong>
              <em class="combat-ma-kind-pill ${kindClass}">${escapeHtml(kindLabel)}</em>
            </div>
            <div class="combat-ma-move-toggles">
              <label title="是否加入技能栏允许手动或自动释放"><input type="checkbox" data-martial-move-toggle="enabled" data-move-key="${escapeHtml(moveKey)}"${enabled ? ' checked' : ''}>启用</label>
              <label title="战斗自动运行时是否按优先级施放"><input type="checkbox" data-martial-move-toggle="auto" data-move-key="${escapeHtml(moveKey)}"${auto ? ' checked' : ''}${enabled ? '' : ' disabled'}>自动</label>
            </div>
          </div>
          <div class="combat-ma-move-src">${escapeHtml(entry.martialArtName)} · Lv.${entry.martialLevel}</div>
          <div class="combat-ma-move-meta">${escapeHtml(metaParts.join(' · '))}${statusNames.length ? ` · <em>状态：${escapeHtml(statusNames.join(' / '))}</em>` : ''}</div>
        </div>`;
      }).join('')
      : `<p class="combat-field-note" style="padding:4px 2px">${excitedCount ? '当前已激发武学在所填等级下尚无已解锁招式，调高有效等级即可自动解锁。' : '尚未激发任何武学，点击上方槽位从武学库选择；无招式时行动条满后仅普攻。'}</p>`;

    const lockedHtml = lockedEntries.length
      ? `<details class="combat-ma-locked-drawer" data-editor-section="martial-locked-moves">
          <summary>未解锁 / 受限招式（${lockedEntries.length}）</summary>
          <div class="combat-ma-locked-list">${lockedEntries.map(entry => {
            const mv = entry.move;
            return `<div class="combat-ma-locked-item">
              <span><strong>${escapeHtml(mv.name)}</strong> <small>${escapeHtml(entry.martialArtName)}</small></span>
              <em class="${entry.weaponBlocked ? 'is-danger' : ''}">${escapeHtml(entry.lockReason || `需 Lv.${mv.unlockLevel || 1} 解锁`)}</em>
            </div>`;
          }).join('')}</div>
        </details>`
      : '';

    return `<details data-editor-section="actions">
      <summary>武学激发与招式（${excitedCount}/4 槽 · 已解锁 ${unlockedEntries.length} 招）</summary>
      <div class="combat-ma-panel">
        <div class="combat-ma-toolbar">
          <span class="combat-ma-weapon-hint">当前兵器：<strong>${escapeHtml(primaryWeaponCat)}</strong></span>
          <div class="combat-ma-toolbar-btns">
            <button type="button" class="combat-exiled-btn ${loadout.exiled ? 'active' : ''}" data-action="toggle-unit-exiled" aria-pressed="${loadout.exiled}" title="开启后表示离门/叛门：所有门派武学公式与独立招式数值触发单次 ×75% 衰减（通用武学不衰减）">${loadout.exiled ? '已叛门 ×75%' : '叛门'}</button>
            <button type="button" data-action="open-martial-page" title="前往「武学系统」页面新建或修改武学与招式">武学库</button>
          </div>
        </div>
        <div class="combat-ma-slots">${slotRows}</div>
        ${weaponWarning}
        ${auraMarkup}
        <div class="combat-ma-moves-block">
          <div class="combat-ma-moves-head"><strong>已解锁招式（${unlockedEntries.length}）</strong><span>自动进入底部技能栏，点击即可释放</span></div>
          ${unlockedHtml}
          ${lockedHtml}
        </div>
      </div>
    </details>`;
  }

  const PAPERDOLL_BINDING_FIELDS = Object.freeze([
    {key: 'stance', label: '持续姿态', category: 'stance'},
    {key: 'attack', label: '攻击动作（单段完整）', category: 'active', activeRoles: ['full']},
    {key: 'hitHead', label: '头部受击动作', category: 'hit', region: 'head', group: 'hit'},
    {key: 'hitTorso', label: '躯干受击动作', category: 'hit', region: 'torso', group: 'hit'},
    {key: 'hitLower', label: '下盘受击动作', category: 'hit', region: 'lower', group: 'hit'},
    {key: 'dodgeHead', label: '头部闪避动作', category: 'dodge', region: 'head', group: 'dodge'},
    {key: 'dodgeTorso', label: '躯干闪避动作', category: 'dodge', region: 'torso', group: 'dodge'},
    {key: 'dodgeLower', label: '下盘闪避动作', category: 'dodge', region: 'lower', group: 'dodge'},
    {key: 'parryHead', label: '头部招架动作', category: 'parry', region: 'head', group: 'parry'},
    {key: 'parryTorso', label: '躯干招架动作', category: 'parry', region: 'torso', group: 'parry'},
    {key: 'parryLower', label: '下盘招架动作', category: 'parry', region: 'lower', group: 'parry'},
    {key: 'downed', label: '被击倒动作', category: 'downed', group: 'status'},
    {key: 'dead', label: '已死亡动作', category: 'dead', group: 'status'},
    {key: 'controlled', label: '被控制动作', category: 'controlled', group: 'status'}
  ]);
  const PAPERDOLL_REACTION_GROUPS = Object.freeze([
    {id: 'hit', title: '受击反应', hint: '按攻击点部位', cls: 'is-hit'},
    {id: 'dodge', title: '闪避反应', hint: '按部位 · 远程默认躯干', cls: 'is-dodge'},
    {id: 'parry', title: '招架反应', hint: '按部位 · 远程默认躯干', cls: 'is-parry'},
    {id: 'status', title: '状态动作', hint: '倒地 / 死亡 / 受控', cls: 'is-status'}
  ]);
  const PAPERDOLL_ALLOWED_KEYS = new Set([
    ...PAPERDOLL_BINDING_FIELDS.map(item => item.key),
    'attackMode', 'attackStartup', 'attackRecovery'
  ]);

  function matchesReactionRegion(item, category, region, defaultRegion = 'torso') {
    if (!region) return true;
    if (category === 'hit') return (item?.reactionRegion || defaultRegion) === region;
    if (category === 'dodge' || category === 'parry') return !item?.reactionRegion || item.reactionRegion === region;
    return true;
  }

  function paperdollActionOptions(category, selected, region = null, activeRoles = null, emptyLabel = '未分配（使用默认或旧效果）') {
    const matches = state.paperdollActions.filter(item => item.category === category
      && matchesReactionRegion(item, category, region)
      && (category !== 'active' || !Array.isArray(activeRoles) || activeRoles.includes(item.activeRole || 'full')));
    const option = (id, label) => `<option value="${escapeHtml(id)}"${id === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`;
    const choices = [option('', emptyLabel)];
    if (selected && !matches.some(item => item.id === selected)) {
      const previous = state.paperdollActions.find(item => item.id === selected);
      const legacy = ['hit', 'dodge', 'parry'].includes(category) && previous?.category === 'reaction';
      const roleMismatch = category === 'active' && previous?.category === 'active' && Array.isArray(activeRoles);
      const reason = !state.paperdollLibraryReady ? '正在读取动作库'
        : legacy ? '旧受动动作，待分类'
          : roleMismatch ? '主动类型不同'
            : previous ? '类别不匹配，当前不会播放' : '动作已删除，当前不会播放';
      choices.push(option(selected, `${reason}：${previous?.name || selected}`));
    }
    choices.push(...matches.map(item => option(item.id, `${item.name || item.id}${item.durationMs ? ` (${item.durationMs}ms)` : ''}`)));
    return choices.join('');
  }

  function paperdollMarkerOptions(markers, selected, autoLabel = '按顺序自动匹配') {
    const option = (id, label) => `<option value="${escapeHtml(id)}"${id === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`;
    const choices = [option('', autoLabel)];
    if (selected && !markers.some(item => item.id === selected)) choices.push(option(selected, `已失效：${selected}`));
    choices.push(...markers.map((item, index) => {
      const type = item.attackType === 'ranged' ? '远程' : item.attackType === 'melee'
        ? `近战·${({head:'头部',torso:'躯干',lower:'下盘'})[item.hitRegion || 'torso']}` : '';
      const percent = Number.isFinite(Number(item.u)) ? ` · ${Math.round(Number(item.u) / 100)}%` : '';
      return option(item.id, `${item.name || `攻击点 ${index + 1}`}${type ? ` · ${type}` : ''}${percent}`);
    }));
    return choices.join('');
  }

  function paperdollActionPickerField({
    label,
    selectAttrs,
    category,
    selected,
    region = null,
    activeRoles = null,
    emptyLabel = '未分配（使用默认或旧效果）',
    title = '',
    splitStrikeAndFull = false
  }) {
    const picker = state.paperdollPlayer?.pickerData?.();
    const lib = picker?.library;
    const groupNames = new Map((lib?.timelineGroups || []).map(group => [group.id, group.name]));
    const libActions = Array.isArray(lib?.timelineActions) ? lib.timelineActions : [];
    const matches = state.paperdollActions.filter(item => item.category === category
      && matchesReactionRegion(item, category, region)
      && (category !== 'active' || !Array.isArray(activeRoles) || activeRoles.includes(item.activeRole || 'full')));
    const matched = selected ? matches.find(item => item.id === selected) : null;
    let triggerInner = '';
    let tooltip = `点击按武器分组选择${label}`;
    if (!selected) {
      triggerInner = `<span class="pd-ap-trigger-text"><span class="pd-ap-trigger-name" style="color:#8fa4ad">${escapeHtml(emptyLabel)}</span></span><span class="pd-ap-trigger-arrow" aria-hidden="true">▾</span>`;
    } else if (matched) {
      const fullAction = libActions.find(item => item.id === matched.id);
      const grpName = fullAction?.parentId ? (groupNames.get(fullAction.parentId) || '') : '';
      const dur = matched.durationMs ? `${matched.durationMs}ms` : '';
      tooltip = `${grpName ? `${grpName} / ` : ''}${matched.name || matched.id}${dur ? ` (${dur})` : ''} · 点击更换`;
      triggerInner = `<span class="pd-ap-trigger-text">${grpName ? `<span class="pd-ap-trigger-grp">${escapeHtml(grpName)}</span>` : ''}<span class="pd-ap-trigger-name">${escapeHtml(matched.name || matched.id)}</span>${dur ? `<span class="pd-ap-trigger-dur">${escapeHtml(dur)}</span>` : ''}</span><span class="pd-ap-trigger-arrow" aria-hidden="true">▾</span>`;
    } else {
      const previous = state.paperdollActions.find(item => item.id === selected);
      const legacy = ['hit', 'dodge', 'parry'].includes(category) && previous?.category === 'reaction';
      const roleMismatch = category === 'active' && previous?.category === 'active' && Array.isArray(activeRoles);
      const reason = !state.paperdollLibraryReady ? '正在读取动作库'
        : legacy ? '旧受动动作，待分类'
          : roleMismatch ? '主动类型不同'
            : previous ? '类别不匹配' : '动作已删除';
      const text = `${reason}：${previous?.name || selected}`;
      tooltip = text;
      triggerInner = `<span class="pd-ap-trigger-text"><span class="pd-ap-trigger-name" style="color:#f0b866">${escapeHtml(text)}</span></span><span class="pd-ap-trigger-arrow" aria-hidden="true">▾</span>`;
    }
    return `<div class="combat-field wide"><span>${escapeHtml(label)}</span><select class="pd-ap-native-hidden" ${selectAttrs}>${paperdollActionOptions(category, selected, region, activeRoles, emptyLabel)}</select><button type="button" class="pd-ap-trigger" data-action="pick-paperdoll-action" data-pick-category="${escapeHtml(category)}" data-pick-roles="${escapeHtml(Array.isArray(activeRoles) ? activeRoles.join(',') : '')}" data-pick-region="${escapeHtml(region || '')}" data-pick-empty="${escapeHtml(emptyLabel)}" data-pick-title="${escapeHtml(title || `选择${label}`)}" data-pick-split="${splitStrikeAndFull ? '1' : ''}" title="${escapeHtml(tooltip)}" aria-label="${escapeHtml(`选择${label}`)}">${triggerInner}</button></div>`;
  }

  function inferPreferredWeaponGroupId(config, library) {
    const groups = Array.isArray(library?.timelineGroups) ? library.timelineGroups : [];
    if (!groups.length) return '';
    const groupIds = new Set(groups.map(group => group.id));
    const actions = Array.isArray(library?.timelineActions) ? library.timelineActions : [];
    const actionMap = new Map(actions.map(action => [action.id, action]));
    const binding = config?.paperdoll || {};
    const segmentIds = Array.isArray(config?.basicSegments) ? config.basicSegments.map(seg => seg.clipId) : [];
    for (const id of [binding.stance, binding.attackStartup, binding.attack, ...segmentIds, binding.attackRecovery]) {
      const parentId = id ? actionMap.get(id)?.parentId : '';
      if (parentId && groupIds.has(parentId)) return parentId;
    }
    const weaponType = config?.mainHand?.weaponType || '';
    const labelMap = {sword: '剑', spear: '枪', staff: '棍', fist: '空手', dart: '暗器', blade: '刀', whip: '鞭'};
    const hint = labelMap[weaponType];
    if (hint) {
      const exact = groups.find(group => group.name === hint) || groups.find(group => String(group.name || '').includes(hint));
      if (exact) return exact.id;
    }
    return '';
  }

  function openPaperdollActionPicker(button) {
    const Battle = window.Paperdoll2Battle;
    const Core = window.Paperdoll2Core;
    const data = state.paperdollPlayer?.pickerData?.();
    if (!Battle?.openActionPicker || !Core || !data?.library) {
      toast('正在读取纸娃娃动作库，请稍候', true);
      return;
    }
    const fieldWrap = button.closest('.combat-field');
    const select = fieldWrap?.querySelector('select');
    if (!select) return;
    const category = button.dataset.pickCategory || 'active';
    const roles = (button.dataset.pickRoles || '').split(',').map(s => s.trim()).filter(Boolean);
    const region = button.dataset.pickRegion || null;
    const emptyLabel = button.dataset.pickEmpty || '未分配（使用默认或旧效果）';
    const modalEmptyLabel = emptyLabel === '选择攻击片段' ? '清空此段' : emptyLabel;
    const title = button.dataset.pickTitle || '选择动作';
    const splitStrikeAndFull = button.dataset.pickSplit === '1';
    const actions = (data.library.timelineActions || []).filter(item => {
      if (item.category !== category) return false;
      if (!matchesReactionRegion(item, category, region, Core.DEFAULT_HIT_REGION || 'torso')) return false;
      if (category === 'active' && roles.length) {
        const role = Core.normalizeActiveRole ? Core.normalizeActiveRole(item.activeRole) : (item.activeRole || 'full');
        if (!roles.includes(role)) return false;
      }
      return true;
    });
    if ((category === 'dodge' || category === 'parry') && region) {
      actions.sort((a, b) => Number(b.reactionRegion === region) - Number(a.reactionRegion === region));
    }
    const unit = state.engine?.getUnit(state.selectedUnitId);
    const preferGroupId = inferPreferredWeaponGroupId(unit?.config, data.library);
    Battle.openActionPicker({
      core: Core,
      library: data.library,
      assets: data.assets,
      actions,
      selectedId: select.value || '',
      title,
      emptyLabel: modalEmptyLabel,
      allowEmpty: true,
      preferGroupId,
      splitStrikeAndFull,
      onSelect: id => {
        if (id && ![...select.options].some(opt => opt.value === id)) {
          const opt = document.createElement('option');
          opt.value = id;
          opt.textContent = id;
          select.append(opt);
        }
        select.value = id;
        select.dispatchEvent(new Event('change', {bubbles: true}));
      }
    });
  }

  function renderPaperdollEditor(config) {
    const binding = config.paperdoll || {};
    const segments = Array.isArray(config.basicSegments) && config.basicSegments.length
      ? config.basicSegments : [{power: 1, markerId: ''}];
    const composed = binding.attackMode === 'composed'
      || (binding.attackMode !== 'full' && Boolean(binding.attackStartup || binding.attackRecovery || segments.some(seg => seg.clipId)));
    const attack = state.paperdollActions.find(item => item.id === binding.attack && item.category === 'active');
    const fullMarkers = attack?.markers || [];
    const renderReactionGroup = group => {
      const fields = PAPERDOLL_BINDING_FIELDS.filter(item => item.group === group.id);
      return `<div class="combat-paperdoll-group ${group.cls}" data-paperdoll-group="${group.id}">
        <div class="combat-paperdoll-group-head">
          <strong>${escapeHtml(group.title)}</strong>
          <span>${escapeHtml(group.hint)}</span>
        </div>
        <div class="combat-paperdoll-group-body">
          ${fields.map(item => paperdollActionPickerField({label: item.label, selectAttrs: `data-paperdoll-field="${item.key}"`, category: item.category, region: item.region || null, selected: binding[item.key] || '', title: `选择${item.label}`})).join('')}
        </div>
      </div>`;
    };
    return `<details data-editor-section="paperdoll"><summary>纸娃娃 · 独立动作分配</summary>
      <div class="combat-action-head combat-paperdoll-head"><span>绑定当前角色 ID；换阵位保留，复制角色后可分别修改。</span><span class="combat-action-buttons"><button type="button" data-action="paperdoll-autofill-weapon" title="按当前主武器类别从已打标动作中随机填充一套动作">按武器随机配动作</button><button type="button" data-action="open-paperdoll-pro">打开动作编辑器</button></span></div>
      <div class="combat-field-grid">
        ${paperdollActionPickerField({label: '持续姿态', selectAttrs: 'data-paperdoll-field="stance"', category: 'stance', selected: binding.stance || '', title: '选择持续姿态动作'})}
        <label class="combat-field wide"><span>普攻演出模式</span><select data-paperdoll-field="attackMode">
          <option value="full"${!composed ? ' selected' : ''}>单段完整动作（整条时间轴）</option>
          <option value="composed"${composed ? ' selected' : ''}>三段组合（起手 → 攻击×N → 收招）</option>
        </select></label>
        ${composed ? `
          ${paperdollActionPickerField({label: '起手（前摇 · 可复用）', selectAttrs: 'data-paperdoll-field="attackStartup"', category: 'active', activeRoles: ['startup'], selected: binding.attackStartup || '', emptyLabel: '跳过起手（直接出招）', title: '选择起手（前摇）动作'})}
          ${paperdollActionPickerField({label: '收招（后摇 · 可复用）', selectAttrs: 'data-paperdoll-field="attackRecovery"', category: 'active', activeRoles: ['recovery'], selected: binding.attackRecovery || '', emptyLabel: '跳过收招（平滑回站姿）', title: '选择收招（后摇）动作'})}
        ` : `
          ${paperdollActionPickerField({label: '攻击动作（单段完整）', selectAttrs: 'data-paperdoll-field="attack"', category: 'active', activeRoles: ['full'], selected: binding.attack || '', title: '选择单段完整攻击动作'})}
        `}
        <div class="combat-paperdoll-group is-attack-segments" data-paperdoll-group="attack-segments">
          <div class="combat-paperdoll-group-head">
            <strong>普攻段数与出招</strong>
            <span>每段独立结算命中与伤害</span>
          </div>
          <div class="combat-paperdoll-group-body">
            <label class="combat-field wide"><span>普攻伤害段数</span><select data-basic-segment-count>${optionList([1, 2, 3, 4, 5, 6, 7, 8], segments.length)}</select></label>
            ${segments.map((segment, index) => {
              const segClip = composed
                ? state.paperdollActions.find(item => item.id === (segment.clipId || binding.attack) && item.category === 'active')
                : attack;
              const segMarkers = composed ? (segClip?.markers || []) : fullMarkers;
              const autoLabel = composed && segMarkers.length === 1 ? `自动匹配（${segMarkers[0].name || '攻击点'}）` : '按顺序自动匹配';
              return `<div class="combat-paperdoll-segment">
                <div class="combat-paperdoll-segment-head">
                  <strong>第 ${index + 1} 段</strong>
                  <label class="combat-paperdoll-power"><span>伤害倍率</span><input type="number" min="0" max="20" step="0.1" value="${escapeHtml(segment.power)}" data-basic-segment-index="${index}" data-basic-segment-field="power"></label>
                </div>
                ${composed ? paperdollActionPickerField({label: '攻击片段', selectAttrs: `data-basic-segment-index="${index}" data-basic-segment-field="clipId"`, category: 'active', activeRoles: ['strike', 'full'], selected: segment.clipId || '', emptyLabel: '选择攻击片段', title: `选择第 ${index + 1} 段攻击片段`, splitStrikeAndFull: true}) : ''}
                <label class="combat-field wide"><span>播放攻击点</span><select data-basic-segment-index="${index}" data-basic-segment-field="markerId">${paperdollMarkerOptions(segMarkers, segment.markerId || '', autoLabel)}</select></label>
              </div>`;
            }).join('')}
          </div>
        </div>
        ${PAPERDOLL_REACTION_GROUPS.map(renderReactionGroup).join('')}
        <p class="combat-field-note">三段组合模式按「站立 → 起手 → 攻击(×N) → 收招 → 站立」平滑衔接，未来接入武学系统后将直接由当前激发的套路决定。受击、闪避与招架均按攻击点部位（头/躯干/下盘）自动匹配；未配该部位或远程攻击时默认回退到躯干，再兜底至已分配部位。${state.paperdollLibraryReady ? `动作库已读取 ${state.paperdollActions.length} 条动作。` : '正在读取动作库。'}</p>
      </div>
    </details>`;
  }

  function pickRandom(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return list[Math.floor(Math.random() * list.length)];
  }

  function buildPaperdollBindingForWeaponCategory(weaponType, actionsList = state.paperdollActions, desiredSegCount = 1) {
    const requested = String(weaponType || 'fist');
    const allActions = Array.isArray(actionsList) ? actionsList : [];
    const matchByWeapon = cat => allActions.filter(item =>
      Array.isArray(item.weaponCategories) && item.weaponCategories.includes(cat));
    let pool = matchByWeapon(requested);
    const fistPool = matchByWeapon('fist');
    let fallbackUsed = false;
    let resolvedCategory = requested;
    if (!pool.length && requested !== 'fist') {
      pool = fistPool;
      fallbackUsed = true;
      resolvedCategory = 'fist';
    }
    if (!pool.length) return {paperdoll: null, basicSegments: null, fallbackUsed, resolvedCategory, empty: true};

    const byCat = (list, cat) => list.filter(a => a.category === cat);
    const pickFromPools = cat =>
      pickRandom(byCat(pool, cat))?.id
      || pickRandom(byCat(fistPool, cat))?.id
      || pickRandom(byCat(allActions, cat))?.id
      || '';
    const pickRegionalFrom = (list, cat, region) => {
      const items = byCat(list, cat);
      if (!items.length) return '';
      if (cat === 'hit') {
        const exact = items.filter(a => (a.reactionRegion || 'torso') === region);
        if (exact.length) return pickRandom(exact)?.id || '';
        const torso = items.filter(a => (a.reactionRegion || 'torso') === 'torso');
        if (torso.length) return pickRandom(torso)?.id || '';
        return pickRandom(items)?.id || '';
      }
      const exact = items.filter(a => a.reactionRegion === region);
      if (exact.length) return pickRandom(exact)?.id || '';
      const universal = items.filter(a => !a.reactionRegion);
      if (universal.length) return pickRandom(universal)?.id || '';
      const torso = items.filter(a => a.reactionRegion === 'torso');
      if (torso.length) return pickRandom(torso)?.id || '';
      return pickRandom(items)?.id || '';
    };
    const pickRegional = (cat, region) =>
      pickRegionalFrom(pool, cat, region)
      || pickRegionalFrom(fistPool, cat, region)
      || pickRegionalFrom(allActions, cat, region)
      || '';

    const actives = byCat(pool, 'active');
    const startups = actives.filter(a => a.activeRole === 'startup');
    const recoveries = actives.filter(a => a.activeRole === 'recovery');
    const strikes = actives.filter(a => a.activeRole === 'strike');
    const fulls = actives.filter(a => !a.activeRole || a.activeRole === 'full');
    const useComposed = Boolean(startups.length || recoveries.length || strikes.length);

    const segCount = clamp(Math.round(number(desiredSegCount, 1)), 1, 8);
    const strikePool = strikes.length ? [...strikes] : [...fulls];
    for (let i = strikePool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [strikePool[i], strikePool[j]] = [strikePool[j], strikePool[i]];
    }
    const basicSegments = Array.from({length: segCount}, (_, idx) => {
      const chosen = strikePool.length ? strikePool[idx % strikePool.length] : null;
      return {
        power: 1,
        markerId: '',
        ...(useComposed && chosen ? {clipId: chosen.id} : {})
      };
    });

    const paperdoll = {
      stance: pickRandom(byCat(pool, 'stance'))?.id || pickFromPools('stance'),
      attackMode: useComposed ? 'composed' : 'full',
      attack: pickRandom(fulls)?.id || '',
      attackStartup: useComposed ? (pickRandom(startups)?.id || '') : '',
      attackRecovery: useComposed ? (pickRandom(recoveries)?.id || '') : '',
      hit: '',
      hitHead: pickRegional('hit', 'head'),
      hitTorso: pickRegional('hit', 'torso'),
      hitLower: pickRegional('hit', 'lower'),
      dodge: '',
      dodgeHead: pickRegional('dodge', 'head'),
      dodgeTorso: pickRegional('dodge', 'torso'),
      dodgeLower: pickRegional('dodge', 'lower'),
      parry: '',
      parryHead: pickRegional('parry', 'head'),
      parryTorso: pickRegional('parry', 'torso'),
      parryLower: pickRegional('parry', 'lower'),
      downed: pickFromPools('downed'),
      dead: pickFromPools('dead'),
      controlled: pickFromPools('controlled')
    };
    return {paperdoll, basicSegments, fallbackUsed, resolvedCategory, empty: false};
  }

  function resolveEffectiveCombatHand(mainHand, offHand) {
    const hasMain = Boolean(mainHand?.enabled && (mainHand.sourceItemId || (mainHand.weaponType && mainHand.weaponType !== 'fist')));
    if (hasMain) return {hand: mainHand, slot: 'main', weaponType: mainHand.weaponType || 'fist'};
    const hasOff = Boolean(offHand?.enabled && (offHand.sourceItemId || (offHand.weaponType && offHand.weaponType !== 'fist')));
    if (hasOff) return {hand: offHand, slot: 'off', weaponType: offHand.weaponType || 'fist'};
    return {hand: mainHand || window.MudCombatEquipment?.bareFistHand?.() || {weaponType: 'fist'}, slot: 'fist', weaponType: 'fist'};
  }

  function computeTargetSegmentCountForHand(hand) {
    const segCfg = hand?.attackSegments;
    if (segCfg?.mode === 'weighted' && Array.isArray(segCfg.weights) && segCfg.weights.length) {
      return clamp(Math.max(...segCfg.weights.map(w => number(w.count, 1)), 1), 1, 8);
    }
    return clamp(Math.round(number(segCfg?.fixedCount, 1)), 1, 8);
  }

  function doesPaperdollMatchWeaponCategory(paperdoll, basicSegments, weaponType, actionsList = state.paperdollActions) {
    const allActions = Array.isArray(actionsList) ? actionsList : [];
    if (!allActions.length || !paperdoll) return false;
    const requested = String(weaponType || 'fist');
    const hasRequested = allActions.some(a => Array.isArray(a.weaponCategories) && a.weaponCategories.includes(requested));
    const targetCat = hasRequested ? requested : 'fist';
    const byId = new Map(allActions.map(a => [a.id, a]));
    const matchesCat = id => {
      const action = id ? byId.get(id) : null;
      return Boolean(action && Array.isArray(action.weaponCategories) && action.weaponCategories.includes(targetCat));
    };
    if (!matchesCat(paperdoll.stance)) return false;
    const composed = paperdoll.attackMode === 'composed'
      || (paperdoll.attackMode !== 'full' && Boolean(paperdoll.attackStartup || paperdoll.attackRecovery || (basicSegments || []).some(s => s.clipId)));
    if (composed) {
      const segs = Array.isArray(basicSegments) ? basicSegments : [];
      if (!segs.length || !segs.every(s => matchesCat(s.clipId))) return false;
      if (paperdoll.attackStartup && !matchesCat(paperdoll.attackStartup)) return false;
      if (paperdoll.attackRecovery && !matchesCat(paperdoll.attackRecovery)) return false;
      return true;
    }
    return matchesCat(paperdoll.attack);
  }

  function syncPaperdollPatchForWeaponChange(unit, nextMainHand, nextOffHand, {forceReassign = false} = {}) {
    const Equipment = window.MudCombatEquipment;
    const prevActive = resolveEffectiveCombatHand(unit.config.mainHand, unit.config.offHand);
    const nextActive = resolveEffectiveCombatHand(nextMainHand, nextOffHand);
    const targetSegs = computeTargetSegmentCountForHand(nextActive.hand);
    const actionsList = state.paperdollActions || [];
    if (!actionsList.length) {
      if (!state.pendingWeaponPaperdollSyncIds) state.pendingWeaponPaperdollSyncIds = new Set();
      state.pendingWeaponPaperdollSyncIds.add(unit.config.id);
      return {paperdoll: null, basicSegments: null, note: '', changed: false};
    }
    const categoryChanged = nextActive.weaponType !== prevActive.weaponType;
    const currentlyMatches = doesPaperdollMatchWeaponCategory(unit.config.paperdoll, unit.config.basicSegments, nextActive.weaponType, actionsList);
    if (forceReassign || categoryChanged || !currentlyMatches) {
      const auto = buildPaperdollBindingForWeaponCategory(nextActive.weaponType, actionsList, targetSegs);
      if (!auto.paperdoll) return {paperdoll: null, basicSegments: null, note: '', changed: false};
      const zhName = Equipment?.ENGINE_TO_WEAPON_CATEGORY?.[nextActive.weaponType] || nextActive.weaponType;
      const slotHint = nextActive.slot === 'off' ? '（副武器）' : '';
      const note = nextActive.slot === 'fist'
        ? '，已回退拳脚并自动切换空手动作'
        : (auto.fallbackUsed
          ? `，动作库暂无「${zhName}」标签动作，已回退空手动作`
          : `，已自动切换「${zhName}」${slotHint}配套动作`);
      return {paperdoll: auto.paperdoll, basicSegments: auto.basicSegments, note, changed: true};
    }
    const curSegs = Array.isArray(unit.config.basicSegments) ? unit.config.basicSegments : [];
    if (curSegs.length !== targetSegs) {
      const auto = buildPaperdollBindingForWeaponCategory(nextActive.weaponType, actionsList, targetSegs);
      if (auto.basicSegments) {
        const nextSegs = Array.from({length: targetSegs}, (_, idx) => {
          if (curSegs[idx]) return clone(curSegs[idx]);
          return auto.basicSegments[idx % auto.basicSegments.length];
        });
        return {paperdoll: null, basicSegments: nextSegs, note: `，普攻段数已同步为 ${targetSegs} 段`, changed: true};
      }
    }
    return {paperdoll: null, basicSegments: null, note: '', changed: false};
  }

  const EQUIP_QUALITY_COLORS = {白: '#d7d7d7', 绿: '#42d66b', 蓝: '#4aa3ff', 紫: '#c05cff', 金: '#ffc928'};

  function summarizeEquippedItem(item) {
    if (!item) return '';
    const parts = [];
    for (const [, zh] of (window.MudCombatEquipment?.NATIVE_ATTR_DEFS || [])) {
      const f = Number(item.nativeStats?.[zh]) || 0;
      const p = Number(item.nativePercents?.[zh]) || 0;
      if (f) parts.push(`${zh}${f > 0 ? '+' : ''}${round(f, 1)}`);
      if (p) parts.push(`${zh}${p > 0 ? '+' : ''}${round(p, 1)}%`);
    }
    for (const [, zh] of (window.MudCombatEquipment?.DERIVED_ATTR_DEFS || [])) {
      const f = Number(item.stats?.[zh]) || 0;
      const p = Number(item.statPercents?.[zh]) || 0;
      if (f) parts.push(`${zh}${f > 0 ? '+' : ''}${round(f, 1)}`);
      if (p) parts.push(`${zh}${p > 0 ? '+' : ''}${round(p, 1)}%`);
    }
    for (const [, zh, shortLabel] of (window.MudCombatEquipment?.COMBAT_MOD_DEFS || [])) {
      const v = Number(item.combatStats?.[zh]) || 0;
      if (v) parts.push(`${shortLabel}${v > 0 ? '+' : ''}${round(v, 1)}%`);
    }
    if (item.combatProfile?.attackSegments && window.MudCombatEquipment?.formatAttackSegmentsSummary) {
      parts.unshift(window.MudCombatEquipment.formatAttackSegmentsSummary(item.combatProfile.attackSegments));
    }
    return parts.slice(0, 5).join(' · ') || '无数值加成';
  }

  function renderEquipmentEditor(unit) {
    const Equipment = window.MudCombatEquipment;
    if (!Equipment) return '';
    const itemStore = currentItemStoreData();
    const items = Array.isArray(itemStore.items) ? itemStore.items : [];
    const iconMap = new Map((itemStore.icons || []).map(ic => [String(ic.id), ic]));
    const summary = unit.equipmentSummary || Equipment.computeUnitEffectiveStats(unit.config, itemStore);
    const equipped = unit.config.equipped || {};
    const mainItem = summary.equippedBySlot?.mainWeapon;
    const offBlockedByTwoHand = Equipment.isTwoHandedWeapon(mainItem);

    const slotRows = Equipment.ROLE_SLOT_DEFS.map(([slotKey, slotLabel]) => {
      const selectedId = equipped[slotKey] || '';
      const resolved = summary.equippedBySlot?.[slotKey] || null;
      const disabledOff = slotKey === 'offWeapon' && offBlockedByTwoHand;
      const qColor = resolved ? (EQUIP_QUALITY_COLORS[resolved.quality] || '#d7d7d7') : '';
      const levelWarn = resolved && Number(resolved.levelReq || 0) > unit.config.level;
      const isRandom = resolved && resolved.equipmentMode === 'random';
      const iconEntry = resolved?.iconId ? iconMap.get(String(resolved.iconId)) : null;
      const iconUrl = resolved?.iconId ? (iconEntry?.dataUrl || window.__mudItemStore?.iconUrl?.(iconEntry || resolved.iconId) || '') : '';
      const segTag = (slotKey === 'mainWeapon' || slotKey === 'offWeapon') && resolved?.combatProfile?.attackSegments
        ? ` · ${Equipment.formatAttackSegmentsSummary(resolved.combatProfile.attackSegments)}` : '';
      const catTag = resolved?.weaponCategory ? `${resolved.weaponCategory}${resolved.handType ? `·${resolved.handType}` : ''}` : '';
      const metaText = resolved
        ? [catTag, resolved.levelReq ? `LV${resolved.levelReq}` : '', summarizeEquippedItem(resolved)].filter(Boolean).join(' · ')
        : (disabledOff ? '双手武器占用副手' : '点击从物品库挑选');

      return `<div class="combat-equip-slot${resolved ? ' is-equipped' : ''}${disabledOff ? ' is-locked' : ''}"${qColor ? ` style="--slot-q:${qColor}"` : ''}>
        <button type="button" class="combat-equip-slot-btn" data-action="open-equip-picker" data-equip-slot="${slotKey}"${disabledOff ? ' disabled' : ''} title="${resolved ? `点击更换${slotLabel}（当前：${escapeHtml(resolved.name)}）` : `点击选择${slotLabel}`}">
          <span class="combat-equip-slot-icon${iconUrl ? ' has-img' : ''}"${iconUrl ? ` style="background-image:url('${escapeHtml(iconUrl)}')"` : ''}>${iconUrl ? '' : escapeHtml(slotLabel.slice(0, 1))}</span>
          <span class="combat-equip-slot-body">
            <span class="combat-equip-slot-top">
              <span class="combat-equip-slot-label">${escapeHtml(slotLabel)}</span>
              ${levelWarn ? `<em class="combat-equip-level-warn" title="当前角色 LV${unit.config.level}，允许跨级试穿">需LV${resolved.levelReq}</em>` : ''}
            </span>
            <strong class="combat-equip-slot-title"${qColor ? ` style="color:${qColor}"` : ''}>${resolved ? escapeHtml(resolved.name + segTag) : (disabledOff ? '双手占用' : (selectedId ? '已删除装备' : '未穿戴'))}</strong>
            <span class="combat-equip-slot-meta">${escapeHtml(metaText)}</span>
          </span>
        </button>
        ${(isRandom || selectedId) ? `<div class="combat-equip-slot-actions">
          ${isRandom ? `<button type="button" class="combat-equip-mini-btn" data-action="equip-reroll" data-equip-reroll-slot="${slotKey}" title="重新随机该装备词条">🎲</button>` : ''}
          ${selectedId ? `<button type="button" class="combat-equip-mini-btn is-remove" data-action="equip-unequip-slot" data-equip-unequip-slot="${slotKey}" title="卸下${escapeHtml(slotLabel)}">×</button>` : ''}
        </div>` : ''}
      </div>`;
    }).join('');

    const setsMarkup = summary.activeSets?.length
      ? `<div class="combat-equip-sets"><strong>已激活套装</strong>${summary.activeSets.map(set =>
        `<div class="combat-equip-set-item"><b>${escapeHtml(set.name)}</b>（${set.count} 件）：${set.unlockedTiers.map(t => `(${t.count}) ${escapeHtml(t.text || '数值奖励')}`).join('；')}</div>`).join('')}</div>`
      : '';

    return `<details data-editor-section="equipment"><summary>穿戴装备（${summary.equippedCount}/13 · 唯一物品源）</summary>
      <div class="combat-equip-toolbar">
        <span>点击任意槽位打开筛选选择器；主武器自动同步攻速/段数与纸娃娃动作。</span>
        <div class="combat-equip-toolbar-btns">
          <button type="button" data-action="equip-random-weapon" title="按角色等级从物品库随机穿戴一把主武器"${items.length ? '' : ' disabled'}>🎲 随机武器</button>
          <button type="button" data-action="equip-random-all" title="按角色等级从物品库随机填满可用装备槽"${items.length ? '' : ' disabled'}>🎲 随机配装</button>
          <button type="button" data-action="equip-import-item-sim" title="导入「物品与装备」页当前模拟角色的穿搭">导入物品页穿搭</button>
          <button type="button" data-action="equip-clear-all"${summary.equippedCount ? '' : ' disabled'}>一键全卸</button>
        </div>
      </div>
      <div class="combat-equip-grid">${slotRows}</div>
      ${setsMarkup}
      ${items.length ? '' : '<p class="combat-field-note" style="padding:0 9px 9px">物品库暂无装备，请先在顶栏「物品与装备」中创建或导入装备。</p>'}
    </details>`;
  }

  function statFieldWithBonus(label, key, bareValue, summary, options = {}) {
    const bonus = Number(summary?.bonus?.[key] || 0);
    const finalVal = summary?.final?.[key] ?? bareValue;
    const badge = Math.abs(bonus) >= 0.01
      ? `<em class="combat-stat-bonus ${bonus > 0 ? 'up' : 'down'}" title="裸装 ${round(bareValue, 1)} + 四维/装备 ${bonus > 0 ? '+' : ''}${round(bonus, 1)} = 最终 ${round(finalVal, 1)}">${bonus > 0 ? '+' : ''}${round(bonus, 1)} → ${round(finalVal, 1)}</em>`
      : '';
    const html = field(label, key, bareValue, options);
    return badge ? html.replace(`<span>${escapeHtml(label)}</span>`, `<span class="combat-field-label-row"><span>${escapeHtml(label)}</span>${badge}</span>`) : html;
  }

  function modFieldWithBonus(label, key, bareValue, summary, options = {}) {
    const bonus = Number(summary?.bonus?.[key] || 0);
    const finalVal = summary?.final?.[key] ?? bareValue;
    const lowerIsBetter = key === 'incomingDamageMultiplier';
    const isGood = lowerIsBetter ? bonus < 0 : bonus > 0;
    const capNote = key === 'incomingDamageMultiplier' && summary?.damageReductionCapped ? '（减伤上限75%）' : '';
    const badge = Math.abs(bonus) >= 0.0005
      ? `<em class="combat-stat-bonus ${isGood ? 'up' : 'down'}" title="裸装 ${round(bareValue, 2)}，装备/套装修正后最终 ${round(finalVal, 2)}${capNote}">${bonus > 0 ? '+' : ''}${round(bonus, 2)} → ${round(finalVal, 2)}${capNote ? '·上限' : ''}</em>`
      : '';
    const html = field(label, key, bareValue, options);
    return badge ? html.replace(`<span>${escapeHtml(label)}</span>`, `<span class="combat-field-label-row"><span>${escapeHtml(label)}</span>${badge}</span>`) : html;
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
    const eqSummary = unit.equipmentSummary || window.MudCombatEquipment?.computeUnitEffectiveStats?.(config, currentItemStoreData()) || null;
    const ms = unit.martialSummary || null;
    const summary = ms
      ? {
        bare: ms.bare,
        bonus: ms.bonus,
        final: ms.finalEffective,
        nativeBonus: ms.nativeBonus,
        nativeFinal: ms.nativeFinal,
        damageReductionCapped: ms.damageReductionCapped
      }
      : eqSummary;
    const martialDerived = Boolean(ms);
    const statBare = key => (martialDerived ? (ms.bare?.[key] ?? config[key]) : config[key]);
    const maxHp = unitMaxHp(unit);
    const maxMp = unitMaxMp(unit);
    const nativeBase = config.nativeStats || {force: 20, qi: 20, bone: 20, dex: 20};
    const nativeCard = `<div class="combat-native-stats-card">
      <div class="combat-native-stats-head"><strong>基础四维</strong><span>${martialDerived ? '基础值叠加武学被动与装备四维，实时参与武学公式推导' : '默认 20 可手动调整，叠加装备四维自动折算衍生增量'}</span></div>
      <div class="combat-native-stats-grid">${(window.MudCombatEquipment?.NATIVE_ATTR_DEFS || [['force','力道'],['qi','气劲'],['bone','根骨'],['dex','身法']]).map(([key, label]) => {
        const b = Number(summary?.nativeBonus?.[key] || 0);
        const f = summary?.nativeFinal?.[key] ?? nativeBase[key];
        const hint = Math.abs(b) >= 0.01 ? `<small class="combat-stat-bonus ${b > 0 ? 'up' : 'down'}">${b > 0 ? '+' : ''}${round(b, 1)}→${round(f, 1)}</small>` : '';
        return `<label class="combat-field"><span class="combat-field-label-row"><span>${label}</span>${hint}</span><input type="number" min="0" step="1" value="${escapeHtml(nativeBase[key] ?? 20)}" data-native-field="${key}"></label>`;
      }).join('')}</div>
    </div>`;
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
      ${renderEquipmentEditor(unit)}
      ${renderMartialLoadoutEditor(unit)}
      <details data-editor-section="resources"><summary>气血、内力与护盾${martialDerived ? ' · 武学推导' : ''}</summary><div class="combat-field-grid">
        ${statFieldWithBonus('气血上限', 'maxHp', statBare('maxHp'), summary, {min: 1, step: 100, disabled: martialDerived})}
        ${field('本场当前气血', 'hp', runtime.hp, {scope: 'runtime', min: 1, max: maxHp, step: 100})}
        ${field('本场生命状态', 'state', runtime.state, {scope: 'runtime', values: ['standing', 'downed', 'dead', 'escaped'], labels: STATUS_LABELS})}
        ${statFieldWithBonus('内力上限', 'maxMp', statBare('maxMp'), summary, {min: 0, step: 100, disabled: martialDerived})}
        ${field('本场当前内力', 'mp', runtime.mp, {scope: 'runtime', min: 0, max: maxMp, step: 100})}
        ${field('本场当前护盾', 'shield', runtime.shield, {scope: 'runtime', min: 0, step: 100})}
        ${field('濒死打击', 'dyingHits', runtime.dyingHits, {scope: 'runtime', min: 0, max: 3, step: 1})}
        <p class="combat-field-note">气血降到1后倒地；倒地仍占位但不保护阵线。每次普攻最多累计1次濒死打击，累计3次死亡；全队倒地时直接进入死亡与胜负结算。</p>
      </div></details>
      <details data-editor-section="derived-stats"><summary>11项战斗衍生数值${martialDerived ? ' · 武学自动推导' : ''}</summary><div class="combat-field-grid">
        ${nativeCard}
        ${statFieldWithBonus('外攻', 'externalAttack', statBare('externalAttack'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('内攻', 'internalAttack', statBare('internalAttack'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('外防', 'externalDefense', statBare('externalDefense'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('内防', 'internalDefense', statBare('internalDefense'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('命中', 'hit', statBare('hit'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('闪避', 'dodge', statBare('dodge'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('会心', 'crit', statBare('crit'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('御心', 'antiCrit', statBare('antiCrit'), summary, {min: 0, step: 1, disabled: martialDerived})}
        ${statFieldWithBonus('招架', 'parry', statBare('parry'), summary, {min: 0, step: 1, disabled: martialDerived})}
        <p class="combat-field-note">${martialDerived ? '当前单位已激发武学，11 项裸装值由「等级 + 四维 + 已激发武学有效等级」按正式公式自动推导（只读）；绿色标签为叠加装备后的最终生效值。' : '尚未激发武学时输入框为裸装基础值；激发任意武学后将自动切换为正式公式推导。'}</p>
      </div></details>
      <details data-editor-section="modifiers"><summary>战斗修正与控制状态</summary><div class="combat-field-grid">
        ${modFieldWithBonus('最终攻速加成', 'attackSpeedBonus', statBare('attackSpeedBonus'), summary, {min: -0.9, step: 0.01})}
        ${modFieldWithBonus('造成伤害倍率', 'outgoingDamageMultiplier', statBare('outgoingDamageMultiplier'), summary, {min: 0, step: 0.01})}
        ${modFieldWithBonus('受到伤害倍率', 'incomingDamageMultiplier', statBare('incomingDamageMultiplier'), summary, {min: 0, step: 0.01})}
        ${modFieldWithBonus('造成治疗倍率', 'outgoingHealingMultiplier', statBare('outgoingHealingMultiplier'), summary, {min: 0, step: 0.01})}
        ${modFieldWithBonus('受到治疗倍率', 'incomingHealingMultiplier', statBare('incomingHealingMultiplier'), summary, {min: 0, step: 0.01})}
        ${modFieldWithBonus('额外回内概率', 'energyReturnChanceBonus', statBare('energyReturnChanceBonus'), summary, {step: 0.01})}
        ${modFieldWithBonus('额外回内比例', 'energyReturnRatioBonus', statBare('energyReturnRatioBonus'), summary, {step: 0.01})}
        ${checkField('眩晕（禁普攻与主动）', 'stunned', config.stunned)}
        ${checkField('沉默（禁主动）', 'silenced', config.silenced)}
        ${checkField('滞攻/禁普攻', 'basicBlocked', config.basicBlocked)}
        <p class="combat-field-note">攻速变化保留行动条的已完成比例。眩晕与滞攻会把普攻进度清零；沉默不影响普攻。</p>
      </div></details>
      ${basicAttackSummaryEditor(unit)}
      ${renderPaperdollEditor(config)}`;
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
      `固定×${round(d.fixedMultiplier, 3)} · 行动×${round(d.actionMultiplier, 3)} · 会心×${round(d.critMultiplier, 3)} · 招架×${round(d.parryMultiplier, 3)} · 浮动×${round(d.varianceMultiplier, 4)}`,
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
    const scenePane = root.querySelector('.combat-inspector-scene-pane');
    const body = root.querySelector('.combat-inspector-body');
    const showScene = state.inspectorTab === 'scene';
    if (scenePane) scenePane.hidden = !showScene;
    if (body) {
      body.hidden = showScene;
      if (!showScene) {
        body.innerHTML = state.inspectorTab === 'stats' ? renderStats() : state.inspectorTab === 'batch' ? renderBatch() : renderLog();
      }
    }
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
    base: {label: '攻防与等级基础', short: '基础伤害', parameters: ['baseDamage', 'baseDamagePerLevel', 'externalDefenseConstant', 'internalDefenseConstant', 'fixedDamageMultiplier', 'levelPositiveDivisor', 'levelNegativeDivisor', 'levelFactorMin', 'levelFactorMax']},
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
    const weapon = state.engine.primaryBasicHand(attacker).hand;
    const options = [{key: 'main', label: `当前普攻武器 · ${weapon?.name || '拳脚'}`}];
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
    let hand = engine.primaryBasicHand(attacker).slot;
    let source = 'basic_main';
    if (state.formulaActionKey.startsWith('action:')) {
      hand = '';
      source = 'skill';
      action = attacker.config.actions.find(item => item.id === state.formulaActionKey.slice(7));
    } else {
      action = engine.basicAction(attacker);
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
      * damage.fixedMultiplier * damage.actionMultiplier * damage.targetMultiplier;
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
      interval: hand ? engine.intervalFor(attacker) : action.cooldown,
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
      base: [`等级基础 B = ${formulaValue(formula.baseDamage)} + ${preview.attacker.config.level} × ${formulaValue(formula.baseDamagePerLevel)} = ${formulaValue(d.levelBase, 3)}`, `外功项 ${formulaValue(d.externalTerm, 4)} × ${formulaPercent(d.externalRatio)}；内功项 ${formulaValue(d.internalTerm, 4)} × ${formulaPercent(d.internalRatio)}`, `攻防模块 ${formulaValue(d.moduleValue, 4)} × 等级倍率 ${formulaValue(d.levelFactorApplied, 4)} × 固定倍率 ${formulaValue(d.fixedMultiplier)} × 行动 ${formulaValue(d.actionMultiplier)} = ${formulaValue(preview.baseChain, 2)}`],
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
          <h4>9. 行动间隔与双持</h4>
          <code>行动间隔 = clamp(当前普攻武器基础间隔 ÷ max(0.1, 1 + 最终攻速加成), ${formulaValue(f.attackIntervalMin)}, ${formulaValue(f.attackIntervalMax)})</code>
          <ul><li>每人只推进一条行动计时。主手持有武器时使用主武器；主手空置或只用拳脚且副手持有武器时使用副武器；两手都没有武器时使用拳脚。</li><li>主手持有武器时，副武器不单独攻击，也不改变行动间隔。热改攻速保留已完成的进度比例。</li><li>主动招式公共冷却当前为 ${formulaValue(f.gcd)} 秒。</li></ul>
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
    renderClientCombatLog();
    if (options.liveOnly) paintBattlefieldLive(performance.now());
    else renderBattlefield();
    if (!options.liveOnly) renderClientActionDock();
    if (!options.liveOnly) renderClientStatsDrawer();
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

  function applyNativeStatInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    const key = input.dataset.nativeField;
    if (!unit || !['force', 'qi', 'bone', 'dex'].includes(key)) return;
    try {
      state.engine.updateUnit(unit.config.id, {nativeStats: {[key]: Math.max(0, number(input.value, 20))}});
      updateScenarioFromEngine();
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function applyEquipSlotChange(slot, itemId) {
    const Equipment = window.MudCombatEquipment;
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit || !Equipment || !Equipment.ROLE_SLOT_KEYS.includes(slot)) return;
    const itemStore = currentItemStoreData();
    const item = itemId ? (itemStore.items || []).find(candidate => candidate.id === itemId) : null;
    const equipped = {...(unit.config.equipped || {})};
    const equippedInstances = {...(unit.config.equippedInstances || {})};
    const patch = {};
    let extraNote = '';

    if (item) {
      equipped[slot] = item.id;
      if (item.equipmentMode === 'random') {
        const inst = Equipment.generateRandomItemInstance(item, Date.now());
        if (inst) equippedInstances[slot] = inst;
      } else {
        delete equippedInstances[slot];
      }
    } else {
      delete equipped[slot];
      delete equippedInstances[slot];
    }

    let nextMainHand = unit.config.mainHand;
    let nextOffHand = unit.config.offHand;

    if (slot === 'mainWeapon') {
      if (!item) {
        nextMainHand = Equipment.bareFistHand();
        patch.mainHand = nextMainHand;
      } else {
        nextMainHand = Equipment.handPatchFromEquippedWeapon(item);
        patch.mainHand = nextMainHand;
        if (Equipment.isTwoHandedWeapon(item)) {
          delete equipped.offWeapon;
          delete equippedInstances.offWeapon;
          nextOffHand = {...unit.config.offHand, enabled: false, sourceItemId: ''};
          patch.offHand = nextOffHand;
        }
      }
    } else if (slot === 'offWeapon') {
      if (item) {
        nextOffHand = Equipment.handPatchFromEquippedWeapon(item);
        patch.offHand = nextOffHand;
      } else {
        nextOffHand = {...unit.config.offHand, enabled: false, sourceItemId: ''};
        patch.offHand = nextOffHand;
      }
    }

    if (slot === 'mainWeapon' || slot === 'offWeapon') {
      patch.basicAttackOverride = null;
      const synced = syncPaperdollPatchForWeaponChange(unit, nextMainHand, nextOffHand);
      if (synced.paperdoll) patch.paperdoll = synced.paperdoll;
      if (synced.basicSegments) patch.basicSegments = synced.basicSegments;
      if (synced.note) extraNote = synced.note;
    }

    patch.equipped = equipped;
    patch.equippedInstances = equippedInstances;
    try {
      state.engine.updateUnit(unit.config.id, patch);
      if (patch.paperdoll) state.paperdollPlayer?.setBindings(unit.config.id, patch.paperdoll);
      updateScenarioFromEngine();
      render();
      toast(`${item ? `已穿戴「${item.name}」` : `已卸下${Equipment.ROLE_SLOT_LABELS[slot]}`}${extraNote}`);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function rerollEquipSlot(slot) {
    const Equipment = window.MudCombatEquipment;
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit || !Equipment) return;
    const itemId = unit.config.equipped?.[slot];
    if (!itemId) return;
    const item = (currentItemStoreData().items || []).find(candidate => candidate.id === itemId);
    if (!item || item.equipmentMode !== 'random') return;
    const inst = Equipment.generateRandomItemInstance(item, Date.now() + Math.floor(Math.random() * 100000));
    if (!inst) return;
    const equippedInstances = {...(unit.config.equippedInstances || {}), [slot]: inst};
    state.engine.updateUnit(unit.config.id, {equippedInstances});
    updateScenarioFromEngine();
    render();
    toast(`已重随「${item.name}」词条（${inst.quality}）`);
  }

  function importItemSimulatorEquipment(targetUnitId = state.selectedUnitId, options = {}) {
    const Equipment = window.MudCombatEquipment;
    const unit = state.engine?.getUnit?.(targetUnitId);
    if (!unit || !Equipment) return {ok: false};
    const itemStore = currentItemStoreData();
    const srcEquipped = itemStore.equipped && typeof itemStore.equipped === 'object' ? itemStore.equipped : {};
    const srcInstances = itemStore.equippedInstances && typeof itemStore.equippedInstances === 'object' ? itemStore.equippedInstances : {};
    const equipped = {};
    const equippedInstances = {};
    for (const slot of Equipment.ROLE_SLOT_KEYS) {
      if (srcEquipped[slot]) {
        equipped[slot] = srcEquipped[slot];
        if (srcInstances[slot]) equippedInstances[slot] = clone(srcInstances[slot]);
      }
    }
    const resolveImportedItem = slot => {
      const itemId = equipped[slot];
      if (!itemId) return null;
      const template = (itemStore.items || []).find(i => i.id === itemId) || null;
      const inst = equippedInstances[slot];
      const useInst = Boolean(inst && typeof inst === 'object' && (inst.templateId === itemId || inst.id === itemId) && (!template || template.equipmentMode === 'random'));
      if (useInst) {
        return template ? {
          ...inst,
          name: template.name || inst.name,
          iconId: template.iconId ?? inst.iconId,
          equipmentMode: template.equipmentMode,
          slot: template.slot ?? inst.slot,
          setId: template.setId ?? inst.setId,
          levelReq: template.levelReq ?? inst.levelReq,
          handType: template.handType ?? inst.handType,
          equipType: template.equipType ?? inst.equipType,
          weaponCategory: template.weaponCategory ?? inst.weaponCategory,
          combatProfile: template.combatProfile ?? inst.combatProfile
        } : inst;
      }
      return template;
    };
    const patch = {equipped, equippedInstances, basicAttackOverride: null};
    const mainItem = resolveImportedItem('mainWeapon');
    if (mainItem) {
      patch.mainHand = Equipment.handPatchFromEquippedWeapon(mainItem);
      if (Equipment.isTwoHandedWeapon(mainItem)) {
        delete equipped.offWeapon;
        delete equippedInstances.offWeapon;
        patch.offHand = {...unit.config.offHand, enabled: false, sourceItemId: ''};
      }
    } else {
      patch.mainHand = Equipment.bareFistHand();
    }
    const offItem = resolveImportedItem('offWeapon');
    patch.offHand = offItem ? Equipment.handPatchFromEquippedWeapon(offItem) : {...unit.config.offHand, enabled: false, sourceItemId: ''};
    const synced = syncPaperdollPatchForWeaponChange(unit, patch.mainHand, patch.offHand);
    if (synced.paperdoll) patch.paperdoll = synced.paperdoll;
    if (synced.basicSegments) patch.basicSegments = synced.basicSegments;
    state.engine.updateUnit(unit.config.id, patch);
    if (patch.paperdoll) state.paperdollPlayer?.setBindings(unit.config.id, patch.paperdoll);
    state.selectedUnitId = unit.config.id;
    updateScenarioFromEngine(!options.saveNow);
    if (options.saveNow) savePlanningNow(false);
    if (options.switchToCombat) switchPage('combat');
    render();
    const count = Object.keys(equipped).length;
    toast(`已将物品页穿搭同步到「${unit.config.name}」（${count} 件装备）${synced.note || ''}`);
    return {ok: true, unitId: unit.config.id, unitName: unit.config.name, equippedCount: count};
  }

  function clearAllEquipment() {
    const Equipment = window.MudCombatEquipment;
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit || !Equipment) return;
    const patch = {
      equipped: {},
      equippedInstances: {},
      mainHand: Equipment.bareFistHand(),
      offHand: {...unit.config.offHand, enabled: false, sourceItemId: ''},
      basicAttackOverride: null
    };
    const synced = syncPaperdollPatchForWeaponChange(unit, patch.mainHand, patch.offHand);
    if (synced.paperdoll) patch.paperdoll = synced.paperdoll;
    if (synced.basicSegments) patch.basicSegments = synced.basicSegments;
    state.engine.updateUnit(unit.config.id, patch);
    if (patch.paperdoll) state.paperdollPlayer?.setBindings(unit.config.id, patch.paperdoll);
    updateScenarioFromEngine();
    render();
    toast(`已卸下全部装备${synced.note || '并回退拳脚'}`);
  }

  function autofillPaperdollForCurrentWeapon() {
    const Equipment = window.MudCombatEquipment;
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const active = resolveEffectiveCombatHand(unit.config.mainHand, unit.config.offHand);
    const weaponType = active.weaponType || 'fist';
    const targetSegs = Math.max(computeTargetSegmentCountForHand(active.hand), unit.config.basicSegments?.length || 1);
    const auto = buildPaperdollBindingForWeaponCategory(weaponType, state.paperdollActions, targetSegs);
    if (!auto.paperdoll) {
      toast('动作库中暂无带武器标签的动作，请先在纸娃娃系统为动作勾选适用武器', true);
      return;
    }
    state.engine.updateUnit(unit.config.id, {paperdoll: auto.paperdoll, basicSegments: auto.basicSegments});
    state.paperdollPlayer?.setBindings(unit.config.id, auto.paperdoll);
    updateScenarioFromEngine();
    render();
    const zhName = Equipment?.ENGINE_TO_WEAPON_CATEGORY?.[weaponType] || weaponType;
    toast(auto.fallbackUsed ? `动作库暂无「${zhName}」动作，已按空手动作随机填充` : `已按「${zhName}」标签随机重新分配动作`);
  }

  function applyRandomEquipment(mode = 'weapon') {
    const Equipment = window.MudCombatEquipment;
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit || !Equipment?.pickRandomEquipmentForUnit) return;
    const itemStore = currentItemStoreData();
    const {equipped, equippedInstances} = Equipment.pickRandomEquipmentForUnit(unit.config, itemStore, mode);
    const mainItem = equipped.mainWeapon
      ? (equippedInstances.mainWeapon || (itemStore.items || []).find(i => i.id === equipped.mainWeapon))
      : null;
    const offItem = equipped.offWeapon
      ? (equippedInstances.offWeapon || (itemStore.items || []).find(i => i.id === equipped.offWeapon))
      : null;
    const nextMainHand = mainItem ? Equipment.handPatchFromEquippedWeapon(mainItem) : Equipment.bareFistHand();
    const nextOffHand = offItem
      ? Equipment.handPatchFromEquippedWeapon(offItem)
      : {...unit.config.offHand, enabled: false, sourceItemId: ''};
    const patch = {
      equipped,
      equippedInstances,
      mainHand: nextMainHand,
      offHand: nextOffHand,
      basicAttackOverride: null
    };
    const synced = syncPaperdollPatchForWeaponChange(unit, nextMainHand, nextOffHand, {forceReassign: true});
    if (synced.paperdoll) patch.paperdoll = synced.paperdoll;
    if (synced.basicSegments) patch.basicSegments = synced.basicSegments;
    state.engine.updateUnit(unit.config.id, patch);
    if (patch.paperdoll) state.paperdollPlayer?.setBindings(unit.config.id, patch.paperdoll);
    updateScenarioFromEngine();
    render();
    toast(mode === 'weapon'
      ? (mainItem ? `已随机穿戴主武器「${mainItem.name}」${synced.note || ''}` : '物品库暂无可穿戴武器')
      : `已随机配装（${Object.keys(equipped).length}/13 件）${synced.note || ''}`);
  }

  function applyBasicOverrideInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const key = input.getAttribute('data-basic-override-field');
    if (!key) return;
    const nextOverride = {...(unit.config.basicAttackOverride || {}), [key]: coerceInput(input)};
    try {
      state.engine.updateUnit(unit.config.id, {basicAttackOverride: nextOverride});
      updateScenarioFromEngine();
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
    } catch (error) {
      toast(error.message, true);
    }
  }

  function clearBasicOverride() {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    state.engine.updateUnit(unit.config.id, {basicAttackOverride: null});
    updateScenarioFromEngine();
    render();
    toast('已恢复装备原普攻参数');
  }

  function applyPaperdollInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    const key = input.dataset.paperdollField;
    if (!unit || !PAPERDOLL_ALLOWED_KEYS.has(key)) return;
    const paperdoll = {...unit.config.paperdoll, [key]: input.value};
    const patch = {paperdoll};
    if (key === 'attack') {
      patch.basicSegments = unit.config.basicSegments.map(item => ({...item, markerId: ''}));
    }
    try {
      state.engine.updateUnit(unit.config.id, patch);
      state.paperdollPlayer?.setBindings(unit.config.id, paperdoll);
      updateScenarioFromEngine();
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
    } catch (error) {
      toast(error.message, true);
      renderEditor();
    }
  }

  function applyBasicSegmentInput(input, liveOnly = false) {
    const unit = state.engine.getUnit(state.selectedUnitId);
    if (!unit) return;
    const segments = clone(unit.config.basicSegments?.length ? unit.config.basicSegments : [{power: 1, markerId: ''}]);
    if (input.hasAttribute('data-basic-segment-count')) {
      const count = clamp(number(input.value, 1), 1, 8);
      const lastClipId = segments.at(-1)?.clipId || '';
      while (segments.length < count) segments.push({power: 1, markerId: '', ...(lastClipId ? {clipId: lastClipId} : {})});
      segments.length = count;
    } else {
      const index = number(input.dataset.basicSegmentIndex, -1);
      const key = input.dataset.basicSegmentField;
      if (!segments[index] || !['power', 'markerId', 'clipId'].includes(key)) return;
      if (key === 'power') segments[index].power = clamp(number(input.value, 1), 0, 20);
      else if (key === 'clipId') {
        segments[index].clipId = input.value;
        segments[index].markerId = '';
      } else {
        segments[index].markerId = input.value;
      }
    }
    try {
      state.engine.updateUnit(unit.config.id, {basicSegments: segments});
      updateScenarioFromEngine();
      markFieldCommitted(input);
      finishFieldRender(liveOnly);
    } catch (error) {
      toast(error.message, true);
      renderEditor();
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

  // 新建单位默认裸手拳脚无武器，并自动绑定拳脚 PRO 动作组；后续穿戴物品库武器时再自动切换。
  function addUnit(team, position) {
    try {
      const Equipment = window.MudCombatEquipment;
      const usedNames = state.engine.teamUnits(team).map(item => item.config.name);
      const isSelf = team === 'ally' && !state.engine.teamUnits('ally').some(item => item.config.isSelf);
      const unit = defaultUnit(team, position, state.engine.units.length, {
        usedNames,
        isSelf,
        weaponType: 'fist'
      });
      unit.equipped = {};
      unit.equippedInstances = {};
      unit.mainHand = Equipment?.bareFistHand ? Equipment.bareFistHand() : {enabled: true, weaponType: 'fist', name: '拳脚', interval: 2.0, range: 1};
      unit.offHand = {enabled: false, weaponType: 'fist', name: '拳脚'};
      const autoFist = buildPaperdollBindingForWeaponCategory('fist', state.paperdollActions, 1);
      if (autoFist.paperdoll) {
        unit.paperdoll = autoFist.paperdoll;
        unit.basicSegments = autoFist.basicSegments;
      }
      unit.id = makeId(team);
      const added = state.engine.addUnit(unit);
      if (autoFist.paperdoll) state.paperdollPlayer?.setBindings(added.id, autoFist.paperdoll);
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
        {weaponType: state.engine.primaryBasicHand(source).hand.weaponType}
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
    const restored = Math.max(0, unitMaxHp(unit) - unit.runtime.hp);
    state.engine.setRuntime(unitId, {state: 'standing', hp: unitMaxHp(unit), dyingHits: 0});
    state.lastEventMessage = `${unit.config.name}已恢复全部气血。`;
    render({liveOnly: true});
    renderEditor();
    if (restored > 0) spawnCombatFloat(unitId, 'heal', restored, `restore|${unitId}|${performance.now()}`);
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
    if (input.matches?.('[data-native-field]')) return 'native';
    if (input.matches?.('[data-runtime-field]')) return 'runtime';
    if (input.matches?.('[data-paperdoll-field]')) return 'paperdoll';
    if (input.matches?.('[data-basic-segment-field], [data-basic-segment-count]')) return 'basicSegment';
    if (input.matches?.('[data-basic-override-field]')) return 'basicOverride';
    if (input.matches?.('[data-martial-slot-level]')) return 'martialLevel';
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
    else if (kind === 'native') applyNativeStatInput(input, liveOnly);
    else if (kind === 'runtime') applyRuntimeInput(input, liveOnly);
    else if (kind === 'basicOverride') applyBasicOverrideInput(input, liveOnly);
    else if (kind === 'paperdoll') applyPaperdollInput(input, liveOnly);
    else if (kind === 'basicSegment') applyBasicSegmentInput(input, liveOnly);
    else if (kind === 'martialLevel') applyMartialSlotLevelInput(input, liveOnly);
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
      if (event.key === 'Escape' && state.clientPreview) {
        event.preventDefault();
        exitClientPreview();
        return;
      }
      if (event.key === 'Escape' && root.querySelector('.combat-slot-menu')) {
        event.preventDefault();
        closeGridContextMenu();
        return;
      }
      const input = event.target;
      const scopedField = input.matches?.('input[data-unit-field], input[data-runtime-field], input[data-basic-segment-field], input[data-basic-override-field], input[data-martial-slot-level]');
      if (event.key !== 'Enter' || !scopedField) return;
      event.preventDefault();
      input.blur();
    });

    root.addEventListener('change', event => {
      const input = event.target;
      if (input.matches?.('[data-martial-move-toggle]')) {
        applyMartialMoveToggle(input);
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
      if (input.matches?.('[data-equip-slot]')) {
        applyEquipSlotChange(input.dataset.equipSlot, input.value);
        return;
      }
      if (commitEditorField(input, false)) return;
      if (input.matches('[data-control="scenario"]')) switchScenario(input.value);
      else if (input.matches('[data-control="effect-mode"]')) changeEffectMode(input.value);
      else if (input.matches('[data-control="speed"], [data-control="client-speed"]')) setPlaybackSpeed(input.value);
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
      beginClientStatusPointer(event);
      const handle = event.target.closest('[data-column-resizer]');
      if (handle) startColumnResize(event, handle);
    });
    root.addEventListener('pointermove', moveClientStatusPointer);
    root.addEventListener('pointerup', endClientStatusPointer);
    root.addEventListener('pointercancel', endClientStatusPointer);
    root.addEventListener('pointermove', moveColumnResize);
    root.addEventListener('pointerup', endColumnResize);
    root.addEventListener('pointercancel', endColumnResize);

    root.addEventListener('click', event => {
      closeClientStatsForExternalButton(event);
      const actionRailDot = event.target.closest('.combat-client-action-dot[data-rail-unit-id]');
      if (actionRailDot && state.clientPreview) {
        state.clientActionRailSelectedId = actionRailDot.dataset.railUnitId === state.clientActionRailSelectedId
          ? '' : actionRailDot.dataset.railUnitId;
        paintClientActionRail();
        return;
      }
      const clientStatsMetric = event.target.closest('[data-client-stats-metric]');
      if (clientStatsMetric) {
        state.clientStatsMetric = ['damageDealt', 'damageTaken', 'dps'].includes(clientStatsMetric.dataset.clientStatsMetric)
          ? clientStatsMetric.dataset.clientStatsMetric
          : 'damageDealt';
        state.lastClientStatsPaintAt = 0;
        renderClientStatsDrawer();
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
      const statusButton = event.target.closest('[data-action="remove-client-status"]');
      if (statusButton) {
        event.preventDefault();
        event.stopPropagation();
        if (performance.now() < state.clientStatusSuppressClickUntil) return;
        removeClientTestStatus(statusButton.dataset.unitId, statusButton.dataset.statusInstanceId);
        return;
      }
      const unitButton = event.target.closest('[data-unit-id]');
      if (unitButton) {
        if (state.clientPreview) {
          const actor = clientActionActor();
          const target = state.engine.getUnit(unitButton.dataset.unitId);
          state.clientTargetId = target?.config.id || '';
          root.querySelectorAll('[data-unit-id]').forEach(card => card.classList.toggle('client-targeted', card.dataset.unitId === state.clientTargetId));
          renderClientActionDock();
          if (actor && target && actor.config.team !== target.config.team && !['dead', 'escaped'].includes(target.runtime.state)) {
            state.effectRuntime?.dispatch({
              id: `client-lock|${actor.config.id}|${target.config.id}|${performance.now()}`,
              preview: true, kind: 'lock', actorId: actor.config.id, targetId: target.config.id,
              hand: 'lock', weaponType: 'fist', sourceStyle: traceSourceStyle(actor), requiresResult: false
            });
          }
          return;
        }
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
        'toggle-client-preview': toggleClientPreview,
        'toggle-preview-pin': togglePreviewWindowPin,
        'exit-client-preview': exitClientPreview,
        'toggle-client-debug': toggleClientDebugMode,
        'debug-restore-all': debugRestoreAllUnits,
        'debug-clear-statuses': debugClearAllStatuses,
        'client-preview-basic': previewClientBasicAttack,
        'client-preview-action': () => previewClientAction(button.dataset.clientActionId),
        'select-client-actor': () => {
          state.clientActorId = button.dataset.clientActorId || '';
          renderClientActionDock();
        },
        'toggle-client-martial-auto': toggleClientMartialAuto,
        'toggle-client-stats': () => {
          state.clientStatsOpen = !state.clientStatsOpen;
          state.lastClientStatsPaintAt = 0;
          renderClientStatsDrawer();
        },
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
        'open-equip-picker': () => openEquipmentSlotPicker(button.dataset.equipSlot),
        'equip-unequip-slot': () => applyEquipSlotChange(button.dataset.equipUnequipSlot, ''),
        'equip-random-weapon': () => applyRandomEquipment('weapon'),
        'equip-random-all': () => applyRandomEquipment('all'),
        'edit-equipped-item': () => {
          const itemId = button.dataset.itemId;
          if (!itemId) return;
          switchPage('items');
          window.requestAnimationFrame(() => window.__mudOpenItemInEditor?.(itemId));
        },
        'open-martial-page': () => switchPage('martial'),
        'edit-unit-martial': () => {
          const maId = button.dataset.martialId;
          if (maId && typeof window.__mudOpenMartialById === 'function') window.__mudOpenMartialById(maId);
          else switchPage('martial');
        },
        'open-unit-martial-picker': () => openUnitMartialPicker(button.dataset.martialSlot),
        'clear-unit-martial-slot': () => clearUnitMartialSlot(button.dataset.martialSlot),
        'toggle-unit-exiled': toggleUnitExiled,
        'clear-basic-override': () => clearBasicOverride(),
        'open-paperdoll-pro': () => switchPage('paperdoll2'),
        'paperdoll-autofill-weapon': () => autofillPaperdollForCurrentWeapon(),
        'equip-import-item-sim': () => importItemSimulatorEquipment(),
        'equip-clear-all': () => clearAllEquipment(),
        'equip-reroll': () => rerollEquipSlot(button.dataset.equipRerollSlot),
        'pick-paperdoll-action': () => openPaperdollActionPicker(button),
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
    root.querySelector('.combat-prompt-dialog form').addEventListener('submit', event => {
      event.preventDefault();
      closePrompt(true);
    });

    root.addEventListener('dragstart', event => {
      const card = event.target.closest('[data-unit-id]');
      if (!card) return;
      if (state.clientPreview) {
        event.preventDefault();
        return;
      }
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
      if (state.clientPreview) return;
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

  function isCombatPageActive() {
    return isStandalonePreview || Boolean(document.getElementById('combat-simulation-page')?.classList.contains('active'));
  }

  function startCombatAnimationLoop() {
    if (state.frameId || !isCombatPageActive()) return;
    state.lastFrameAt = 0;
    state.frameId = window.requestAnimationFrame(animationFrame);
  }

  function stopCombatAnimationLoop() {
    if (!state.frameId) return;
    window.cancelAnimationFrame(state.frameId);
    state.frameId = 0;
    state.lastFrameAt = 0;
  }

  function switchPage(page) {
    const validPages = ['map', 'combat', 'items', 'martial', 'buffs', 'formulas', 'paperdoll2'];
    const next = validPages.includes(page) ? page : 'map';
    if (next !== 'items') {
      try { window.__mudFlushItemEditor?.(); } catch (_) {}
    }
    document.querySelectorAll('[data-app-page]').forEach(button => {
      const active = button.dataset.appPage === next;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('map-planning-page')?.classList.toggle('active', next === 'map');
    document.getElementById('combat-simulation-page')?.classList.toggle('active', next === 'combat');
    document.getElementById('item-simulation-page')?.classList.toggle('active', next === 'items');
    document.getElementById('martial-simulation-page')?.classList.toggle('active', next === 'martial');
    document.getElementById('buff-simulation-page')?.classList.toggle('active', next === 'buffs');
    document.getElementById('formula-simulation-page')?.classList.toggle('active', next === 'formulas');
    document.getElementById('paperdoll2-simulation-page')?.classList.toggle('active', next === 'paperdoll2');
    getStore()?.setPage?.(next);
    if (next === 'combat') {
      state.effectRuntime?.resume();
      state.martialRuntime?.resume();
      render();
      sizeBattlefieldStage(true);
      startCombatAnimationLoop();
    } else {
      state.effectRuntime?.pause();
      state.martialRuntime?.pause();
      stopCombatAnimationLoop();
      if (next === 'map') window.__mudOnMapPageActivated?.();
      else if (next === 'formulas') window.__mudOnFormulaPageActivated?.();
      else if (next === 'items') window.__mudOnItemsPageActivated?.();
      else if (next === 'martial') window.__mudOnMartialPageActivated?.();
      else if (next === 'buffs') window.__mudOnBuffsPageActivated?.();
    }
  }
  window.__mudSwitchPage = switchPage;

  function animationFrame(timestamp) {
    state.frameId = 0;
    if (!isCombatPageActive()) {
      state.lastFrameAt = 0;
      return;
    }
    const delta = state.lastFrameAt ? Math.min(0.1, (timestamp - state.lastFrameAt) / 1000) : 0;
    state.lastFrameAt = timestamp;
    if (state.engine?.status === 'running' && delta > 0) {
      state.engine.advance(delta * state.speed, {snapshot: false});
      renderClientCombatLog();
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
    } else if (state.engine?.hasActiveDebugAction?.() && delta > 0) {
      if (state.engine.advanceDebugActions(delta * state.speed)) {
        renderClientCombatLog();
        paintBattlefieldLive(timestamp);
        if (timestamp - state.lastPaintAt >= 100 || !state.engine.hasActiveDebugAction()) {
          state.lastPaintAt = timestamp;
          renderScoreboard();
        }
      }
    }
    const presentationStatus = state.engine?.status === 'running' || state.clientDebugMode || state.engine?.hasActiveDebugAction?.()
      ? 'running'
      : (state.engine?.status || 'setup');
    state.effectRuntime?.frame({
      realNow: timestamp,
      battleTime: state.engine?.time || 0,
      delta,
      speed: state.speed,
      status: presentationStatus
    });
    if (state.paperdollPlayer && state.engine) {
      const geometry = readBattlefieldGeometry();
      if (geometry) state.paperdollPlayer.syncUnits(state.engine.units, geometry);
      state.paperdollPlayer.frame(timestamp, isStaticPlannerMode() ? {
        speed: 1,
        status: 'running',
        presentation: null
      } : {
        speed: state.speed,
        status: presentationStatus,
        presentation: state.engine.getPresentation() || state.paperdollCompletedPresentation
      });
      if (state.clientPreview) paintPaperdollHudPositions();
      state.paperdollCompletedPresentation = null;
    }
    if (state.clientPreview) {
      paintClientTestStatuses(timestamp);
      if (state.speed !== 1 && timestamp - (state.lastAnimSpeedSyncAt || 0) >= 120) {
        state.lastAnimSpeedSyncAt = timestamp;
        syncCombatAnimationSpeed();
      }
    }
    state.frameId = window.requestAnimationFrame(animationFrame);
  }

  function refreshFromStore() {
    if (!state.initialized || isStandalonePreview) return;
    const incoming = readPlanningContainer();
    const currentSerialized = JSON.stringify(state.planning);
    if (JSON.stringify(incoming) === currentSerialized) return;
    state.planning = incoming;
    const scenario = incoming.scenarios.find(item => item.id === incoming.activeScenarioId) || incoming.scenarios[0];
    attachEngine(scenario);
    render();
    state.sceneLayerController?.refresh();
    pushCombatPreviewSnapshot();
  }

  function init() {
    initializeData();
    renderShell();
    state.sceneLayerController = window.MudCombatSceneLayers?.create({
      root,
      native: window.jiuzhouNative,
      panelContainer: isStandalonePreview ? null : root.querySelector('.combat-inspector-scene-pane'),
      hidePanel: isStandalonePreview,
      remoteCanvas: () => !isStandalonePreview && state.standaloneBridgeActive,
      getScene: () => state.planning.scene,
      saveScene: (scene, persist = true) => {
        state.planning.scene = scene;
        if (isStandalonePreview) {
          if (persist) window.jiuzhouNative?.pushCombatPreviewScene?.(clone(scene));
          return;
        }
        if (persist) savePlanningNow(false);
        else pushCombatPreviewSnapshot();
      },
      onUiStateChange: (uiState, options = {}) => {
        if (isStandalonePreview) {
          window.jiuzhouNative?.syncCombatPreviewSceneUi?.(uiState)?.catch?.(() => {});
          return;
        }
        if (!state.standaloneBridgeActive) return;
        window.jiuzhouNative?.syncCombatPreviewSceneUi?.(uiState)?.catch?.(() => {});
        if (options.ensurePreviewOpen && !state.standaloneWindowOpen) {
          window.jiuzhouNative?.openCombatPreviewWindow?.(clone(state.planning))?.catch?.(() => {});
        }
      },
      onUiCommand: payload => {
        if (!state.standaloneBridgeActive) return;
        window.jiuzhouNative?.syncCombatPreviewSceneUi?.(payload)?.catch?.(() => {});
      },
      onPositionEditStart: () => {
        if (state.engine?.status !== 'running') return;
        state.engine.pause();
        renderToolbar();
      },
      onPositionsChange: () => {
        invalidateBattlefieldGeometry();
        syncPaperdollScene();
        syncEffectSurfaceGeometry();
        const geometry = readBattlefieldGeometry();
        state.effectRuntime?.resize(geometry);
        state.martialRuntime?.resize(geometry);
        if (state.clientFormationCue?.kind === 'break') paintClientFormationBreak(state.clientFormationCue);
      },
      toast
    }) || null;
    initializePaperdollPlayer();
    initializeEffectRuntime();
    initializeMartialRuntime();
    bindEvents();
    render();
    state.sceneLayerController?.refresh();
    if (!isStandalonePreview && document.getElementById('combat-simulation-page')?.classList.contains('active')) {
      getStore()?.setPage?.('combat');
      window.requestAnimationFrame(() => sizeBattlefieldStage(true));
    }
    window.__mudCombatPreview = Object.freeze({get: clientPreviewState, set: setClientPreview, setSpeed: setClientPlaybackSpeed});
    state.initialized = true;
    if (isStandalonePreview) {
      if (typeof window.jiuzhouNative?.onCombatPreviewSync === 'function') {
        state.previewBridgeUnsubscribes.push(window.jiuzhouNative.onCombatPreviewSync(snapshot => applyIncomingPreviewSnapshot(snapshot)));
      }
      if (typeof window.jiuzhouNative?.onCombatPreviewVisibility === 'function') {
        state.previewBridgeUnsubscribes.push(window.jiuzhouNative.onCombatPreviewVisibility(visible => {
          if (!visible) {
            if (state.engine?.status === 'running') {
              state.engine.pause();
              renderToolbar();
            }
            return;
          }
          invalidateBattlefieldGeometry();
          sizeBattlefieldStage(true);
          syncPaperdollScene();
        }));
      }
      if (typeof window.jiuzhouNative?.onCombatPreviewWindowState === 'function') {
        state.previewBridgeUnsubscribes.push(window.jiuzhouNative.onCombatPreviewWindowState(info => {
          if (!info) return;
          state.standaloneWindowOpen = Boolean(info.open);
          state.standaloneWindowPinned = Boolean(info.pinned);
          syncStandaloneWindowButtons();
        }));
      }
      if (typeof window.jiuzhouNative?.onCombatPreviewSceneUi === 'function') {
        state.previewBridgeUnsubscribes.push(window.jiuzhouNative.onCombatPreviewSceneUi(payload => {
          state.sceneLayerController?.applyUiState?.(payload);
        }));
      }
      window.jiuzhouNative?.getCombatPreviewState?.().then(info => {
        if (!info) return;
        state.standaloneWindowOpen = Boolean(info.open);
        state.standaloneWindowPinned = Boolean(info.pinned);
        syncStandaloneWindowButtons();
        if (info.snapshot) applyIncomingPreviewSnapshot(info.snapshot);
        if (info.sceneUi) state.sceneLayerController?.applyUiState?.(info.sceneUi);
      }).catch(() => {});
    } else if (hasStandaloneWindowBridge) {
      window.jiuzhouNative?.getCombatPreviewState?.().then(info => {
        if (!info) return;
        state.standaloneBridgeActive = true;
        state.standaloneWindowOpen = Boolean(info.open);
        state.standaloneWindowPinned = Boolean(info.pinned);
        if (typeof window.jiuzhouNative?.onCombatPreviewWindowState === 'function') {
          state.previewBridgeUnsubscribes.push(window.jiuzhouNative.onCombatPreviewWindowState(next => {
            if (!next) return;
            state.standaloneWindowOpen = Boolean(next.open);
            state.standaloneWindowPinned = Boolean(next.pinned);
            syncStandaloneWindowButtons();
          }));
        }
        if (typeof window.jiuzhouNative?.onCombatPreviewSceneFromPreview === 'function') {
          state.previewBridgeUnsubscribes.push(window.jiuzhouNative.onCombatPreviewSceneFromPreview(scene => {
            if (!scene || typeof scene !== 'object') return;
            state.planning.scene = normalizeCombatScene(scene);
            state.lastPreviewSyncSignature = JSON.stringify(state.planning);
            state.sceneLayerController?.refresh();
            savePlanningNow(false);
          }));
        }
        if (typeof window.jiuzhouNative?.onCombatPreviewSceneUi === 'function') {
          state.previewBridgeUnsubscribes.push(window.jiuzhouNative.onCombatPreviewSceneUi(payload => {
            state.sceneLayerController?.applyUiState?.(payload);
          }));
        }
        applyClientPreview(false);
        state.sceneLayerController?.refresh();
        pushCombatPreviewSnapshot(true);
      }).catch(() => {
        state.standaloneBridgeActive = false;
      });
    }
    state.resizeObserver = new ResizeObserver(() => {
      sizeBattlefieldStage(true);
      invalidateBattlefieldGeometry();
      window.requestAnimationFrame(() => {
        syncEffectSurfaceGeometry();
        const geometry = readBattlefieldGeometry();
        state.effectRuntime?.resize(geometry);
        state.martialRuntime?.resize(geometry);
        state.paperdollPlayer?.syncUnits(state.engine?.units || [], geometry);
        if (state.clientFormationCue?.kind === 'break') paintClientFormationBreak(state.clientFormationCue);
      });
    });
    const battlefield = root.querySelector('.combat-battlefield');
    if (battlefield) state.resizeObserver.observe(battlefield);
    startCombatAnimationLoop();
    window.addEventListener('mud:planning-loaded', refreshFromStore);
    window.addEventListener('mud-planning-loaded', refreshFromStore);
  function syncUnitsAfterItemStoreChange() {
    if (!state.engine) return;
    const itemStore = currentItemStoreData();
    const itemMap = new Map((itemStore.items || []).map(item => [String(item.id), item]));
    const prevHands = new Map();
    let scenarioMutated = false;

    for (const unit of state.engine.units) {
      prevHands.set(unit.config.id, {
        mainHand: clone(unit.config.mainHand),
        offHand: clone(unit.config.offHand)
      });
      const instances = unit.config.equippedInstances;
      if (instances && typeof instances === 'object') {
        let cleaned = null;
        for (const [slot, inst] of Object.entries(instances)) {
          const itemId = String(unit.config.equipped?.[slot] || '');
          const template = itemId ? itemMap.get(itemId) : null;
          if (!itemId || !template || template.equipmentMode !== 'random' || !inst || (inst.templateId !== itemId && inst.id !== itemId)) {
            if (!cleaned) cleaned = {...instances};
            delete cleaned[slot];
          }
        }
        if (cleaned) {
          unit.config.equippedInstances = cleaned;
          scenarioMutated = true;
        }
      }
    }

    state.engine.refreshAllUnitEquipment({itemStoreData: itemStore});

    for (const unit of state.engine.units) {
      const prev = prevHands.get(unit.config.id);
      if (!prev) continue;
      const synced = syncPaperdollPatchForWeaponChange(
        {...unit, config: {...unit.config, mainHand: prev.mainHand, offHand: prev.offHand}},
        unit.config.mainHand,
        unit.config.offHand
      );
      if (synced.changed) {
        const patch = {};
        if (synced.paperdoll) patch.paperdoll = synced.paperdoll;
        if (synced.basicSegments) patch.basicSegments = synced.basicSegments;
        state.engine.updateUnit(unit.config.id, patch);
        if (patch.paperdoll) state.paperdollPlayer?.setBindings(unit.config.id, patch.paperdoll);
        scenarioMutated = true;
      }
    }

    updateScenarioFromEngine(false);
    pushCombatPreviewSnapshot(true);
    if (isCombatPageActive()) render();
  }

    window.addEventListener('mud-item-store-changed', syncUnitsAfterItemStoreChange);
    window.addEventListener('mud-martial-store-changed', syncUnitsAfterMartialOrBuffChange);
    window.addEventListener('mud-buff-store-changed', syncUnitsAfterMartialOrBuffChange);
    window.__mudCombatApplyItemSimEquipmentToSelf = () => {
      if (!state.engine) return {ok: false, reason: 'engine-not-ready'};
      const selfUnit = state.engine.units.find(u => u.config?.isSelf)
        || state.engine.teamUnits('ally')[0]
        || state.engine.units[0];
      if (!selfUnit) return {ok: false, reason: 'no-self-unit'};
      return importItemSimulatorEquipment(selfUnit.config.id, {switchToCombat: true, saveNow: true});
    };
    window.__mudCombatFlushPending = () => {
      if (state.saveTimer) savePlanningNow(false);
    };
    window.addEventListener('beforeunload', () => {
      if (state.saveTimer) savePlanningNow(false);
      state.resizeObserver?.disconnect();
      window.cancelAnimationFrame(state.frameId);
      state.effectRuntime?.destroy();
      state.martialRuntime?.destroy();
      state.paperdollChangeUnsubscribe?.();
      state.previewBridgeUnsubscribes.forEach(unsubscribe => unsubscribe?.());
      state.previewBridgeUnsubscribes.length = 0;
      state.paperdollPlayer?.dispose();
      state.sceneLayerController?.dispose();
    });
  }

  init();
})();

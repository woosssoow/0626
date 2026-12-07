const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const assetsDir = path.join(__dirname, '..', 'assets');
const MartialCore = require(path.join(assetsDir, 'martial-core.js'));
const CombatEngine = require(path.join(assetsDir, 'combat-engine.js'));
const PaperdollCore = require(path.join(assetsDir, 'paperdoll2', 'paperdoll2-core.js'));
const PaperdollBattle = require(path.join(assetsDir, 'paperdoll2', 'paperdoll2-battle.js'));

function makeTwoImpactClip() {
  const tl = PaperdollCore.defaultTimeline();
  tl.duration = 2330;
  tl.frames = [
    { id: 'f0', u: 0, ...PaperdollCore.snapshot(PaperdollCore.base) },
    { id: 'f1', u: 2349, ...PaperdollCore.snapshot(PaperdollCore.base) },
    { id: 'f2', u: 7292, ...PaperdollCore.snapshot(PaperdollCore.base) },
    { id: 'f3', u: 9878, ...PaperdollCore.snapshot(PaperdollCore.base) }
  ];
  tl.markers = [
    {
      id: 'marker_hit_1',
      name: '攻击点',
      kind: 'impact',
      u: 2349,
      frameId: 'f1',
      payload: { attackType: 'melee', hitRegion: 'torso', point: { space: 'actor_local', x: 1.0, y: -0.6 } }
    },
    {
      id: 'marker_hit_2',
      name: '攻击点',
      kind: 'impact',
      u: 7292,
      frameId: 'f2',
      payload: { attackType: 'ranged', point: { space: 'actor_local', x: 0.6, y: -0.3 } }
    }
  ];
  return {
    id: 'clip_qingfeng_two_hits',
    name: '清风剑法_清风拂柳',
    category: 'active',
    timeline: tl
  };
}

function makeHitReactionClip() {
  const tl = PaperdollCore.defaultTimeline();
  tl.duration = 300;
  tl.frames = [
    { id: 'r0', u: 0, ...PaperdollCore.snapshot(PaperdollCore.base) },
    { id: 'r1', u: 10000, ...PaperdollCore.snapshot(PaperdollCore.base) }
  ];
  return {
    id: 'clip_hit_torso',
    name: '受击_躯干',
    category: 'hit',
    reactionRegion: 'torso',
    timeline: tl
  };
}

test('buildEvenSegments and resizeMoveSegments preserve total powerRatio and markerIds cleanly', () => {
  const two = MartialCore.buildEvenSegments(2, 1);
  assert.deepEqual(two, [
    { powerRatio: 0.5, label: '第1段' },
    { powerRatio: 0.5, label: '第2段' }
  ]);

  const three = MartialCore.buildEvenSegments(3, 1);
  assert.equal(three.length, 3);
  assert.equal(Math.round(three.reduce((s, x) => s + x.powerRatio, 0) * 100) / 100, 1);

  const synced = MartialCore.resizeMoveSegments(
    [{ powerRatio: 1, label: '主段', markerId: 'stale_marker' }],
    2,
    { forceEven: true, clearMarkerIds: true }
  );
  assert.deepEqual(synced, [
    { powerRatio: 0.5, label: '第1段' },
    { powerRatio: 0.5, label: '第2段' }
  ]);

  const customGrow = MartialCore.resizeMoveSegments(
    [{ powerRatio: 0.3, label: '起剑', markerId: 'm1' }, { powerRatio: 0.7, label: '绝斩', markerId: 'm2' }],
    3
  );
  assert.equal(customGrow.length, 3);
  assert.equal(customGrow[0].powerRatio, 0.3);
  assert.equal(customGrow[0].markerId, 'm1');
  assert.equal(customGrow[1].powerRatio, 0.7);
  assert.equal(customGrow[1].label, '绝斩');
});

test('inspectMoveSegmentClipSync and validateMartialSystem detect segment vs impact marker mismatch', () => {
  const clip = makeTwoImpactClip();
  const catalog = PaperdollBattle.actionCatalog(PaperdollCore, { timelineActions: [clip] });
  const catalogClip = catalog[0];

  const oneSegMove = MartialCore.createDefaultMove({
    id: 'mv_1',
    name: '清风拂柳',
    segments: [{ powerRatio: 1, label: '主段' }],
    presentation: { mode: 'paperdoll_plus_svg', paperdollBinding: { mode: 'full', clipId: clip.id } }
  });
  const mismatch = MartialCore.inspectMoveSegmentClipSync(oneSegMove, catalogClip, clip.timeline);
  assert.equal(mismatch.status, 'fewer_segments');
  assert.equal(mismatch.markerCount, 2);
  assert.equal(mismatch.segmentCount, 1);
  assert.deepEqual(mismatch.markers.map(m => m.atMs), [547, 1699]);

  const twoSegMove = MartialCore.createDefaultMove({
    id: 'mv_2',
    name: '清风拂柳',
    segments: [{ powerRatio: 0.5, label: '第1段', markerId: 'marker_hit_1' }, { powerRatio: 0.5, label: '第2段', markerId: 'marker_hit_2' }],
    presentation: { mode: 'paperdoll_plus_svg', paperdollBinding: { mode: 'full', clipId: clip.id } }
  });
  assert.equal(twoSegMove.segments[0].markerId, 'marker_hit_1');
  const matched = MartialCore.inspectMoveSegmentClipSync(twoSegMove, catalogClip, clip.timeline);
  assert.equal(matched.status, 'matched');

  const threeSegMove = MartialCore.createDefaultMove({
    id: 'mv_3',
    name: '清风拂柳',
    segments: MartialCore.buildEvenSegments(3, 1),
    presentation: { mode: 'paperdoll_plus_svg', paperdollBinding: { mode: 'full', clipId: clip.id } }
  });
  const more = MartialCore.inspectMoveSegmentClipSync(threeSegMove, catalogClip, clip.timeline);
  assert.equal(more.status, 'more_segments');

  const sys = MartialCore.createStarterMartialSystem();
  sys.martialArts[0].moves[0] = oneSegMove;
  const issues = MartialCore.validateMartialSystem(sys, null, { timelineActions: catalog });
  assert.ok(issues.some(item => item.level === 'warning' && item.message.includes('包含 2 个攻击点')));
});

test('2-segment martial move with 2-impact Paperdoll2 clip settles damage and triggers reaction twice at exact timestamps', () => {
  const atkClip = makeTwoImpactClip();
  const hitClip = makeHitReactionClip();
  const actionsById = new Map([
    [atkClip.id, atkClip],
    [hitClip.id, hitClip]
  ]);

  const scenario = {
    id: 'sc_two_seg_skill',
    name: '两段招式受击测试',
    seed: 'qingfeng-two-seg',
    units: [
      {
        id: 'ally_1',
        name: '自己',
        team: 'ally',
        row: 1,
        col: 1,
        maxHp: 5000,
        maxMp: 500,
        hit: 9999,
        dodge: 0,
        parry: 0,
        externalAttack: 200,
        internalAttack: 200,
        paperdoll: { attack: atkClip.id, attackMode: 'full', hitTorso: hitClip.id },
        actions: [
          {
            id: 'act_qingfeng',
            name: '清风拂柳',
            enabled: true,
            auto: true,
            kind: 'damage',
            triggerMode: 'immediate',
            cooldown: 6,
            mpCost: 10,
            power: 1.6,
            externalRatio: 100,
            internalRatio: 0,
            segments: [
              { powerRatio: 0.5, label: '第1段', markerId: 'marker_hit_1' },
              { powerRatio: 0.5, label: '第2段', markerId: 'marker_hit_2' }
            ],
            presentationMode: 'paperdoll_plus_svg',
            paperdollBinding: { mode: 'full', clipId: atkClip.id }
          }
        ]
      },
      {
        id: 'enemy_1',
        name: '赌坊打手',
        team: 'enemy',
        row: 1,
        col: 1,
        maxHp: 5000,
        maxMp: 200,
        hit: 100,
        dodge: 0,
        parry: 0,
        externalDefense: 50,
        internalDefense: 50,
        paperdoll: { hitTorso: hitClip.id },
        actions: []
      }
    ]
  };

  const sim = new CombatEngine.BattleSimulation(scenario, {
    presentationPlanner(payload) {
      if (payload.source !== 'skill') return { durationMs: 400, impacts: [{ segmentIndex: 0, atMs: 200 }] };
      return PaperdollBattle.planAction(
        PaperdollCore,
        actionsById,
        { attackMode: 'full', attack: payload.action.paperdollBinding.clipId },
        { hitTorso: hitClip.id },
        payload.segments,
        [],
        payload.targetId
      );
    }
  });

  const damageEvents = [];
  sim.onEvent(ev => {
    if (ev.type === 'damage' && ev.actionId === 'act_qingfeng') damageEvents.push(ev);
  });

  const castRes = sim.triggerDebugSkill('ally_1', 'act_qingfeng', 'enemy_1');
  assert.equal(castRes.ok, true);

  for (let i = 0; i < 60; i += 1) {
    sim.advanceDebugActions(0.05);
  }

  assert.equal(damageEvents.length, 2, '两段招式应结算两次 damage 事件');
  assert.equal(damageEvents[0].segmentIndex, 0);
  assert.equal(damageEvents[0].impactAtMs, 547);
  assert.equal(damageEvents[0].markerId, 'marker_hit_1');
  assert.equal(damageEvents[0].hitRegion, 'torso');
  assert.equal(damageEvents[1].segmentIndex, 1);
  assert.equal(damageEvents[1].impactAtMs, 1699);
  assert.equal(damageEvents[1].markerId, 'marker_hit_2');
});

test('combat-simulator resolveSkillPaperdollBinding supports strikeClipIds and powerRatio', () => {
  const src = fs.readFileSync(path.join(assetsDir, 'combat-simulator.js'), 'utf8');
  assert.ok(src.includes('pb.strikeClipIds'), 'combat-simulator should read strikeClipIds from martial-core');
  assert.ok(src.includes('seg?.powerRatio ?? seg?.power'), 'combat-simulator should map powerRatio to segment power');
  assert.ok(src.includes('queueMartialOutcome(event, {visualOnly: true})'), 'paperdoll_plus_svg should queue visual-only SVG overlay so damage floats are not duplicated');
});

test('martial visualOnly outcomes (requiresResult === false) never invoke presentResult even on finish fallback', () => {
  const vm = require('node:vm');
  const code = fs.readFileSync(path.join(assetsDir, 'combat-martial-effects.js'), 'utf8');
  const sandbox = { window: {}, globalThis: {}, console, Math, Number, String, Array, Object, Set, Map, Date, setTimeout, clearTimeout };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox);
  const MartialEffects = sandbox.MudCombatMartialEffects;
  const presented = [];
  const runtime = MartialEffects.createRuntime({
    getAnchor: () => ({ x: 100, y: 100, centerX: 100, centerY: 100 }),
    getCardBounds: () => ({ left: 80, top: 80, width: 40, height: 40 }),
    getViewport: () => ({ width: 400, height: 300 }),
    getZoom: () => 1,
    createSurface: () => null,
    clearEffectSurfaces: () => {},
    syncSurfaceGeometry: () => {},
    cardEffect: () => {},
    presentResult: outcome => presented.push(outcome.id)
  });

  runtime.dispatch({
    executionId: 'exec_paperdoll_plus_svg',
    phase: 'resolve',
    kind: 'damage',
    actorId: 'ally_1',
    primaryTargetId: 'enemy_1',
    targetIds: ['enemy_1'],
    actionId: 'act_qingfeng',
    actionName: '清风拂柳',
    presentationId: 'martial-liuyun-pierce',
    outcomes: [{ id: 'dmg_seg_0', type: 'damage', targetId: 'enemy_1', requiresResult: false }]
  });
  // Force completion with fallback = true (same path as normal lifetime expiry / eviction)
  runtime.cancel('exec_paperdoll_plus_svg', true);
  assert.deepEqual(presented, [], 'visualOnly outcome must never trigger duplicate presentResult');
  runtime.destroy();
});

test('mobile unitCard renders D-style 12px single-char Buff seals with full-fill progress and bottom-anchored HUD', () => {
  const js = fs.readFileSync(path.join(assetsDir, 'combat-simulator.js'), 'utf8');
  const css = fs.readFileSync(path.join(assetsDir, 'combat-simulator.css'), 'utf8');
  assert.ok(js.includes('class="combat-client-statuses" data-client-statuses='), 'unitCard should mount combat-client-statuses container');
  assert.ok(js.includes('is-seal') && js.includes('combat-seal-ch') && js.includes('combat-seal-edge') && js.includes('combat-seal-more'),
    'formal status seals should render single-char glyph, progress edge highlight and overflow counter');
  assert.ok(css.includes('.combat-client-status.is-seal') && css.includes('transform-origin: center bottom;'),
    'paperdoll HUD should anchor from bottom so buff seals never cover the character head');
});

test('dynamic stun Buff switches paperdoll actor to controlled clip after hit reaction finishes', async () => {
  const hitClip = makeHitReactionClip();
  const ctrlTl = PaperdollCore.defaultTimeline();
  ctrlTl.duration = 1000;
  ctrlTl.playback.loop = 'loop';
  ctrlTl.frames = [
    { id: 'c0', u: 0, ...PaperdollCore.snapshot(PaperdollCore.base) },
    { id: 'c1', u: 10000, ...PaperdollCore.snapshot(PaperdollCore.base) }
  ];
  const ctrlClip = { id: 'clip_ctrl', name: '被控制', category: 'controlled', timeline: ctrlTl };
  const stanceTl = PaperdollCore.defaultTimeline();
  stanceTl.duration = 1000;
  stanceTl.frames = [
    { id: 's0', u: 0, ...PaperdollCore.snapshot(PaperdollCore.base) },
    { id: 's1', u: 10000, ...PaperdollCore.snapshot(PaperdollCore.base) }
  ];
  const stanceClip = { id: 'clip_stance', name: '待机', category: 'stance', timeline: stanceTl };

  const makeEl = (tag, attrs = {}) => {
    const el = {
      localName: tag,
      attributes: [],
      attrs: { ...attrs },
      children: [],
      style: {},
      classList: {
        _set: new Set(),
        add(...cs) { cs.forEach(c => this._set.add(c)); },
        remove(...cs) { cs.forEach(c => this._set.delete(c)); },
        toggle(c, force) { if (force === undefined) { if (this._set.has(c)) this._set.delete(c); else this._set.add(c); } else if (force) this._set.add(c); else this._set.delete(c); }
      },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
      removeAttribute(k) { delete this.attrs[k]; },
      append(...nodes) { nodes.forEach(n => { if (n) { n.parentNode = this; this.children.push(n); } }); },
      insertBefore(n) { n.parentNode = this; if (!this.children.includes(n)) this.children.push(n); },
      replaceChildren(...nodes) { this.children = nodes.filter(Boolean); this.children.forEach(n => { n.parentNode = this; }); },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      remove() {}
    };
    return el;
  };
  const doc = {
    createElement: tag => makeEl(tag),
    createElementNS: (_ns, tag) => makeEl(tag),
    defaultView: {}
  };
  const stage = makeEl('div');
  stage.ownerDocument = doc;
  stage.clientWidth = 400;
  stage.clientHeight = 300;
  const layer = makeEl('div');
  layer.ownerDocument = doc;
  stage.querySelector = sel => sel === '[data-role="paperdoll-layer"]' ? layer : null;

  const prevDoc = globalThis.document;
  globalThis.document = doc;
  try {
    const lib = PaperdollCore.defaultLibrary();
    lib.timelineActions = [stanceClip, hitClip, ctrlClip];
    const player = PaperdollBattle.create({
      stage,
      core: PaperdollCore,
      native: { loadPaperdoll2: async () => ({ library: lib }) }
    });
    await player.load();

    const unit = {
      config: {
        id: 'enemy_1',
        team: 'enemy',
        stunned: false,
        paperdoll: { stance: stanceClip.id, hitTorso: hitClip.id, controlled: ctrlClip.id }
      },
      runtime: { state: 'standing', alive: true, hp: 1000, statuses: [] }
    };
    const geometry = {
      width: 400,
      height: 300,
      cards: new Map([['enemy_1', { x: 260, y: 180, width: 60, height: 100, left: 230, top: 80, right: 290, bottom: 180 }]])
    };

    player.syncUnits([unit], geometry);
    player.frame(0, { speed: 1, status: 'running' });

    // Hit lands AND applies stun Buff simultaneously
    player.playReaction({ targetId: 'enemy_1', actorId: 'ally_1', hit: { success: true }, parry: { success: false }, hitRegion: 'torso', segmentIndex: 0 });
    unit.runtime.statuses = [{ instanceId: 'st_1', buffId: 'status_stun', name: '眩晕', effects: [{ type: 'control', controlKind: 'stun' }] }];
    player.syncUnits([unit], geometry);

    // At +100ms (during 300ms hit reaction), actor should still play hit reaction, NOT swallowed by controlled!
    player.frame(100, { speed: 1, status: 'running' });
    const canvas = layer.children[0];
    const actorNode = canvas.children.find(n => n.getAttribute('data-paperdoll-unit') === 'enemy_1');
    assert.equal(actorNode.getAttribute('data-paperdoll-status'), 'controlled');
    assert.equal(actorNode.getAttribute('data-paperdoll-clip'), hitClip.id, '受击动作期间不应被受控动作瞬间吞掉');

    // Step past 300ms hit reaction duration -> should smoothly transition into controlled clip!
    player.frame(180, { speed: 1, status: 'running' });
    player.frame(260, { speed: 1, status: 'running' });
    player.frame(340, { speed: 1, status: 'running' });
    assert.equal(actorNode.getAttribute('data-paperdoll-clip'), ctrlClip.id, '受击动作播完后应切入被控制动作');

    // Clear stun Buff -> returns to idle stance
    unit.runtime.statuses = [];
    player.syncUnits([unit], geometry);
    player.frame(400, { speed: 1, status: 'running' });
    assert.equal(actorNode.getAttribute('data-paperdoll-status'), null);
    assert.equal(actorNode.getAttribute('data-paperdoll-clip'), stanceClip.id, '控制解除后应回到待机动作');
  } finally {
    if (prevDoc === undefined) delete globalThis.document;
    else globalThis.document = prevDoc;
  }
});

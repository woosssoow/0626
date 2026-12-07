'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs/promises');

const Core = require('../assets/paperdoll2/paperdoll2-core');
const Vfx = require('../assets/paperdoll2/paperdoll2-vfx');
const Battle = require('../assets/paperdoll2/paperdoll2-battle');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

function createMockDoc() {
  function makeNode(tag) {
    const attrs = new Map();
    const classes = new Set();
    const node = {
      localName: tag,
      tagName: tag,
      childNodes: [],
      children: [],
      parentNode: null,
      textContent: '',
      classList: {
        add(...names) { for (const n of names) if (n) classes.add(n); },
        remove(...names) { for (const n of names) classes.delete(n); },
        toggle(n, force) { const on = force !== undefined ? Boolean(force) : !classes.has(n); if (on) classes.add(n); else classes.delete(n); return on; },
        contains(n) { return classes.has(n); }
      },
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
      removeAttribute(k) { attrs.delete(k); },
      append(...items) {
        for (const item of items) {
          if (!item) continue;
          item.parentNode = node;
          node.childNodes.push(item);
          node.children.push(item);
        }
      },
      insertBefore(item, ref) {
        if (!item) return item;
        const idx = node.childNodes.indexOf(item);
        if (idx >= 0) { node.childNodes.splice(idx, 1); node.children.splice(idx, 1); }
        item.parentNode = node;
        const refIdx = ref ? node.childNodes.indexOf(ref) : -1;
        if (refIdx >= 0) { node.childNodes.splice(refIdx, 0, item); node.children.splice(refIdx, 0, item); }
        else { node.childNodes.push(item); node.children.push(item); }
        return item;
      },
      replaceChildren(...items) {
        node.childNodes = [];
        node.children = [];
        node.append(...items);
      },
      querySelector(sel) {
        if (sel.startsWith('.')) {
          const cls = sel.slice(1);
          const find = cur => {
            if (cur.classList?.contains(cls) || String(cur.getAttribute('class') || '').split(/\s+/).includes(cls)) return cur;
            for (const c of cur.childNodes || []) { const r = find(c); if (r) return r; }
            return null;
          };
          return find(node);
        }
        return null;
      },
      querySelectorAll(sel) {
        const res = [];
        const match = cur => {
          if (sel === '*') return true;
          if (sel.startsWith('[') && sel.endsWith(']')) {
            const inner = sel.slice(1, -1);
            const [k, rawV] = inner.split('=');
            const v = rawV ? rawV.replace(/^["']|["']$/g, '') : null;
            const actual = cur.getAttribute(k);
            return v === null ? actual !== null : actual === v;
          }
          return cur.localName === sel;
        };
        const walk = cur => {
          for (const c of cur.childNodes || []) {
            if (match(c)) res.push(c);
            walk(c);
          }
        };
        walk(node);
        return res;
      },
      remove() {
        if (!node.parentNode) return;
        const p = node.parentNode;
        p.childNodes = p.childNodes.filter(c => c !== node);
        p.children = p.children.filter(c => c !== node);
        node.parentNode = null;
      }
    };
    return node;
  }
  return {
    createElementNS(_ns, tag) { return makeNode(tag); },
    createElement(tag) { return makeNode(tag); },
    defaultView: {}
  };
}

test('武器点位持久化：保存、列表、读取与改名均保留握点/刃根/刃尖与已标定状态', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'pd2-weapon-points-'));
  try {
    const storage = new Paperdoll2Storage(dir);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 40"><rect x="10" y="14" width="180" height="12" fill="#999"/></svg>';
    const saved = await storage.saveAsset({kind: 'weapon', name: '青霜剑', svg, pivot: {x: 0.15, y: 0.5}});
    assert.equal(saved.ok, true);
    assert.equal(Boolean(saved.asset.pointsConfigured), false);

    const updated = await storage.updateAssetPoints({
      kind: 'weapon',
      id: saved.asset.id,
      pivot: {x: 0.18, y: 0.52},
      trailStart: {x: 0.32, y: 0.5},
      trailEnd: {x: 0.96, y: 0.48},
      pointsConfigured: true
    });
    assert.equal(updated.ok, true);
    assert.equal(updated.asset.pointsConfigured, true);
    assert.deepEqual(updated.asset.trailStart, {x: 0.32, y: 0.5});
    assert.deepEqual(updated.asset.trailEnd, {x: 0.96, y: 0.48});

    const listed = await storage.listAssets('weapon');
    assert.equal(listed.length, 1);
    assert.equal(listed[0].pointsConfigured, true);
    assert.deepEqual(listed[0].trailEnd, {x: 0.96, y: 0.48});

    const renamed = await storage.renameAsset({kind: 'weapon', id: saved.asset.id, name: '青霜长剑'});
    assert.equal(renamed.ok, true);
    assert.equal(renamed.asset.pointsConfigured, true);
    assert.deepEqual(renamed.asset.trailStart, {x: 0.32, y: 0.5});

    const loaded = await storage.loadAsset(saved.asset.id, 'weapon');
    assert.equal(loaded.pointsConfigured, true);
    assert.deepEqual(loaded.trailEnd, {x: 0.96, y: 0.48});
  } finally {
    await fs.rm(dir, {recursive: true, force: true});
  }
});

test('程序化特效数据模型：6种类型规范化校验、帧区间解析及删帧自动吸附回退', () => {
  assert.equal(Core.PROCEDURAL_EFFECT_KINDS.length, 6);
  assert.ok(Core.PROCEDURAL_EFFECT_PRESETS.length >= 6);
  for (const kind of Core.PROCEDURAL_EFFECT_KINDS) {
    assert.ok(Core.PROCEDURAL_EFFECT_PRESETS.some(p => p.kind === kind), `preset missing for ${kind}`);
  }

  const tl = Core.defaultTimeline();
  tl.frames = [
    {id: 'frame_0', u: 0, ...Core.snapshot(), poseId: null, position: {progress: 0, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()},
    {id: 'frame_1', u: 3000, ...Core.snapshot(), poseId: null, position: {progress: 0.5, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()},
    {id: 'frame_2', u: 7000, ...Core.snapshot(), poseId: null, position: {progress: 1.05, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()},
    {id: 'frame_3', u: 10000, ...Core.snapshot(), poseId: null, position: {progress: 0, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()}
  ];
  tl.proceduralEffects = [
    Core.normalizeProceduralEffectClip({id: 'p1', name: '清风残影', kind: 'afterimage', fromFrameId: 'frame_1', toFrameId: 'frame_2', tailMs: 120}, 0),
    Core.normalizeProceduralEffectClip({id: 'p2', name: '水墨剑气', kind: 'weapon_trail', fromFrameId: 'frame_1', toFrameId: 'frame_3', tailMs: 100}, 1)
  ];
  Core.validateTimeline(tl);

  const range = Core.resolveProceduralEffectRange(tl, tl.proceduralEffects[0]);
  assert.equal(range.startU, 3000);
  assert.equal(range.endU, 7000);

  // Removing frame_1 should snap p1 fromFrameId to frame_0 (neighbor) while keeping valid ordering
  const afterRemove = Core.removeTimelineFrame(tl, 'frame_1');
  const nextRange = Core.resolveProceduralEffectRange(afterRemove, afterRemove.proceduralEffects[0]);
  assert.equal(nextRange.fromFrame.id, 'frame_0');
  assert.equal(nextRange.toFrame.id, 'frame_2');

  // Free continuous startU/endU resize and whole-bar shift work anywhere between keyframes
  const resized = Core.resizeProceduralEffectClip(tl, tl.proceduralEffects[0], 'start', 1750);
  assert.equal(resized.startU, 1750);
  assert.equal(resized.endU, 7000);
  const shifted = Core.shiftProceduralEffectClip(tl, resized, 1200);
  assert.equal(shifted.startU, 2950);
  assert.equal(shifted.endU, 8200);
  tl.proceduralEffects[0] = shifted;
  Core.validateTimeline(tl);
});

test('Paperdoll2Vfx 共享渲染引擎：6种程序化特效均产出有效矢量节点且支持余韵淡出', () => {
  const doc = createMockDoc();
  const tl = Core.defaultTimeline();
  tl.duration = 1000;
  const poseA = Core.copy(Core.base);
  const poseB = Core.copy(Core.base);
  poseB.ru = -40; poseB.rl = -15; poseB.rt = 28; poseB.rs = -20;
  const sword = Core.normalizeAttachment({
    id: 'w1', kind: 'weapon', assetId: 'sword_1', name: '青霜剑',
    binding: {mode: 'bone', socketId: 'rw', pinToSocket: true},
    pivot: {x: 0.15, y: 0.5}
  });
  tl.frames = [
    {id: 'frame_0', u: 0, pose: poseA, visibility: Core.defaultVisibility(), attachments: [sword], poseId: null, position: {progress: 0, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()},
    {id: 'frame_1', u: 6000, pose: poseB, visibility: Core.defaultVisibility(), attachments: [sword], poseId: null, position: {progress: 0.9, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()},
    {id: 'frame_2', u: 10000, pose: poseA, visibility: Core.defaultVisibility(), attachments: [sword], poseId: null, position: {progress: 0, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()}
  ];
  tl.proceduralEffects = Core.PROCEDURAL_EFFECT_KINDS.map((kind, idx) =>
    Core.normalizeProceduralEffectClip({
      id: `proc_${kind}`,
      name: Core.PROCEDURAL_EFFECT_KIND_LABELS[kind],
      kind,
      layer: idx % 2 === 0 ? 'behind' : 'front',
      fromFrameId: 'frame_0',
      toFrameId: 'frame_1',
      tailMs: kind === 'ink_phase' ? 0 : 120
    }, idx)
  );
  const asset = {id: 'sword_1', viewBox: [0, 0, 180, 30], pivot: {x: 0.15, y: 0.5}, trailStart: {x: 0.3, y: 0.5}, trailEnd: {x: 0.96, y: 0.5}, pointsConfigured: true};
  const sampleAtMs = ms => {
    const s = Core.evaluateTimeline(tl, ms, {actorAnchor: {x: 150, y: 300}, targetAnchor: {x: 550, y: 300}, bodyHeight: 165});
    const pt = Core.resolveKeyframePosition(s.position, {actorAnchor: {x: 150, y: 300}, targetAnchor: {x: 550, y: 300}, bodyHeight: 165});
    const fb = Core.footBottom(s.pose, s.visibility);
    const scale = 165 / 215;
    return {pose: s.pose, visibility: s.visibility, attachments: s.attachments, attachmentTransforms: s.attachmentTransforms, scale, origin: pt, map: p => ({x: pt.x + (p.x - s.pose.x) * scale, y: pt.y + (p.y - fb) * scale})};
  };

  const behindMid = Vfx.renderProceduralLayer({doc, core: Core, timeline: tl, currentMs: 320, layer: 'behind', facing: 1, bodyHeight: 165, actorColor: '#ffe14b', sampleAtMs, getAsset: () => asset});
  const frontMid = Vfx.renderProceduralLayer({doc, core: Core, timeline: tl, currentMs: 320, layer: 'front', facing: 1, bodyHeight: 165, actorColor: '#ffe14b', sampleAtMs, getAsset: () => asset});
  const renderedKinds = new Set([...behindMid, ...frontMid].map(n => n.getAttribute('data-vfx-kind')));
  for (const kind of ['afterimage', 'weapon_trail', 'limb_trail', 'motion_smear', 'speed_lines']) {
    assert.ok(renderedKinds.has(kind), `expected ${kind} to render at mid-segment`);
  }

  // Ink phase body opacity drops in middle of segment and restores at ends
  assert.equal(Vfx.computeActorOpacityFactor(Core, tl, 0), 1);
  assert.ok(Vfx.computeActorOpacityFactor(Core, tl, 300) < 0.25);
  assert.equal(Vfx.computeActorOpacityFactor(Core, tl, 600), 1);

  // During tail window (600..720ms), trailing effects still render; past 720ms they disappear
  const tailNodes = Vfx.renderProceduralLayer({doc, core: Core, timeline: tl, currentMs: 650, layer: 'behind', facing: 1, bodyHeight: 165, actorColor: '#ffe14b', sampleAtMs, getAsset: () => asset});
  assert.ok(tailNodes.length > 0, 'tail fade-out should still render at 650ms');
  const afterTailNodes = Vfx.renderProceduralLayer({doc, core: Core, timeline: tl, currentMs: 750, layer: 'behind', facing: 1, bodyHeight: 165, actorColor: '#ffe14b', sampleAtMs, getAsset: () => asset});
  assert.equal(afterTailNodes.length, 0, 'all procedural effects should stop after tailMs');
});

test('战斗舞台接入：实时渲染程序化特效并在切回站姿后保持余韵淡出', async () => {
  const doc = createMockDoc();
  const origDoc = global.document;
  global.document = doc;
  try {
    const stage = doc.createElement('div');
    const hostLayer = doc.createElement('div');
    stage.append(hostLayer);
    const origQuerySelector = stage.querySelector.bind(stage);
    stage.querySelector = sel => sel === '[data-role="paperdoll-layer"]' ? hostLayer : origQuerySelector(sel);
    const poseA = Core.copy(Core.base);
    const poseB = Core.copy(Core.base);
    poseB.ru = -45; poseB.rl = -10;
    const tl = Core.defaultTimeline();
    tl.duration = 400;
    tl.frames = [
      {id: 'f0', u: 0, pose: poseA, visibility: Core.defaultVisibility(), attachments: [], poseId: null, position: {progress: 0, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()},
      {id: 'f1', u: 10000, pose: poseB, visibility: Core.defaultVisibility(), attachments: [], poseId: null, position: {progress: 0.9, lateral: 0, vertical: 0}, transition: Core.normalizeTransition()}
    ];
    tl.proceduralEffects = [
      Core.normalizeProceduralEffectClip({id: 'p_after', name: '清风残影', kind: 'afterimage', layer: 'behind', fromFrameId: 'f0', toFrameId: 'f1', tailMs: 140}, 0),
      Core.normalizeProceduralEffectClip({id: 'p_limb', name: '掌风弧影', kind: 'limb_trail', layer: 'front', fromFrameId: 'f0', toFrameId: 'f1', tailMs: 140}, 1)
    ];
    const lib = Core.defaultLibrary();
    lib.timelineActions = [{id: 'act_dash', name: '疾风斩', category: 'active', activeRole: 'full', timeline: tl}];

    const player = Battle.create({
      stage, core: Core,
      native: {
        loadPaperdoll2: async () => ({library: lib, revision: 1}),
        listPaperdoll2Assets: async () => ({assets: []}),
        loadPaperdoll2Asset: async () => ({error: 'none'})
      }
    });
    await player.load();
    player.syncUnits([
      {config: {id: 'ally_1', team: 'ally', name: '我方', paperdoll: {attack: 'act_dash'}}},
      {config: {id: 'enemy_1', team: 'enemy', name: '敌方'}}
    ], {
      width: 390, height: 220,
      actors: new Map([
        ['ally_1', {x: 110, y: 170, bodyHeight: 60, facing: 1}],
        ['enemy_1', {x: 280, y: 170, bodyHeight: 60, facing: -1}]
      ])
    });
    assert.equal(player.playAction({actorId: 'ally_1', targetId: 'enemy_1', executionId: 'e1', durationMs: 400}, {attack: 'act_dash'}), true);
    for (let t = 0; t <= 250; t += 50) player.frame(t, 1);
    const behindLayer = stage.querySelector('.paperdoll-battle-timeline-effects-behind');
    const frontLayer = stage.querySelector('.paperdoll-battle-timeline-effects-front');
    assert.ok(behindLayer.querySelectorAll('[data-vfx-kind="afterimage"]').length >= 1, 'battle should render afterimage in behind layer');
    assert.ok(frontLayer.querySelectorAll('[data-vfx-kind="limb_trail"]').length >= 1, 'battle should render limb_trail in front layer');

    // Step past 400ms action end into 450ms (within 140ms tail): actor returns to stance while lingering trail fades cleanly
    for (let t = 300; t <= 450; t += 50) player.frame(t, 1);
    assert.ok(behindLayer.querySelectorAll('[data-vfx-kind="afterimage"]').length >= 1, 'afterimage tail should linger smoothly after action ends');
    // Step past 400 + 140 = 540ms tail expiration: lingering trail clears completely
    for (let t = 500; t <= 650; t += 50) player.frame(t, 1);
    assert.equal(behindLayer.querySelectorAll('[data-vfx-kind="afterimage"]').length, 0, 'afterimage tail should clear after tailMs');
    player.dispose();
  } finally {
    global.document = origDoc;
  }
});

test('打包配置校验：package.json extraResources 与双页面入口均完整包含 paperdoll2-vfx.js', async () => {
  const pkg = JSON.parse(await fs.readFile(path.join(__dirname, '../package.json'), 'utf8'));
  const extras = pkg.build?.extraResources || [];
  assert.ok(
    extras.some(entry => entry.from === 'assets/paperdoll2/paperdoll2-vfx.js' && entry.to === 'paperdoll2/paperdoll2-vfx.js'),
    'package.json build.extraResources must include assets/paperdoll2/paperdoll2-vfx.js'
  );
  const mainHtml = await fs.readFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'), 'utf8');
  const mobileHtml = await fs.readFile(path.join(__dirname, '../assets/combat-client-preview.html'), 'utf8');
  assert.ok(mainHtml.includes('paperdoll2/paperdoll2-vfx.js'), 'main HTML must load paperdoll2-vfx.js');
  assert.ok(mobileHtml.includes('paperdoll2/paperdoll2-vfx.js'), 'mobile preview HTML must load paperdoll2-vfx.js');
});

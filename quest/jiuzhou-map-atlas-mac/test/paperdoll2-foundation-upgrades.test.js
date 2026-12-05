'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');

const C = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const near = (a, b, eps = 1e-5) => assert.ok(Math.abs(a - b) <= eps, `expected ${a} ≈ ${b}`);

test('横平、倒立与侧翻时肩胯始终垂直于躯干脊柱且不塌陷', () => {
  const shDist = j => Math.hypot(j.rsh.x - j.lsh.x, j.rsh.y - j.lsh.y, j.rsh.z - j.lsh.z);
  const hipDist = j => Math.hypot(j.rh.x - j.lh.x, j.rh.y - j.lh.y, j.rh.z - j.lh.z);
  const dotShoulderTorso = j => {
    const sx = j.rsh.x - j.lsh.x, sy = j.rsh.y - j.lsh.y, sz = j.rsh.z - j.lsh.z;
    const tx = j.neck.x - j.hip.x, ty = j.neck.y - j.hip.y, tz = j.neck.z - j.hip.z;
    return sx * tx + sy * ty + sz * tz;
  };
  for (const torsoPlane of [0, 35, 90]) {
    for (const torso of [-90, 0, 90, 180, -30, 135]) {
      for (const yaw of [-180, -90, 0, 45, 90, 135]) {
        const j = C.rig({...C.base, torsoPlane, torso, yaw});
        near(shDist(j), 2 * C.bodyProfile.shoulderHalfWidth, 1e-4);
        near(hipDist(j), 2 * C.bodyProfile.hipHalfWidth, 1e-4);
        near(dotShoulderTorso(j), 0, 1e-3);
      }
    }
  }
  // Frontal horizontal pose (torso=0, torsoPlane=0, yaw=0): shoulders are vertical, not collapsed along X
  const horiz = C.rig({...C.base, torsoPlane: 0, torso: 0, yaw: 0});
  near(horiz.rsh.x - horiz.lsh.x, 0, 1e-4);
  near(Math.abs(horiz.rsh.y - horiz.lsh.y), 2 * C.bodyProfile.shoulderHalfWidth, 1e-4);
  // Sagittal plane (torsoPlane=90): lateral axis remains strictly along X (zero regression on legacy poses)
  const sag = C.rig({...C.base, torsoPlane: 90, torso: -176, yaw: 0});
  near(sag.rsh.y - sag.lsh.y, 0, 1e-6);
  near(sag.rsh.x - sag.lsh.x, 2 * C.bodyProfile.shoulderHalfWidth, 1e-6);
});

test('附件遮挡层级支持 5 档枚举、旧档自动迁移、跟随绑点深度及骨骼穿插渲染', async t => {
  assert.deepEqual(C.ATTACHMENT_DEPTH_LAYERS, [
    'behind_body',
    'between_far_and_torso',
    'between_torso_and_near',
    'in_front_of_body',
    'follow_socket'
  ]);
  // Normalization migrates legacy attachments without depthLayer
  const behind = C.normalizeAttachment({id: 'w1', assetId: 'a1', name: '背剑', zIndex: -5});
  const front = C.normalizeAttachment({id: 'w2', assetId: 'a1', name: '前剑', zIndex: 20});
  assert.equal(behind.depthLayer, 'behind_body');
  assert.equal(front.depthLayer, 'in_front_of_body');
  // Free attachment cannot use follow_socket
  const freeDowngraded = C.normalizeAttachment({id: 'w3', assetId: 'a1', name: '自由剑', binding: {mode: 'free'}, depthLayer: 'follow_socket'});
  assert.equal(freeDowngraded.depthLayer, 'in_front_of_body');

  // follow_socket switches between near and far as character turns from +90 to -90
  const attLeft = C.normalizeAttachment({id: 'w_lw', assetId: 'a1', name: '左手剑', binding: {mode: 'bone', socketId: 'lw'}, depthLayer: 'follow_socket'});
  const attRight = C.normalizeAttachment({id: 'w_rw', assetId: 'a1', name: '右手剑', binding: {mode: 'bone', socketId: 'rw'}, depthLayer: 'follow_socket'});
  const rightFacingPose = {...C.base, yaw: 90};
  const leftFacingPose = {...C.base, yaw: -90};
  // At yaw=+90, left arm is near (+z) and right arm is far (-z)
  assert.equal(C.resolveAttachmentDepthSlot(rightFacingPose, attLeft), 'in_front_of_body');
  assert.equal(C.resolveAttachmentDepthSlot(rightFacingPose, attRight), 'between_far_and_torso');
  // At yaw=-90, left arm becomes far (-z) and right arm becomes near (+z)
  assert.equal(C.resolveAttachmentDepthSlot(leftFacingPose, attLeft), 'between_far_and_torso');
  assert.equal(C.resolveAttachmentDepthSlot(leftFacingPose, attRight), 'in_front_of_body');

  // renderSilhouetteSvg interleaves all 4 attachment slots around far / center / near body groups
  const make = (tag, attrs = {}) => {
    const node = {tag, attrs: {...attrs}, children: [], append(...kids) { this.children.push(...kids); }, setAttribute(k, v) { this.attrs[k] = v; }};
    return node;
  };
  const slotNodes = {
    behind_body: [{tag: 'g', attrs: {'data-slot': 'behind_body'}}],
    between_far_and_torso: [{tag: 'g', attrs: {'data-slot': 'between_far_and_torso'}}],
    between_torso_and_near: [{tag: 'g', attrs: {'data-slot': 'between_torso_and_near'}}],
    in_front_of_body: [{tag: 'g', attrs: {'data-slot': 'in_front_of_body'}}]
  };
  const rendered = C.renderSilhouetteSvg(make, {
    pose: rightFacingPose,
    visibility: C.defaultVisibility(),
    map: pt => pt,
    scale: 1,
    slotNodes
  }).filter(node => node.tag !== 'defs');
  const markers = rendered.map(n => n.attrs['data-slot'] || 'body');
  const idx = name => markers.indexOf(name);
  assert.ok(idx('behind_body') < idx('between_far_and_torso'));
  assert.ok(idx('between_far_and_torso') < idx('between_torso_and_near'));
  assert.ok(idx('between_torso_and_near') < idx('in_front_of_body'));
  assert.ok(idx('between_far_and_torso') - idx('behind_body') > 1, 'far limbs sit between behind_body and between_far_and_torso');
  assert.ok(idx('between_torso_and_near') - idx('between_far_and_torso') > 1, 'torso sits between between_far_and_torso and between_torso_and_near');
  assert.ok(idx('in_front_of_body') - idx('between_torso_and_near') > 1, 'near limbs sit between between_torso_and_near and in_front_of_body');

  // Disk auto-migration persists explicit depthLayer on legacy files
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-pd2-depth-mig-'));
  t.after(() => fs.rm(dir, {recursive: true, force: true}));
  const legacyLib = C.defaultLibrary();
  legacyLib.draft.attachments = [
    {id: 'w_neg', assetId: 'asset_1', kind: 'weapon', name: '旧背剑', visible: true, locked: false, binding: {mode: 'free', socketId: null}, transform: {x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1}, pivot: {x: 0.5, y: 0.5}, zIndex: -1, flipX: false, flipY: false, opacity: 1, gradient: {enabled: false, start: {x: 0, y: 0.5}, end: {x: 1, y: 0.5}}},
    {id: 'w_pos', assetId: 'asset_1', kind: 'weapon', name: '旧前剑', visible: true, locked: false, binding: {mode: 'free', socketId: null}, transform: {x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1}, pivot: {x: 0.5, y: 0.5}, zIndex: 20, flipX: false, flipY: false, opacity: 1, gradient: {enabled: false, start: {x: 0, y: 0.5}, end: {x: 1, y: 0.5}}}
  ];
  await fs.writeFile(path.join(dir, 'paperdoll2-library.json'), JSON.stringify({schemaVersion: 1, revision: 3, library: legacyLib, requests: [], audit: []}));
  const storage = new Paperdoll2Storage(dir);
  const loaded = await storage.load();
  assert.equal(loaded.revision, 4);
  assert.equal(loaded.library.draft.attachments[0].depthLayer, 'behind_body');
  assert.equal(loaded.library.draft.attachments[1].depthLayer, 'in_front_of_body');
  const onDisk = JSON.parse(await fs.readFile(storage.target, 'utf8'));
  assert.equal(onDisk.library.draft.attachments[0].depthLayer, 'behind_body');
  assert.equal(onDisk.library.draft.attachments[1].depthLayer, 'in_front_of_body');
});

test('360° 身体转向默认关闭开关、校验支持 ±180°、跨背面走最短角且正面保留原路径', () => {
  const lib = C.defaultLibrary();
  assert.equal(lib.editor.allowFullYaw, false);
  for (const yaw of [-180, -135, -90, 0, 90, 135, 180]) {
    C.validatePose({...C.base, yaw});
  }
  assert.throws(() => C.validatePose({...C.base, yaw: 181}), /转向/);
  assert.throws(() => C.validatePose({...C.base, yaw: -181}), /转向/);

  // Crossing ±180° takes the short path across back (180/-180), not 340° through front
  const backMid = C.interpolate({...C.base, yaw: 170}, {...C.base, yaw: -170}, 0.5);
  assert.ok(Math.abs(Math.abs(backMid.yaw) - 180) < 1e-6, `expected ±180, got ${backMid.yaw}`);
  // Existing -90 to +90 keeps sweeping through front (0°)
  near(C.interpolate({...C.base, yaw: -90}, {...C.base, yaw: 90}, 0.5).yaw, 0);
  near(C.interpolate({...C.base, yaw: 90}, {...C.base, yaw: -90}, 0.5).yaw, 0);
});

test('动作库上限已解除 200 限制（支持 >250 个动作与 >200 个分组）', () => {
  assert.ok(C.MAX_TIMELINE_ACTIONS >= 5000);
  assert.ok(C.MAX_TIMELINE_GROUPS >= 500);
  const lib = C.defaultLibrary();
  lib.timelineActions = [];
  for (let i = 0; i < 260; i++) {
    const tl = C.defaultTimeline();
    tl.name = '动作_' + i;
    lib.timelineActions.push({id: 'act_' + i, name: '动作_' + i, parentId: null, category: 'active', timeline: tl});
  }
  lib.activeTimelineId = 'act_0';
  lib.timeline = C.copy(lib.timelineActions[0].timeline);
  const upgraded = C.upgradeLibrary(lib);
  C.validateLibrary(upgraded);
  assert.equal(upgraded.timelineActions.length, 260);
});

test('存档备份按自然日分层清理：当天保留10个、历史每日保留1个、超30天（含迁移快照）自动删除，且支持安全查询与手动删除', async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-pd2-retention-'));
  t.after(() => fs.rm(dir, {recursive: true, force: true}));
  const storage = new Paperdoll2Storage(dir);
  await fs.mkdir(storage.historyDirectory, {recursive: true});
  await fs.mkdir(storage.backupsDirectory, {recursive: true});

  const now = new Date(2026, 11, 4, 15, 0, 0); // 2026-12-04 15:00:00 local
  const mkTs = (daysAgo, hour, min = 0) => new Date(2026, 11, 4 - daysAgo, hour, min, 0).getTime();
  const hex = i => i.toString(16).padStart(12, '0');
  const writeHist = async name => fs.writeFile(path.join(storage.historyDirectory, name), '{"ok":true}');

  // 1) Today: 13 regular snapshots -> should keep latest 10 (hours 10..19? let's use minutes 0..12)
  for (let i = 0; i < 13; i++) await writeHist(`${mkTs(0, 10, i)}-${hex(i)}.json`);
  // 2) Yesterday (1 day ago): 4 regular snapshots -> should keep only latest 1 (min 3)
  for (let i = 0; i < 4; i++) await writeHist(`${mkTs(1, 14, i)}-${hex(100 + i)}.json`);
  // 3) 29 days ago (boundary, inclusive 30th day): 3 regular snapshots -> keep latest 1
  for (let i = 0; i < 3; i++) await writeHist(`${mkTs(29, 12, i)}-${hex(200 + i)}.json`);
  // 4) 30 days ago (31st day, expired!): 2 regular snapshots -> delete all
  for (let i = 0; i < 2; i++) await writeHist(`${mkTs(30, 12, i)}-${hex(300 + i)}.json`);
  // 5) Migration snapshots: 10 days ago (keep) & 35 days ago (delete!)
  const keepMig = `pose-weapons-v1-${mkTs(10, 9, 0)}-${hex(400)}.json`;
  const oldMig = `proportion-v1-${mkTs(35, 9, 0)}-${hex(401)}.json`;
  await writeHist(keepMig);
  await writeHist(oldMig);

  const pruneResult = await storage.pruneBackups(now);
  assert.equal(pruneResult.removedCount, 3 + 3 + 2 + 2 + 1); // 11 removed

  const remaining = (await fs.readdir(storage.historyDirectory)).sort();
  assert.equal(remaining.length, 10 + 1 + 1 + 1); // 10 today + 1 yesterday + 1 day-29 + 1 recent migration = 13
  assert.ok(remaining.includes(keepMig));
  assert.ok(!remaining.includes(oldMig));
  // Verify latest minute (12) of today kept and earliest (0,1,2) deleted
  assert.ok(remaining.includes(`${mkTs(0, 10, 12)}-${hex(12)}.json`));
  assert.ok(!remaining.includes(`${mkTs(0, 10, 0)}-${hex(0)}.json`));
  // Verify latest of yesterday kept
  assert.ok(remaining.includes(`${mkTs(1, 14, 3)}-${hex(103)}.json`));
  assert.ok(!remaining.includes(`${mkTs(1, 14, 0)}-${hex(100)}.json`));

  // Manual backup listing & deletion + path traversal protection
  await fs.writeFile(path.join(storage.backupsDirectory, 'manual-backup.json'), '{"manual":true}');
  const listed = await storage.listBackups(now);
  assert.equal(listed.totalCount, 14);
  assert.ok(listed.totalBytes > 0);
  assert.equal(listed.rules.todayLimit, 10);
  assert.equal(listed.rules.retentionDays, 30);

  await assert.rejects(() => storage.deleteBackups([{scope: 'paperdoll2_history', fileName: '../paperdoll2-library.json'}]), /无效/);
  await assert.rejects(() => storage.deleteBackups([{scope: 'paperdoll2_history', fileName: 'paperdoll2-library.json'}]), /无效/);

  const delRes = await storage.deleteBackups([{scope: 'paperdoll2_backups', fileName: 'manual-backup.json'}]);
  assert.equal(delRes.deleted.length, 1);
  assert.equal((await storage.listBackups(now)).totalCount, 13);
});

test('存档管理页面入口、弹窗与打包配置已正确注册', async () => {
  const html = await fs.readFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'), 'utf8');
  const pkg = JSON.parse(await fs.readFile(path.join(__dirname, '../package.json'), 'utf8'));
  assert.ok(html.includes('id="archive-manager-button"'));
  assert.ok(html.includes('id="archive-manager-dialog"'));
  assert.ok(html.includes('id="archive-delete-confirm-dialog"'));
  assert.ok(html.includes('src="archive-manager.js"'));
  assert.ok(pkg.build.extraResources.some(r => r.from === 'assets/archive-manager.js'));
  assert.ok(pkg.build.extraResources.some(r => r.from === 'assets/archive-manager.css'));
});

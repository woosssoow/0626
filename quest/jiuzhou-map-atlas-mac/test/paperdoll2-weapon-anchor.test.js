const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');

const C = require('../assets/paperdoll2/paperdoll2-core');
const { Paperdoll2Storage } = require('../paperdoll2-storage');

function near(actual, expected, eps = 1e-5, label = '') {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `${label ? label + ': ' : ''}expected ${actual} to be within ${eps} of ${expected}`
  );
}

test('pinToSocket 规范化、校验与世界/局部变换保持偏移归零且兼容旧档', () => {
  // 旧档未设置 pinToSocket：保持未贴紧，保留原有相对偏移
  const legacyBone = C.normalizeAttachment({
    id: 'legacy_sword',
    assetId: 'sword_1',
    kind: 'weapon',
    name: '旧剑',
    binding: { mode: 'bone', socketId: 'rw' },
    transform: { x: 14, y: -9, rotation: 25, scaleX: 1.2, scaleY: 1.1 },
    pivot: { x: 0.1, y: 0.5 }
  });
  assert.equal(legacyBone.binding.pinToSocket, undefined);
  assert.equal(legacyBone.transform.x, 14);
  assert.equal(legacyBone.transform.y, -9);

  // 新建贴紧挂点：强制 x=0, y=0，保留旋转与缩放
  const pinnedBone = C.normalizeAttachment({
    id: 'pinned_sword',
    assetId: 'sword_1',
    kind: 'weapon',
    name: '贴紧长剑',
    binding: { mode: 'bone', socketId: 'rw', pinToSocket: true },
    transform: { x: 45, y: -33, rotation: 30, scaleX: 1.3, scaleY: 0.9 },
    pivot: { x: 0.12, y: 0.5 }
  });
  assert.equal(pinnedBone.binding.pinToSocket, true);
  assert.equal(pinnedBone.transform.x, 0);
  assert.equal(pinnedBone.transform.y, 0);
  assert.equal(pinnedBone.transform.rotation, 30);
  assert.equal(pinnedBone.transform.scaleX, 1.3);
  assert.equal(pinnedBone.transform.scaleY, 0.9);

  // 自由摆放会剥离 pinToSocket
  const freeAtt = C.normalizeAttachment({
    id: 'free_sword',
    assetId: 'sword_1',
    kind: 'weapon',
    name: '自由剑',
    binding: { mode: 'free', socketId: 'rw', pinToSocket: true },
    transform: { x: 20, y: 10, rotation: 0, scaleX: 1, scaleY: 1 }
  });
  assert.equal(freeAtt.binding.pinToSocket, undefined);
  assert.equal(freeAtt.binding.socketId, null);
  assert.equal(freeAtt.transform.x, 20);

  // 世界变换与局部反算在贴紧模式下死锁挂点坐标，但保留旋转和缩放
  const pose = { ...C.base, ru: -65, rl: -40 };
  const socket = C.socketTransform(pose, 'rw');
  const world = C.attachmentWorldTransform(pose, pinnedBone);
  near(world.x, socket.x, 1e-6, 'pinned world.x');
  near(world.y, socket.y, 1e-6, 'pinned world.y');
  near(world.rotation, socket.rotation + 30, 1e-6, 'pinned world.rotation');

  const localFromOffsetWorld = C.attachmentLocalFromWorld(pose, pinnedBone, {
    x: socket.x + 80,
    y: socket.y - 60,
    rotation: socket.rotation + 48,
    scaleX: 1.5,
    scaleY: 1.25
  });
  assert.equal(localFromOffsetWorld.x, 0);
  assert.equal(localFromOffsetWorld.y, 0);
  near(localFromOffsetWorld.rotation, 48, 1e-6, 'pinned local rotation');
  near(localFromOffsetWorld.scaleX, 1.5, 1e-6, 'pinned scaleX');
  near(localFromOffsetWorld.scaleY, 1.25, 1e-6, 'pinned scaleY');

  // validateSnapshot 校验合法与非法 pinToSocket
  const lib = C.defaultLibrary();
  lib.draft.attachments = [pinnedBone];
  assert.doesNotThrow(() => C.validateLibrary(lib));

  const badFreeLib = C.copy(lib);
  badFreeLib.draft.attachments[0].binding = { mode: 'free', socketId: null, pinToSocket: true };
  assert.throws(() => C.validateLibrary(badFreeLib), /自由附件不能包含骨骼挂点或贴紧状态/);

  const badTypeLib = C.copy(lib);
  badTypeLib.draft.attachments[0].binding = { mode: 'bone', socketId: 'rw', pinToSocket: 'yes' };
  assert.throws(() => C.validateLibrary(badTypeLib), /附件贴紧挂点状态无效/);
});

test('同骨骼挂点时间轴插值实时跟随挥臂轨迹，0 漂移不脱手；跨模式仍平滑世界插值', () => {
  const poseStart = { ...C.base, ru: -120, rl: -25 };
  const poseEnd = { ...C.base, ru: 55, rl: -15 }; // 大幅挥臂 175°

  const swordStart = C.normalizeAttachment({
    id: 'w_pin',
    assetId: 'sword_1',
    kind: 'weapon',
    name: '佩剑',
    binding: { mode: 'bone', socketId: 'rw', pinToSocket: true },
    transform: { x: 0, y: 0, rotation: 10, scaleX: 1, scaleY: 1 },
    pivot: { x: 0.1, y: 0.5 }
  });
  const swordEnd = C.normalizeAttachment({
    ...swordStart,
    transform: { x: 0, y: 0, rotation: 50, scaleX: 1.2, scaleY: 1.2 }
  });

  // 对比直线弦中点与真实手腕弧线位置：证明确实存在大弧度差异
  const startWrist = C.rig(poseStart).rw;
  const endWrist = C.rig(poseEnd).rw;
  const chordMid = { x: (startWrist.x + endWrist.x) / 2, y: (startWrist.y + endWrist.y) / 2 };
  const realMidPose = C.interpolate(poseStart, poseEnd, 0.5);
  const realMidWrist = C.rig(realMidPose).rw;
  const chordDrift = Math.hypot(realMidWrist.x - chordMid.x, realMidWrist.y - chordMid.y);
  assert.ok(chordDrift > 25, `挥臂中点弦误差应显著 (>25px)，实际=${chordDrift.toFixed(2)}`);

  // 组装时间轴并采样 25% / 50% / 75%
  const tl = C.defaultTimeline();
  tl.duration = 1000;
  tl.frames = [
    {
      id: 'f0',
      u: 0,
      pose: poseStart,
      visibility: C.defaultVisibility(),
      attachments: [swordStart],
      poseId: null,
      position: { progress: 0, lateral: 0, vertical: 0 },
      transition: { type: 'linear', peak: 0.5, strength: 1 }
    },
    {
      id: 'f1',
      u: C.TIMELINE_BASIS,
      pose: poseEnd,
      visibility: C.defaultVisibility(),
      attachments: [swordEnd],
      poseId: null,
      position: { progress: 0, lateral: 0, vertical: 0 },
      transition: { type: 'linear', peak: 0.5, strength: 1 }
    }
  ];

  for (const frac of [0.25, 0.5, 0.75]) {
    const sample = C.evaluateTimeline(tl, frac * 1000);
    const socket = C.socketTransform(sample.pose, 'rw');
    const att = sample.attachmentTransforms.find(item => item.id === 'w_pin');
    assert.ok(att && att.world, `fraction ${frac} should yield world transform`);
    near(att.world.x, socket.x, 1e-5, `u=${frac} world.x locked to rw`);
    near(att.world.y, socket.y, 1e-5, `u=${frac} world.y locked to rw`);
    near(att.world.rotation, socket.rotation + (10 + 40 * frac), 1e-5, `u=${frac} world.rotation`);
    near(att.world.scaleX, 1 + 0.2 * frac, 1e-5, `u=${frac} scaleX`);
  }

  // 同挂点从「贴紧(0,0)」过渡到「未贴紧(20,-10)」：中点应平滑过渡到 (10,-5)，不跳变
  const unpinnedEnd = C.normalizeAttachment({
    ...swordStart,
    binding: { mode: 'bone', socketId: 'rw' },
    transform: { x: 20, y: -10, rotation: 10, scaleX: 1, scaleY: 1 }
  });
  const midMixed = C.interpolateAttachments(poseStart, [swordStart], poseEnd, [unpinnedEnd], 0.5, 0.5, realMidPose)[0];
  assert.equal(midMixed.binding.pinToSocket, undefined);
  near(midMixed.transform.x, 10, 1e-5, 'mixed pin->unpinned local x');
  near(midMixed.transform.y, -5, 1e-5, 'mixed pin->unpinned local y');
  const expectedMixedWorld = C.attachmentWorldTransform(realMidPose, midMixed);
  near(midMixed.world.x, expectedMixedWorld.x, 1e-5, 'mixed pin->unpinned world.x');
  near(midMixed.world.y, expectedMixedWorld.y, 1e-5, 'mixed pin->unpinned world.y');

  // 跨绑定模式（bone -> free）：仍按世界端点插值，平滑不跳变
  const freeEnd = C.normalizeAttachment({
    id: 'w_pin',
    assetId: 'sword_1',
    kind: 'weapon',
    name: '佩剑',
    binding: { mode: 'free', socketId: null },
    transform: { x: 180, y: -60, rotation: 40, scaleX: 1, scaleY: 1 },
    pivot: { x: 0.1, y: 0.5 }
  });
  const startWorld = C.attachmentWorldTransform(poseStart, swordStart);
  const endWorld = C.attachmentWorldTransform(poseEnd, freeEnd);
  const midSwitch = C.interpolateAttachments(poseStart, [swordStart], poseEnd, [freeEnd], 0.5)[0];
  near(midSwitch.world.x, (startWorld.x + endWorld.x) / 2, 1e-5, 'bone->free world.x');
  near(midSwitch.world.y, (startWorld.y + endWorld.y) / 2, 1e-5, 'bone->free world.y');
});

test('Paperdoll2Storage.updateAssetPivot 持久化默认锚点并跨重载生效', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-pivot-'));
  try {
    const storage = new Paperdoll2Storage(dir);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 30"><rect x="4" y="10" width="112" height="10" fill="#ffd95a"/></svg>';
    const saved = await storage.saveAsset({ kind: 'weapon', name: '测试长剑', svg, pivot: { x: 0.5, y: 0.5 } });
    assert.equal(saved.ok, true);
    assert.deepEqual(saved.asset.pivot, { x: 0.5, y: 0.5 });

    const updated = await storage.updateAssetPivot({
      kind: 'weapon',
      id: saved.asset.id,
      pivot: { x: 0.14, y: 0.52 }
    });
    assert.equal(updated.ok, true);
    assert.equal(updated.asset.name, '测试长剑');
    assert.deepEqual(updated.asset.pivot, { x: 0.14, y: 0.52 });

    // 重新读取资产与列表均应返回更新后的默认锚点
    const loaded = await storage.loadAsset(saved.asset.id, 'weapon');
    assert.deepEqual(loaded.pivot, { x: 0.14, y: 0.52 });
    const listed = await storage.listAssets('weapon');
    assert.deepEqual(listed[0].pivot, { x: 0.14, y: 0.52 });

    // 越界值应被钳制到 [0, 1]
    const clamped = await storage.updateAssetPivot({
      kind: 'weapon',
      id: saved.asset.id,
      pivot: { x: -0.5, y: 1.8 }
    });
    assert.deepEqual(clamped.asset.pivot, { x: 0, y: 1 });

    // 不存在的素材应报错
    await assert.rejects(
      () => storage.updateAssetPivot({ kind: 'weapon', id: 'non_existent_asset', pivot: { x: 0.2, y: 0.5 } }),
      /SVG 素材不存在/
    );
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});

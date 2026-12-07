'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Core = require('../assets/paperdoll2/paperdoll2-core');

const EPS = 1e-8;

function assertClose(actual, expected, label) {
  assert.ok(
    Math.abs(actual - expected) <= EPS,
    `${label}: expected ${expected}, got ${actual} (diff=${Math.abs(actual - expected)})`
  );
}

function mirrorJointId(id) {
  return Core.MIRROR_SOCKET_MAP[id] || id;
}

function mirrorBoneId(id) {
  return Core.MIRROR_BONE_MAP[id] || id;
}

function attachmentWorldPoint(pose, attachment, localX, localY) {
  const world = Core.attachmentWorldTransform(pose, attachment);
  const angle = Core.rad(world.rotation || 0);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const sx = (world.scaleX ?? 1) * (attachment.flipX === true ? -1 : 1);
  const sy = (world.scaleY ?? 1) * (attachment.flipY === true ? -1 : 1);
  return {
    x: world.x + (localX * sx) * cos - (localY * sy) * sin,
    y: world.y + (localX * sx) * sin + (localY * sy) * cos
  };
}

function assertExactMirroredRig(origPose, mirroredPose, tag) {
  Core.validatePose(mirroredPose);
  const j0 = Core.rig(origPose);
  const j1 = Core.rig(mirroredPose);
  const originX = origPose.x || 0;
  for (const id of Object.keys(j0)) {
    const mapped = mirrorJointId(id);
    assertClose(j1[mapped].x, 2 * originX - j0[id].x, `${tag} joint ${id}->${mapped}.x`);
    assertClose(j1[mapped].y, j0[id].y, `${tag} joint ${id}->${mapped}.y`);
    assertClose(j1[mapped].z, j0[id].z, `${tag} joint ${id}->${mapped}.z`);
  }
  for (const bone of ['torso', ...Core.boneKeys]) {
    const mappedBone = mirrorBoneId(bone);
    const g0 = Core.curveGeometry(origPose, bone, j0);
    const g1 = Core.curveGeometry(mirroredPose, mappedBone, j1);
    assertClose(g1.mid.x, 2 * originX - g0.mid.x, `${tag} curve ${bone}->${mappedBone}.mid.x`);
    assertClose(g1.mid.y, g0.mid.y, `${tag} curve ${bone}->${mappedBone}.mid.y`);
    assertClose(g1.mid.z, g0.mid.z, `${tag} curve ${bone}->${mappedBone}.mid.z`);
    assertClose(g1.control.x, 2 * originX - g0.control.x, `${tag} curve ${bone}->${mappedBone}.control.x`);
    assertClose(g1.control.y, g0.control.y, `${tag} curve ${bone}->${mappedBone}.control.y`);
    assertClose(g1.control.z, g0.control.z, `${tag} curve ${bone}->${mappedBone}.control.z`);
  }
}

test('mirrorPose keeps symmetric default base pose visually identical', () => {
  const mirrored = Core.mirrorPose(Core.base);
  assertExactMirroredRig(Core.base, mirrored, 'base');
  assert.equal(mirrored.yaw, 0);
  assert.equal(mirrored.x, 0);
  assert.equal(mirrored.y, 0);
});

test('mirrorPose produces exact 3D horizontal reflection across arbitrary poses, curves, and 360-degree yaw', () => {
  const testPoses = [
    {
      name: 'asymmetric-right-slash',
      pose: {
        ...Core.base,
        x: 42.5, y: -18.25, yaw: 55,
        torso: -72, torsoLen: 74, torsoPlane: 68, torsoCurve: 0.14, torsoCurvePlane: 40,
        head: 16, headPlane: 105,
        lu: 195, ll: -65, ru: 112, rl: 88,
        lt: 122, ls: -48, rt: 62, rs: 31,
        luLen: 43, llLen: 39, ruLen: 37, rlLen: 34,
        ltLen: 52, lsLen: 48, rtLen: 46, rsLen: 41,
        leftArmPlane: -25, rightArmPlane: 62, leftLegPlane: -35, rightLegPlane: 18,
        luCurve: 0.08, llCurve: -0.11, ruCurve: -0.05, rlCurve: 0.17,
        ltCurve: 0.09, lsCurve: -0.06, rtCurve: -0.12, rsCurve: 0.04
      }
    },
    {
      name: 'full-360-back-yaw-negative',
      pose: {
        ...Core.base,
        x: -120, y: 35, yaw: -143,
        torso: -115, torsoLen: 66, torsoPlane: -52, torsoCurve: -0.19, torsoCurvePlane: -120,
        head: -28, headPlane: -70,
        lu: -35, ll: 95, ru: 245, rl: -110,
        lt: 145, ls: -82, rt: 38, rs: 74,
        leftArmPlane: 130, rightArmPlane: -155, leftLegPlane: 110, rightLegPlane: -95,
        luCurve: -0.15, llCurve: 0.21, ruCurve: 0.03, rlCurve: -0.09,
        ltCurve: -0.04, lsCurve: 0.12, rtCurve: 0.07, rsCurve: -0.18
      }
    },
    {
      name: 'exact-180-yaw-and-horizontal-torso-fallback',
      pose: {
        ...Core.base,
        x: 15, y: 10, yaw: 180,
        torso: 0, torsoLen: 70, torsoPlane: 0, torsoCurve: 0.12, torsoCurvePlane: 0,
        head: -10, headPlane: 45,
        lu: 80, ll: -25, ru: 20, rl: 60,
        lt: 95, ls: -15, rt: 85, rs: 15,
        leftArmPlane: 10, rightArmPlane: -30, leftLegPlane: 5, rightLegPlane: -15
      }
    }
  ];

  for (const {name, pose} of testPoses) {
    const mirrored = Core.mirrorPose(pose);
    assertExactMirroredRig(pose, mirrored, name);
    const roundTrip = Core.mirrorPose(mirrored);
    assertExactMirroredRig(mirrored, roundTrip, `${name}-roundtrip`);
    const j0 = Core.rig(pose);
    const j2 = Core.rig(roundTrip);
    for (const id of Object.keys(j0)) {
      assertClose(j2[id].x, j0[id].x, `${name} roundtrip ${id}.x`);
      assertClose(j2[id].y, j0[id].y, `${name} roundtrip ${id}.y`);
      assertClose(j2[id].z, j0[id].z, `${name} roundtrip ${id}.z`);
    }
  }
});

test('mirrorSnapshot mirrors visibility and all weapon/effect attachments (free, bone, pinned, hidden, locked, negative scale)', () => {
  const pose = {
    ...Core.base,
    x: 64, y: -12, yaw: 48,
    torso: -78, torsoPlane: 76, torsoCurve: 0.1, torsoCurvePlane: 48,
    head: 12, headPlane: 82,
    lu: 210, ll: -50, ru: 118, rl: 76,
    lt: 115, ls: -38, rt: 66, rs: 29,
    leftArmPlane: -32, rightArmPlane: 54, leftLegPlane: -24, rightLegPlane: 28
  };
  const visibility = {
    head: true, torso: true,
    lu: true, ll: false, ru: false, rl: true,
    lt: true, ls: true, rt: false, rs: false
  };
  const attachments = [
    Core.normalizeAttachment({
      id: 'w_rw_pinned', assetId: 'sword_a', kind: 'weapon', name: '右手长剑',
      visible: true, locked: false,
      binding: {mode: 'bone', socketId: 'rw', pinToSocket: true},
      transform: {x: 0, y: 0, rotation: 24, scaleX: 1.15, scaleY: 0.95},
      pivot: {x: 0.22, y: 0.58}, depthLayer: 'follow_socket', zIndex: 3, flipX: false, flipY: false
    }),
    Core.normalizeAttachment({
      id: 'e_le_offset', assetId: 'fx_arc', kind: 'effect', name: '左肘刀光',
      visible: true, locked: true,
      binding: {mode: 'bone', socketId: 'le', pinToSocket: false},
      transform: {x: 18.5, y: -9.2, rotation: -35, scaleX: 1.4, scaleY: 1.1},
      pivot: {x: 0.35, y: 0.5}, depthLayer: 'follow_socket', zIndex: 7, flipX: true, flipY: false,
      opacity: 0.72, gradient: {enabled: true, start: {x: 0.1, y: 0.2}, end: {x: 0.9, y: 0.8}}
    }),
    Core.normalizeAttachment({
      id: 'w_neck_back', assetId: 'scabbard_a', kind: 'weapon', name: '背后剑鞘',
      visible: false, locked: true,
      binding: {mode: 'bone', socketId: 'neck', pinToSocket: false},
      transform: {x: -6, y: 18, rotation: 35, scaleX: -0.9, scaleY: 1.0},
      pivot: {x: 0.5, y: 0.5}, depthLayer: 'behind_body', zIndex: -4, flipX: false, flipY: true
    }),
    Core.normalizeAttachment({
      id: 'e_free_slash', assetId: 'fx_slash', kind: 'effect', name: '自由剑气',
      visible: true, locked: false,
      binding: {mode: 'free', socketId: null},
      transform: {x: 52, y: -34, rotation: 41, scaleX: 1.25, scaleY: 0.85},
      pivot: {x: 0.15, y: 0.65}, depthLayer: 'in_front_of_body', zIndex: 12, flipX: false, flipY: false,
      opacity: 0.85, gradient: {enabled: true, start: {x: 0, y: 0.5}, end: {x: 1, y: 0.5}}
    })
  ];

  const orig = {pose, visibility, attachments};
  const mirrored = Core.mirrorSnapshot(orig);

  // Validate full library acceptance
  const lib = Core.defaultLibrary();
  lib.draft = {...lib.draft, ...mirrored};
  assert.doesNotThrow(() => Core.validateLibrary(lib));

  // Visibility swapped left <-> right
  assert.deepEqual(mirrored.visibility, {
    head: true, torso: true,
    lu: false, ll: true, ru: true, rl: false,
    lt: false, ls: false, rt: true, rs: true
  });

  // Check every attachment (including hidden & locked)
  assert.equal(mirrored.attachments.length, attachments.length);
  const byId = id => mirrored.attachments.find(item => item.id === id);
  assert.equal(byId('w_rw_pinned').binding.socketId, 'lw');
  assert.equal(byId('w_rw_pinned').binding.pinToSocket, true);
  assert.equal(byId('e_le_offset').binding.socketId, 're');
  assert.equal(byId('e_le_offset').locked, true);
  assert.equal(byId('w_neck_back').binding.socketId, 'neck');
  assert.equal(byId('w_neck_back').visible, false);
  assert.equal(byId('e_free_slash').binding.mode, 'free');

  const sampleLocalPoints = [[-30, -15], [70, -15], [70, 25], [-30, 25], [12, 5]];
  for (const item of attachments) {
    const next = byId(item.id);
    assert.equal(next.flipX, !item.flipX, `${item.id} flipX toggled`);
    assert.equal(next.flipY, item.flipY, `${item.id} flipY preserved`);
    assert.equal(next.depthLayer, item.depthLayer, `${item.id} depthLayer preserved`);
    assert.equal(
      Core.resolveAttachmentDepthSlot(mirrored.pose, next),
      Core.resolveAttachmentDepthSlot(pose, item),
      `${item.id} resolved depth slot preserved`
    );
    for (const [lx, ly] of sampleLocalPoints) {
      const p0 = attachmentWorldPoint(pose, item, lx, ly);
      const p1 = attachmentWorldPoint(mirrored.pose, next, lx, ly);
      assertClose(p1.x, 2 * pose.x - p0.x, `${item.id} local(${lx},${ly}).x`);
      assertClose(p1.y, p0.y, `${item.id} local(${lx},${ly}).y`);
    }
  }

  // Involution: mirroring twice restores exact world geometry & bindings
  const twice = Core.mirrorSnapshot(mirrored);
  assert.deepEqual(twice.visibility, visibility);
  for (const item of attachments) {
    const restored = twice.attachments.find(entry => entry.id === item.id);
    assert.equal(restored.flipX, item.flipX, `${item.id} twice flipX`);
    assert.equal(restored.binding.socketId, item.binding.socketId, `${item.id} twice socketId`);
    for (const [lx, ly] of sampleLocalPoints) {
      const p0 = attachmentWorldPoint(pose, item, lx, ly);
      const p2 = attachmentWorldPoint(twice.pose, restored, lx, ly);
      assertClose(p2.x, p0.x, `${item.id} twice local(${lx},${ly}).x`);
      assertClose(p2.y, p0.y, `${item.id} twice local(${lx},${ly}).y`);
    }
  }
});

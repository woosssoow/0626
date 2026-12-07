'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Core = require('../assets/paperdoll2/paperdoll2-core');

function near(actual, expected, eps = 1e-4, label = '') {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `${label}: expected ${expected}, got ${actual} (diff=${Math.abs(actual - expected)})`
  );
}

test('solveIKView reaches full 360-degree screen targets at all oblique yaw angles including -26, -50, -65, 0, 135', () => {
  const yaws = [0, -26, -50, -65, 38, 135, -155, -90, 90];
  const angles = [0, 45, 90, 135, 180, -135, -90, -45];
  for (const yaw of yaws) {
    for (const [chainName, chain] of Object.entries(Core.chains)) {
      const basePose = {...Core.base, yaw};
      const baseRig = Core.rig(basePose);
      const origin = baseRig[chain.root];
      const depth = baseRig[chain.end].z;
      const l1 = basePose[chain.upper + 'Len'];
      const l2 = basePose[chain.lower + 'Len'];
      const reach = (l1 + l2) * 0.95;

      for (const degAngle of angles) {
        const p = Core.copy(basePose);
        const rad = Core.rad(degAngle);
        const target = {
          x: origin.x + Math.cos(rad) * reach,
          y: origin.y + Math.sin(rad) * reach
        };
        Core.solveIKView(p, chain, target, depth);
        Core.validatePose(p);
        const after = Core.rig(p);
        near(after[chain.end].x, target.x, 1e-3, `yaw=${yaw} ${chainName} ang=${degAngle} x`);
        near(after[chain.end].y, target.y, 1e-3, `yaw=${yaw} ${chainName} ang=${degAngle} y`);
        near(p[chain.upper + 'Len'], l1, 1e-9, `yaw=${yaw} ${chainName} l1 preserved`);
        near(p[chain.lower + 'Len'], l2, 1e-9, `yaw=${yaw} ${chainName} l2 preserved`);
      }
    }
  }
});

test('solveIKView locks depth inside current slice and smoothly relaxes along sphere when stretched outward', () => {
  const p = {...Core.base, yaw: -26};
  const chain = Core.chains.rightArm;
  const before = Core.rig(p);
  const origin = before[chain.root];
  const startDepth = before[chain.end].z;
  const startDz = startDepth - origin.z; // +23.5
  const R = p.ruLen + p.rlLen; // 76

  // 1. Inside current depth slice (planar = 50 < sqrt(76^2 - 23.5^2) = 72.3): depth strictly locked
  const pInside = Core.copy(p);
  Core.solveIKView(pInside, chain, {x: origin.x + 50, y: origin.y}, startDepth);
  const insideRig = Core.rig(pInside);
  near(insideRig.rw.x, origin.x + 50, 1e-3, 'inside x');
  near(insideRig.rw.y, origin.y, 1e-3, 'inside y');
  near(insideRig.rw.z, startDepth, 1e-4, 'inside depth strictly locked');

  // 2. Pulled beyond slice radius (planar = 74 > 72.3): smoothly relaxes dz preserving front/back sign
  const pOuter = Core.copy(p);
  Core.solveIKView(pOuter, chain, {x: origin.x + 74, y: origin.y}, startDepth);
  const outerRig = Core.rig(pOuter);
  near(outerRig.rw.x, origin.x + 74, 1e-3, 'outer x reached');
  near(outerRig.rw.y, origin.y, 1e-3, 'outer y reached');
  const expectedDz = Math.sign(startDz) * Math.sqrt(Math.max(0, (R - 0.0001) ** 2 - 74 ** 2));
  near(outerRig.rw.z - origin.z, expectedDz, 1e-2, 'outer dz smoothly relaxed along sphere');

  // 3. Pulled past full reach (planar = 120): stretches fully along target direction up to R
  const pMax = Core.copy(p);
  Core.solveIKView(pMax, chain, {x: origin.x + 120, y: origin.y}, startDepth);
  const maxRig = Core.rig(pMax);
  near(maxRig.rw.x, origin.x + R, 1e-2, 'full reach x');
  near(maxRig.rw.y, origin.y, 1e-2, 'full reach y');
});

test('rotateChainFKView rotates rigidly in 360 degrees at oblique yaw without horizontal foreshortening collapse', () => {
  for (const yaw of [-26, -50, -65, 0, 45]) {
    const p = {...Core.base, yaw};
    const chain = Core.chains.rightArm;
    const before = Core.rig(p);
    const origin = before[chain.root];
    const startMiddle = before.re;
    const depth = startMiddle.z;
    const origLower = p[chain.lower];
    const expectedRadius = Math.hypot(startMiddle.x - origin.x, startMiddle.y - origin.y);

    for (const degAngle of [0, 37, 90, 155, -170, -80, -25]) {
      const cur = Core.copy(p);
      const rad = Core.rad(degAngle);
      const target = {x: origin.x + Math.cos(rad) * 80, y: origin.y + Math.sin(rad) * 80};
      Core.rotateChainFKView(cur, chain, target, depth, 0);
      Core.validatePose(cur);
      const after = Core.rig(cur);
      const actualAngle = Core.deg(Math.atan2(after.re.y - origin.y, after.re.x - origin.x));
      const actualRadius = Math.hypot(after.re.x - origin.x, after.re.y - origin.y);
      near(Core.shortest(degAngle, actualAngle), 0, 1e-3, `yaw=${yaw} fk ang=${degAngle}`);
      near(actualRadius, expectedRadius, 1e-3, `yaw=${yaw} fk constant radius (no shrinking)`);
      near(after.re.z, depth, 1e-4, `yaw=${yaw} fk depth preserved`);
      assert.equal(cur[chain.lower], origLower, `yaw=${yaw} fk lower bend unchanged`);
    }

    // Shift snap 15 degrees
    const snapped = Core.copy(p);
    Core.rotateChainFKView(snapped, chain, {x: origin.x + 80 * Math.cos(Core.rad(22)), y: origin.y + 80 * Math.sin(Core.rad(22))}, depth, 15);
    const snapRig = Core.rig(snapped);
    const snapAngle = Core.deg(Math.atan2(snapRig.re.y - origin.y, snapRig.re.x - origin.x));
    near(snapAngle, 15, 1e-3, `yaw=${yaw} fk 15deg snap`);
  }
});

test('moveMiddleJointView allows full 360-degree elbow/knee dragging at edge-on oblique yaw -50', () => {
  const p = {...Core.base, yaw: -50}; // rightArmPlane=40 => cos(90)=0 edge-on!
  const chain = Core.chains.rightArm;
  const before = Core.rig(p);
  const origin = before.rsh;
  const depth = before.re.z;
  const expectedRadius = Math.sqrt(p.ruLen * p.ruLen - (depth - origin.z) ** 2);

  for (const degAngle of [0, 90, 180, -90]) {
    const cur = Core.copy(p);
    const rad = Core.rad(degAngle);
    Core.moveMiddleJointView(cur, chain, {x: origin.x + Math.cos(rad) * 60, y: origin.y + Math.sin(rad) * 60}, p, depth);
    Core.validatePose(cur);
    const after = Core.rig(cur);
    const actualAngle = Core.deg(Math.atan2(after.re.y - origin.y, after.re.x - origin.x));
    const actualRadius = Math.hypot(after.re.x - origin.x, after.re.y - origin.y);
    near(Core.shortest(degAngle, actualAngle), 0, 1e-3, `middle edge-on ang=${degAngle}`);
    near(actualRadius, expectedRadius, 1e-3, `middle edge-on radius=${degAngle}`);
  }
});

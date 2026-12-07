(function (global, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else global.Paperdoll2Vfx = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const finite = (v, fb = 0) => (Number.isFinite(Number(v)) ? Number(v) : fb);

  let gradientSerial = 0;

  function makeSvgEl(doc, tag, attrs = {}) {
    const node = doc.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    return node;
  }

  function hash01(seed) {
    let x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453123;
    return x - Math.floor(x);
  }

  function stringSeed(str) {
    let h = 2166136261;
    const s = String(str || 'vfx');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % 10000;
  }

  function resolveColor(color, actorColor, fallback = '#62d0ca') {
    if (!color || color === 'actor') return actorColor || fallback;
    return color;
  }

  // Catmull-Rom spline subdivision for silky smooth calligraphic arcs
  function subdivideSpline(points, subdivisions = 3) {
    if (!Array.isArray(points) || points.length < 2) return points || [];
    if (points.length === 2 || subdivisions <= 1) return points.slice();
    const out = [];
    const n = points.length;
    for (let i = 0; i < n - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(n - 1, i + 2)];
      out.push(p1);
      for (let s = 1; s < subdivisions; s++) {
        const t = s / subdivisions;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * (
          (2 * p1.x) +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3
        );
        const y = 0.5 * (
          (2 * p1.y) +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3
        );
        out.push({x, y});
      }
    }
    out.push(points[n - 1]);
    return out;
  }

  function polylinePath(points) {
    if (!points || points.length < 2) return '';
    let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x.toFixed(2)} ${points[i].y.toFixed(2)}`;
    }
    return d;
  }

  // Build a tapered calligraphic ribbon polygon from paired outer & inner edge samples (tail -> head)
  function computeTaperedRibbonGeometry(outerPts, innerPts, widthScale = 1, tailPinch = 0.88) {
    const n = Math.min(outerPts.length, innerPts.length);
    if (n < 2) return null;
    const left = [];
    const right = [];
    for (let i = 0; i < n; i++) {
      const frac = i / (n - 1); // 0 = tail, 1 = head
      const taper = Math.pow(frac, 0.72) * (1 - tailPinch) + Math.pow(frac, 1.35) * tailPinch;
      const headPinch = frac > 0.92 ? 1 - (frac - 0.92) / 0.08 * 0.14 : 1;
      const factor = clamp(taper * headPinch * widthScale, 0.015, 2.5);
      const ox = outerPts[i].x, oy = outerPts[i].y;
      const ix = innerPts[i].x, iy = innerPts[i].y;
      // Anchor taper close to outer blade edge so the blade tip contour stays razor-true
      const bias = 0.72 + 0.24 * frac;
      const cx = ix + (ox - ix) * bias;
      const cy = iy + (oy - iy) * bias;
      left.push({x: cx + (ox - cx) * factor, y: cy + (oy - cy) * factor});
      right.push({x: cx + (ix - cx) * factor, y: cy + (iy - cy) * factor});
    }
    const smoothOuter = subdivideSpline(left, 3);
    const smoothInner = subdivideSpline(right, 3);
    let d = `M ${smoothOuter[0].x.toFixed(2)} ${smoothOuter[0].y.toFixed(2)}`;
    for (let i = 1; i < smoothOuter.length; i++) {
      d += ` L ${smoothOuter[i].x.toFixed(2)} ${smoothOuter[i].y.toFixed(2)}`;
    }
    for (let i = smoothInner.length - 1; i >= 0; i--) {
      d += ` L ${smoothInner[i].x.toFixed(2)} ${smoothInner[i].y.toFixed(2)}`;
    }
    return {d: d + ' Z', smoothOuter, smoothInner};
  }

  function buildTaperedRibbonPath(outerPts, innerPts, widthScale = 1, tailPinch = 0.88) {
    return computeTaperedRibbonGeometry(outerPts, innerPts, widthScale, tailPinch)?.d || '';
  }

  // Sharp double-tapered aerodynamic spindle shape (looks far more refined than flat stroked lines)
  function spindlePath(x1, y1, x2, y2, halfWidth) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 0.5 || halfWidth <= 0.05) return '';
    const nx = -dy / len, ny = dx / len;
    const mx = x1 + dx * 0.62, my = y1 + dy * 0.62;
    const q1x = mx + nx * halfWidth, q1y = my + ny * halfWidth;
    const q2x = mx - nx * halfWidth, q2y = my - ny * halfWidth;
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${q1x.toFixed(2)} ${q1y.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)} Q ${q2x.toFixed(2)} ${q2y.toFixed(2)} ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
  }

  // Transform a normalized (0..1, 0..1) asset viewBox point to screen space matching attachment SVG transform
  function weaponPointToScreen(normPt, asset, attachment, worldValue, map, scale, facing = 1) {
    const vb = Array.isArray(asset?.viewBox) && asset.viewBox.length === 4 ? asset.viewBox : [0, 0, 100, 100];
    const vw = Math.max(0.0001, Number(vb[2]) || 100);
    const vh = Math.max(0.0001, Number(vb[3]) || 100);
    const pivot = attachment?.pivot || asset?.pivot || {x: 0.5, y: 0.5};
    const lx = vw * (finite(normPt?.x, 0.5) - finite(pivot.x, 0.5));
    const ly = vh * (finite(normPt?.y, 0.5) - finite(pivot.y, 0.5));
    const sign = facing === -1 ? -1 : 1;
    const sx = finite(worldValue?.scaleX, 1) * scale * (attachment?.flipX ? -1 : 1) * sign;
    const sy = finite(worldValue?.scaleY, 1) * scale * (attachment?.flipY ? -1 : 1);
    const rotRad = (finite(worldValue?.rotation, 0) * sign) * Math.PI / 180;
    const px = lx * sx;
    const py = ly * sy;
    const cos = Math.cos(rotRad), sin = Math.sin(rotRad);
    const origin = map({x: finite(worldValue?.x, 0), y: finite(worldValue?.y, 0)});
    return {
      x: origin.x + px * cos - py * sin,
      y: origin.y + px * sin + py * cos
    };
  }

  // Compute ink_phase actor body opacity multiplier at current time (1 = fully opaque)
  function computeActorOpacityFactor(core, timeline, currentMs, activeClips = null) {
    const clips = activeClips || (timeline?.proceduralEffects || []);
    if (!clips.length) return 1;
    const duration = Math.max(1, Number(timeline?.duration) || 1500);
    let factor = 1;
    for (const clip of clips) {
      if (!clip || clip.visible === false || clip.kind !== 'ink_phase') continue;
      const range = core.resolveProceduralEffectRange(timeline, clip);
      if (!range) continue;
      const startMs = range.startU / core.TIMELINE_BASIS * duration;
      const endMs = range.endU / core.TIMELINE_BASIS * duration;
      if (currentMs < startMs || currentMs > endMs || endMs <= startMs) continue;
      const p = clamp((currentMs - startMs) / (endMs - startMs), 0, 1);
      const minOp = clamp(finite(clip.params?.minOpacity, 0.1), 0, 0.6);
      const fadeOutAt = clamp(finite(clip.params?.fadeOutAt, 0.24), 0.05, 0.48);
      const fadeInAt = clamp(finite(clip.params?.fadeInAt, 0.78), 0.52, 0.95);
      let localFactor = 1;
      if (p < fadeOutAt) {
        const k = p / fadeOutAt;
        const smooth = k * k * (3 - 2 * k);
        localFactor = 1 - (1 - minOp) * smooth;
      } else if (p <= fadeInAt) {
        localFactor = minOp;
      } else {
        const k = (p - fadeInAt) / Math.max(0.001, 1 - fadeInAt);
        const smooth = k * k * (3 - 2 * k);
        localFactor = minOp + (1 - minOp) * smooth;
      }
      factor = Math.min(factor, localFactor);
    }
    return clamp(factor, 0, 1);
  }

  function makeLinearGradient(doc, id, p1, p2, stops) {
    const grad = makeSvgEl(doc, 'linearGradient', {
      id,
      gradientUnits: 'userSpaceOnUse',
      x1: p1.x.toFixed(2),
      y1: p1.y.toFixed(2),
      x2: p2.x.toFixed(2),
      y2: p2.y.toFixed(2)
    });
    for (const stop of stops) {
      grad.append(makeSvgEl(doc, 'stop', {
        offset: stop.offset,
        'stop-color': stop.color,
        'stop-opacity': stop.opacity
      }));
    }
    return grad;
  }

  // Render a single high-craft 3-layer slash/arc ribbon (outer wash + main gradient ribbon + bright edge core)
  function appendRibbonVisual(doc, parent, outerPts, innerPts, opts = {}) {
    if (!outerPts || outerPts.length < 2 || !innerPts || innerPts.length < 2) return;
    // Measure total arc travel to avoid tiny degenerate smudges when stationary
    let travel = 0;
    for (let i = 1; i < outerPts.length; i++) {
      travel += Math.hypot(outerPts[i].x - outerPts[i - 1].x, outerPts[i].y - outerPts[i - 1].y);
    }
    if (travel < 2.5) return;

    const primary = opts.color || '#62d0ca';
    const secondary = opts.secondaryColor || '#f2ffff';
    const alpha = clamp(finite(opts.opacity, 0.9), 0, 1);
    const widthScale = clamp(finite(opts.widthScale, 1), 0.3, 2.5);
    const tailPt = outerPts[0];
    const headPt = outerPts[outerPts.length - 1];
    const gradId = `pd-vfx-rib-${++gradientSerial}`;
    const coreGradId = `pd-vfx-core-${++gradientSerial}`;
    const defs = makeSvgEl(doc, 'defs');
    defs.append(makeLinearGradient(doc, gradId, tailPt, headPt, [
      {offset: '0%', color: primary, opacity: 0},
      {offset: '28%', color: primary, opacity: (alpha * 0.38).toFixed(3)},
      {offset: '72%', color: primary, opacity: (alpha * 0.88).toFixed(3)},
      {offset: '100%', color: secondary, opacity: (alpha * 0.96).toFixed(3)}
    ]));
    if (opts.coreGlow !== false) {
      defs.append(makeLinearGradient(doc, coreGradId, tailPt, headPt, [
        {offset: '0%', color: secondary, opacity: 0},
        {offset: '45%', color: secondary, opacity: (alpha * 0.55).toFixed(3)},
        {offset: '100%', color: '#ffffff', opacity: Math.min(1, alpha * 1.05).toFixed(3)}
      ]));
    }
    parent.append(defs);

    // Layer 1: subtle wider ink/aura wash behind main ribbon
    const washD = buildTaperedRibbonPath(outerPts, innerPts, widthScale * 1.24, 0.86);
    if (washD) {
      parent.append(makeSvgEl(doc, 'path', {
        d: washD,
        fill: `url(#${gradId})`,
        opacity: (0.34).toFixed(3),
        class: 'pd-vfx-ribbon-wash'
      }));
    }

    // Layer 2: main sharp calligraphic slash ribbon
    const mainGeom = computeTaperedRibbonGeometry(outerPts, innerPts, widthScale, 0.9);
    if (mainGeom?.d) {
      parent.append(makeSvgEl(doc, 'path', {
        d: mainGeom.d,
        fill: `url(#${gradId})`,
        class: 'pd-vfx-ribbon-main'
      }));
    }

    // Layer 3: razor-bright edge highlight hugging the exact outer blade/limb ribbon contour
    if (opts.coreGlow !== false && mainGeom?.smoothOuter?.length >= 2) {
      const edgeD = polylinePath(mainGeom.smoothOuter);
      const strokeW = Math.max(1.1, finite(opts.coreWidth, 2.1));
      if (edgeD) {
        parent.append(makeSvgEl(doc, 'path', {
          d: edgeD,
          fill: 'none',
          stroke: `url(#${coreGradId})`,
          'stroke-width': strokeW.toFixed(2),
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          class: 'pd-vfx-ribbon-core'
        }));
      }
    }
  }

  function renderAfterimage(doc, core, clip, ctx, rangeInfo) {
    const {currentMs, startMs, endMs, tailMs, alphaMul} = rangeInfo;
    const count = clamp(Math.round(finite(clip.params?.count, 4)), 2, 10);
    const spacingMs = clamp(finite(clip.params?.spacingMs, 34), 10, 160);
    const style = clip.params?.style || 'ink';
    const includeWeapons = clip.params?.includeWeapons !== false;
    const scaleDecay = clamp(finite(clip.params?.scaleDecay, 0.03), 0, 0.15);
    const color = resolveColor(clip.color, ctx.actorColor, '#5ccbc5');
    const secondary = resolveColor(clip.secondaryColor, ctx.actorColor, '#ebffff');
    const baseOpacity = clamp(finite(clip.opacity, 0.86) * alphaMul, 0, 1);

    const group = makeSvgEl(doc, 'g', {
      class: 'pd-vfx-group pd-vfx-afterimage',
      'data-vfx-kind': 'afterimage',
      'data-vfx-id': clip.id,
      'pointer-events': 'none'
    });

    // Draw oldest ghosts first so newer ghosts sit cleanly in front
    for (let i = count; i >= 1; i--) {
      const sampleMs = currentMs - i * spacingMs;
      if (sampleMs < startMs - 1 || sampleMs > endMs + 1) continue;
      const clampedMs = clamp(sampleMs, startMs, endMs);
      const ageNorm = i / (count + 0.35);
      // Also account for extra fade after endMs during tail
      const tailFade = currentMs > endMs && tailMs > 0
        ? clamp(1 - (currentMs - endMs) / tailMs, 0, 1)
        : 1;
      const ghostOpacity = baseOpacity * Math.pow(1 - ageNorm, 1.32) * 0.72 * tailFade;
      if (ghostOpacity <= 0.015) continue;

      const sample = ctx.sampleAtMs(clampedMs);
      if (!sample || !sample.pose || !sample.map) continue;
      const ghostScale = sample.scale * (1 - scaleDecay * i);
      const anchorOrigin = sample.origin || sample.map({x: sample.pose.x, y: core.footBottom(sample.pose, sample.visibility)});
      const ghostMap = pt => {
        const mapped = sample.map(pt);
        if (scaleDecay <= 0) return mapped;
        const ratio = ghostScale / Math.max(0.0001, sample.scale);
        return {
          x: anchorOrigin.x + (mapped.x - anchorOrigin.x) * ratio,
          y: anchorOrigin.y + (mapped.y - anchorOrigin.y) * ratio
        };
      };

      const ghostG = makeSvgEl(doc, 'g', {
        class: `pd-vfx-ghost pd-vfx-ghost-${style}`,
        opacity: ghostOpacity.toFixed(3)
      });

      const slotNodes = includeWeapons && typeof ctx.renderWeaponNode === 'function' && typeof core.groupAttachmentNodesByDepthSlot === 'function'
        ? core.groupAttachmentNodesByDepthSlot(
            sample.pose,
            (sample.attachments || []).filter(a => a && a.visible !== false && (a.kind || 'weapon') === 'weapon'),
            att => att,
            att => {
              const world = sample.attachmentTransforms?.find(t => t.id === att.id)?.world || core.attachmentWorldTransform(sample.pose, att);
              return ctx.renderWeaponNode(att, world, ghostMap, ghostScale, {tint: color, opacity: 0.78});
            }
          )
        : null;

      const palette = style === 'outline'
        ? {left: color, right: color, center: color}
        : style === 'tint'
          ? {left: color, right: color, center: color}
          : {left: core.shadeHexColor ? core.shadeHexColor(color, 0.72) : color, right: color, center: core.shadeHexColor ? core.shadeHexColor(color, 0.88) : color};

      const nodes = core.renderSilhouetteSvg(
        (tag, attrs) => makeSvgEl(doc, tag, attrs),
        {
          pose: sample.pose,
          visibility: sample.visibility,
          map: ghostMap,
          scale: ghostScale,
          facing: ctx.facing,
          idPrefix: `pd-vfx-gh-${++gradientSerial}`,
          skipLines: style !== 'outline',
          palette,
          lineColor: style === 'outline' ? secondary : color,
          slotNodes: slotNodes || undefined
        }
      );

      for (const n of nodes) {
        if (style === 'outline' && (n.localName === 'path' || n.localName === 'circle')) {
          n.setAttribute('fill-opacity', '0.16');
          n.setAttribute('stroke', color);
          n.setAttribute('stroke-width', String(Math.max(1.2, ghostScale * 4.5)));
          n.setAttribute('stroke-linejoin', 'round');
        }
        ghostG.append(n);
      }
      group.append(ghostG);
    }
    return group.childNodes.length ? group : null;
  }

  function filterTrailWeapons(attachments, target = 'all') {
    const weapons = (attachments || []).filter(a => a && a.visible !== false && (a.kind || 'weapon') === 'weapon');
    if (target === 'all' || weapons.length <= 1) return weapons;
    if (target === 'main') {
      const rw = weapons.filter(w => w.binding?.socketId === 'rw');
      return rw.length ? rw : [weapons[0]];
    }
    if (target === 'off') {
      const lw = weapons.filter(w => w.binding?.socketId === 'lw');
      return lw.length ? lw : (weapons[1] ? [weapons[1]] : []);
    }
    return weapons;
  }

  function renderWeaponTrail(doc, core, clip, ctx, rangeInfo) {
    const {currentMs, startMs, endMs, tailMs, alphaMul} = rangeInfo;
    const lengthMs = clamp(finite(clip.params?.lengthMs, 135), 30, 450);
    const widthScale = clamp(finite(clip.params?.widthScale, 1.05), 0.3, 2.5);
    const coreGlow = clip.params?.coreGlow !== false;
    const target = clip.params?.target || 'all';
    const color = resolveColor(clip.color, ctx.actorColor, '#63d3cd');
    const secondary = resolveColor(clip.secondaryColor, ctx.actorColor, '#f5ffff');
    const baseOpacity = clamp(finite(clip.opacity, 0.92) * alphaMul, 0, 1);

    const headMs = Math.min(currentMs, endMs);
    const tailProgress = currentMs > endMs && tailMs > 0 ? clamp((currentMs - endMs) / tailMs, 0, 1) : 0;
    const effectiveLen = lengthMs * (1 - tailProgress * 0.85);
    const fromMs = Math.max(startMs, headMs - effectiveLen);
    if (headMs - fromMs < 3) return null;

    const steps = 14;
    const samples = [];
    for (let i = 0; i <= steps; i++) {
      const tMs = fromMs + (headMs - fromMs) * (i / steps);
      const s = ctx.sampleAtMs(tMs);
      if (s) samples.push(s);
    }
    if (samples.length < 2) return null;

    const headSample = samples[samples.length - 1];
    const headWeapons = filterTrailWeapons(headSample.attachments, target);
    if (!headWeapons.length) return null;

    const group = makeSvgEl(doc, 'g', {
      class: 'pd-vfx-group pd-vfx-weapon-trail',
      'data-vfx-kind': 'weapon_trail',
      'data-vfx-id': clip.id,
      'pointer-events': 'none'
    });

    const tailFade = 1 - Math.pow(tailProgress, 1.2);
    for (const weapon of headWeapons) {
      const asset = ctx.getAsset ? ctx.getAsset(weapon.assetId) : null;
      const bounds = asset && ctx.getAssetBounds ? ctx.getAssetBounds(asset) : null;
      const pts = core.resolveWeaponTrailPoints(asset, bounds);
      const outerPts = [];
      const innerPts = [];
      for (const s of samples) {
        const att = (s.attachments || []).find(a => a.id === weapon.id && a.visible !== false);
        if (!att) continue;
        const world = s.attachmentTransforms?.find(t => t.id === att.id)?.world || core.attachmentWorldTransform(s.pose, att);
        const tipScreen = weaponPointToScreen(pts.trailEnd, asset, att, world, s.map, s.scale, ctx.facing);
        const rootScreen = weaponPointToScreen(pts.trailStart, asset, att, world, s.map, s.scale, ctx.facing);
        outerPts.push(tipScreen);
        innerPts.push(rootScreen);
      }
      if (outerPts.length >= 2) {
        appendRibbonVisual(doc, group, outerPts, innerPts, {
          color,
          secondaryColor: secondary,
          opacity: baseOpacity * tailFade,
          widthScale,
          coreGlow,
          coreWidth: Math.max(1.3, (ctx.bodyHeight || 165) * 0.015)
        });
      }
    }
    return group.childNodes.length ? group : null;
  }

  function limbJointIds(limb) {
    if (limb === 'back_hand') return ['lw'];
    if (limb === 'front_foot') return ['ra'];
    if (limb === 'back_foot') return ['la'];
    if (limb === 'both_hands') return ['rw', 'lw'];
    if (limb === 'both_feet') return ['ra', 'la'];
    return ['rw'];
  }

  function renderLimbTrail(doc, core, clip, ctx, rangeInfo) {
    const {currentMs, startMs, endMs, tailMs, alphaMul} = rangeInfo;
    const lengthMs = clamp(finite(clip.params?.lengthMs, 125), 30, 450);
    const widthMul = clamp(finite(clip.params?.width, 1.05), 0.3, 2.5);
    const coreGlow = clip.params?.coreGlow !== false;
    const jointIds = limbJointIds(clip.params?.limb || 'front_hand');
    const color = resolveColor(clip.color, ctx.actorColor, '#65cfc8');
    const secondary = resolveColor(clip.secondaryColor, ctx.actorColor, '#f2ffff');
    const baseOpacity = clamp(finite(clip.opacity, 0.9) * alphaMul, 0, 1);

    const headMs = Math.min(currentMs, endMs);
    const tailProgress = currentMs > endMs && tailMs > 0 ? clamp((currentMs - endMs) / tailMs, 0, 1) : 0;
    const effectiveLen = lengthMs * (1 - tailProgress * 0.85);
    const fromMs = Math.max(startMs, headMs - effectiveLen);
    if (headMs - fromMs < 3) return null;

    const steps = 14;
    const samples = [];
    for (let i = 0; i <= steps; i++) {
      const tMs = fromMs + (headMs - fromMs) * (i / steps);
      const s = ctx.sampleAtMs(tMs);
      if (s && s.pose && s.map) samples.push(s);
    }
    if (samples.length < 2) return null;

    const group = makeSvgEl(doc, 'g', {
      class: 'pd-vfx-group pd-vfx-limb-trail',
      'data-vfx-kind': 'limb_trail',
      'data-vfx-id': clip.id,
      'pointer-events': 'none'
    });

    const tailFade = 1 - Math.pow(tailProgress, 1.2);
    const baseHalfWidth = Math.max(4, (ctx.bodyHeight || 165) * 0.068 * widthMul);

    for (const jointId of jointIds) {
      const centerPts = [];
      for (const s of samples) {
        const r = core.rig(s.pose);
        const pt = r[jointId];
        if (!pt) continue;
        centerPts.push(s.map(pt));
      }
      if (centerPts.length < 2) continue;
      const outerPts = [];
      const innerPts = [];
      for (let i = 0; i < centerPts.length; i++) {
        const prev = centerPts[Math.max(0, i - 1)];
        const next = centerPts[Math.min(centerPts.length - 1, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y;
        const segLen = Math.hypot(tx, ty);
        const nx = segLen > 0.01 ? -ty / segLen : 0;
        const ny = segLen > 0.01 ? tx / segLen : -1;
        // Speed-responsive thickness: faster swing -> fuller ribbon
        const speedRatio = clamp(segLen / Math.max(6, (ctx.bodyHeight || 165) * 0.14), 0.35, 1.45);
        const hw = baseHalfWidth * speedRatio;
        outerPts.push({x: centerPts[i].x + nx * hw, y: centerPts[i].y + ny * hw});
        innerPts.push({x: centerPts[i].x - nx * hw, y: centerPts[i].y - ny * hw});
      }
      appendRibbonVisual(doc, group, outerPts, innerPts, {
        color,
        secondaryColor: secondary,
        opacity: baseOpacity * tailFade,
        widthScale: 1,
        coreGlow,
        coreWidth: Math.max(1.2, (ctx.bodyHeight || 165) * 0.013)
      });
    }
    return group.childNodes.length ? group : null;
  }

  function estimateVelocity(core, ctx, currentMs, startMs, endMs) {
    const headMs = clamp(currentMs, startMs, endMs);
    const backMs = Math.max(startMs, headMs - 36);
    const sNow = ctx.sampleAtMs(headMs);
    const sPrev = ctx.sampleAtMs(backMs);
    if (!sNow || !sPrev || !sNow.pose || !sPrev.pose) return {dx: ctx.facing || 1, dy: 0, speed: 0, sample: sNow};
    const rNow = core.rig(sNow.pose);
    const rPrev = core.rig(sPrev.pose);
    const pNow = sNow.map(rNow.hip);
    const pPrev = sPrev.map(rPrev.hip);
    let dx = pNow.x - pPrev.x;
    let dy = pNow.y - pPrev.y;
    let dist = Math.hypot(dx, dy);
    if (dist < 1.5) {
      // Fallback to whole-segment displacement direction so scrubbing near start still previews cleanly
      const sA = ctx.sampleAtMs(startMs), sB = ctx.sampleAtMs(endMs);
      if (sA && sB && sA.pose && sB.pose) {
        const aHip = sA.map(core.rig(sA.pose).hip);
        const bHip = sB.map(core.rig(sB.pose).hip);
        dx = bHip.x - aHip.x;
        dy = bHip.y - aHip.y;
        dist = Math.hypot(dx, dy);
      }
    }
    if (dist < 0.5) return {dx: ctx.facing || 1, dy: 0, speed: 0.4, sample: sNow};
    return {dx: dx / dist, dy: dy / dist, speed: clamp(dist / Math.max(8, (ctx.bodyHeight || 165) * 0.25), 0.35, 2.2), sample: sNow};
  }

  function renderMotionSmear(doc, core, clip, ctx, rangeInfo) {
    const {currentMs, startMs, endMs, tailMs, alphaMul} = rangeInfo;
    const streaks = clamp(Math.round(finite(clip.params?.streaks, 7)), 3, 14);
    const lengthScale = clamp(finite(clip.params?.lengthScale, 1.15), 0.3, 2.5);
    const ghostEcho = clip.params?.ghostEcho !== false;
    const color = resolveColor(clip.color, ctx.actorColor, '#72d8d2');
    const secondary = resolveColor(clip.secondaryColor, ctx.actorColor, '#ffffff');
    const tailFade = currentMs > endMs && tailMs > 0 ? clamp(1 - (currentMs - endMs) / tailMs, 0, 1) : 1;
    const baseOpacity = clamp(finite(clip.opacity, 0.88) * alphaMul * tailFade, 0, 1);
    if (baseOpacity <= 0.015) return null;

    const vel = estimateVelocity(core, ctx, currentMs, startMs, endMs);
    const sNow = vel.sample;
    if (!sNow || !sNow.pose || !sNow.map) return null;

    const group = makeSvgEl(doc, 'g', {
      class: 'pd-vfx-group pd-vfx-motion-smear',
      'data-vfx-kind': 'motion_smear',
      'data-vfx-id': clip.id,
      'pointer-events': 'none'
    });

    // Optional tight speed-echo micro-ghosts right behind the character
    if (ghostEcho) {
      for (const dt of [24, 12]) {
        const gMs = clamp(Math.min(currentMs, endMs) - dt, startMs, endMs);
        const gSample = ctx.sampleAtMs(gMs);
        if (!gSample || !gSample.pose) continue;
        const gOp = baseOpacity * (dt === 12 ? 0.32 : 0.16);
        const gNode = makeSvgEl(doc, 'g', {opacity: gOp.toFixed(3)});
        core.renderSilhouetteSvg(
          (tag, attrs) => makeSvgEl(doc, tag, attrs),
          {
            pose: gSample.pose,
            visibility: gSample.visibility,
            map: gSample.map,
            scale: gSample.scale,
            facing: ctx.facing,
            idPrefix: `pd-vfx-sm-${++gradientSerial}`,
            skipLines: true,
            palette: {left: color, right: color, center: color}
          }
        ).forEach(n => gNode.append(n));
        group.append(gNode);
      }
    }

    const r = core.rig(sNow.pose);
    const anchorJoints = [r.head, r.neck, r.lsh, r.rsh, r.hip, r.lw, r.rw, r.lk, r.rk, r.la, r.ra].filter(Boolean);
    const bodyH = Math.max(40, ctx.bodyHeight || 165);
    const seedBase = stringSeed(clip.id);
    const baseLen = bodyH * 0.55 * lengthScale * clamp(vel.speed, 0.55, 1.75);
    const perpX = -vel.dy, perpY = vel.dx;

    const defs = makeSvgEl(doc, 'defs');
    const frag = [];
    for (let i = 0; i < streaks; i++) {
      const joint = anchorJoints[i % anchorJoints.length];
      const pt = sNow.map(joint);
      const jitter = (hash01(seedBase + i * 17.3) - 0.5) * bodyH * 0.14;
      const lenMul = 0.58 + hash01(seedBase + i * 31.7) * 0.72;
      const len = baseLen * lenMul;
      const x2 = pt.x + perpX * jitter + vel.dx * bodyH * 0.04;
      const y2 = pt.y + perpY * jitter + vel.dy * bodyH * 0.04;
      const x1 = x2 - vel.dx * len;
      const y1 = y2 - vel.dy * len;
      const isHighlight = i % 3 === 0;
      const hw = Math.max(1.1, bodyH * (isHighlight ? 0.011 : 0.022) * (0.7 + hash01(seedBase + i * 7.1) * 0.6));
      const gid = `pd-vfx-smg-${++gradientSerial}`;
      const col = isHighlight ? secondary : color;
      defs.append(makeLinearGradient(doc, gid, {x: x1, y: y1}, {x: x2, y: y2}, [
        {offset: '0%', color: col, opacity: 0},
        {offset: '55%', color: col, opacity: (baseOpacity * (isHighlight ? 0.65 : 0.58)).toFixed(3)},
        {offset: '100%', color: secondary, opacity: (baseOpacity * (isHighlight ? 0.92 : 0.78)).toFixed(3)}
      ]));
      const d = spindlePath(x1, y1, x2, y2, hw);
      if (d) frag.push(makeSvgEl(doc, 'path', {d, fill: `url(#${gid})`, class: 'pd-vfx-smear-streak'}));
    }
    group.append(defs, ...frag);
    return group;
  }

  function renderSpeedLines(doc, core, clip, ctx, rangeInfo) {
    const {currentMs, startMs, endMs, tailMs, alphaMul} = rangeInfo;
    const count = clamp(Math.round(finite(clip.params?.count, 8)), 3, 18);
    const lengthScale = clamp(finite(clip.params?.lengthScale, 1.1), 0.3, 2.5);
    const spread = clamp(finite(clip.params?.spread, 1), 0.4, 2);
    const color = resolveColor(clip.color, ctx.actorColor, '#cde8f0');
    const secondary = resolveColor(clip.secondaryColor, ctx.actorColor, '#ffffff');
    const tailFade = currentMs > endMs && tailMs > 0 ? clamp(1 - (currentMs - endMs) / tailMs, 0, 1) : 1;
    const baseOpacity = clamp(finite(clip.opacity, 0.82) * alphaMul * tailFade, 0, 1);
    if (baseOpacity <= 0.015) return null;

    const vel = estimateVelocity(core, ctx, currentMs, startMs, endMs);
    const sNow = vel.sample;
    if (!sNow || !sNow.pose || !sNow.map) return null;

    const r = core.rig(sNow.pose);
    const center = sNow.map({x: r.hip.x, y: (r.head.y + r.hip.y) * 0.52});
    const bodyH = Math.max(40, ctx.bodyHeight || 165);
    const seedBase = stringSeed(clip.id);
    const perpX = -vel.dy, perpY = vel.dx;

    const group = makeSvgEl(doc, 'g', {
      class: 'pd-vfx-group pd-vfx-speed-lines',
      'data-vfx-kind': 'speed_lines',
      'data-vfx-id': clip.id,
      'pointer-events': 'none'
    });
    const defs = makeSvgEl(doc, 'defs');
    const paths = [];
    const scrollPhase = (currentMs - startMs) / 95;

    for (let i = 0; i < count; i++) {
      const slot = (i + 0.5) / count - 0.5; // evenly distributed top-to-bottom
      const jitterPerp = (hash01(seedBase + i * 19.1) - 0.5) * 0.16;
      const latOffset = (slot * 1.32 + jitterPerp) * bodyH * spread;
      const cycle = (scrollPhase * (0.85 + hash01(seedBase + i * 11.7) * 0.55) + hash01(seedBase + i * 29.3)) % 1;
      const alongOffset = (0.38 - cycle * 1.45) * bodyH;
      const len = bodyH * (0.45 + hash01(seedBase + i * 41.9) * 0.65) * lengthScale;
      const cx = center.x + perpX * latOffset + vel.dx * alongOffset;
      const cy = center.y + perpY * latOffset + vel.dy * alongOffset;
      const x1 = cx - vel.dx * len * 0.65;
      const y1 = cy - vel.dy * len * 0.65;
      const x2 = cx + vel.dx * len * 0.35;
      const y2 = cy + vel.dy * len * 0.35;
      // Smooth fade-in and fade-out along scroll cycle so lines appear/disappear organically
      const cycleFade = Math.sin(cycle * Math.PI);
      const lineOp = baseOpacity * (0.35 + 0.65 * cycleFade);
      if (lineOp <= 0.02) continue;

      const bright = i % 2 === 0;
      const hw = Math.max(0.85, bodyH * (bright ? 0.009 : 0.014));
      const gid = `pd-vfx-spd-${++gradientSerial}`;
      const col = bright ? secondary : color;
      defs.append(makeLinearGradient(doc, gid, {x: x1, y: y1}, {x: x2, y: y2}, [
        {offset: '0%', color: col, opacity: 0},
        {offset: '62%', color: col, opacity: (lineOp * 0.85).toFixed(3)},
        {offset: '100%', color: col, opacity: 0}
      ]));
      const d = spindlePath(x1, y1, x2, y2, hw);
      if (d) paths.push(makeSvgEl(doc, 'path', {d, fill: `url(#${gid})`, class: 'pd-vfx-speed-line'}));
    }
    group.append(defs, ...paths);
    return paths.length ? group : null;
  }

  function renderInkPhase(doc, core, clip, ctx, rangeInfo) {
    const {currentMs, startMs, endMs, alphaMul} = rangeInfo;
    if (currentMs < startMs || currentMs > endMs || endMs <= startMs) return null;
    const p = clamp((currentMs - startMs) / (endMs - startMs), 0, 1);
    const fadeOutAt = clamp(finite(clip.params?.fadeOutAt, 0.24), 0.05, 0.48);
    const fadeInAt = clamp(finite(clip.params?.fadeInAt, 0.78), 0.52, 0.95);
    const particleCount = clamp(Math.round(finite(clip.params?.particles, 12)), 0, 28);
    if (particleCount <= 0) return null;

    const color = resolveColor(clip.color, ctx.actorColor, '#23303a');
    const secondary = resolveColor(clip.secondaryColor, ctx.actorColor, '#72d6d0');
    const baseOpacity = clamp(finite(clip.opacity, 0.92) * alphaMul, 0, 1);
    const bodyH = Math.max(40, ctx.bodyHeight || 165);
    const seedBase = stringSeed(clip.id);

    const group = makeSvgEl(doc, 'g', {
      class: 'pd-vfx-group pd-vfx-ink-phase',
      'data-vfx-kind': 'ink_phase',
      'data-vfx-id': clip.id,
      'pointer-events': 'none'
    });

    // Phase 1: dissolving ink burst around departure pose
    if (p <= fadeOutAt + 0.26) {
      const burstP = clamp(p / Math.max(0.08, fadeOutAt + 0.22), 0, 1);
      const sOut = ctx.sampleAtMs(startMs + (endMs - startMs) * Math.min(p, fadeOutAt * 0.55));
      if (sOut && sOut.pose && sOut.map) {
        const r = core.rig(sOut.pose);
        const origin = sOut.map({x: r.hip.x, y: (r.head.y + r.hip.y) * 0.52});
        const fade = Math.sin(Math.min(1, burstP) * Math.PI);
        for (let i = 0; i < particleCount; i++) {
          const ang = hash01(seedBase + i * 13.7) * Math.PI * 2;
          const dist = bodyH * (0.08 + hash01(seedBase + i * 23.1) * 0.48) * (0.3 + burstP * 1.1);
          const driftY = -bodyH * 0.14 * burstP * (0.5 + hash01(seedBase + i * 5.3));
          const px = origin.x + Math.cos(ang) * dist;
          const py = origin.y + Math.sin(ang) * dist * 1.15 + driftY;
          const rad = Math.max(1.2, bodyH * (0.012 + hash01(seedBase + i * 37.9) * 0.024) * (1 - burstP * 0.45));
          const col = i % 3 === 0 ? secondary : color;
          if (i % 4 === 0) {
            // Curved ink wisp streak
            const d = spindlePath(px - Math.cos(ang) * rad * 3.5, py - Math.sin(ang) * rad * 3.5, px + Math.cos(ang) * rad * 2.2, py + Math.sin(ang) * rad * 2.2, rad * 0.65);
            if (d) group.append(makeSvgEl(doc, 'path', {d, fill: col, opacity: (baseOpacity * fade * 0.85).toFixed(3)}));
          } else {
            group.append(makeSvgEl(doc, 'circle', {
              cx: px.toFixed(2),
              cy: py.toFixed(2),
              r: rad.toFixed(2),
              fill: col,
              opacity: (baseOpacity * fade * 0.82).toFixed(3)
            }));
          }
        }
      }
    }

    // Phase 2: condensing ink swirl around arrival pose
    if (p >= fadeInAt - 0.16) {
      const condP = clamp((p - (fadeInAt - 0.16)) / Math.max(0.08, 1 - (fadeInAt - 0.16)), 0, 1);
      const sIn = ctx.sampleAtMs(startMs + (endMs - startMs) * Math.max(p, fadeInAt));
      if (sIn && sIn.pose && sIn.map) {
        const r = core.rig(sIn.pose);
        const origin = sIn.map({x: r.hip.x, y: (r.head.y + r.hip.y) * 0.52});
        const fade = Math.sin(condP * Math.PI);
        for (let i = 0; i < particleCount; i++) {
          const baseAng = hash01(seedBase + 500 + i * 17.9) * Math.PI * 2;
          const swirlAng = baseAng + (1 - condP) * 0.85;
          const dist = bodyH * (0.08 + hash01(seedBase + 500 + i * 29.3) * 0.46) * (1.15 - condP * 0.92);
          const px = origin.x + Math.cos(swirlAng) * dist;
          const py = origin.y + Math.sin(swirlAng) * dist * 1.1;
          const rad = Math.max(1.2, bodyH * (0.011 + hash01(seedBase + 500 + i * 43.1) * 0.022) * (0.55 + condP * 0.45));
          const col = i % 3 === 0 ? secondary : color;
          if (i % 3 === 1) {
            const tx = origin.x - px, ty = origin.y - py;
            const d = spindlePath(px - tx * 0.25, py - ty * 0.25, px + tx * 0.35, py + ty * 0.35, rad * 0.6);
            if (d) group.append(makeSvgEl(doc, 'path', {d, fill: col, opacity: (baseOpacity * fade * 0.88).toFixed(3)}));
          } else {
            group.append(makeSvgEl(doc, 'circle', {
              cx: px.toFixed(2),
              cy: py.toFixed(2),
              r: rad.toFixed(2),
              fill: col,
              opacity: (baseOpacity * fade * 0.84).toFixed(3)
            }));
          }
        }
      }
    }

    return group.childNodes.length ? group : null;
  }

  /**
   * Render all visible procedural effects for one layer ('behind' | 'front') at currentMs.
   * ctx = {
   *   doc, core, timeline, currentMs, layer: 'behind'|'front',
   *   facing: 1|-1, bodyHeight, actorColor,
   *   sampleAtMs: (ms) => { pose, visibility, attachments, attachmentTransforms, map, scale, origin },
   *   getAsset: (assetId) => assetObj,
   *   getAssetBounds: (assetObj) => boundsObj,
   *   renderWeaponNode: (att, world, map, scale, opts) => svgNode
   * }
   */
  function renderProceduralLayer(ctx) {
    const {doc, core, timeline, currentMs, layer} = ctx || {};
    if (!doc || !core || !timeline) return [];
    const clips = timeline.proceduralEffects || [];
    if (!clips.length) return [];
    const duration = Math.max(1, Number(timeline.duration) || 1500);
    const out = [];

    for (const clip of clips) {
      if (!clip || clip.visible === false || clip.layer !== layer) continue;
      const range = core.resolveProceduralEffectRange(timeline, clip);
      if (!range) continue;
      const startMs = range.startU / core.TIMELINE_BASIS * duration;
      const endMs = range.endU / core.TIMELINE_BASIS * duration;
      const tailMs = clip.kind === 'ink_phase' ? 0 : clamp(finite(clip.tailMs, 100), 0, 500);
      if (currentMs < startMs - 0.5 || currentMs > endMs + tailMs + 0.5) continue;

      const rangeInfo = {currentMs, startMs, endMs, tailMs, alphaMul: clamp(finite(ctx.alphaMul, 1), 0, 1)};
      let node = null;
      if (clip.kind === 'afterimage') node = renderAfterimage(doc, core, clip, ctx, rangeInfo);
      else if (clip.kind === 'weapon_trail') node = renderWeaponTrail(doc, core, clip, ctx, rangeInfo);
      else if (clip.kind === 'limb_trail') node = renderLimbTrail(doc, core, clip, ctx, rangeInfo);
      else if (clip.kind === 'motion_smear') node = renderMotionSmear(doc, core, clip, ctx, rangeInfo);
      else if (clip.kind === 'speed_lines') node = renderSpeedLines(doc, core, clip, ctx, rangeInfo);
      else if (clip.kind === 'ink_phase') node = renderInkPhase(doc, core, clip, ctx, rangeInfo);
      if (node) out.push(node);
    }
    return out;
  }

  // Synthetic swing-arc slash preview for the Weapon Asset Editor
  function renderWeaponSwingRibbon(doc, pivotScreen, tipOffset, rootOffset, sweepPhase, opts = {}) {
    const startAngle = -72;
    const endAngle = 68;
    const curAngle = startAngle + (endAngle - startAngle) * clamp(sweepPhase, 0, 1);
    const trailSpanDeg = 88;
    const fromAngle = Math.max(startAngle, curAngle - trailSpanDeg);
    if (curAngle - fromAngle < 4) return null;

    const outerPts = [];
    const innerPts = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const deg = fromAngle + (curAngle - fromAngle) * (i / steps);
      const rad = deg * Math.PI / 180;
      const cos = Math.cos(rad), sin = Math.sin(rad);
      outerPts.push({
        x: pivotScreen.x + tipOffset.x * cos - tipOffset.y * sin,
        y: pivotScreen.y + tipOffset.x * sin + tipOffset.y * cos
      });
      innerPts.push({
        x: pivotScreen.x + rootOffset.x * cos - rootOffset.y * sin,
        y: pivotScreen.y + rootOffset.x * sin + rootOffset.y * cos
      });
    }
    const g = makeSvgEl(doc, 'g', {class: 'pd-vfx-weapon-swing-preview', 'pointer-events': 'none'});
    appendRibbonVisual(doc, g, outerPts, innerPts, {
      color: opts.color || '#63d3cd',
      secondaryColor: opts.secondaryColor || '#f5ffff',
      opacity: finite(opts.opacity, 0.9),
      widthScale: finite(opts.widthScale, 1),
      coreGlow: true,
      coreWidth: 2.2
    });
    return g;
  }

  return {
    subdivideSpline,
    buildTaperedRibbonPath,
    spindlePath,
    weaponPointToScreen,
    computeActorOpacityFactor,
    appendRibbonVisual,
    renderProceduralLayer,
    renderWeaponSwingRibbon
  };
});

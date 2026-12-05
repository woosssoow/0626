(function (global) {
  'use strict';

  const Effects = global.MudCombatEffects;
  if (!Effects) return;
  const API_VERSION = Effects.API_VERSION;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const WEAPON_SHAPES = {
    fist: 'M -5 0 A 5 5 0 1 0 5 0 A 5 5 0 1 0 -5 0',
    blade: 'M -7 -4.2 Q 1 -3.4 8 0 Q 1 5.2 -7 4 Q -2 .2 -7 -4.2 Z',
    sword: 'M -8 -1.35 L 2 -1.35 L 9 0 L 2 1.35 L -8 1.35 Z',
    staff: 'M -8 -1.8 Q -9 0 -8 1.8 L 7 1.8 Q 9 0 7 -1.8 Z',
    spear: 'M -9 -1.2 L 2 -1.2 L 2 -3 L 9 0 L 2 3 L 2 1.2 L -9 1.2 Z',
    whip: 'M -8 2.3 C -4 -5.2 0 5 4 -2 C 6 -4.8 7 -1.8 8 0',
    dart: 'M -7 0 L -1.6 -1.6 L 0 -6 L 1.6 -1.6 L 8 0 L 1.6 1.6 L 0 6 L -1.6 1.6 Z'
  };

  function clamp(value, minimum = 0, maximum = 1) {
    return Math.min(maximum, Math.max(minimum, Number(value) || 0));
  }

  function easeOut(value) {
    return 1 - Math.pow(1 - clamp(value), 2.2);
  }

  function sourceClass(event) {
    return ['self', 'ally', 'enemy'].includes(event.sourceStyle) ? event.sourceStyle : 'ally';
  }

  function laneFor(event) {
    if (event.hand === 'main') return -4.2;
    if (event.hand === 'off') return 4.2;
    return event.random?.() < .5 ? -2.5 : 2.5;
  }

  function curveGeometry(from, to, event, bendRatio = .14) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const ux = dx / distance;
    const uy = dy / distance;
    const lane = laneFor(event);
    const offsetX = -uy * lane;
    const offsetY = ux * lane;
    const x1 = from.x + ux * (from.radius || 8) + offsetX;
    const y1 = from.y + uy * (from.radius || 8) + offsetY;
    const x2 = to.x - ux * (to.radius || 8) + offsetX;
    const y2 = to.y - uy * (to.radius || 8) + offsetY;
    const bendSign = event.sourceStyle === 'enemy' ? 1 : -1;
    const bend = bendSign * clamp(distance * bendRatio, 16, 58) + lane * .8;
    const nx = -uy * bend;
    const ny = ux * bend;
    const c1 = {x: x1 + (x2 - x1) * .31 + nx, y: y1 + (y2 - y1) * .31 + ny};
    const c2 = {x: x1 + (x2 - x1) * .69 + nx, y: y1 + (y2 - y1) * .69 + ny};
    return {
      x1, y1, x2, y2, c1, c2, distance,
      d: `M ${x1.toFixed(2)} ${y1.toFixed(2)} C ${c1.x.toFixed(2)} ${c1.y.toFixed(2)}, ${c2.x.toFixed(2)} ${c2.y.toFixed(2)}, ${x2.toFixed(2)} ${y2.toFixed(2)}`
    };
  }

  function pointOnCurve(curve, progress) {
    const t = clamp(progress);
    const inverse = 1 - t;
    const x = inverse ** 3 * curve.x1
      + 3 * inverse ** 2 * t * curve.c1.x
      + 3 * inverse * t ** 2 * curve.c2.x
      + t ** 3 * curve.x2;
    const y = inverse ** 3 * curve.y1
      + 3 * inverse ** 2 * t * curve.c1.y
      + 3 * inverse * t ** 2 * curve.c2.y
      + t ** 3 * curve.y2;
    const next = Math.min(1, t + .008);
    const inverseNext = 1 - next;
    const nextX = inverseNext ** 3 * curve.x1
      + 3 * inverseNext ** 2 * next * curve.c1.x
      + 3 * inverseNext * next ** 2 * curve.c2.x
      + next ** 3 * curve.x2;
    const nextY = inverseNext ** 3 * curve.y1
      + 3 * inverseNext ** 2 * next * curve.c1.y
      + 3 * inverseNext * next ** 2 * curve.c2.y
      + next ** 3 * curve.y2;
    return {x, y, angle: Math.atan2(nextY - y, nextX - x) * 180 / Math.PI};
  }

  function createPluginKit(context, className) {
    let surface = null;
    const entries = new Set();

    function ensureSurface() {
      if (surface?.isConnected) return surface;
      surface = context.scene.createSurface({
        id: `${className}-vector`, type: 'svg',
        className: `combat-effect-surface ${className}`, zIndex: 3
      });
      return surface;
    }

    function add(entry) {
      entries.add(entry);
      return entry;
    }

    function remove(entry) {
      entry.group?.remove();
      entries.delete(entry);
    }

    function frame(frameState) {
      const now = frameState.realNow;
      [...entries].forEach(entry => {
        if (!entry.group?.isConnected || now >= entry.expiresAt) {
          remove(entry);
          return;
        }
        entry.paint?.(now, entry);
      });
    }

    function clear() {
      [...entries].forEach(remove);
      surface?.replaceChildren();
    }

    return {context, ensureSurface, add, remove, frame, clear, entries};
  }

  function semanticEvent(context, raw) {
    const actor = context.scene.getAnchor(raw.actorId);
    const target = context.scene.getAnchor(raw.targetId);
    if (!actor || !target) return null;
    const random = context.random.fromEvent(raw.id || `${raw.actorId}|${raw.targetId}|${raw.hand}`);
    return {...raw, actor, target, random};
  }

  function createWeaponSpark(context, parent, event, className = '') {
    const weapon = WEAPON_SHAPES[event.weaponType] ? event.weaponType : 'fist';
    const spark = context.visual.svg('g', {className: `combat-effect-spark weapon-${weapon} ${sourceClass(event)} ${className}`}, parent);
    context.visual.svg('circle', {className: 'combat-effect-spark-halo', r: 8.4}, spark);
    context.visual.path({className: 'combat-effect-spark-shape', d: context.assets.weaponShape(weapon) || WEAPON_SHAPES[weapon]}, spark);
    context.visual.svg('circle', {className: 'combat-effect-spark-core', r: weapon === 'fist' ? 1.8 : 1.15}, spark);
    return spark;
  }

  function revealPath(path, start, end) {
    path.setAttribute('pathLength', '1');
    path.setAttribute('stroke-dasharray', `${Math.max(0, end - start)} 2`);
    path.setAttribute('stroke-dashoffset', String(-start));
  }

  function lockPreview(kit, raw, style = 'curve') {
    const event = semanticEvent(kit.context, raw);
    if (!event) return;
    const surface = kit.ensureSurface();
    const group = kit.context.visual.svg('g', {className: `combat-effect-lock ${sourceClass(event)} style-${style}`}, surface);
    const curve = curveGeometry(event.actor, event.target, event, .1);
    const path = kit.context.visual.path({d: curve.d, className: 'combat-effect-lock-path', pathLength: 1}, group);
    const start = kit.context.clock.realNow();
    kit.add({group, expiresAt: start + 560, paint(now) {
      const progress = clamp((now - start) / 560);
      revealPath(path, Math.max(0, progress - .45), Math.min(1, progress * 1.7));
      group.style.opacity = String(progress < .72 ? .72 : (1 - progress) / .28 * .72);
    }});
  }

  function wuxiaBrushDefinition() {
    return {
      id: 'wuxia-brush', order: 1, apiVersion: API_VERSION,
      label: '01 · 武侠笔锋', description: '锋头沿弧线掠过，走过之处留下短暂墨色气劲。',
      preview: '笔锋', capabilities: ['attack', 'lock', 'weapon-shape', 'result-delay'], targetCue: 'custom',
      create(context) {
        const kit = createPluginKit(context, 'effect-wuxia-brush');
        return {
          handle(raw) {
            if (raw.kind === 'lock') return lockPreview(kit, raw, 'brush');
            if (raw.kind !== 'attack') return;
            const event = semanticEvent(context, raw);
            if (!event) return context.result.present(raw, 0);
            const surface = kit.ensureSurface();
            const group = context.visual.svg('g', {className: `combat-effect-entry ${sourceClass(event)}`}, surface);
            const curve = curveGeometry(event.actor, event.target, event, .14);
            const brush = context.visual.path({d: curve.d, className: 'combat-effect-brush'}, group);
            const line = context.visual.path({d: curve.d, className: 'combat-effect-line'}, group);
            const spark = createWeaponSpark(context, group, event);
            const start = context.clock.realNow();
            const travel = 310;
            context.result.present(raw, travel);
            kit.add({group, expiresAt: start + 700, paint(now) {
              const age = now - start;
              const rawProgress = clamp(age / travel);
              const progress = easeOut(rawProgress);
              const erase = age <= travel ? 0 : clamp((age - travel) / 390);
              revealPath(brush, erase, progress);
              revealPath(line, erase, progress);
              const point = pointOnCurve(curve, progress);
              const scale = .95 + Math.sin(Math.PI * rawProgress) * .42;
              spark.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) rotate(${point.angle.toFixed(2)}) scale(${scale.toFixed(3)})`);
              spark.style.opacity = String(age <= travel ? 1 : clamp(1 - (age - travel) / 120));
              group.style.opacity = String(age < 610 ? 1 : clamp((700 - age) / 90));
            }});
          },
          frame: frameState => kit.frame(frameState),
          destroy: () => kit.clear()
        };
      }
    };
  }

  function flyingEdgeDefinition() {
    return {
      id: 'flying-edge', order: 2, apiVersion: API_VERSION,
      label: '02 · 飞锋无痕', description: '只让兵器锋芒飞向目标，不绘制持续轨迹。',
      preview: '飞锋', capabilities: ['attack', 'lock', 'weapon-shape', 'result-delay'], targetCue: 'custom',
      create(context) {
        const kit = createPluginKit(context, 'effect-flying-edge');
        return {
          handle(raw) {
            if (raw.kind === 'lock') return lockPreview(kit, raw, 'glint');
            if (raw.kind !== 'attack') return;
            const event = semanticEvent(context, raw);
            if (!event) return context.result.present(raw, 0);
            const group = context.visual.svg('g', {className: `combat-effect-entry ${sourceClass(event)}`}, kit.ensureSurface());
            const curve = curveGeometry(event.actor, event.target, event, .18);
            const spark = createWeaponSpark(context, group, event, 'edge-only');
            const start = context.clock.realNow();
            const travel = 280;
            context.result.present(raw, travel);
            kit.add({group, expiresAt: start + 390, paint(now) {
              const rawProgress = clamp((now - start) / travel);
              const point = pointOnCurve(curve, easeOut(rawProgress));
              spark.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) rotate(${point.angle.toFixed(2)}) scale(${(1 + Math.sin(Math.PI * rawProgress) * .5).toFixed(3)})`);
              group.style.opacity = String(now - start <= travel ? 1 : clamp((start + 390 - now) / 110));
            }});
          }, frame: frameState => kit.frame(frameState), destroy: () => kit.clear()
        };
      }
    };
  }

  function resonanceDefinition() {
    return {
      id: 'card-resonance', order: 3, apiVersion: API_VERSION,
      label: '03 · 双卡共鸣', description: '攻击者与目标先后泛起同色涟漪，用两端呼应说明目标关系。',
      preview: '共鸣', capabilities: ['attack', 'lock', 'card-effect', 'result-delay'], targetCue: 'custom',
      create(context) {
        const kit = createPluginKit(context, 'effect-card-resonance');
        return {
          handle(raw) {
            if (raw.kind === 'lock') return lockPreview(kit, raw, 'pulse');
            if (raw.kind !== 'attack') return;
            const event = semanticEvent(context, raw);
            if (!event) return context.result.present(raw, 0);
            const group = context.visual.svg('g', {className: `combat-effect-entry ${sourceClass(event)}`}, kit.ensureSurface());
            const curve = curveGeometry(event.actor, event.target, event, .1);
            const whisper = context.visual.path({d: curve.d, className: 'combat-resonance-whisper', pathLength: 1}, group);
            const rings = [event.actor, event.target].map((anchor, index) => context.visual.svg('circle', {
              className: `combat-resonance-ring ring-${index}`, cx: anchor.x, cy: anchor.y, r: 9
            }, group));
            const start = context.clock.realNow();
            context.result.present(raw, 180);
            kit.add({group, expiresAt: start + 560, paint(now) {
              const progress = clamp((now - start) / 560);
              const link = clamp(progress * 2.6);
              revealPath(whisper, Math.max(0, link - .28), link);
              rings.forEach((ring, index) => {
                const local = clamp((progress - index * .18) / .55);
                ring.setAttribute('r', String(9 + local * 30));
                ring.style.opacity = String((1 - local) * .85);
              });
              group.style.opacity = String(progress < .82 ? 1 : (1 - progress) / .18);
            }});
          }, frame: frameState => kit.frame(frameState), destroy: () => kit.clear()
        };
      }
    };
  }

  function afterimageDefinition() {
    return {
      id: 'afterimage-dash', order: 4, apiVersion: API_VERSION,
      label: '04 · 残影突进', description: '近战以清晰主体身影掠至目标前出手，远程由高亮兵器本体带出分层锋影。',
      preview: '残影', capabilities: ['attack', 'lock', 'character-dash', 'weapon-shape', 'impact', 'result-delay'], targetCue: 'custom',
      create(context) {
        const kit = createPluginKit(context, 'effect-afterimage-dash');

        function createBody(parent, className) {
          const body = context.visual.svg('g', {className}, parent);
          context.visual.svg('ellipse', {cx: 0, cy: 13, rx: 9, ry: 2.2, className: 'afterimage-floor-shadow'}, body);
          context.visual.path({d: 'M -3 -3 Q -9 0 -11 9 L -4 7 L -8 17 L -1 13 L 0 8 L 2 13 L 8 17 L 5 8 L 12 6 Q 8 -1 3 -3 Z', className: 'afterimage-cloak'}, body);
          context.visual.svg('circle', {cx: 0, cy: -7, r: 3.4, className: 'afterimage-head'}, body);
          context.visual.path({d: 'M -1 -2 L -8 7 M 1 -2 L 11 4 M 0 7 L -5 15 M 1 7 L 7 15', className: 'afterimage-limbs'}, body);
          context.visual.path({d: 'M 8 4 L 24 -7', className: 'afterimage-held-weapon'}, body);
          return body;
        }

        return {
          handle(raw) {
            if (raw.kind === 'lock') return lockPreview(kit, raw, 'dash');
            if (raw.kind !== 'attack') return;
            const event = semanticEvent(context, raw);
            if (!event) return context.result.present(raw, 0);
            const group = context.visual.svg('g', {className: `combat-effect-entry ${sourceClass(event)} afterimage-scene`}, kit.ensureSurface());
            const curve = curveGeometry(event.actor, event.target, event, .095);
            const melee = Number(raw.range || 0) <= 2;
            const facing = event.target.x < event.actor.x ? -1 : 1;
            const ghosts = Array.from({length: 4}, (_, index) => melee
              ? createBody(group, `afterimage-echo body echo-${index}`)
              : createWeaponSpark(context, group, event, `afterimage-echo weapon echo-${index}`));
            const lead = melee
              ? createBody(group, 'afterimage-lead body')
              : createWeaponSpark(context, group, event, 'afterimage-lead weapon');
            const impact = context.visual.svg('g', {
              className: `afterimage-impact ${raw.hit && !raw.hit.success ? 'dodge' : raw.crit?.success ? 'crit' : 'hit'}`,
              transform: `translate(${event.target.x} ${event.target.y})`
            }, group);
            const impactRing = context.visual.svg('circle', {cx: 0, cy: 0, r: 8, className: 'afterimage-impact-ring'}, impact);
            const impactSlash = context.visual.path({
              d: raw.weaponType === 'fist' ? 'M -15 0 Q 0 -13 15 0 Q 0 13 -15 0' : 'M -24 14 Q 0 -22 26 -10',
              className: 'afterimage-impact-slash', pathLength: 1
            }, impact);
            const motes = Array.from({length: 5}, (_, index) => {
              const angle = event.random() * Math.PI * 2;
              return context.visual.path({
                d: `M ${Math.cos(angle) * 8} ${Math.sin(angle) * 8} L ${Math.cos(angle) * (18 + index * 2)} ${Math.sin(angle) * (18 + index * 2)}`,
                className: 'afterimage-impact-mote'
              }, impact);
            });
            const start = context.clock.realNow();
            const anticipate = melee ? 72 : 45;
            const travel = melee ? 205 : 245;
            const hitAt = anticipate + travel;
            const finishAt = hitAt + 260;
            context.card.flash(raw.actorId, 'client-afterimage-launch', anticipate + 150);
            context.motion.timeout(() => context.card.flash(raw.targetId, raw.hit && !raw.hit.success ? 'client-afterimage-dodge' : 'client-afterimage-hit', 250), hitAt - 12);
            context.result.present(raw, hitAt);
            kit.add({group, expiresAt: start + finishAt, paint(now) {
              const age = now - start;
              const dashProgress = easeOut(clamp((age - anticipate) / travel));
              const leadProgress = dashProgress * (melee ? .82 : .96);
              const leadPoint = pointOnCurve(curve, leadProgress);
              if (melee) {
                const crouch = age < anticipate ? .82 + age / anticipate * .18 : 1;
                lead.setAttribute('transform', `translate(${leadPoint.x.toFixed(2)} ${leadPoint.y.toFixed(2)}) scale(${(facing * (1.34 + dashProgress * .16)).toFixed(3)} ${(crouch * 1.34).toFixed(3)})`);
              } else {
                lead.setAttribute('transform', `translate(${leadPoint.x.toFixed(2)} ${leadPoint.y.toFixed(2)}) rotate(${leadPoint.angle.toFixed(2)}) scale(${(1.7 + Math.sin(Math.PI * dashProgress) * .55).toFixed(3)})`);
              }
              ghosts.forEach((ghost, index) => {
                const local = clamp(dashProgress - (index + 1) * (melee ? .115 : .09)) * (melee ? .82 : .96);
                const point = pointOnCurve(curve, local);
                const scale = melee ? 1.24 - index * .08 : 1.42 - index * .1;
                ghost.setAttribute('transform', melee
                  ? `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) scale(${(facing * scale).toFixed(3)} ${scale.toFixed(3)})`
                  : `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) rotate(${point.angle.toFixed(2)}) scale(${scale.toFixed(3)})`);
                ghost.style.opacity = String(age < anticipate ? 0 : clamp((dashProgress - local / (melee ? .82 : .96)) * 4.8) * (.5 - index * .085));
              });
              const impactProgress = clamp((age - hitAt + 18) / 210);
              impactRing.setAttribute('r', String(8 + impactProgress * 28));
              impactRing.style.opacity = String((1 - impactProgress) * .9);
              impactSlash.style.strokeDashoffset = String(1 - clamp(impactProgress * 3));
              impactSlash.style.opacity = String(impactProgress < .72 ? 1 : (1 - impactProgress) / .28);
              impact.setAttribute('transform', `translate(${event.target.x} ${event.target.y}) rotate(${raw.hand === 'off' ? 24 : -18}) scale(${(.72 + clamp(impactProgress * 2) * .5).toFixed(3)})`);
              motes.forEach((mote, index) => mote.style.opacity = String(clamp((1 - impactProgress) * 1.2 - index * .06)));
              lead.style.opacity = String(age < hitAt + 45 ? 1 : clamp((finishAt - age) / 215));
              group.style.opacity = String(age < finishAt - 90 ? 1 : clamp((finishAt - age) / 90));
            }});
          }, frame: frameState => kit.frame(frameState), destroy: () => kit.clear()
        };
      }
    };
  }

  function qiChannelDefinition() {
    return {
      id: 'qi-channel', order: 5, apiVersion: API_VERSION,
      label: '05 · 气流通道', description: '宽阔半透明气流沿弧线涌向目标，适合表现内功与范围压迫。',
      preview: '气流', capabilities: ['attack', 'lock', 'result-delay'], targetCue: 'custom',
      create(context) {
        const kit = createPluginKit(context, 'effect-qi-channel');
        return {
          handle(raw) {
            if (raw.kind === 'lock') return lockPreview(kit, raw, 'channel');
            if (raw.kind !== 'attack') return;
            const event = semanticEvent(context, raw);
            if (!event) return context.result.present(raw, 0);
            const group = context.visual.svg('g', {className: `combat-effect-entry ${sourceClass(event)}`}, kit.ensureSurface());
            const curve = curveGeometry(event.actor, event.target, event, .2);
            const outer = context.visual.path({d: curve.d, className: 'combat-qi-channel-outer', pathLength: 1}, group);
            const inner = context.visual.path({d: curve.d, className: 'combat-qi-channel-inner', pathLength: 1}, group);
            const start = context.clock.realNow();
            const travel = 340;
            context.result.present(raw, travel);
            kit.add({group, expiresAt: start + 760, paint(now) {
              const age = now - start;
              const progress = easeOut(clamp(age / travel));
              const retreat = age < 420 ? 0 : clamp((age - 420) / 340);
              revealPath(outer, retreat, progress);
              revealPath(inner, retreat, progress);
              outer.style.strokeWidth = String(10 + Math.sin(Math.PI * clamp(age / travel)) * 8);
              group.style.opacity = String(age < 620 ? 1 : clamp((760 - age) / 140));
            }});
          }, frame: frameState => kit.frame(frameState), destroy: () => kit.clear()
        };
      }
    };
  }

  function impactMarkDefinition() {
    return {
      id: 'impact-mark', order: 6, apiVersion: API_VERSION,
      label: '06 · 落点剑痕', description: '取消飞行过程，在出手者旁亮起印记，并在目标处直接落下剑痕。',
      preview: '剑痕', capabilities: ['attack', 'lock', 'result-delay'], targetCue: 'custom',
      create(context) {
        const kit = createPluginKit(context, 'effect-impact-mark');
        return {
          handle(raw) {
            if (raw.kind === 'lock') return lockPreview(kit, raw, 'mark');
            if (raw.kind !== 'attack') return;
            const event = semanticEvent(context, raw);
            if (!event) return context.result.present(raw, 0);
            const group = context.visual.svg('g', {className: `combat-effect-entry ${sourceClass(event)}`}, kit.ensureSurface());
            const sourceRing = context.visual.svg('circle', {
              className: 'combat-impact-source-seal', cx: event.actor.x, cy: event.actor.y, r: 10
            }, group);
            const targetGroup = context.visual.svg('g', {
              className: 'combat-impact-target-mark', transform: `translate(${event.target.x} ${event.target.y}) rotate(${raw.hand === 'off' ? 28 : -22})`
            }, group);
            context.visual.path({d: 'M -13 -9 L 12 10 M -6 -15 L 7 14', className: 'combat-impact-slash'}, targetGroup);
            context.visual.svg('circle', {cx: 0, cy: 0, r: 6, className: 'combat-impact-dot'}, targetGroup);
            const start = context.clock.realNow();
            context.result.present(raw, 90);
            kit.add({group, expiresAt: start + 520, paint(now) {
              const progress = clamp((now - start) / 520);
              const pop = clamp(progress / .24);
              sourceRing.setAttribute('r', String(10 + pop * 20));
              sourceRing.style.opacity = String((1 - pop) * .8);
              targetGroup.setAttribute('transform', `translate(${event.target.x} ${event.target.y}) rotate(${raw.hand === 'off' ? 28 : -22}) scale(${(.55 + pop * .55).toFixed(3)})`);
              group.style.opacity = String(progress < .68 ? 1 : (1 - progress) / .32);
            }});
          }, frame: frameState => kit.frame(frameState), destroy: () => kit.clear()
        };
      }
    };
  }

  [
    wuxiaBrushDefinition(), flyingEdgeDefinition(), resonanceDefinition(),
    afterimageDefinition(), qiChannelDefinition(), impactMarkDefinition()
  ].forEach(Effects.registerCombatEffect);
})(window);

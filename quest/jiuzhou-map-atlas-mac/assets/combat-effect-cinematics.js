(function (global) {
  'use strict';

  const Effects = global.MudCombatEffects;
  if (!Effects) return;
  const API_VERSION = Effects.API_VERSION;
  const WEAPON_PATHS = {
    fist: 'M -13 0 C -8 -10 8 -10 13 0 C 8 10 -8 10 -13 0 Z',
    blade: 'M -24 10 Q 0 -22 25 -7 Q 3 -2 -24 10',
    sword: 'M -25 12 L 24 -12 M -17 16 L 18 -15',
    staff: 'M -26 5 L 27 -5 M -22 11 L 23 2',
    spear: 'M -27 6 L 16 -3 L 15 -8 L 28 -6 L 18 2 L 16 -3',
    whip: 'M -28 10 C -15 -22 2 22 28 -10',
    dart: 'M -22 0 L -6 -4 L 0 -18 L 6 -4 L 22 0 L 6 4 L 0 18 L -6 4 Z'
  };

  function clamp(value, minimum = 0, maximum = 1) {
    return Math.min(maximum, Math.max(minimum, Number(value) || 0));
  }

  function sourceClass(event) {
    return ['self', 'ally', 'enemy'].includes(event.sourceStyle) ? event.sourceStyle : 'ally';
  }

  function semantic(context, raw) {
    const actor = context.scene.getAnchor(raw.actorId);
    const target = context.scene.getAnchor(raw.targetId);
    if (!actor || !target) return null;
    return {...raw, actor, target, random: context.random.fromEvent(raw.id || `${raw.actorId}|${raw.targetId}`)};
  }

  function createKit(context, className, type = 'svg') {
    let surface = null;
    const entries = new Set();
    function ensureSurface() {
      if (surface?.isConnected) return surface;
      surface = context.scene.createSurface({
        id: `${className}-${type}`, type,
        className: `combat-effect-surface ${className}`, zIndex: 3
      });
      return surface;
    }
    function add(entry) { entries.add(entry); return entry; }
    function remove(entry) { entry.node?.remove(); entries.delete(entry); }
    function frame(frameState) {
      [...entries].forEach(entry => {
        if (!entry.node?.isConnected || frameState.realNow >= entry.expiresAt) return remove(entry);
        entry.paint?.(frameState.realNow, entry);
      });
    }
    function clear() {
      [...entries].forEach(remove);
      surface?.replaceChildren();
    }
    return {context, ensureSurface, add, frame, clear};
  }

  function svgGroup(context, parent, event, extra = '') {
    return context.visual.svg('g', {className: `combat-effect-entry ${sourceClass(event)} ${extra}`}, parent);
  }

  function pulseLock(kit, raw, style) {
    const event = semantic(kit.context, raw);
    if (!event) return;
    const group = svgGroup(kit.context, kit.ensureSurface(), event, `cinematic-lock ${style}`);
    const ring = kit.context.visual.svg('circle', {
      cx: event.target.x, cy: event.target.y, r: 8, className: 'cinematic-lock-ring'
    }, group);
    const tick = kit.context.visual.path({
      d: `M ${event.target.x - 11} ${event.target.y} L ${event.target.x - 4} ${event.target.y} M ${event.target.x + 4} ${event.target.y} L ${event.target.x + 11} ${event.target.y}`,
      className: 'cinematic-lock-tick'
    }, group);
    const start = kit.context.clock.realNow();
    kit.add({node: group, expiresAt: start + 520, paint(now) {
      const p = clamp((now - start) / 520);
      ring.setAttribute('r', String(8 + p * 22));
      tick.style.opacity = String(1 - p);
      group.style.opacity = String(p < .62 ? .9 : (1 - p) / .38);
    }});
  }

  function silhouette(context, parent, event, role) {
    const group = context.visual.svg('g', {className: `theater-silhouette ${role}`}, parent);
    context.visual.svg('ellipse', {cx: 0, cy: 15, rx: 9, ry: 2.6, className: 'theater-shadow'}, group);
    context.visual.svg('circle', {cx: 0, cy: -9, r: 4, className: 'theater-head'}, group);
    context.visual.path({d: 'M 0 -5 C -7 0 -6 10 -3 15 M 0 -5 C 7 0 6 10 3 15 M -4 1 L -12 8 M 4 1 L 12 7', className: 'theater-body'}, group);
    const weapon = WEAPON_PATHS[event.weaponType] || WEAPON_PATHS.fist;
    context.visual.path({d: weapon, className: `theater-weapon weapon-${event.weaponType || 'fist'}`, transform: 'translate(10 4) scale(.48)'}, group);
    return group;
  }

  function theaterDefinition() {
    return {
      id: 'wuxia-theater', order: 7, apiVersion: API_VERSION,
      label: '07 · 武侠小剧场', preview: '小剧场', targetCue: 'local-stage',
      description: '以人物剪影、身法和受击后仰演出一次完整交锋，不画连线。',
      capabilities: ['attack', 'lock', 'character-performance', 'weapon-pose', 'result-delay'],
      create(context) {
        const kit = createKit(context, 'effect-wuxia-theater');
        return {handle(raw) {
          if (raw.kind === 'lock') return pulseLock(kit, raw, 'theater-lock');
          if (raw.kind !== 'attack') return;
          const event = semantic(context, raw);
          if (!event) return context.result.present(raw, 0);
          const group = svgGroup(context, kit.ensureSurface(), event, 'theater-scene');
          const attacker = silhouette(context, group, event, 'attacker');
          const defender = silhouette(context, group, event, 'defender');
          const slash = context.visual.path({d: WEAPON_PATHS[event.weaponType] || WEAPON_PATHS.sword, className: 'theater-contact'}, group);
          const start = context.clock.realNow();
          const dx = event.target.x - event.actor.x;
          const dy = event.target.y - event.actor.y;
          const distance = Math.max(1, Math.hypot(dx, dy));
          const stop = Math.max(24, event.target.radius || 18);
          const ratio = clamp((distance - stop) / distance, .35, .78);
          context.result.present(raw, 245);
          kit.add({node: group, expiresAt: start + 540, paint(now) {
            const p = clamp((now - start) / 300);
            const lunge = p < .78 ? 1 - Math.pow(1 - p / .78, 3) : 1 - (p - .78) * .24;
            const ax = event.actor.x + dx * ratio * lunge;
            const ay = event.actor.y + dy * ratio * lunge;
            const facing = dx < 0 ? -1 : 1;
            attacker.setAttribute('transform', `translate(${ax} ${ay}) scale(${facing} 1)`);
            const recoil = p < .8 ? 0 : Math.sin((p - .8) / .2 * Math.PI) * 8;
            defender.setAttribute('transform', `translate(${event.target.x + dx / distance * recoil} ${event.target.y + dy / distance * recoil}) scale(${-facing} 1)`);
            slash.setAttribute('transform', `translate(${event.target.x} ${event.target.y}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI}) scale(${.45 + clamp((p - .62) / .18) * .7})`);
            slash.style.opacity = String(p > .58 ? clamp((1 - p) / .42) : 0);
            group.style.opacity = String(now < start + 430 ? 1 : clamp((start + 540 - now) / 110));
          }});
        }, frame: state => kit.frame(state), destroy: () => kit.clear()};
      }
    };
  }

  function inkDefinition() {
    return {
      id: 'ink-martial', order: 8, apiVersion: API_VERSION,
      label: '08 · 水墨武学意象', preview: '水墨', targetCue: 'impact-symbol',
      description: '不表现飞行过程，直接在命中点绽放刀月、剑痕、棍浪或拳印。',
      capabilities: ['attack', 'lock', 'weapon-symbol', 'ink', 'result-delay'],
      create(context) {
        const kit = createKit(context, 'effect-ink-martial');
        return {handle(raw) {
          if (raw.kind === 'lock') return pulseLock(kit, raw, 'ink-lock');
          if (raw.kind !== 'attack') return;
          const event = semantic(context, raw);
          if (!event) return context.result.present(raw, 0);
          const group = svgGroup(context, kit.ensureSurface(), event, `ink-impact weapon-${raw.weaponType || 'fist'}`);
          const mark = context.visual.path({d: WEAPON_PATHS[raw.weaponType] || WEAPON_PATHS.fist, className: 'ink-weapon-mark'}, group);
          const wash = context.visual.svg('circle', {cx: 0, cy: 0, r: 12, className: 'ink-wash'}, group);
          const flecks = Array.from({length: 7}, (_, index) => {
            const angle = event.random() * Math.PI * 2;
            const radius = 15 + event.random() * 23;
            return context.visual.svg('circle', {cx: Math.cos(angle) * radius, cy: Math.sin(angle) * radius, r: 1 + event.random() * 2.8, className: `ink-fleck fleck-${index}`}, group);
          });
          const start = context.clock.realNow();
          context.result.present(raw, 105);
          kit.add({node: group, expiresAt: start + 620, paint(now) {
            const p = clamp((now - start) / 620);
            const pop = 1 - Math.pow(1 - clamp(p / .22), 3);
            group.setAttribute('transform', `translate(${event.target.x} ${event.target.y}) rotate(${raw.hand === 'off' ? 23 : -17})`);
            mark.setAttribute('transform', `scale(${.45 + pop * .9})`);
            wash.setAttribute('r', String(10 + pop * 32));
            flecks.forEach((fleck, index) => fleck.style.opacity = String(clamp(pop * 2 - index * .04)));
            group.style.opacity = String(p < .62 ? 1 : (1 - p) / .38);
          }});
        }, frame: state => kit.frame(state), destroy: () => kit.clear()};
      }
    };
  }

  function rhythmDefinition() {
    return {
      id: 'impact-rhythm', order: 9, apiVersion: API_VERSION,
      label: '09 · 极简打击节奏', preview: '打击感', targetCue: 'card-response',
      description: '没有飞行物和连线：只用攻击卡压缩、目标侧滑或受击、短促放射线表达手感。',
      capabilities: ['attack', 'lock', 'card-response', 'dodge-readable', 'result-delay'],
      create(context) {
        const kit = createKit(context, 'effect-impact-rhythm');
        return {handle(raw) {
          if (raw.kind === 'lock') {
            context.card.flash(raw.targetId, 'client-lock-focus', 320);
            return;
          }
          if (raw.kind !== 'attack') return;
          const event = semantic(context, raw);
          if (!event) return context.result.present(raw, 0);
          const dodge = raw.hit && !raw.hit.success;
          context.card.flash(raw.actorId, 'client-rhythm-source', 190);
          context.card.flash(raw.targetId, dodge ? 'client-rhythm-dodge' : raw.crit?.success ? 'client-rhythm-crit' : 'client-rhythm-hit', raw.crit?.success ? 290 : 210);
          const group = svgGroup(context, kit.ensureSurface(), event, `rhythm-burst ${dodge ? 'dodge' : raw.crit?.success ? 'crit' : 'hit'}`);
          const rays = Array.from({length: raw.crit?.success ? 10 : 6}, (_, index) => {
            const angle = Math.PI * 2 * index / (raw.crit?.success ? 10 : 6) + event.random() * .18;
            return context.visual.path({d: `M ${event.target.x + Math.cos(angle) * 6} ${event.target.y + Math.sin(angle) * 6} L ${event.target.x + Math.cos(angle) * 24} ${event.target.y + Math.sin(angle) * 24}`, className: 'rhythm-ray'}, group);
          });
          const start = context.clock.realNow();
          context.result.present(raw, dodge ? 80 : raw.crit?.success ? 125 : 70);
          kit.add({node: group, expiresAt: start + 320, paint(now) {
            const p = clamp((now - start) / 320);
            rays.forEach(ray => ray.style.opacity = String((1 - p) * .9));
            group.setAttribute('transform', `translate(${event.target.x * (1 - (1 + p * .08))} ${event.target.y * (1 - (1 + p * .08))}) scale(${1 + p * .08})`);
          }});
        }, frame: state => kit.frame(state), destroy: () => kit.clear()};
      }
    };
  }

  function storyboardDefinition() {
    return {
      id: 'skill-storyboard', order: 10, apiVersion: API_VERSION,
      label: '10 · 武学招式分镜', preview: '招式', targetCue: 'title-card',
      description: '以短暂的书法招式题字、双人聚焦和目标落痕构成一格武侠分镜。',
      capabilities: ['attack', 'lock', 'action-name', 'title-card', 'result-delay'],
      create(context) {
        const svgKit = createKit(context, 'effect-skill-storyboard');
        const domKit = createKit(context, 'effect-skill-storyboard-banner', 'dom');
        let lastBanner = -Infinity;
        return {handle(raw) {
          if (raw.kind === 'lock') return pulseLock(svgKit, raw, 'story-lock');
          if (raw.kind !== 'attack') return;
          const event = semantic(context, raw);
          if (!event) return context.result.present(raw, 0);
          const now = context.clock.realNow();
          const showBanner = raw.actionId || raw.crit?.success || now - lastBanner > 720;
          if (showBanner) {
            lastBanner = now;
            const banner = context.visual.dom('div', {className: `skill-story-banner ${sourceClass(event)}`}, domKit.ensureSurface());
            context.visual.dom('span', {className: 'skill-story-kicker', textContent: raw.crit?.success ? '会心一击' : (raw.weaponName || '武学招式')}, banner);
            context.visual.dom('strong', {textContent: raw.actionName || raw.weaponName || '出手'}, banner);
            context.visual.dom('small', {textContent: `${raw.actorName || '攻击者'}  ·  ${raw.targetName || '目标'}`}, banner);
            domKit.add({node: banner, expiresAt: now + 620});
          }
          context.card.flash(raw.actorId, 'client-story-source', 320);
          context.card.flash(raw.targetId, 'client-story-target', 360);
          const group = svgGroup(context, svgKit.ensureSurface(), event, 'story-impact');
          const seal = context.visual.svg('circle', {cx: event.target.x, cy: event.target.y, r: 12, className: 'story-seal'}, group);
          const slash = context.visual.path({d: `M ${event.target.x - 28} ${event.target.y + 18} Q ${event.target.x} ${event.target.y - 24} ${event.target.x + 29} ${event.target.y - 16}`, className: 'story-slash', pathLength: 1}, group);
          context.result.present(raw, showBanner ? 170 : 90);
          svgKit.add({node: group, expiresAt: now + 520, paint(time) {
            const p = clamp((time - now) / 520);
            seal.setAttribute('r', String(12 + clamp(p / .3) * 26));
            slash.style.strokeDashoffset = String(1 - clamp(p / .28));
            group.style.opacity = String(p < .68 ? 1 : (1 - p) / .32);
          }});
        }, frame(state) { svgKit.frame(state); domKit.frame(state); }, destroy() { svgKit.clear(); domKit.clear(); }};
      }
    };
  }

  [
    theaterDefinition(), inkDefinition(), rhythmDefinition(), storyboardDefinition()
  ].forEach(Effects.registerCombatEffect);
})(window);

(function (global) {
  'use strict';

  const API_VERSION = '1.0';
  const FALLBACK_ID = 'martial-custom';
  const registry = new Map();
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function assert(condition, message) {
    if (!condition) throw new Error(`[武学演出] ${message}`);
  }

  function registerPerformance(definition) {
    assert(definition && typeof definition === 'object', '演出定义必须是对象');
    assert(/^[a-z][a-z0-9-]*$/.test(definition.id || ''), '演出 id 不合法');
    assert(definition.apiVersion === API_VERSION, `${definition.id} 的 API 版本不兼容`);
    assert(typeof definition.play === 'function', `${definition.id} 缺少 play(context, execution)`);
    assert(!registry.has(definition.id), `${definition.id} 已注册`);
    registry.set(definition.id, Object.freeze({...definition}));
    return definition.id;
  }

  function listPerformances() {
    return [...registry.values()].map(item => Object.freeze({
      id: item.id,
      label: item.label,
      motif: item.motif,
      duration: item.duration,
      apiVersion: item.apiVersion
    }));
  }

  function getPerformance(id) {
    return registry.get(id) || null;
  }

  function finite(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(finite(value, min), min), max);
  }

  function safeId(value) {
    return String(value || 'execution').replace(/[^a-z0-9_-]+/gi, '-').slice(0, 96);
  }

  function hashText(value) {
    let hash = 2166136261;
    for (const character of String(value || '')) {
      hash ^= character.codePointAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function createScope(initialSpeed = 1) {
    const cleanups = [];
    const animations = new Set();
    const timers = new Set();
    let disposed = false;
    let paused = false;
    let speed = initialSpeed;
    const now = () => global.performance?.now?.() ?? Date.now();

    function track(resource, cleanup) {
      if (!resource) return resource;
      const dispose = cleanup
        || (typeof resource.cancel === 'function' ? () => resource.cancel()
          : typeof resource.destroy === 'function' ? () => resource.destroy()
            : typeof resource.remove === 'function' ? () => resource.remove() : null);
      if (dispose) cleanups.push(dispose);
      return resource;
    }

    function fireTimer(record) {
      if (disposed || record.cancelled) return;
      record.handle = 0;
      timers.delete(record);
      const index = cleanups.indexOf(record.cancel);
      if (index >= 0) cleanups.splice(index, 1);
      record.callback();
    }

    function armTimer(record) {
      if (disposed || paused || record.cancelled || record.handle) return;
      record.startedAt = now();
      record.handle = global.setTimeout(() => fireTimer(record), record.remaining / speed);
    }

    function timeout(callback, delay = 0) {
      if (disposed) return 0;
      const record = {
        handle: 0,
        remaining: Math.max(0, finite(delay)),
        startedAt: 0,
        cancelled: false,
        callback,
        cancel: null
      };
      const cancel = () => {
        record.cancelled = true;
        if (record.handle) global.clearTimeout(record.handle);
        record.handle = 0;
        timers.delete(record);
      };
      record.cancel = cancel;
      timers.add(record);
      cleanups.push(cancel);
      armTimer(record);
      return record;
    }

    function animate(target, keyframes, timing = {}) {
      if (!target?.animate || disposed) return null;
      const animation = target.animate(keyframes, {...timing, fill: timing.fill || 'both'});
      animations.add(animation);
      try { animation.playbackRate = speed; } catch (_) {}
      const cancel = () => {
        animations.delete(animation);
        try { animation.cancel(); } catch (_) {}
      };
      cleanups.push(cancel);
      return animation;
    }

    function pause() {
      if (paused || disposed) return;
      paused = true;
      const pausedAt = global.performance?.now?.() ?? Date.now();
      timers.forEach(record => {
        if (!record.handle) return;
        global.clearTimeout(record.handle);
        record.handle = 0;
        record.remaining = Math.max(0, record.remaining - (pausedAt - record.startedAt) * speed);
      });
      animations.forEach(animation => {
        try { animation.pause(); } catch (_) {}
      });
    }

    function resume() {
      if (!paused || disposed) return;
      paused = false;
      timers.forEach(armTimer);
      animations.forEach(animation => {
        try { animation.play(); } catch (_) {}
      });
    }

    function setSpeed(value) {
      const next = Number(value);
      if (!Number.isFinite(next) || next <= 0 || disposed) return;
      const changedAt = now();
      timers.forEach(record => {
        if (!record.handle) return;
        global.clearTimeout(record.handle);
        record.handle = 0;
        record.remaining = Math.max(0, record.remaining - (changedAt - record.startedAt) * speed);
      });
      speed = next;
      if (!paused) timers.forEach(armTimer);
      animations.forEach(animation => {
        try { animation.playbackRate = speed; } catch (_) {}
      });
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      animations.clear();
      cleanups.splice(0).reverse().forEach(cleanup => {
        try { cleanup(); } catch (_) {}
      });
    }

    return {track, timeout, animate, pause, resume, setSpeed, dispose, get disposed() { return disposed; }};
  }

  function createRuntime(adapter, options = {}) {
    assert(adapter && typeof adapter === 'object', 'createRuntime 需要宿主适配器');
    assert(typeof adapter.presentResult === 'function', '宿主必须提供 presentResult');
    const active = new Map();
    const maxActive = Math.max(1, Math.round(finite(options.maxActive, 12)));
    let paused = false;
    let speed = 1;

    function createContext(scope, execution, definition, scheduled, presented) {
      const surfaces = new Map();

      function surface(type = 'svg', suffix = 'action', zIndex = 3.4) {
        const key = `${type}:${suffix}`;
        if (surfaces.has(key)) return surfaces.get(key);
        const node = adapter.createSurface?.({
          id: `martial-${safeId(execution.executionId)}-${safeId(suffix)}`,
          owner: 'martial', type, zIndex,
          className: `combat-effect-surface combat-martial-surface combat-martial-${type}-surface`
        });
        if (node) {
          surfaces.set(key, node);
          scope.track(node, () => node.remove?.());
        }
        return node;
      }

      function node(namespace, tag, attributes = {}, parent = null) {
        const item = namespace ? global.document.createElementNS(namespace, tag) : global.document.createElement(tag);
        Object.entries(attributes).forEach(([key, value]) => {
          if (value === undefined || value === null) return;
          if (key === 'className') item.setAttribute('class', String(value));
          else if (key === 'textContent') item.textContent = String(value);
          else if (key === 'style' && typeof value === 'object') Object.assign(item.style, value);
          else item.setAttribute(key, String(value));
        });
        if (parent) parent.append(item);
        else scope.track(item);
        return item;
      }

      function present(outcome, delay = 0) {
        if (!outcome || scheduled.has(outcome.id)) return false;
        scheduled.add(outcome.id);
        if (execution.preview || outcome.preview || outcome.requiresResult === false) return true;
        scope.timeout(() => {
          if (presented.has(outcome.id)) return;
          presented.add(outcome.id);
          adapter.presentResult(outcome);
        }, delay);
        return true;
      }

      return Object.freeze({
        execution,
        definition,
        scene: Object.freeze({
          anchor: unitId => adapter.getAnchor?.(unitId) || null,
          bounds: unitId => adapter.getCardBounds?.(unitId) || null,
          viewport: () => adapter.getViewport?.() || null,
          zoom: () => adapter.getZoom?.() || 1,
          surface
        }),
        visual: Object.freeze({
          svg: (tag, attributes, parent) => node(SVG_NS, tag, attributes, parent),
          dom: (tag, attributes, parent) => node('', tag, attributes, parent),
          path: (attributes, parent) => node(SVG_NS, 'path', attributes, parent),
          circle: (attributes, parent) => node(SVG_NS, 'circle', attributes, parent),
          line: (attributes, parent) => node(SVG_NS, 'line', attributes, parent),
          polygon: (attributes, parent) => node(SVG_NS, 'polygon', attributes, parent),
          text: (attributes, parent) => node(SVG_NS, 'text', attributes, parent)
        }),
        motion: Object.freeze({
          animate: (target, keyframes, timing) => scope.animate(target, keyframes, timing),
          timeout: (callback, delay) => scope.timeout(callback, delay)
        }),
        card: Object.freeze({
          flash: (unitId, className, duration) => scope.track(adapter.cardEffect?.('flash', unitId, {className, duration, scope})),
          shake: (unitId, className, duration) => scope.track(adapter.cardEffect?.('shake', unitId, {className, duration, scope}))
        }),
        result: Object.freeze({present}),
        random: Object.freeze({hash: hashText})
      });
    }

    function finishInstance(instance, presentFallback = true) {
      if (!instance || instance.finished) return;
      instance.finished = true;
      if (presentFallback) {
        instance.execution.outcomes.forEach(outcome => {
          if (!instance.presented.has(outcome.id) && !instance.execution.preview && outcome.requiresResult !== false) {
            instance.presented.add(outcome.id);
            adapter.presentResult(outcome);
          }
        });
      }
      instance.scope.dispose();
      active.delete(instance.execution.executionId);
    }

    function cancel(executionId, presentFallback = false) {
      const instance = active.get(executionId);
      if (instance) finishInstance(instance, presentFallback);
    }

    function dispatch(execution) {
      if (!execution) return '';
      const executionId = String(execution.executionId || `martial-${Date.now()}-${Math.random()}`);
      cancel(executionId, false);
      while (active.size >= maxActive) finishInstance(active.values().next().value, true);
      const definition = registry.get(execution.presentationId) || registry.get(FALLBACK_ID);
      const normalized = {
        ...execution,
        executionId,
        outcomes: Array.isArray(execution.outcomes) ? execution.outcomes : []
      };
      const scope = createScope(speed);
      const instance = {execution: normalized, definition, scope, scheduled: new Set(), presented: new Set(), finished: false};
      active.set(executionId, instance);
      const context = createContext(scope, normalized, definition, instance.scheduled, instance.presented);
      try {
        const response = normalized.phase === 'cast'
          ? (definition.telegraph?.(context, normalized) || playTelegraph(context, normalized, definition))
          : definition.play(context, normalized);
        if (response?.catch) response.catch(error => {
          adapter.reportError?.(error, {phase: 'martial-play', presentationId: definition.id});
          finishInstance(instance, true);
        });
      } catch (error) {
        adapter.reportError?.(error, {phase: 'martial-play', presentationId: definition.id});
        finishInstance(instance, true);
        return executionId;
      }
      if (normalized.phase !== 'cast') {
        normalized.outcomes.forEach((outcome, index) => {
          if (!instance.scheduled.has(outcome.id)) context.result.present(outcome, finite(definition.impactDelay, 260) + index * 45);
        });
      }
      const titleDuration = normalized.phase === 'cast' ? 0 : finite(definition.titleDuration, 0);
      const lifetime = normalized.phase === 'cast'
        ? Math.max(240, finite(normalized.castTime) * 1000 + 180)
        : Math.max(500, finite(definition.duration, 900) + 260, titleDuration + 120);
      scope.timeout(() => finishInstance(instance, true), lifetime);
      if (paused) scope.pause();
      return executionId;
    }

    function reset() {
      [...active.values()].forEach(instance => finishInstance(instance, false));
      adapter.clearEffectSurfaces?.('martial');
    }

    function pause() {
      paused = true;
      active.forEach(instance => instance.scope.pause());
    }

    function resume() {
      paused = false;
      active.forEach(instance => instance.scope.resume());
    }

    function setSpeed(value) {
      const next = Number(value);
      if (!Number.isFinite(next) || next <= 0) return speed;
      speed = next;
      active.forEach(instance => instance.scope.setSpeed(speed));
      return speed;
    }

    function resize() {
      adapter.syncSurfaceGeometry?.('martial');
    }

    function destroy() {
      reset();
    }

    return Object.freeze({dispatch, cancel, reset, pause, resume, setSpeed, resize, destroy,
      get activeCount() { return active.size; }});
  }

  function quadratic(source, target, bend = 0) {
    const dx = target.x - source.x;
    const dy = target.y - source.y;
    const length = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / length;
    const ny = dx / length;
    const cx = (source.x + target.x) / 2 + nx * bend;
    const cy = (source.y + target.y) / 2 + ny * bend;
    return {
      d: `M ${source.x} ${source.y} Q ${cx} ${cy} ${target.x} ${target.y}`,
      point(t) {
        const one = 1 - t;
        return {
          x: one * one * source.x + 2 * one * t * cx + t * t * target.x,
          y: one * one * source.y + 2 * one * t * cy + t * t * target.y
        };
      }
    };
  }

  function sourceClass(execution) {
    return ['self', 'ally', 'enemy'].includes(execution.sourceStyle) ? execution.sourceStyle : 'ally';
  }

  function outcomeClass(outcome) {
    if (outcome.type === 'heal') return 'heal';
    if (outcome.type === 'shield') return 'shield';
    if (!outcome.hit?.success) return 'dodge';
    if (outcome.crit?.success) return 'crit';
    if (outcome.parry?.success) return 'parry';
    return 'hit';
  }

  function makeScene(context, execution, profile) {
    const surface = context.scene.surface('svg', 'action', 3.45);
    if (!surface) return null;
    const group = context.visual.svg('g', {
      className: `martial-performance ${sourceClass(execution)} kind-${execution.kind || 'damage'} martial-${profile.motif}`,
      'data-martial-performance': profile.id
    }, surface);
    return {surface, group};
  }

  function showTitle(context, execution, profile) {
    const actor = context.scene.anchor(execution.actorId);
    const surface = context.scene.surface('dom', 'title', 4.2);
    if (!surface || !actor) return;
    const entranceDuration = 470;
    const holdDuration = profile.heavy ? 1120 : 900;
    const exitDuration = 630;
    const animationDuration = entranceDuration + holdDuration + exitDuration;
    const entranceEnd = entranceDuration / animationDuration;
    const holdEnd = (entranceDuration + holdDuration) / animationDuration;
    const enterDirection = sourceClass(execution) === 'enemy' ? -1 : 1;
    const title = context.visual.dom('div', {
      className: `martial-action-title ${sourceClass(execution)} title-${profile.motif}`,
      style: {
        left: `${actor.x}px`,
        top: `${actor.y - actor.radius - 8}px`,
        translate: '-50% 0',
        transformOrigin: 'center center'
      }
    }, surface);
    const school = context.visual.dom('small', {textContent: execution.martialArtName || '武学招式'}, title);
    const action = context.visual.dom('strong', {textContent: execution.actionName || profile.label}, title);
    const enterDistance = 150;
    context.motion.animate(school, [
      {opacity: 0, transform: `translateX(${enterDirection * enterDistance}px)`},
      {opacity: 1, transform: 'translateX(0)', offset: entranceEnd},
      {opacity: 1, transform: 'translateX(0)', offset: holdEnd},
      {opacity: 1, transform: 'translateX(0)'}
    ], {duration: animationDuration, easing: 'cubic-bezier(.2,.8,.2,1)'});
    context.motion.animate(action, [
      {opacity: 0, transform: `translateX(${-enterDirection * enterDistance}px)`},
      {opacity: 1, transform: 'translateX(0)', offset: entranceEnd},
      {opacity: 1, transform: 'translateX(0)', offset: holdEnd},
      {opacity: 1, transform: 'translateX(0)'}
    ], {duration: animationDuration, easing: 'cubic-bezier(.2,.8,.2,1)'});
    context.motion.animate(title, [
      {opacity: 1, transform: 'scale(1)', filter: 'blur(0)'},
      {opacity: 1, transform: 'scale(1)', filter: 'blur(0)', offset: holdEnd},
      {opacity: 0, transform: 'scale(2.2)', filter: 'blur(2.4px)'}
    ], {duration: animationDuration, easing: 'cubic-bezier(.2,.8,.2,1)'});
  }

  function drawPath(context, parent, d, className, duration, delay = 0) {
    const path = context.visual.path({d, className, pathLength: 1}, parent);
    context.motion.animate(path, [
      {strokeDasharray: '1', strokeDashoffset: 1, opacity: 0},
      {strokeDasharray: '1', strokeDashoffset: 0, opacity: 1, offset: .42},
      {strokeDasharray: '1', strokeDashoffset: 0, opacity: 0}
    ], {duration, delay, easing: 'cubic-bezier(.2,.7,.2,1)'});
    return path;
  }

  function pulseCircle(context, parent, anchor, radius, className, duration, delay = 0) {
    const circle = context.visual.circle({cx: anchor.x, cy: anchor.y, r: radius, className}, parent);
    context.motion.animate(circle, [
      {opacity: 0, transform: 'scale(.25)'},
      {opacity: 1, transform: 'scale(1)', offset: .35},
      {opacity: 0, transform: 'scale(1.7)'}
    ], {duration, delay, easing: 'cubic-bezier(.2,.8,.2,1)'});
    return circle;
  }

  function movingDot(context, parent, curve, className, duration, delay = 0, size = 5) {
    const dot = context.visual.circle({cx: 0, cy: 0, r: size, className}, parent);
    const frames = [0, .18, .38, .6, .8, 1].map((t, index, all) => {
      const point = curve.point(t);
      return {transform: `translate(${point.x}px, ${point.y}px) scale(${index === all.length - 1 ? .45 : 1})`, opacity: index === 0 || index === all.length - 1 ? 0 : 1};
    });
    context.motion.animate(dot, frames, {duration, delay, easing: 'linear'});
    return dot;
  }

  function scheduleResults(context, execution, profile) {
    execution.outcomes.forEach((outcome, index) => {
      const delay = profile.impactDelay + index * profile.stagger;
      context.result.present(outcome, delay);
    });
  }

  function playAllTargetVolley(context, execution, profile) {
    const actor = context.scene.anchor(execution.actorId);
    const targets = execution.outcomes
      .map(outcome => context.scene.anchor(outcome.targetId))
      .filter(Boolean);
    if (!actor || !targets.length) return;
    const scene = makeScene(context, execution, profile);
    if (!scene) return;
    pulseCircle(context, scene.group, actor, actor.radius * .58, 'martial-all-target-source', 430, 0);
    targets.forEach((target, index) => {
      const delay = 70 + index * 34;
      const route = quadratic(actor, target, 0);
      drawPath(context, scene.group, route.d, 'martial-all-target-link', 560, delay);
      movingDot(context, scene.group, route, 'martial-all-target-core', 430, delay + 35, 5.5);
      pulseCircle(context, scene.group, target, 15, 'martial-all-target-impact', 340, profile.impactDelay + index * profile.stagger - 80);
    });
  }

  function playTelegraph(context, execution, definition) {
    // 武学读条只保留标题文字，不再创建蓄力圈、法印或其他图形演出。
    showTitle(context, execution, definition);
    return;
    const actor = context.scene.anchor(execution.actorId);
    if (!actor) return;
    const scene = makeScene(context, execution, {...definition, motif: `${definition.motif}-telegraph`});
    if (!scene) return;
    const duration = Math.max(240, finite(execution.castTime) * 1000);
    pulseCircle(context, scene.group, actor, actor.radius * .62, 'martial-cast-ring', duration, 0);
    const seal = context.visual.circle({cx: actor.x, cy: actor.y, r: actor.radius * .9, className: 'martial-cast-seal', pathLength: 1}, scene.group);
    context.motion.animate(seal, [
      {strokeDasharray: '1', strokeDashoffset: 1, opacity: .15, transform: 'rotate(-50deg)'},
      {strokeDasharray: '1', strokeDashoffset: 0, opacity: .88, transform: 'rotate(0deg)'}
    ], {duration, easing: 'cubic-bezier(.2,.7,.2,1)'});
    showTitle(context, execution, {...definition, duration: Math.min(duration, 760)});
  }

  function playProfile(context, execution, profile) {
    // 默认武学结算只保留招式标题文字；全体连线测试招式额外显示从施展者发往所有目标的轨迹。
    showTitle(context, execution, profile);
    if (profile.motif === 'thunder-waves') playAllTargetVolley(context, execution, profile);
    scheduleResults(context, execution, profile);
    return;
    const actor = context.scene.anchor(execution.actorId);
    const targets = execution.outcomes
      .map(outcome => ({outcome, anchor: context.scene.anchor(outcome.targetId)}))
      .filter(item => item.anchor);
    if (!actor || !targets.length) {
      scheduleResults(context, execution, profile);
      return;
    }
    const scene = makeScene(context, execution, profile);
    if (!scene) {
      scheduleResults(context, execution, profile);
      return;
    }
    const {group} = scene;
    const primary = targets.find(item => item.outcome.isPrimary)?.anchor || targets[0].anchor;
    const curve = quadratic(actor, primary, profile.bend);
    showTitle(context, execution, profile);
    pulseCircle(context, group, actor, actor.radius * .5, 'martial-source-pulse', 360, 0);

    if (profile.motif === 'dash-scar') {
      drawPath(context, group, curve.d, 'martial-dash-wake', 520, 50);
      [0, .22, .44, .66].forEach((t, index) => {
        const point = curve.point(t);
        const ghost = context.visual.path({d: 'M -7 10 Q 0 -12 7 10 Q 0 5 -7 10 Z', className: 'martial-body-ghost'}, group);
        context.motion.animate(ghost, [
          {opacity: 0, transform: `translate(${point.x}px, ${point.y}px) scale(.72)`},
          {opacity: .75 - index * .12, transform: `translate(${point.x}px, ${point.y - 3}px) scale(1)`, offset: .28},
          {opacity: 0, transform: `translate(${point.x - 5}px, ${point.y + 2}px) scale(.92)`}
        ], {duration: 430, delay: index * 38});
      });
      drawPath(context, group, `M ${primary.x - 18} ${primary.y + 7} L ${primary.x + 20} ${primary.y - 9}`, 'martial-delayed-scar', 360, profile.impactDelay - 80);
    } else if (profile.motif === 'piercing-line') {
      const ordered = [...targets].sort((a, b) => Math.hypot(a.anchor.x - actor.x, a.anchor.y - actor.y) - Math.hypot(b.anchor.x - actor.x, b.anchor.y - actor.y));
      const points = [actor, ...ordered.map(item => item.anchor)];
      drawPath(context, group, points.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' '), 'martial-piercing-beam', 650, 60);
      ordered.forEach((item, index) => pulseCircle(context, group, item.anchor, 8, 'martial-pierce-node', 300, profile.impactDelay + index * profile.stagger - 60));
    } else if (profile.motif === 'returning-blades') {
      const points = [actor, ...targets.map(item => item.anchor), actor];
      drawPath(context, group, points.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' '), 'martial-return-path', 760, 30);
      targets.forEach((item, index) => {
        const local = quadratic(actor, item.anchor, (index % 2 ? -1 : 1) * (34 + index * 8));
        movingDot(context, group, local, 'martial-flying-blade', 420, 70 + index * 75, 5.5);
      });
    } else if (profile.motif === 'waterline') {
      drawPath(context, group, `M ${primary.x - 52} ${primary.y} C ${primary.x - 20} ${primary.y - 5} ${primary.x + 20} ${primary.y + 5} ${primary.x + 52} ${primary.y}`, 'martial-waterline-wide', 620, 100);
      drawPath(context, group, `M ${primary.x - 58} ${primary.y} L ${primary.x + 58} ${primary.y}`, 'martial-waterline-cut', 380, profile.impactDelay - 120);
    } else if (profile.motif === 'overhead-cleave') {
      drawPath(context, group, `M ${primary.x - 12} ${primary.y - 50} Q ${primary.x + 32} ${primary.y - 24} ${primary.x + 2} ${primary.y + 38}`, 'martial-heavy-cleave', 660, 80);
      context.visual.polygon({points: `${primary.x - 42},${primary.y + 30} ${primary.x},${primary.y + 8} ${primary.x + 45},${primary.y + 31}`, className: 'martial-dust-wedge'}, group);
      pulseCircle(context, group, primary, 15, 'martial-heavy-impact', 420, profile.impactDelay - 40);
    } else if (profile.motif === 'row-moon') {
      const ordered = [...targets].sort((a, b) => a.anchor.x - b.anchor.x);
      const first = ordered[0].anchor;
      const last = ordered[ordered.length - 1].anchor;
      drawPath(context, group, `M ${first.x - 28} ${first.y + 15} Q ${(first.x + last.x) / 2} ${first.y - 58} ${last.x + 28} ${last.y + 15}`, 'martial-row-moon', 720, 40);
      ordered.forEach((item, index) => pulseCircle(context, group, item.anchor, 9, 'martial-row-hit', 260, profile.impactDelay + index * profile.stagger - 30));
    } else if (profile.motif === 'sand-fan') {
      const points = targets.map(item => `${item.anchor.x},${item.anchor.y}`).join(' ');
      context.visual.polygon({points: `${actor.x},${actor.y} ${points}`, className: 'martial-sand-fan'}, group);
      targets.forEach((item, index) => drawPath(context, group, quadratic(actor, item.anchor, (index - 1) * 18).d, 'martial-sand-slash', 580, index * 55));
    } else if (profile.motif === 'ground-quake') {
      drawPath(context, group, `M ${actor.x} ${actor.y} L ${primary.x} ${primary.y}`, 'martial-staff-drop', 360, 40);
      [18, 34, 52].forEach((radius, index) => pulseCircle(context, group, primary, radius, 'martial-quake-ring', 520, 140 + index * 70));
      targets.forEach((item, index) => drawPath(context, group, `M ${primary.x} ${primary.y} L ${item.anchor.x - 6} ${item.anchor.y + 9} L ${item.anchor.x + 5} ${item.anchor.y - 5}`, 'martial-ground-crack', 470, 150 + index * 45));
    } else if (profile.motif === 'dragon-orbit') {
      [26, 38].forEach((radius, index) => {
        const ring = context.visual.circle({cx: primary.x, cy: primary.y, r: radius, className: 'martial-dragon-ring'}, group);
        context.motion.animate(ring, [
          {opacity: 0, transform: 'rotate(-140deg) scale(.6)'},
          {opacity: .9, transform: 'rotate(120deg) scale(1)', offset: .65},
          {opacity: 0, transform: 'rotate(230deg) scale(1.25)'}
        ], {duration: 680, delay: index * 55});
      });
      targets.forEach((item, index) => drawPath(context, group, `M ${primary.x} ${primary.y} Q ${(primary.x + item.anchor.x) / 2 + (index - 2) * 9} ${(primary.y + item.anchor.y) / 2} ${item.anchor.x} ${item.anchor.y}`, 'martial-dragon-spoke', 360, 260 + index * 35));
    } else if (profile.motif === 'rising-pillar') {
      drawPath(context, group, `M ${primary.x - 8} ${primary.y + 44} Q ${primary.x - 18} ${primary.y} ${primary.x + 8} ${primary.y - 48}`, 'martial-rising-staff', 570, 70);
      [-16, 0, 16].forEach((offset, index) => drawPath(context, group, `M ${primary.x + offset} ${primary.y + 32} L ${primary.x + offset * .45} ${primary.y - 28}`, 'martial-rising-wind', 420, 170 + index * 35));
    } else if (profile.motif === 'whip-bind') {
      const spiral = `M ${actor.x} ${actor.y} Q ${primary.x + 45} ${primary.y - 42} ${primary.x} ${primary.y - 24} Q ${primary.x - 36} ${primary.y} ${primary.x} ${primary.y + 24} Q ${primary.x + 32} ${primary.y} ${primary.x} ${primary.y}`;
      drawPath(context, group, spiral, 'martial-whip-coil', 650, 30);
      targets.forEach((item, index) => drawPath(context, group, `M ${primary.x} ${primary.y} L ${item.anchor.x} ${item.anchor.y}`, 'martial-whip-tension', 340, 270 + index * 35));
    } else if (profile.motif === 'whip-reversal') {
      const ring = context.visual.circle({cx: primary.x, cy: primary.y, r: 38, className: 'martial-whip-return-ring'}, group);
      context.motion.animate(ring, [
        {opacity: 0, transform: 'rotate(0deg) scale(.3)', strokeDashoffset: 1},
        {opacity: 1, transform: 'rotate(220deg) scale(1)', strokeDashoffset: 0, offset: .55},
        {opacity: 0, transform: 'rotate(80deg) scale(.72)', strokeDashoffset: -.5}
      ], {duration: 760});
      targets.forEach((item, index) => drawPath(context, group, quadratic(primary, item.anchor, (index % 2 ? -1 : 1) * 22).d, 'martial-whip-return-tail', 390, 180 + index * 45));
    } else if (profile.motif === 'dart-rain') {
      targets.forEach((item, index) => {
        const start = {x: actor.x + (index - targets.length / 2) * 16, y: actor.y - 46 - (index % 2) * 10};
        const local = quadratic(start, item.anchor, (index % 2 ? -1 : 1) * 22);
        drawPath(context, group, local.d, 'martial-dart-thread', 480, 70 + index * 45);
        movingDot(context, group, local, 'martial-rain-dart', 360, 110 + index * 55, 4.5);
      });
    } else if (profile.motif === 'homing-dart') {
      drawPath(context, group, curve.d, 'martial-homing-thread', 670, 20);
      const dart = movingDot(context, group, curve, 'martial-homing-dart', 520, 60, 7);
      context.motion.animate(dart, [{filter: 'blur(0px)'}, {filter: 'blur(.8px)', offset: .6}, {filter: 'blur(0px)'}], {duration: 520, delay: 60});
      pulseCircle(context, group, primary, 8, 'martial-dart-impact', 320, profile.impactDelay - 40);
    } else if (profile.motif === 'palm-burst') {
      const palm = context.visual.text({x: primary.x, y: primary.y + 12, className: 'martial-palm-glyph', textContent: '掌'}, group);
      context.motion.animate(palm, [
        {opacity: 0, transform: 'scale(.2)'},
        {opacity: .92, transform: 'scale(1.15)', offset: .48},
        {opacity: 0, transform: 'scale(1.65)'}
      ], {duration: 580, delay: 80});
      [18, 34].forEach((radius, index) => pulseCircle(context, group, primary, radius, 'martial-palm-wave', 450, 160 + index * 65));
    } else if (profile.motif === 'triple-kick') {
      [-32, 0, 31].forEach((angle, index) => {
        const kick = context.visual.path({d: `M ${primary.x - 28} ${primary.y + 18 - index * 12} Q ${primary.x} ${primary.y - 14 + index * 8} ${primary.x + 25} ${primary.y - 20 + index * 16}`, className: 'martial-kick-arc'}, group);
        context.motion.animate(kick, [{opacity: 0, strokeDashoffset: 1}, {opacity: 1, strokeDashoffset: 0, offset: .55}, {opacity: 0}], {duration: 300, delay: 80 + index * 105});
      });
      pulseCircle(context, group, primary, 14, 'martial-kick-impact', 330, profile.impactDelay - 20);
    } else if (profile.motif === 'thunder-waves') {
      [26, 52, 82, 116].forEach((radius, index) => pulseCircle(context, group, actor, radius, 'martial-thunder-wave', 720, index * 80));
      targets.forEach((item, index) => {
        const glyph = context.visual.text({x: item.anchor.x, y: item.anchor.y + 10, className: 'martial-thunder-glyph', textContent: '震'}, group);
        context.motion.animate(glyph, [{opacity: 0, transform: 'scale(.5)'}, {opacity: .8, transform: 'scale(1.1)', offset: .45}, {opacity: 0, transform: 'scale(.85)'}], {duration: 420, delay: profile.impactDelay + index * profile.stagger - 90});
      });
    } else if (profile.motif === 'frost-vein') {
      drawPath(context, group, curve.d, 'martial-frost-line', 560, 50);
      for (let index = 0; index < 6; index += 1) {
        const angle = index * Math.PI / 3;
        const x = primary.x + Math.cos(angle) * 26;
        const y = primary.y + Math.sin(angle) * 26;
        drawPath(context, group, `M ${primary.x} ${primary.y} L ${x} ${y}`, 'martial-frost-crystal', 350, 220 + index * 22);
      }
    } else if (profile.motif === 'meteor-blink') {
      [0, .28, .58, .82].forEach((t, index) => {
        const point = curve.point(t);
        pulseCircle(context, group, point, 9 + index * 2, 'martial-meteor-step', 360, index * 65);
      });
      drawPath(context, group, `M ${primary.x - 24} ${primary.y + 18} Q ${primary.x} ${primary.y - 26} ${primary.x + 28} ${primary.y + 7}`, 'martial-moon-crescent', 430, 230);
    } else if (profile.motif === 'seven-stars') {
      const viewport = context.scene.viewport();
      const radius = Math.min(viewport?.width || 400, viewport?.height || 400) * .12;
      const stars = Array.from({length: 7}, (_, index) => ({
        x: actor.x + Math.cos(-Math.PI / 2 + index * Math.PI * 4 / 7) * radius,
        y: actor.y + Math.sin(-Math.PI / 2 + index * Math.PI * 4 / 7) * radius
      }));
      drawPath(context, group, stars.map((star, index) => `${index ? 'L' : 'M'} ${star.x} ${star.y}`).join(' '), 'martial-star-route', 720, 0);
      stars.forEach((star, index) => pulseCircle(context, group, star, 4.5, 'martial-star-node', 260, index * 55));
      targets.forEach((item, index) => drawPath(context, group, quadratic(stars[(index * 2) % 7], item.anchor, (index - 1) * 20).d, 'martial-star-strike', 330, 250 + index * 75));
    } else if (profile.motif === 'healing-gather') {
      [-1, 1].forEach(side => {
        const start = {x: primary.x + side * 52, y: primary.y + 28};
        drawPath(context, group, quadratic(start, primary, side * 22).d, 'martial-heal-thread', 620, 30);
      });
      [20, 32].forEach((radius, index) => pulseCircle(context, group, primary, radius, 'martial-heal-ring', 560, 100 + index * 70));
    } else if (profile.motif === 'spring-rain') {
      targets.forEach((item, index) => {
        for (let mote = 0; mote < 3; mote += 1) {
          const leaf = context.visual.path({d: 'M -5 0 Q 0 -5 5 0 Q 0 5 -5 0', className: 'martial-rain-leaf'}, group);
          const x = item.anchor.x + (mote - 1) * 11;
          context.motion.animate(leaf, [
            {opacity: 0, transform: `translate(${x}px, ${item.anchor.y - 48}px) rotate(-30deg)`},
            {opacity: .9, transform: `translate(${x + 7}px, ${item.anchor.y - 8}px) rotate(90deg)`, offset: .75},
            {opacity: 0, transform: `translate(${x - 2}px, ${item.anchor.y + 4}px) rotate(150deg)`}
          ], {duration: 600, delay: index * 35 + mote * 55});
        }
      });
    } else if (profile.motif === 'jade-breath') {
      [44, 34, 24].forEach((radius, index) => {
        const ring = context.visual.circle({cx: primary.x, cy: primary.y, r: radius, className: 'martial-jade-ring'}, group);
        context.motion.animate(ring, [
          {opacity: 0, transform: 'scale(1.3)'},
          {opacity: .85, transform: 'scale(.65)', offset: .72},
          {opacity: 0, transform: 'scale(.25)'}
        ], {duration: 650, delay: index * 65});
      });
      pulseCircle(context, group, primary, 11, 'martial-jade-heart', 420, profile.impactDelay - 80);
    } else if (profile.motif === 'golden-needles') {
      targets.forEach((item, index) => {
        [-13, 0, 13].forEach((offset, needleIndex) => {
          const needle = context.visual.line({x1: item.anchor.x + offset, y1: item.anchor.y - 38, x2: item.anchor.x + offset * .45, y2: item.anchor.y - 4, className: 'martial-golden-needle'}, group);
          context.motion.animate(needle, [{opacity: 0, transform: 'translateY(-16px)'}, {opacity: 1, transform: 'translateY(0)', offset: .55}, {opacity: 0}], {duration: 430, delay: index * 50 + needleIndex * 45});
        });
      });
      if (targets.length > 1) drawPath(context, group, targets.map((item, index) => `${index ? 'L' : 'M'} ${item.anchor.x} ${item.anchor.y}`).join(' '), 'martial-meridian-link', 620, 180);
    } else if (profile.motif === 'peril-pulse') {
      drawPath(context, group, `M ${primary.x - 50} ${primary.y} L ${primary.x - 18} ${primary.y} L ${primary.x - 8} ${primary.y - 18} L ${primary.x + 4} ${primary.y + 18} L ${primary.x + 16} ${primary.y} L ${primary.x + 50} ${primary.y}`, 'martial-heartline', 720, 40);
      pulseCircle(context, group, primary, 10, 'martial-revive-heart', 420, profile.impactDelay - 60);
    } else if (profile.motif === 'returning-yang') {
      [-18, 0, 18].forEach((offset, index) => drawPath(context, group, `M ${primary.x + offset} ${primary.y + 38} C ${primary.x - offset} ${primary.y + 8} ${primary.x + offset} ${primary.y - 14} ${primary.x - offset * .4} ${primary.y - 36}`, 'martial-yang-meridian', 780, index * 80));
      [16, 29, 44].forEach((radius, index) => pulseCircle(context, group, primary, radius, 'martial-yang-pulse', 520, 250 + index * 85));
    } else if (profile.motif === 'bell-waves') {
      const bell = context.visual.path({d: `M ${actor.x - 11} ${actor.y - 20} Q ${actor.x} ${actor.y - 34} ${actor.x + 11} ${actor.y - 20} L ${actor.x + 18} ${actor.y + 12} L ${actor.x - 18} ${actor.y + 12} Z`, className: 'martial-bell'}, group);
      context.motion.animate(bell, [{opacity: 0, transform: 'rotate(-12deg)'}, {opacity: 1, transform: 'rotate(12deg)', offset: .5}, {opacity: 0, transform: 'rotate(-5deg)'}], {duration: 620});
      [34, 62, 92].forEach((radius, index) => pulseCircle(context, group, actor, radius, 'martial-bell-wave', 650, 80 + index * 75));
    } else if (profile.motif === 'golden-dome') {
      drawPath(context, group, `M ${primary.x - 42} ${primary.y + 28} Q ${primary.x} ${primary.y - 66} ${primary.x + 42} ${primary.y + 28}`, 'martial-golden-dome', 720, 40);
      drawPath(context, group, `M ${primary.x - 42} ${primary.y + 28} Q ${primary.x} ${primary.y + 40} ${primary.x + 42} ${primary.y + 28}`, 'martial-dome-base', 430, 180);
    } else if (profile.motif === 'iron-outline') {
      const armor = context.visual.path({d: `M ${primary.x} ${primary.y - 34} L ${primary.x + 25} ${primary.y - 13} L ${primary.x + 19} ${primary.y + 31} L ${primary.x - 19} ${primary.y + 31} L ${primary.x - 25} ${primary.y - 13} Z`, className: 'martial-iron-armor'}, group);
      context.motion.animate(armor, [{opacity: 0, strokeDashoffset: 1, transform: 'scale(.75)'}, {opacity: .9, strokeDashoffset: 0, transform: 'scale(1)', offset: .58}, {opacity: 0, transform: 'scale(1.08)'}], {duration: 720});
      for (let index = 0; index < 6; index += 1) {
        const angle = index * Math.PI / 3;
        drawPath(context, group, `M ${primary.x + Math.cos(angle) * 24} ${primary.y + Math.sin(angle) * 24} L ${primary.x + Math.cos(angle) * 39} ${primary.y + Math.sin(angle) * 39}`, 'martial-iron-spark', 280, 240 + index * 25);
      }
    } else if (profile.motif === 'eight-gates') {
      const center = targets.reduce((sum, item) => ({x: sum.x + item.anchor.x / targets.length, y: sum.y + item.anchor.y / targets.length}), {x: 0, y: 0});
      for (let index = 0; index < 8; index += 1) {
        const angle = index * Math.PI / 4;
        const x = center.x + Math.cos(angle) * 48;
        const y = center.y + Math.sin(angle) * 32;
        const seal = context.visual.text({x, y, className: 'martial-gate-seal', textContent: ['休', '生', '伤', '杜', '景', '死', '惊', '开'][index]}, group);
        context.motion.animate(seal, [{opacity: 0, transform: 'scale(.4)'}, {opacity: .9, transform: 'scale(1)', offset: .5}, {opacity: 0, transform: 'scale(.9)'}], {duration: 620, delay: index * 45});
      }
      drawPath(context, group, `M ${center.x - 72} ${center.y + 25} L ${center.x - 72} ${center.y - 25} L ${center.x + 72} ${center.y - 25} L ${center.x + 72} ${center.y + 25}`, 'martial-gate-wall', 720, 190);
    } else if (profile.motif === 'cloud-screen') {
      const ordered = [...targets].sort((a, b) => a.anchor.x - b.anchor.x);
      const first = ordered[0].anchor;
      const last = ordered[ordered.length - 1].anchor;
      [-10, 5, 18].forEach((offset, index) => drawPath(context, group, `M ${first.x - 35} ${first.y + offset} C ${(first.x + last.x) / 2 - 28} ${first.y - 26 + offset} ${(first.x + last.x) / 2 + 28} ${last.y + 26 + offset} ${last.x + 35} ${last.y + offset}`, 'martial-cloud-ribbon', 760, index * 70));
      ordered.forEach((item, index) => pulseCircle(context, group, item.anchor, 28, 'martial-cloud-shield', 440, profile.impactDelay + index * profile.stagger - 70));
    } else if (profile.motif === 'shared-network') {
      const center = targets.reduce((sum, item) => ({x: sum.x + item.anchor.x / targets.length, y: sum.y + item.anchor.y / targets.length}), {x: 0, y: 0});
      pulseCircle(context, group, center, 18, 'martial-network-core', 620, 80);
      targets.forEach((item, index) => {
        drawPath(context, group, quadratic(center, item.anchor, (index % 2 ? -1 : 1) * 12).d, 'martial-network-link', 560, 70 + index * 35);
        pulseCircle(context, group, item.anchor, 24, 'martial-network-shield', 420, profile.impactDelay + index * 20 - 50);
      });
    } else {
      drawPath(context, group, curve.d, 'martial-custom-path', 560, 20);
      movingDot(context, group, curve, 'martial-custom-core', 420, 70, 6);
      targets.forEach((item, index) => pulseCircle(context, group, item.anchor, 14, 'martial-custom-impact', 320, profile.impactDelay + index * profile.stagger - 40));
    }

    scheduleResults(context, execution, profile);
  }

  const PROFILE_DEFINITIONS = [
    ['martial-custom', '自定义招式', 'custom', 720, 300, 45, 24, false],
    ['martial-jinghong-sword', '惊鸿一剑', 'dash-scar', 820, 430, 0, 34, false],
    ['martial-cloud-piercing-sword', '穿云剑', 'piercing-line', 860, 350, 90, 0, false],
    ['martial-returning-geese-sword', '回风落雁', 'returning-blades', 940, 380, 105, 36, false],
    ['martial-water-dividing-stance', '断水式', 'waterline', 900, 430, 0, -18, false],
    ['martial-overlord-cleave', '霸王斩', 'overhead-cleave', 980, 500, 0, 14, true],
    ['martial-gale-blade-sweep', '狂风横斩', 'row-moon', 900, 390, 70, -24, true],
    ['martial-falling-sun-blade', '落日沉沙', 'sand-fan', 980, 470, 65, 12, true],
    ['martial-mountain-shaking-staff', '撼山棍', 'ground-quake', 920, 420, 60, 0, true],
    ['martial-coiling-dragon-staff', '盘龙棍', 'dragon-orbit', 980, 470, 45, 0, true],
    ['martial-sky-pillar-staff', '擎天一柱', 'rising-pillar', 840, 390, 0, 0, true],
    ['martial-river-locking-whip', '锁江鞭', 'whip-bind', 900, 430, 55, 30, false],
    ['martial-returning-shadow-whip', '流影回鞭', 'whip-reversal', 940, 420, 55, -30, false],
    ['martial-sky-filling-rain', '漫天花雨', 'dart-rain', 960, 360, 60, 18, false],
    ['martial-soul-chasing-dart', '追魂镖', 'homing-dart', 830, 430, 0, 42, false],
    ['martial-mountain-breaking-palm', '崩山掌', 'palm-burst', 790, 360, 0, 0, true],
    ['martial-chain-kicks', '连环腿', 'triple-kick', 820, 430, 0, -14, false],
    ['martial-thunder-reverberation', '雷音震', 'thunder-waves', 1050, 500, 28, 0, true],
    ['martial-frost-meridian-finger', '玄冰指', 'frost-vein', 880, 420, 0, 18, false],
    ['martial-meteor-chasing-moon', '流星赶月', 'meteor-blink', 880, 410, 0, -32, false],
    ['martial-seven-star-steps', '七星错步', 'seven-stars', 1020, 470, 85, 0, false],
    ['martial-spring-return-art', '回春诀', 'healing-gather', 840, 400, 0, 0, false],
    ['martial-spring-wind-rain', '春风化雨', 'spring-rain', 1060, 520, 32, 0, false],
    ['martial-jade-breath-restore', '玉息调元', 'jade-breath', 930, 500, 0, 0, false],
    ['martial-golden-needle-meridians', '金针渡穴', 'golden-needles', 940, 430, 48, 0, false],
    ['martial-crossing-peril-finger', '渡厄指', 'peril-pulse', 930, 500, 0, 0, false],
    ['martial-renew-meridians', '续脉还阳', 'returning-yang', 1180, 650, 0, 0, false],
    ['martial-flower-guard-bell', '护花铃', 'bell-waves', 920, 430, 42, 0, false],
    ['martial-golden-bell-guard', '金钟护体', 'golden-dome', 960, 500, 0, 0, false],
    ['martial-iron-cloth-guard', '铁布衫', 'iron-outline', 880, 420, 0, 0, false],
    ['martial-eight-gate-formation', '八门护阵', 'eight-gates', 1080, 520, 35, 0, false],
    ['martial-flowing-cloud-screen', '流云障', 'cloud-screen', 980, 460, 40, 0, false],
    ['martial-shared-breath-guard', '同气连枝', 'shared-network', 1100, 550, 25, 0, false]
  ];

  PROFILE_DEFINITIONS.forEach(([id, label, motif, duration, impactDelay, stagger, bend, heavy]) => {
    const profile = Object.freeze({id, label, motif, duration, impactDelay, stagger, bend, heavy, titleDuration: heavy ? 2200 : 2000});
    registerPerformance({
      ...profile,
      apiVersion: API_VERSION,
      play: (context, execution) => playProfile(context, execution, profile)
    });
  });

  global.MudCombatMartialEffects = Object.freeze({
    API_VERSION,
    FALLBACK_ID,
    registerPerformance,
    listPerformances,
    getPerformance,
    createRuntime
  });
})(window);

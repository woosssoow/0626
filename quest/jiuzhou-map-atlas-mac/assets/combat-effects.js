(function (global) {
  'use strict';

  const API_VERSION = '1.0';
  const DEFAULT_EFFECT_ID = 'impact-rhythm';
  const registry = new Map();

  function assert(condition, message) {
    if (!condition) throw new Error(`[战斗动效] ${message}`);
  }

  function cloneManifest(definition) {
    return Object.freeze({
      id: definition.id,
      order: Number.isFinite(Number(definition.order)) ? Number(definition.order) : 999,
      label: definition.label,
      description: definition.description || '',
      preview: definition.preview || '',
      apiVersion: definition.apiVersion,
      capabilities: Object.freeze([...(definition.capabilities || [])]),
      targetCue: definition.targetCue || 'custom'
    });
  }

  function registerCombatEffect(definition) {
    assert(definition && typeof definition === 'object', '方案定义必须是对象');
    assert(/^[a-z][a-z0-9-]*$/.test(definition.id || ''), '方案 id 只能使用小写字母、数字和连字符');
    assert(typeof definition.label === 'string' && definition.label.trim(), `方案 ${definition.id} 缺少名称`);
    assert(definition.apiVersion === API_VERSION, `方案 ${definition.id} 需要 API ${definition.apiVersion || '未知'}，当前为 ${API_VERSION}`);
    assert(typeof definition.create === 'function', `方案 ${definition.id} 缺少 create(context)`);
    assert(!registry.has(definition.id), `方案 ${definition.id} 已注册`);
    registry.set(definition.id, Object.freeze({...definition, manifest: cloneManifest(definition)}));
    return definition.id;
  }

  function listCombatEffects() {
    return [...registry.values()]
      .map(definition => definition.manifest)
      .sort((left, right) => left.order - right.order || left.label.localeCompare(right.label, 'zh-CN'));
  }

  function getCombatEffect(id) {
    return registry.get(id) || null;
  }

  function hashText(value) {
    let hash = 2166136261;
    for (const character of String(value ?? '')) {
      hash ^= character.codePointAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let value = seed >>> 0;
    return function random() {
      value += 0x6D2B79F5;
      let next = value;
      next = Math.imul(next ^ next >>> 15, next | 1);
      next ^= next + Math.imul(next ^ next >>> 7, next | 61);
      return ((next ^ next >>> 14) >>> 0) / 4294967296;
    };
  }

  function createScope(adapter, initialSpeed = 1, initiallyPaused = false) {
    let disposed = false;
    let paused = initiallyPaused;
    let speed = initialSpeed;
    const cleanups = [];
    const frameCallbacks = new Set();
    const timers = new Set();
    const animations = new Set();

    function track(resource, cleanup) {
      if (!resource) return resource;
      const disposer = cleanup
        || (typeof resource.destroy === 'function' ? () => resource.destroy()
          : typeof resource.cancel === 'function' ? () => resource.cancel()
            : typeof resource.remove === 'function' ? () => resource.remove()
              : null);
      if (disposer) cleanups.push(disposer);
      return resource;
    }

    function timeout(callback, delay = 0) {
      if (disposed) return 0;
      const record = {handle: 0, remaining: Math.max(0, Number(delay) || 0), startedAt: 0, cancelled: false};
      const cancel = () => {
        record.cancelled = true;
        if (record.handle) global.clearTimeout(record.handle);
        record.handle = 0;
        timers.delete(record);
      };
      record.cancel = cancel;
      record.callback = callback;
      timers.add(record);
      cleanups.push(cancel);
      armTimer(record);
      return record;
    }

    function now() { return global.performance?.now?.() ?? Date.now(); }

    function armTimer(record) {
      if (disposed || paused || record.cancelled || record.handle) return;
      record.startedAt = now();
      record.handle = global.setTimeout(() => {
        if (disposed || record.cancelled) return;
        record.handle = 0;
        timers.delete(record);
        const index = cleanups.indexOf(record.cancel);
        if (index >= 0) cleanups.splice(index, 1);
        record.callback();
      }, record.remaining / speed);
    }

    function suspendTimers() {
      const stoppedAt = now();
      timers.forEach(record => {
        if (!record.handle) return;
        global.clearTimeout(record.handle);
        record.handle = 0;
        record.remaining = Math.max(0, record.remaining - (stoppedAt - record.startedAt) * speed);
      });
    }

    function setSpeed(value) {
      if (!Number.isFinite(Number(value)) || Number(value) <= 0 || disposed) return;
      suspendTimers();
      speed = Number(value);
      if (!paused) timers.forEach(armTimer);
      animations.forEach(animation => {
        try { animation.playbackRate = speed; } catch (_) {}
      });
    }

    function pause() {
      if (paused || disposed) return;
      suspendTimers();
      paused = true;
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

    function animate(target, keyframes, timing = {}) {
      if (!target?.animate || disposed) return null;
      const animation = target.animate(keyframes, {...timing, fill: timing.fill || 'both'});
      animations.add(animation);
      try { animation.playbackRate = speed; } catch (_) {}
      if (paused) {
        try { animation.pause(); } catch (_) {}
      }
      track(animation, () => {
        animations.delete(animation);
        try { animation.cancel(); } catch (_) {}
      });
      return animation;
    }

    function onFrame(callback) {
      assert(typeof callback === 'function', 'onFrame 需要函数');
      frameCallbacks.add(callback);
      const cancel = () => frameCallbacks.delete(callback);
      cleanups.push(cancel);
      return cancel;
    }

    function frame(frameState) {
      if (disposed) return;
      [...frameCallbacks].forEach(callback => {
        try { callback(frameState); } catch (error) { adapter.reportError?.(error); }
      });
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      frameCallbacks.clear();
      cleanups.splice(0).reverse().forEach(cleanup => {
        try { cleanup(); } catch (error) { adapter.reportError?.(error); }
      });
      timers.clear();
      animations.clear();
    }

    return {track, timeout, animate, onFrame, frame, pause, resume, setSpeed, dispose,
      get disposed() { return disposed; }};
  }

  function createRuntime(adapter, options = {}) {
    assert(adapter && typeof adapter === 'object', 'createRuntime 需要宿主适配器');
    assert(typeof adapter.presentResult === 'function', '宿主必须提供 presentResult(event)');
    const preferenceKey = options.preferenceKey || 'mud-combat-effect-mode';
    let activeId = '';
    let instance = null;
    let scope = null;
    let paused = false;
    let speed = 1;
    let virtualNow = global.performance?.now?.() ?? Date.now();
    let lastRealNow = virtualNow;

    function advanceClock(value = global.performance?.now?.() ?? Date.now()) {
      const observed = Number.isFinite(Number(value)) ? Math.max(lastRealNow, Number(value)) : lastRealNow;
      if (!paused) virtualNow += (observed - lastRealNow) * speed;
      lastRealNow = observed;
      return virtualNow;
    }

    function setSpeed(value) {
      if (!Number.isFinite(Number(value)) || Number(value) <= 0) return speed;
      advanceClock();
      speed = Number(value);
      scope?.setSpeed(speed);
      return speed;
    }

    function reportError(error, phase = '运行') {
      adapter.reportError?.(error, {phase, effectId: activeId});
    }

    function createSurface(specification = {}) {
      const surface = adapter.createSurface?.(specification);
      if (!surface) return null;
      return scope.track(surface, () => {
        adapter.destroySurface?.(surface, specification);
        if (surface.remove && surface.isConnected) surface.remove();
      });
    }

    function createNode(namespace, tag, attributes = {}, parent = null) {
      const node = namespace
        ? global.document.createElementNS(namespace, tag)
        : global.document.createElement(tag);
      Object.entries(attributes).forEach(([key, value]) => {
        if (value === undefined || value === null) return;
        if (key === 'className') node.setAttribute('class', String(value));
        else if (key === 'textContent') node.textContent = String(value);
        else if (key === 'style' && value && typeof value === 'object') Object.assign(node.style, value);
        else if (key.startsWith('data-')) node.setAttribute(key, String(value));
        else node.setAttribute(key, String(value));
      });
      if (parent) {
        parent.append(node);
        return node;
      }
      return scope.track(node);
    }

    function animate(target, keyframes, timing = {}) { return scope?.animate(target, keyframes, timing) || null; }

    function wait(duration) {
      return new Promise(resolve => scope.timeout(resolve, duration));
    }

    function sequence(...steps) {
      return steps.reduce((promise, step) => promise.then(() => (
        typeof step === 'function' ? step() : step
      )), Promise.resolve());
    }

    function parallel(...steps) {
      return Promise.all(steps.map(step => typeof step === 'function' ? step() : step));
    }

    function createContext() {
      const namespace = 'http://www.w3.org/2000/svg';
      return Object.freeze({
        apiVersion: API_VERSION,
        capabilities: Object.freeze({
          svg: true, dom: true, canvas: true, webAnimations: Boolean(global.Element?.prototype?.animate),
          managedSurfaces: true, managedLifecycle: true, deterministicRandom: true,
          resultPresentation: true, customSurface: true
        }),
        scene: Object.freeze({
          getAnchor: unitId => adapter.getAnchor?.(unitId) || null,
          getCardBounds: unitId => adapter.getCardBounds?.(unitId) || null,
          getViewport: () => adapter.getViewport?.() || null,
          getZoom: () => adapter.getZoom?.() || 1,
          createSurface,
          mountCustomSurface: specification => createSurface({...specification, custom: true}),
          invalidate: () => adapter.invalidateScene?.()
        }),
        visual: Object.freeze({
          svg: (tag, attributes, parent) => createNode(namespace, tag, attributes, parent),
          dom: (tag, attributes, parent) => createNode('', tag, attributes, parent),
          path: (attributes, parent) => createNode(namespace, 'path', attributes, parent),
          sprite: (attributes, parent) => createNode(namespace, 'g', attributes, parent),
          particle: (attributes, parent) => createNode(namespace, 'circle', attributes, parent),
          text: (attributes, parent) => createNode(namespace, 'text', attributes, parent),
          overlay: (attributes, parent) => createNode('', 'div', attributes, parent)
        }),
        motion: Object.freeze({
          animate, wait, sequence, parallel,
          tween: animate,
          onFrame: callback => scope.onFrame(callback),
          timeout: (callback, delay) => scope.timeout(callback, delay)
        }),
        card: Object.freeze({
          flash: (unitId, className = 'effect-flash', duration = 260) => scope.track(adapter.cardEffect?.('flash', unitId, {className, duration, scope})),
          shake: (unitId, options = {}) => scope.track(adapter.cardEffect?.('shake', unitId, {...options, scope})),
          dim: (unitId, options = {}) => scope.track(adapter.cardEffect?.('dim', unitId, {...options, scope})),
          createGhost: (unitId, options = {}) => scope.track(adapter.cardEffect?.('ghost', unitId, {...options, scope}))
        }),
        camera: Object.freeze({
          focus: (unitIds, options = {}) => adapter.cameraEffect?.('focus', unitIds, {...options, scope}),
          shake: (options = {}) => adapter.cameraEffect?.('shake', [], {...options, scope}),
          vignette: (options = {}) => adapter.cameraEffect?.('vignette', [], {...options, scope})
        }),
        result: Object.freeze({
          present: (event, delay = 0) => scheduleResult(event, delay)
        }),
        random: Object.freeze({
          fromEvent: eventId => mulberry32(hashText(eventId)),
          hash: hashText
        }),
        clock: Object.freeze({
          realNow: () => advanceClock(),
          battleNow: () => adapter.getBattleTime?.() || 0
        }),
        assets: Object.freeze({
          resolve: name => adapter.resolveAsset?.(name) || name,
          weaponShape: weaponType => adapter.getWeaponShape?.(weaponType) || null
        }),
        scope: Object.freeze({
          track: (resource, cleanup) => scope.track(resource, cleanup),
          onDispose: callback => scope.track({destroy: callback})
        })
      });
    }

    function scheduleResult(event, delay = 0) {
      if (!event || event.__combatResultScheduled) return false;
      event.__combatResultScheduled = true;
      const callback = () => adapter.presentResult(event);
      if (delay > 0 && typeof adapter.scheduleResult === 'function') adapter.scheduleResult(callback, delay, event);
      else if (delay > 0) scope.timeout(callback, delay);
      else callback();
      return true;
    }

    function safeCall(method, ...args) {
      if (!instance || typeof instance[method] !== 'function') return undefined;
      try { return instance[method](...args); } catch (error) { reportError(error, method); return undefined; }
    }

    function activate(requestedId, activateOptions = {}) {
      const fallback = registry.has(DEFAULT_EFFECT_ID) ? DEFAULT_EFFECT_ID : registry.keys().next().value;
      const nextId = registry.has(requestedId) ? requestedId : fallback;
      assert(nextId, '尚未注册任何动效方案');
      if (activeId === nextId && instance && !activateOptions.force) return activeId;
      safeCall('destroy');
      scope?.dispose();
      adapter.clearEffectSurfaces?.();
      activeId = nextId;
      scope = createScope(adapter, speed, paused);
      const definition = registry.get(nextId);
      try {
        instance = definition.create(createContext()) || {};
      } catch (error) {
        reportError(error, 'create');
        instance = {};
      }
      if (paused) safeCall('pause');
      if (activateOptions.persist !== false) {
        try { global.localStorage?.setItem(preferenceKey, activeId); } catch (_) {}
      }
      adapter.onEffectChanged?.(definition.manifest);
      return activeId;
    }

    function dispatch(rawEvent) {
      if (!rawEvent || paused) return;
      const event = {...rawEvent, __combatResultScheduled: false};
      const response = safeCall('handle', event);
      if (response && typeof response.then === 'function') response.catch(error => reportError(error, 'handle'));
      if (event.requiresResult && !event.__combatResultScheduled) scheduleResult(event, 0);
    }

    function frame(frameState) {
      if (paused || !scope) return;
      const sampled = {...frameState, realNow: advanceClock(frameState?.realNow), speed};
      scope.frame(sampled);
      safeCall('frame', sampled);
    }

    function resize(viewState) {
      safeCall('resize', viewState);
    }

    function resetScene() {
      if (!activeId) return;
      activate(activeId, {force: true, persist: false});
    }

    function pause() {
      if (paused) return;
      advanceClock();
      paused = true;
      scope?.pause();
      safeCall('pause');
    }

    function resume() {
      if (!paused) return;
      advanceClock();
      paused = false;
      scope?.resume();
      safeCall('resume');
    }

    function destroy() {
      safeCall('destroy');
      instance = null;
      scope?.dispose();
      scope = null;
      adapter.clearEffectSurfaces?.();
      activeId = '';
    }

    function preferredEffectId() {
      try {
        const stored = global.localStorage?.getItem(preferenceKey);
        if (registry.has(stored)) return stored;
      } catch (_) {}
      return options.defaultEffectId && registry.has(options.defaultEffectId)
        ? options.defaultEffectId
        : DEFAULT_EFFECT_ID;
    }

    return Object.freeze({
      activate, dispatch, frame, resize, resetScene, pause, resume, setSpeed, destroy,
      preferredEffectId, list: listCombatEffects,
      get activeId() { return activeId; },
      get activeManifest() { return registry.get(activeId)?.manifest || null; }
    });
  }

  global.MudCombatEffects = Object.freeze({
    API_VERSION, DEFAULT_EFFECT_ID,
    registerCombatEffect, listCombatEffects, getCombatEffect, createRuntime
  });
})(window);

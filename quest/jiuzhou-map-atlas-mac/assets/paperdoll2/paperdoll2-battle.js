(function (global, factory) {
  'use strict';
  const api = factory(
    typeof module === 'object' && module.exports ? require('./paperdoll2-core') : global.Paperdoll2Core,
    typeof module === 'object' && module.exports ? (() => { try { return require('./paperdoll2-vfx'); } catch (_) { return null; } })() : global.Paperdoll2Vfx
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  else global.Paperdoll2Battle = api;
})(typeof window !== 'undefined' ? window : globalThis, function (defaultCore, defaultVfx) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const FALLBACK_MS = 600;
  const MAX_ACTORS = 18;
  const STAGE_BLEND_MS = 50;
  const STAGE_TRANSITION_MS = 100;
  const STANCE_RETURN_BLEND_MS = 90;
  const BINDING_KEYS = ['stance', 'attack', 'attackMode', 'attackStartup', 'attackRecovery',
    'hit', 'hitHead', 'hitTorso', 'hitLower',
    'dodge', 'dodgeHead', 'dodgeTorso', 'dodgeLower',
    'parry', 'parryHead', 'parryTorso', 'parryLower',
    'downed', 'dead', 'controlled'];
  const CATALOG_CATEGORIES = new Set(['active', 'hit', 'dodge', 'parry', 'stance', 'downed', 'dead', 'controlled', 'reaction']);
  const REACTION_ROLES = new Set(['hit', 'dodge', 'parry']);
  const DEFAULT_VISIBILITY = () => ({torso:true,head:true,lu:true,ll:true,ru:true,rl:true,lt:true,ls:true,rt:true,rs:true});
  const finite = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  const positiveFinite = (value, fallback) => {
    if (value === null || value === undefined || value === '') return fallback;
    const num = Number(value);
    return Number.isFinite(num) && num > 0 ? num : fallback;
  };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const validId = value => typeof value === 'string' ? value : '';
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object || {}, key);

  function impactAttackType(marker) {
    const point = marker?.payload?.point;
    if (point?.space !== 'actor_local' || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return null;
    return marker.payload.attackType === 'ranged' ? 'ranged' : 'melee';
  }

  function clipDuration(core, action) {
    if (!action) return FALLBACK_MS;
    return clamp(Math.round(core.lastKeyframeTime(action.timeline)), 1, 120000);
  }

  function attackTimeScale(core, playback) {
    if (playback?.kind !== 'attack') return 1;
    const baseMs = playback.sequence ? Math.max(1, playback.sequence.baseDurationMs)
      : playback.clip ? clipDuration(core, playback.clip) : FALLBACK_MS;
    const plannedMs = positiveFinite(playback.attackDurationMs, positiveFinite(playback.event?.attackDurationMs, baseMs));
    if (plannedMs >= baseMs) return 1;
    return baseMs / plannedMs;
  }

  function effectVisible(core, clip) {
    return core?.isTimelineEffectVisible ? core.isTimelineEffectVisible(clip) : clip?.visible !== false;
  }

  function activeRoleOf(core, action) {
    if (!action || action.category !== 'active') return 'full';
    return core?.activeTimelineRole ? core.activeTimelineRole(action) : (action.activeRole || 'full');
  }

  function clipMarkers(core, action) {
    if (!action) return [];
    const lastU = core.lastKeyframeU(action.timeline);
    return (action.timeline.markers || [])
      .filter(marker => marker.kind === 'impact' && marker.u <= lastU)
      .map(marker => {
        const attackType = impactAttackType(marker), hitRegion = core.attackPointRegion(marker);
        return {id:marker.id, name:marker.name, u:marker.u, attackType,
          ...(hitRegion ? {hitRegion} : {})};
      });
  }

  function actionCatalog(core, library) {
    return (library?.timelineActions || [])
      .filter(action => CATALOG_CATEGORIES.has(action.category))
      .map(action => {
        const role = action.category === 'active' ? activeRoleOf(core, action) : null;
        return {id:action.id, name:action.name, category:action.category,
          ...(role && role !== 'full' ? {activeRole:role} : {}),
          ...(action.category === 'hit'
            ? {reactionRegion:action.reactionRegion || core.DEFAULT_HIT_REGION}
            : (action.category === 'dodge' || action.category === 'parry') && core.HIT_REGIONS.includes(action.reactionRegion)
              ? {reactionRegion:action.reactionRegion}
              : {}),
          ...(Array.isArray(action.weaponCategories) && action.weaponCategories.length
            ? {weaponCategories:[...action.weaponCategories]}
            : {}),
          markers:clipMarkers(core, action), durationMs:clipDuration(core, action)};
      });
  }

  function bindingFrom(unit) {
    const value = unit?.config?.paperdoll || unit?.paperdoll || {};
    return Object.fromEntries(BINDING_KEYS.map(key => [key, validId(value[key])]));
  }

  function boundClip(actionsById, binding, key, category) {
    const action = actionsById.get(validId(binding?.[key]));
    return action?.category === category || (REACTION_ROLES.has(category) && action?.category === 'reaction')
      ? action : null;
  }

  function boundActiveById(actionsById, id) {
    const action = actionsById.get(validId(id));
    return action?.category === 'active' ? action : null;
  }

  function isComposedAttack(binding, segments) {
    if (binding?.attackMode === 'composed') return true;
    if (binding?.attackMode === 'full') return false;
    return Boolean(validId(binding?.attackStartup) || validId(binding?.attackRecovery)
      || (Array.isArray(segments) && segments.some(seg => validId(seg?.clipId))));
  }

  function buildAttackSequence(core, actionsById, binding, segments, options = {}) {
    if (!isComposedAttack(binding, segments)) return null;
    const list = Array.isArray(segments) && segments.length ? segments : [{power:1, markerId:'', clipId:''}];
    const startup = boundActiveById(actionsById, binding?.attackStartup);
    const recovery = boundActiveById(actionsById, binding?.attackRecovery);
    const fallbackStrike = boundActiveById(actionsById, binding?.attack);
    const transitionMs = clamp(Math.round(finite(options?.transitionMs, STAGE_TRANSITION_MS)), 0, 400);
    const stages = [];
    let cursorMs = 0;
    const push = (stageKind, clip, extra = {}) => {
      if (!clip) return;
      const durationMs = clipDuration(core, clip);
      const bridgeInMs = stages.length > 0 ? transitionMs : 0;
      const bridgeStartMs = cursorMs;
      cursorMs += bridgeInMs;
      stages.push({
        index:stages.length, stageKind, clip,
        bridgeStartMs, bridgeInMs,
        startMs:cursorMs, endMs:cursorMs + durationMs, durationMs, ...extra
      });
      cursorMs += durationMs;
    };
    if (startup) push('startup', startup);
    list.forEach((segment, segmentIndex) => {
      const strikeClip = boundActiveById(actionsById, segment?.clipId) || fallbackStrike;
      if (strikeClip) push('strike', strikeClip, {segmentIndex, requestedMarkerId:validId(segment?.markerId)});
    });
    if (recovery) push('recovery', recovery);
    if (!stages.length) return null;
    return {composed:true, stages, transitionMs, baseDurationMs:Math.max(1, cursorMs)};
  }

  function reactionBindingKey(role, region) {
    const prefix = role === 'dodge' ? 'dodge' : role === 'parry' ? 'parry' : 'hit';
    const suffix = region === 'head' ? 'Head' : region === 'lower' ? 'Lower' : 'Torso';
    return `${prefix}${suffix}`;
  }

  function hitBindingKey(region) {
    return reactionBindingKey('hit', region);
  }

  function dodgeBindingKey(region) {
    return reactionBindingKey('dodge', region);
  }

  function parryBindingKey(region) {
    return reactionBindingKey('parry', region);
  }

  function boundReactionClip(actionsById, binding, role, region = 'torso') {
    const normalizedRegion = region === 'head' || region === 'lower' ? region : 'torso';
    const keys = [
      reactionBindingKey(role, normalizedRegion),
      role,
      ...(normalizedRegion === 'torso' ? [] : [reactionBindingKey(role, 'torso')]),
      ...['head', 'lower'].filter(r => r !== normalizedRegion).map(r => reactionBindingKey(role, r))
    ];
    for (const key of keys) {
      const action = boundClip(actionsById, binding, key, role);
      if (action) return action;
    }
    return null;
  }

  function boundHitClip(actionsById, binding, region = 'torso') {
    return boundReactionClip(actionsById, binding, 'hit', region);
  }

  function boundDodgeClip(actionsById, binding, region = 'torso') {
    return boundReactionClip(actionsById, binding, 'dodge', region);
  }

  function boundParryClip(actionsById, binding, region = 'torso') {
    return boundReactionClip(actionsById, binding, 'parry', region);
  }

  function planAction(core, actionsById, actorBinding, targetBinding, segments, otherTargetBindings = [], targetId = '', options = {}) {
    const targets = [
      ...(targetId ? [{id:targetId, binding:targetBinding}] : []),
      ...otherTargetBindings.filter(item => item?.id && item?.binding)
    ];
    const regions = Array.isArray(core.HIT_REGIONS) && core.HIT_REGIONS.length ? core.HIT_REGIONS : ['head', 'torso', 'lower'];
    const reactionDurationsByTarget = Object.fromEntries(targets.map(({id, binding}) => [id,
      Object.fromEntries(['hit', 'dodge', 'parry'].map(role => {
        let maxDur = 0;
        for (const region of regions) {
          const clip = boundReactionClip(actionsById, binding, role, region);
          if (clip) maxDur = Math.max(maxDur, clipDuration(core, clip));
        }
        return [role, maxDur];
      }))]));

    // Battle time and all action bars freeze while a PRO presentation plays,
    // so attack clips always play at their authored 1.0x duration regardless of
    // weapon attack interval.
    const sequence = buildAttackSequence(core, actionsById, actorBinding, segments, options);
    if (sequence) {
      const span = sequence.baseDurationMs;
      const count = Array.isArray(segments) && segments.length ? segments.length : 1;
      const strikeBySegment = new Map(sequence.stages.filter(st => st.stageKind === 'strike')
        .map(st => [st.segmentIndex, st]));
      const impacts = Array.from({length:count}, (_, segmentIndex) => {
        const stage = strikeBySegment.get(segmentIndex);
        if (!stage) {
          const baseAtMs = span * (segmentIndex + 1) / (count + 1);
          return {segmentIndex, atMs:clamp(Math.round(baseAtMs), 0, span), markerId:'', clipId:''};
        }
        const markers = clipMarkers(core, stage.clip);
        const requested = stage.requestedMarkerId;
        const marker = requested
          ? markers.find(item => item.id === requested)
          : markers[0] || null;
        const localAtMs = marker
          ? stage.clip.timeline.duration * marker.u / core.TIMELINE_BASIS
          : stage.durationMs * 0.5;
        const atMs = clamp(Math.round(stage.startMs + localAtMs), 0, span);
        const qualifiedMarkerId = marker ? `s${stage.index}:${marker.id}` : '';
        return {segmentIndex, atMs, markerId:qualifiedMarkerId, clipId:stage.clip.id,
          ...(marker?.hitRegion ? {hitRegion:marker.hitRegion} : {})};
      });
      const effectClips = [];
      for (const stage of sequence.stages) {
        for (const effect of (stage.clip.timeline?.effects || [])) {
          if (!effectVisible(core, effect)) continue;
          const first = effect.frames[0], last = effect.frames[effect.frames.length - 1];
          const toMs = u => Math.round(stage.startMs + stage.clip.timeline.duration * u / core.TIMELINE_BASIS);
          const startAtMs = clamp(toMs(first.u), 0, span);
          const endAtMs = Math.max(startAtMs + 1, toMs(last.u));
          const rawMarkerId = effect.condition?.markerId || '';
          effectClips.push({
            id:`s${stage.index}:${effect.id}`,
            startAtMs,
            durationMs:Math.max(1, endAtMs - startAtMs),
            markerId:rawMarkerId ? `s${stage.index}:${rawMarkerId}` : '',
            outcome:effect.condition?.outcome || 'always'
          });
        }
      }
      const primaryClipId = sequence.stages.find(st => st.stageKind === 'strike')?.clip.id || sequence.stages[0]?.clip.id || '';
      return {clipId:primaryClipId, attackDurationMs:span, durationMs:span, composed:true,
        impacts, reactionDurationsByTarget,
        ...(effectClips.length ? {effectClips} : {})};
    }

    const action = boundClip(actionsById, actorBinding, 'attack', 'active');
    const markers = clipMarkers(core, action);
    const span = clipDuration(core, action);
    const count = Array.isArray(segments) && segments.length ? segments.length : 1;
    const impacts = Array.from({length:count}, (_, segmentIndex) => {
      const requested = validId(segments?.[segmentIndex]?.markerId);
      const marker = requested
        ? markers.find(item => item.id === requested)
        : markers[segmentIndex] || null;
      // A deleted explicit marker falls back to a regular time. It must not
      // quietly choose another impact point and make a different authored hit.
      const baseAtMs = marker && action
        ? action.timeline.duration * marker.u / core.TIMELINE_BASIS
        : span * (segmentIndex + 1) / (count + 1);
      const atMs = Math.round(baseAtMs);
      return {segmentIndex, atMs:clamp(atMs, 0, span), markerId:marker?.id || '', clipId:action?.id || '',
        ...(marker?.hitRegion ? {hitRegion:marker.hitRegion} : {})};
    });
    const effectClips = (action?.timeline?.effects || [])
      .filter(effect => effectVisible(core, effect))
      .map(effect => {
        const first = effect.frames[0], last = effect.frames[effect.frames.length - 1];
        const toMs = u => Math.round(action.timeline.duration * u / core.TIMELINE_BASIS);
        const startAtMs = toMs(first.u);
        return {id:effect.id, startAtMs, durationMs:Math.max(1, toMs(last.u) - startAtMs),
          markerId:effect.condition?.markerId || '', outcome:effect.condition?.outcome || 'always'};
      });
    return {clipId:action?.id || '', attackDurationMs:span, durationMs:span,
      impacts, reactionDurationsByTarget,
      ...(effectClips.length ? {effectClips} : {})};
  }

  function resolveComposedStrikePositions(actorAnchor, engageRoot, engageGround, authoredRoot, authoredGround) {
    const relX = authoredRoot.x - actorAnchor.x;
    const relY = authoredRoot.y - actorAnchor.y;
    const relGroundX = authoredGround.x - actorAnchor.x;
    const relGroundY = authoredGround.y - actorAnchor.y;
    // Authored vertical lift in strike clips is measured above ground (vertical = 0),
    // not as an incremental offset on top of a mid-air startup ending altitude.
    return {
      rootPosition: {x:engageRoot.x + relX, y:engageGround.y + relY},
      groundPosition: {x:engageGround.x + relGroundX, y:engageGround.y + relGroundY}
    };
  }

  function create({stage = null, native = globalThis.jiuzhouNative, core = defaultCore, onImpact = null} = {}) {
    if (!core?.evaluateTimeline || !core?.rig) throw new Error('Paperdoll2Core 尚未加载');
    const doc = typeof document !== 'undefined' ? document : null;
    let library = core.defaultLibrary();
    let revision = null;
    const preparedActions = nextLibrary => new Map(nextLibrary.timelineActions.map(action =>
      [action.id, {...action, timeline:core.upgradeTimeline(action.timeline)}]));
    let actionsById = preparedActions(library);
    let layer = null;
    let canvas = null;
    let shadowLayer = null;
    let effectBehindLayer = null;
    let effectFrontLayer = null;
    let disposed = false;
    let generation = 0;
    let assetSerial = 0;
    let clockMs = 0;
    let lastWallAt = null;
    let lastCompleted = null;
    const bindings = new Map();
    const units = new Map();
    const actors = new Map();
    let assets = new Map();
    const assetTemplates = new WeakMap();

    function make(name, attrs = {}) {
      const node = doc.createElementNS(SVG_NS, name);
      for (const [key, value] of Object.entries(attrs)) if (value !== null && value !== undefined) node.setAttribute(key, String(value));
      return node;
    }

    function makeShadow(id) {
      const node = make('ellipse', {class:'paperdoll-battle-shadow',
        'data-paperdoll-shadow-unit':id});
      shadowLayer.append(node);
      return node;
    }

    function paintShadow(actor, data) {
      const node = actor.shadowNode;
      if (!node || !actor.anchor) return;
      const ground = data.groundPosition || actor.anchor;
      const height = actor.anchor.bodyHeight;
      const rise = Math.max(0, ground.y - (data.rootPosition?.y ?? ground.y));
      const size = clamp(1 - rise / height * .3, .55, 1);
      node.setAttribute('cx', String(ground.x));
      node.setAttribute('cy', String(ground.y));
      node.setAttribute('rx', String(Math.max(6, height * .3) * size));
      node.setAttribute('ry', String(Math.max(2, height * .055) * size));
    }

    function stageLayer() {
      if (!stage || !doc) return null;
      return stage.matches?.('[data-role="paperdoll-layer"]')
        ? stage : stage.querySelector?.('[data-role="paperdoll-layer"]');
    }

    function setStage(nextStage) {
      stage = nextStage || null;
      const nextLayer = stageLayer();
      if (nextLayer === layer && canvas?.isConnected) return;
      layer = nextLayer;
      canvas = null;
      shadowLayer = null;
      effectBehindLayer = null;
      effectFrontLayer = null;
      if (!layer) return;
      layer.replaceChildren();
      canvas = make('svg', {class:'paperdoll-battle-canvas', 'aria-hidden':'true', focusable:'false',
        preserveAspectRatio:'none'});
      layer.append(canvas);
      shadowLayer = make('g', {class:'paperdoll-battle-shadows'});
      effectBehindLayer = make('g', {class:'paperdoll-battle-timeline-effects-behind'});
      effectFrontLayer = make('g', {class:'paperdoll-battle-timeline-effects-front'});
      canvas.append(shadowLayer, effectBehindLayer, effectFrontLayer);
      for (const [id, actor] of actors) {
        actor.shadowNode = makeShadow(id);
        actor.node = make('g', {'data-paperdoll-unit':id,
          class:`paperdoll-battle-actor ${actor.team === 'enemy' ? 'enemy' : 'ally'}`});
        actor.signature = '';
        canvas.insertBefore(actor.node, effectFrontLayer);
        paintShadow(actor, {groundPosition:actor.anchor, rootPosition:actor.anchor});
      }
    }

    function actionFor(unitId, role, category, region = 'torso') {
      const binding = bindings.get(String(unitId)) || bindingFrom(units.get(String(unitId))?.unit);
      return REACTION_ROLES.has(category)
        ? boundReactionClip(actionsById, binding, category, region)
        : boundClip(actionsById, binding, role, category);
    }

    function setBindings(unitId, value) {
      const key = String(unitId || '');
      if (!key) return;
      const current = bindings.get(key) || bindingFrom(units.get(key)?.unit);
      const next = {...current};
      for (const field of BINDING_KEYS) if (own(value, field)) next[field] = validId(value[field]);
      bindings.set(key, next);
      const actor = actors.get(key);
      if (actor) actor.signature = '';
    }

    function actions() { return actionCatalog(core, library); }

    function allAssetRefs(nextLibrary) {
      const refs = new Map();
      for (const action of nextLibrary.timelineActions || []) {
        for (const frame of action.timeline?.frames || []) {
          for (const attachment of frame.attachments || []) {
            if (attachment.assetId) refs.set(attachment.assetId, attachment.kind === 'effect' ? 'effect' : 'weapon');
          }
        }
        for (const effect of action.timeline?.effects || [])
          if (effect.assetId) refs.set(effect.assetId, 'timeline_effect');
      }
      return refs;
    }

    async function load() {
      if (disposed) return actions();
      const ticket = ++generation;
      if (!native?.loadPaperdoll2) return actions();
      const loaded = await native.loadPaperdoll2();
      if (loaded?.error) throw new Error(loaded.error);
      const next = core.upgradeLibrary(loaded?.library || loaded);
      core.validateLibrary(next);
      if (disposed || ticket !== generation) return actions();
      const nextAssets = new Map(assets);
      const refs = allAssetRefs(next);
      if (native.loadPaperdoll2Asset) {
        await Promise.all([...refs].map(async ([assetId, kind]) => {
          try {
            const asset = await native.loadPaperdoll2Asset(assetId, kind);
            if (asset && !asset.error) nextAssets.set(assetId, asset);
          } catch (_) { /* A missing asset leaves a visible placeholder. */ }
        }));
      }
      if (disposed || ticket !== generation) return actions();
      // Commit the clip catalogue and all available SVGs together. Active
      // playback keeps its earlier Map and clip snapshot until it finishes.
      library = next;
      revision = loaded?.revision ?? null;
      actionsById = preparedActions(next);
      assets = nextAssets;
      for (const actor of actors.values()) actor.signature = '';
      return actions();
    }

    function anchorFor(unit, geometry) {
      const id = String(unit?.config?.id || unit?.id || '');
      const actor = geometry?.actors?.get?.(id) || geometry?.actors?.[id];
      if (actor) return {x:finite(actor.x, 0), y:finite(actor.y, 0),
        bodyHeight:clamp(finite(actor.bodyHeight, 80), 20, 250),
        facing:actor.facing === -1 ? -1 : 1};
      const card = geometry?.cards?.get?.(id) || geometry?.cards?.[id];
      if (card) return {x:finite(card.x, 0), y:finite(card.y, 0) + finite(card.radius, 20) * 2.8,
        bodyHeight:clamp(finite(card.radius, 20) * 5.5, 35, 150),
        facing:(unit?.config?.team || unit?.team) === 'enemy' ? -1 : 1};
      return null;
    }

    let stageFormationCenters = null;
    function syncUnits(nextUnits, geometry) {
      if (!canvas) setStage(stage);
      if (!canvas) return;
      stageFormationCenters = geometry?.formationCenters || null;
      const width = Math.max(1, finite(geometry?.width, stage?.clientWidth || 1));
      const height = Math.max(1, finite(geometry?.height, stage?.clientHeight || 1));
      if (canvas.getAttribute('viewBox') !== `0 0 ${width} ${height}`)
        canvas.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const visible = new Set();
      for (const unit of (Array.isArray(nextUnits) ? nextUnits : []).slice(0, MAX_ACTORS)) {
        const id = String(unit?.config?.id || unit?.id || '');
        if (!id) continue;
        const anchor = anchorFor(unit, geometry);
        if (!anchor) continue;
        visible.add(id);
        units.set(id, {unit, anchor});
        const prevBinding = bindings.get(id);
        const nextBinding = bindingFrom(unit);
        const bindingChanged = !prevBinding || BINDING_KEYS.some(key => (prevBinding[key] || '') !== (nextBinding[key] || ''));
        bindings.set(id, nextBinding);
        if (!actors.has(id)) {
          const node = make('g', {'data-paperdoll-unit':id,
            class:`paperdoll-battle-actor ${(unit?.config?.team || unit?.team) === 'enemy' ? 'enemy' : 'ally'}`});
          canvas.insertBefore(node, effectFrontLayer);
          actors.set(id, {node, shadowNode:makeShadow(id), active:null, reaction:null, reactionQueue:[], lastSample:null, signature:'', lastU:-1,
            statusRole:'', statusStartedAt:clockMs,
            currentRoot:{x:anchor.x,y:anchor.y}});
        }
        const actor = actors.get(id);
        if (bindingChanged) actor.signature = '';
        const state = unit?.runtime?.state;
        const dead = state === 'dead' || unit?.runtime?.alive === false || unit?.runtime?.hp <= 0;
        const downed = !dead && state === 'downed';
        const dynamicControlled = Array.isArray(unit?.runtime?.statuses) && unit.runtime.statuses.some(inst =>
          Array.isArray(inst?.effects) && inst.effects.some(e => e && e.type === 'control' && (e.controlKind === 'stun' || e.controlKind === 'knockdown')));
        const controlled = !dead && !downed && (unit?.config?.stunned === true || dynamicControlled);
        const statusRole = dead ? 'dead' : downed ? 'downed' : controlled ? 'controlled' : '';
        if (actor.statusRole !== statusRole) {
          actor.statusRole = statusRole;
          actor.statusStartedAt = clockMs;
          actor.signature = '';
          if (statusRole) {
            actor.active = null;
            if (statusRole !== 'controlled') {
              actor.reaction = null;
              actor.reactionQueue.length = 0;
            }
          }
        }
        actor.node.classList.toggle('dead', dead);
        actor.node.classList.toggle('downed', downed);
        const statusClip = statusRole ? actionFor(id, statusRole, statusRole) : null;
        actor.node.classList.toggle('paperdoll-status-animated', Boolean(statusClip));
        if (statusRole) actor.node.setAttribute('data-paperdoll-status', statusRole);
        else actor.node.removeAttribute('data-paperdoll-status');
        if ((dead || downed) && !statusClip) actor.node.setAttribute('transform',
          `rotate(${anchor.facing * 80} ${anchor.x} ${anchor.y})`);
        else actor.node.removeAttribute('transform');
        actor.anchor = anchor;
        if (!actor.active && !actor.reaction) actor.currentRoot = {x:anchor.x,y:anchor.y};
        if (!actor.active && !actor.reaction)
          paintShadow(actor, {groundPosition:anchor, rootPosition:anchor});
        actor.team = unit?.config?.team || unit?.team || 'ally';
      }
      for (const [id, actor] of actors) if (!visible.has(id)) {
        actor.node.remove(); actor.shadowNode?.remove();
        actors.delete(id); units.delete(id); bindings.delete(id);
      }
    }

    function planFor({actor, source, targetId, segments, intervalMs, bindingOverride} = {}) {
      if (source && source !== 'basic_main' && !bindingOverride) return planAction(core, new Map(), {}, {}, segments);
      const actorId = String(actor?.config?.id || actor?.id || '');
      const target = units.get(String(targetId || ''))?.unit;
      const enemyBindings = [...units.entries()]
        .filter(([id, value]) => id !== String(targetId || '')
          && value.unit?.config?.team !== actor?.config?.team
          && value.unit?.runtime?.state !== 'dead'
          && value.unit?.runtime?.alive !== false)
        .map(([id, value]) => ({id, binding:bindings.get(id) || bindingFrom(value.unit)}));
      const baseBinding = bindings.get(actorId) || bindingFrom(actor);
      const effectiveBinding = bindingOverride ? {...baseBinding, ...bindingOverride} : baseBinding;
      return planAction(core, actionsById,
        effectiveBinding,
        bindings.get(String(targetId || '')) || bindingFrom(target), segments,
        enemyBindings, String(targetId || ''), {intervalMs});
    }

    function beginPlayback(actor, clip, event, sequence = null) {
      if (!actor) return false;
      const hasContent = Boolean(sequence || clip);
      const target = actors.get(String(event?.targetId || ''));
      const hasContact = Boolean(hasContent && target && Math.abs(target.anchor.x - actor.anchor.x) > 1);
      // Preserve each hit region's horizontal center in body-height units so
      // melee attacks align to the target's head/torso/lower core instead of
      // being pushed away by outstretched limbs, and survive viewport resizes.
      const regionRatios = hasContact ? targetRegionRatios(target) : null;
      const contact = regionRatios ? {
        targetId:String(event.targetId),
        edgeRatio:regionRatios.torso,
        regionRatios,
        geometryKey:'', knots:[]
      } : null;
      const reactionClipsByTarget = new Map([...actors.keys()].map(id => [id, {
        hitHead:actionFor(id, 'hit', 'hit', 'head'), hitTorso:actionFor(id, 'hit', 'hit', 'torso'),
        hitLower:actionFor(id, 'hit', 'hit', 'lower'),
        dodgeHead:actionFor(id, 'dodge', 'dodge', 'head'), dodgeTorso:actionFor(id, 'dodge', 'dodge', 'torso'),
        dodgeLower:actionFor(id, 'dodge', 'dodge', 'lower'),
        parryHead:actionFor(id, 'parry', 'parry', 'head'), parryTorso:actionFor(id, 'parry', 'parry', 'torso'),
        parryLower:actionFor(id, 'parry', 'parry', 'lower')
      }]));
      const targetAnchors = new Map([...actors].map(([id, item]) => [id, {...item.anchor}]));
      const plannedAttackDurationMs = positiveFinite(event?.attackDurationMs, null);
      const sequenceEffectMap = new Map();
      const sequenceOrderMap = new Map();
      if (sequence) {
        let ord = 0;
        for (const stage of sequence.stages) {
          for (const effect of (stage.clip.timeline?.effects || [])) {
            if (!effectVisible(core, effect)) continue;
            const key = `s${stage.index}:${effect.id}`;
            sequenceEffectMap.set(key, {stage, clip:effect});
            sequenceOrderMap.set(key, ord++);
          }
        }
      }
      actor.stanceBlendFrom = null;
      actor.active = {clip, sequence, sequenceEffectMap, sequenceOrderMap, stageLastU:new Map(),
        assets, kind:'attack', startedAt:clockMs, event, lastU:-1,
        entryBlendFrom:actor.lastSample ? {pose:actor.lastSample.pose, visibility:actor.lastSample.visibility,
          attachments:actor.lastSample.attachments, rootPosition:actor.lastSample.rootPosition,
          groundPosition:actor.lastSample.groundPosition} : null,
        entryBlendMs:STAGE_BLEND_MS,
        executionId:event?.executionId || '', contact, reactionClipsByTarget,
        attackDurationMs:plannedAttackDurationMs,
        attackElapsedMs:null, syncedToPresentation:false, effectInstances:[], effectElapsedMs:0,
        effectOrigin:{...actor.anchor}, effectTargetAnchors:targetAnchors};
      actor.signature = '';
      // The scene is one SVG across all grid cells. Put the travelling
      // attacker above the other figures while its action is playing.
      if (hasContent && actor.node.parentNode === canvas) canvas.insertBefore(actor.node, effectFrontLayer);
      return hasContent;
    }

    function playAction(event, bindingOverride = null) {
      if (event?.source && event.source !== 'basic_main' && !bindingOverride) return false;
      const id = String(event?.actorId || '');
      const actor = actors.get(id);
      const unitEntry = units.get(id);
      const baseBinding = bindings.get(id) || bindingFrom(unitEntry?.unit);
      const binding = bindingOverride ? {...baseBinding, ...bindingOverride} : baseBinding;
      const segments = Array.isArray(event?.segments) && event.segments.length
        ? event.segments : (bindingOverride ? null : unitEntry?.unit?.config?.basicSegments);
      const sequence = buildAttackSequence(core, actionsById, binding, segments);
      if (sequence) {
        const primaryClip = sequence.stages.find(st => st.stageKind === 'strike')?.clip || sequence.stages[0]?.clip || null;
        return beginPlayback(actor, primaryClip, event, sequence);
      }
      const clip = bindingOverride ? boundClip(actionsById, binding, 'attack', 'active') : actionFor(id, 'attack', 'active');
      return beginPlayback(actor, clip, event, null);
    }

    function completeAction(event) {
      const actor = actors.get(String(event?.actorId || ''));
      const playback = actor?.active;
      if (!playback || playback.executionId !== event?.executionId) return false;
      const fallbackDuration = playback.sequence ? playback.sequence.baseDurationMs : clipDuration(core, playback.clip);
      const duration = Math.max(0, finite(event.durationMs, fallbackDuration));
      clockMs = Math.max(clockMs, playback.startedAt + duration);
      if (playback.sequence) {
        const fallbackOffset = actor.currentRoot && actor.anchor
          ? {dx: actor.currentRoot.x - actor.anchor.x, dy: actor.currentRoot.y - actor.anchor.y}
          : {dx:0, dy:0};
        for (const stage of playback.sequence.stages) {
          emitStageImpacts(actor, playback, stage, core.lastKeyframeU(stage.clip.timeline), fallbackOffset);
        }
      } else if (playback.clip) {
        emitImpacts(actor, playback, core.lastKeyframeU(playback.clip.timeline));
      }
      actor.stanceBlendFrom = actor.lastSample ? {
        sample:{pose:actor.lastSample.pose, visibility:actor.lastSample.visibility,
          attachments:actor.lastSample.attachments, rootPosition:actor.lastSample.rootPosition,
          groundPosition:actor.lastSample.groundPosition},
        startedAt:clockMs, durationMs:STANCE_RETURN_BLEND_MS
      } : null;
      actor.active = null;
      actor.currentRoot = {x:actor.anchor.x,y:actor.anchor.y};
      actor.signature = '';
      lastCompleted = {executionId:event.executionId, clockMs};
      return true;
    }

    function playReaction(result) {
      const id = String(result?.targetId || '');
      const actor = actors.get(id);
      const role = result?.hit?.success === false || result?.hit === false || result?.outcome === 'dodge'
        ? 'dodge' : result?.parry?.success || result?.outcome === 'parry' ? 'parry' : 'hit';
      const attacker = actors.get(String(result?.actorId || ''));
      const active = attacker?.active && attacker.active.executionId === result?.executionId
        ? attacker.active : null;
      const region = core.HIT_REGIONS.includes(result?.hitRegion) ? result.hitRegion : core.DEFAULT_HIT_REGION;
      const reactionKey = reactionBindingKey(role, region);
      const clip = active ? active.reactionClipsByTarget.get(id)?.[reactionKey] : actionFor(id, role, role, region);
      if (!actor || !clip) return false;
      if (active && Number.isFinite(Number(result?.impactAtMs))) {
        const root = actor.currentRoot || actor.anchor;
        const snapshots = active.targetRootsAtImpact || (active.targetRootsAtImpact = new Map());
        snapshots.set(`${id}:${Number(result.impactAtMs)}`, {root:{x:root.x,y:root.y},
          facing:actor.anchor.facing, bodyHeight:actor.anchor.bodyHeight});
      }
      const scheduledAt = active
        ? active.startedAt + Math.max(0, finite(result?.impactAtMs, 0))
        : clockMs;
      actor.reactionQueue.length = 0;
      actor.reaction = {clip, assets:active?.assets || assets, kind:'reaction', startedAt:scheduledAt,
        event:result, lastU:-1, blendFrom:actor.lastSample, blendDurationMs:40};
      actor.signature = '';
      return true;
    }

    function timelineContext(actor, playback) {
      const anchor = actor.anchor;
      const targetId = playback?.kind === 'reaction' ? playback.event?.actorId : playback?.event?.targetId;
      const target = units.get(String(targetId || ''))?.anchor || anchor;
      // Reaction retreat follows the defender's ground row rather than the
      // diagonal to the attacker's original slot. Authored offsets still control Y.
      const targetY = playback?.kind === 'reaction' ? anchor.y : target.y;
      return {actorAnchor:{x:anchor.x, y:anchor.y}, targetAnchor:{x:target.x, y:targetY},
        bodyHeight:anchor.bodyHeight, actorFacing:anchor.facing,
        actorForward:{x:anchor.facing, y:0}};
    }

    function targetRegionRatios(target) {
      const unitId = target?.node?.getAttribute?.('data-paperdoll-unit') || '';
      const stanceClip = unitId ? actionFor(unitId, 'stance', 'stance') : null;
      const useLive = !target?.active && !target?.reaction && target?.lastSample?.pose;
      const pose = (useLive ? target.lastSample.pose : stanceClip?.timeline?.frames?.[0]?.pose)
        || target?.lastSample?.pose || core.base;
      const facing = target?.anchor?.facing === -1 ? -1 : 1;
      const joints = core.rig(pose);
      const ratioOf = region => typeof core.hitRegionTargetOffsetRatio === 'function'
        ? core.hitRegionTargetOffsetRatio(pose, region, facing, joints)
        : 0;
      return {
        head: ratioOf('head'),
        torso: ratioOf('torso'),
        lower: ratioOf('lower')
      };
    }

    function contactTargetX(target, contact, region) {
      const resolved = core.HIT_REGIONS?.includes(region) ? region : (core.DEFAULT_HIT_REGION || 'torso');
      const ratio = Number.isFinite(contact?.regionRatios?.[resolved])
        ? contact.regionRatios[resolved]
        : finite(contact?.edgeRatio, 0);
      return target.anchor.x + ratio * target.anchor.bodyHeight;
    }

    function contactKnots(actor, playback, context) {
      const contact = playback?.kind === 'attack' ? playback.contact : null;
      const target = contact && actors.get(contact.targetId);
      if (!target) return null;
      const key = [playback.clip?.id || '', actor.anchor.x, actor.anchor.y, actor.anchor.bodyHeight, actor.anchor.facing,
        target.anchor.x, target.anchor.y, target.anchor.bodyHeight].join(':');
      if (contact.geometryKey === key) return contact.knots;
      const lastU = core.lastKeyframeU(playback.clip.timeline);
      const knots = new Map([[0, {dx:0, dy:0}], [lastU, {dx:0, dy:0}]]);
      const groundYAt = u => {
        const motion = core.rootMotionAt(playback.clip.timeline, u);
        return motion.mode === 'none'
          ? core.resolveKeyframePosition({
            ...core.frameAtProgress(playback.clip.timeline, u).position, vertical:0
          }, context).y
          : core.resolveRootMotion({...motion, vertical:0}, context).y;
      };
      const direction = Math.sign(target.anchor.x - actor.anchor.x) || actor.anchor.facing;
      const meleeMarkerUs = new Set();
      let previousU = 0;
      for (const marker of [...(playback.clip.timeline.markers || [])]
        .filter(item => item.kind === 'impact' && item.u <= lastU)
        .sort((a, b) => a.u - b.u
          || Number(impactAttackType(a) === 'ranged') - Number(impactAttackType(b) === 'ranged'))) {
        const attackType = impactAttackType(marker);
        if (!attackType) continue;
        if (attackType === 'ranged') {
          // A ranged impact uses the authored position even between melee contacts.
          knots.set(marker.u, {dx:0, dy:0});
          previousU = marker.u;
          continue;
        }
        meleeMarkerUs.add(marker.u);
        const point = core.impactPointAt(playback.clip.timeline, marker, context);
        if (!point || !Number.isFinite(point.x)) continue;
        const markerOrigin = core.impactOriginAt(playback.clip.timeline, marker, context);
        const region = typeof core.attackPointRegion === 'function' ? core.attackPointRegion(marker) : 'torso';
        const targetX = contactTargetX(target, contact, region);
        const markerShift = {dx:targetX - point.x,
          dy:target.anchor.y - groundYAt(marker.u)};
        // The author's forward-most root frame can precede the impact frame.
        // Reach the corrected contact position by that frame so the actor
        // does not briefly surge through the target before the purple point.
        // Frames explicitly authored behind the target (progress > 1) are excluded.
        let peak = null;
        const motionPoints = playback.clip.timeline.rootMotion?.points || [];
        for (const frame of [...playback.clip.timeline.frames, ...motionPoints]) {
          if (frame.u <= previousU || frame.u >= marker.u) continue;
          const authoredProgress = Number(frame.position?.progress ?? frame.progress ?? 0);
          if (authoredProgress > 1.0001) continue;
          const root = core.impactOriginAt(playback.clip.timeline, frame.u, context);
          if (direction * (root.x - markerOrigin.x) > .01
            && (!peak || direction * root.x > direction * peak.x))
            peak = {u:frame.u, x:root.x};
        }
        if (peak) knots.set(peak.u, {
          dx:markerShift.dx + markerOrigin.x - peak.x,
          dy:target.anchor.y - groundYAt(peak.u)
        });
        knots.set(marker.u, markerShift);
        previousU = marker.u;
      }
      // Keyframes explicitly authored behind the target (progress > 1) and not themselves
      // melee impact points must not be pulled back onto the target by a preceding
      // melee contact's negative dx alignment shift.
      if (playback.clip.timeline.rootMotion?.mode === 'none') {
        for (const frame of (playback.clip.timeline.frames || [])) {
          if (frame.u <= 0 || frame.u >= lastU || meleeMarkerUs.has(frame.u)) continue;
          if (Number(frame.position?.progress || 0) > 1.0001) {
            knots.set(frame.u, {dx:0, dy:target.anchor.y - groundYAt(frame.u)});
          }
        }
      }
      contact.geometryKey = key;
      contact.knots = [...knots].map(([u, shift]) => ({u, ...shift})).sort((a, b) => a.u - b.u);
      return contact.knots;
    }

    function contactShift(actor, playback, u, context) {
      const knots = contactKnots(actor, playback, context);
      if (!knots?.length) return {dx:0, dy:0};
      if (u <= knots[0].u) return knots[0];
      for (let i = 1; i < knots.length; i++) {
        const right = knots[i];
        if (u > right.u) continue;
        const left = knots[i - 1];
        const t = clamp((u - left.u) / Math.max(1, right.u - left.u), 0, 1);
        const smooth = t * t * (3 - 2 * t);
        return {dx:left.dx + (right.dx - left.dx) * smooth,
          dy:left.dy + (right.dy - left.dy) * smooth};
      }
      return knots[knots.length - 1];
    }

    function emitImpacts(actor, playback, toU) {
      if (playback?.kind !== 'attack') return;
      const context = timelineContext(actor, playback);
      const events = core.impactEventsBetween(playback.clip.timeline, playback.lastU, toU, context);
      playback.lastU = toU;
      if (typeof onImpact !== 'function') return;
      for (const marker of events) {
        const shift = contactShift(actor, playback, marker.u, context);
        const point = marker.worldPoint ? {...marker.worldPoint,
          x:marker.worldPoint.x + shift.dx, y:marker.worldPoint.y + shift.dy} : null;
        onImpact({actorId:actor.node.getAttribute('data-paperdoll-unit'),
          executionId:playback.executionId, markerId:marker.id, point});
      }
    }

    function emitStageImpacts(actor, playback, stage, toU, rootOffset = {dx:0, dy:0}) {
      if (playback?.kind !== 'attack' || !stage?.clip) return;
      const prevU = playback.stageLastU?.has(stage.index) ? playback.stageLastU.get(stage.index) : -1;
      const context = timelineContext(actor, playback);
      const events = core.impactEventsBetween(stage.clip.timeline, prevU, toU, context);
      playback.stageLastU?.set(stage.index, toU);
      if (typeof onImpact !== 'function') return;
      for (const marker of events) {
        const point = marker.worldPoint ? {...marker.worldPoint,
          x:marker.worldPoint.x + rootOffset.dx, y:marker.worldPoint.y + rootOffset.dy} : null;
        onImpact({actorId:actor.node.getAttribute('data-paperdoll-unit'),
          executionId:playback.executionId, markerId:`s${stage.index}:${marker.id}`, point});
      }
    }

    function blendSamplePose(data, fromSample, blend) {
      if (!fromSample || blend >= 1) return data;
      const targetPose = data.pose, targetAttachments = data.attachments;
      const blendedPose = core.interpolate(fromSample.pose || targetPose, targetPose, blend);
      return {
        ...data,
        pose:blendedPose,
        visibility:blend < .5 ? (fromSample.visibility || data.visibility) : data.visibility,
        attachments:core.interpolateAttachmentStates(fromSample.attachments || [], targetAttachments || [], blend, blend),
        attachmentTransforms:core.interpolateAttachments(fromSample.pose || targetPose, fromSample.attachments || [], targetPose, targetAttachments || [], blend, blend, blendedPose)
      };
    }

    function stageMeleeContactOffset(actor, playback, stage, baseRoot, context, baseGround = baseRoot) {
      if (!playback?.contact || !stage?.clip) return null;
      const target = actors.get(playback.contact.targetId);
      if (!target) return null;
      const markers = clipMarkers(core, stage.clip);
      const meleeMarker = markers.find(m => m.attackType === 'melee');
      if (!meleeMarker) return null;
      const rawMarker = (stage.clip.timeline.markers || []).find(m => m.id === meleeMarker.id);
      if (!rawMarker) return null;
      const targetX = contactTargetX(target, playback.contact, meleeMarker.hitRegion);
      const localPoint = rawMarker.payload?.point;
      if (!localPoint || localPoint.space !== 'actor_local') return null;
      const authoredOrigin = core.impactOriginAt(stage.clip.timeline, rawMarker, context);
      const relativeOriginDx = authoredOrigin.x - actor.anchor.x;
      const facing = context.actorFacing === -1 ? -1 : 1;
      const pointAtAnchorX = baseRoot.x + relativeOriginDx + facing * localPoint.x * context.bodyHeight;
      const groundY = Number.isFinite(baseGround?.y) ? baseGround.y : actor.anchor.y;
      return {dx:targetX - pointAtAnchorX, dy:target.anchor.y - groundY};
    }

    function lerpPoint(from, to, mix) {
      const fx = from?.x ?? to.x, fy = from?.y ?? to.y;
      return {x:fx + (to.x - fx) * mix, y:fy + (to.y - fy) * mix};
    }

    function sampleComposedAttack(actor, playback, authoredTime, context) {
      const stages = playback.sequence.stages;
      const clampedTotal = clamp(authoredTime, 0, playback.sequence.baseDurationMs);
      const resolveStageRoot = (stage, data) => {
        const useKf = data.rootMotion?.mode === 'none';
        const root = useKf ? core.resolveKeyframePosition(data.position, context) : data.rootPosition;
        const ground = useKf ? core.resolveKeyframePosition({...data.position, vertical:0}, context)
          : core.resolveRootMotion({...data.rootMotion, vertical:0}, context);
        return {root, ground};
      };
      const firstMeleeStrike = stages.find(st => st.stageKind === 'strike'
        && clipMarkers(core, st.clip).some(m => m.attackType === 'melee'));
      let carryRoot = {x:actor.anchor.x, y:actor.anchor.y};
      let carryGround = {x:actor.anchor.x, y:actor.anchor.y};
      // Engagement anchor for all reusable strike clips so multi-strike sequences
      // stay anchored at combat contact instead of accumulating backward drift.
      let engageRoot = {x:actor.anchor.x, y:actor.anchor.y};
      let engageGround = {x:actor.anchor.x, y:actor.anchor.y};
      if (!stages.some(st => st.stageKind === 'startup') && firstMeleeStrike && playback.contact) {
        const shift = stageMeleeContactOffset(actor, playback, firstMeleeStrike, actor.anchor, context);
        if (shift) {
          engageRoot = {x:actor.anchor.x + shift.dx, y:actor.anchor.y + shift.dy};
          engageGround = {x:engageRoot.x, y:engageRoot.y};
        }
      }

      const evaluateStage = (stage, stageTime) => {
        const end = Math.max(1, core.lastKeyframeTime(stage.clip.timeline));
        const clampedStageTime = clamp(stageTime, 0, end);
        const u = clamp(Math.round(clampedStageTime / stage.clip.timeline.duration * core.TIMELINE_BASIS),
          0, core.lastKeyframeU(stage.clip.timeline));
        const data = core.evaluateTimeline(stage.clip.timeline, clampedStageTime, context);
        const {root:authoredRoot, ground:authoredGround} = resolveStageRoot(stage, data);
        let rootPosition = authoredRoot, groundPosition = authoredGround;
        if (stage.stageKind === 'startup') {
          const p = stage.durationMs > 0 ? clamp(clampedStageTime / stage.durationMs, 0, 1) : 1;
          const smooth = p * p * (3 - 2 * p);
          const endData = core.evaluateTimeline(stage.clip.timeline, end, context);
          const {root:startupEndRoot, ground:startupEndGround} = resolveStageRoot(stage, endData);
          const alignShift = firstMeleeStrike
            ? stageMeleeContactOffset(actor, playback, firstMeleeStrike, startupEndRoot, context, startupEndGround)
            : null;
          const sdx = alignShift ? alignShift.dx * smooth : 0;
          const sdy = alignShift ? alignShift.dy * smooth : 0;
          rootPosition = {x:authoredRoot.x + sdx, y:authoredRoot.y + sdy};
          groundPosition = {x:authoredGround.x + sdx, y:authoredGround.y + sdy};
        } else if (stage.stageKind === 'strike') {
          const role = activeRoleOf(core, stage.clip);
          if (role === 'full') {
            const contact = contactShift(actor, {...playback, clip:stage.clip}, u, context);
            rootPosition = {x:authoredRoot.x + contact.dx, y:authoredRoot.y + contact.dy};
            groundPosition = {x:authoredGround.x + contact.dx, y:authoredGround.y + contact.dy};
          } else {
            ({rootPosition, groundPosition} = resolveComposedStrikePositions(
              actor.anchor, engageRoot, engageGround, authoredRoot, authoredGround));
          }
        } else if (stage.stageKind === 'recovery') {
          const firstData = core.evaluateTimeline(stage.clip.timeline, 0, context);
          const {root:firstRoot, ground:firstGround} = resolveStageRoot(stage, firstData);
          const p = stage.durationMs > 0 ? clamp(clampedStageTime / stage.durationMs, 0, 1) : 1;
          const keep = 1 - p * p * (3 - 2 * p);
          rootPosition = {
            x:authoredRoot.x + (carryRoot.x - firstRoot.x) * keep,
            y:authoredRoot.y + (carryRoot.y - firstRoot.y) * keep
          };
          groundPosition = {
            x:authoredGround.x + (carryGround.x - firstGround.x) * keep,
            y:authoredGround.y + (carryGround.y - firstGround.y) * keep
          };
        }
        return {data, u, stageTime:clampedStageTime, authoredRoot, rootPosition, groundPosition};
      };

      let prevStageEndSample = null;
      for (let i = 0; i < stages.length; i++) {
        const stage = stages[i];
        // Smooth transition bridge between previous stage end and this stage start
        // (interpolates pose, attachments, AND actor world/ground position together).
        if (i > 0 && stage.bridgeInMs > 0 && clampedTotal < stage.startMs && prevStageEndSample) {
          const rawMix = clamp((clampedTotal - stage.bridgeStartMs) / stage.bridgeInMs, 0, 1);
          const smooth = rawMix * rawMix * (3 - 2 * rawMix);
          const nextStart = evaluateStage(stage, 0);
          const bridgedData = blendSamplePose(nextStart.data, prevStageEndSample, smooth);
          const rootPosition = lerpPoint(prevStageEndSample.rootPosition, nextStart.rootPosition, smooth);
          const groundPosition = lerpPoint(prevStageEndSample.groundPosition, nextStart.groundPosition, smooth);
          return {...bridgedData, rootPosition, groundPosition, context, clipId:stage.clip.id,
            assetSource:playback.assets || assets,
            effectClip:stage.clip, effectPlayback:playback, effectAuthoredTime:0,
            reactionSegmentIndex:null,
            bridgeActive:true, bridgeProgress:smooth,
            signature:`bridge:${stage.index}:${stage.clip.id}:${Math.round(clampedTotal)}:${rootPosition.x}:${rootPosition.y}:${actor.anchor.bodyHeight}:${actor.anchor.facing}:${revision}`};
        }

        const isActiveStage = clampedTotal < stage.endMs || i === stages.length - 1;
        const localMs = isActiveStage ? clamp(clampedTotal - stage.startMs, 0, stage.durationMs) : stage.durationMs;
        const evalRes = evaluateStage(stage, localMs);
        let {data, u, stageTime, authoredRoot, rootPosition, groundPosition} = evalRes;

        if (stage.stageKind === 'strike') {
          emitStageImpacts(actor, playback, stage,
            isActiveStage ? u : core.lastKeyframeU(stage.clip.timeline),
            {dx:rootPosition.x - authoredRoot.x, dy:rootPosition.y - authoredRoot.y});
        }

        if (!isActiveStage) {
          carryRoot = rootPosition;
          carryGround = groundPosition;
          if (stage.stageKind === 'startup') {
            engageRoot = rootPosition;
            engageGround = groundPosition;
          }
          prevStageEndSample = {
            pose:data.pose, visibility:data.visibility, attachments:data.attachments,
            rootPosition, groundPosition
          };
          continue;
        }

        if (i === 0 && playback.entryBlendFrom) {
          const blendWindow = Math.min(STAGE_BLEND_MS, Math.round(stage.durationMs * .35));
          if (blendWindow > 0 && stageTime < blendWindow) {
            const rawMix = clamp(stageTime / blendWindow, 0, 1);
            const smooth = rawMix * rawMix * (3 - 2 * rawMix);
            data = blendSamplePose(data, playback.entryBlendFrom, smooth);
            rootPosition = lerpPoint(playback.entryBlendFrom.rootPosition, rootPosition, smooth);
            groundPosition = lerpPoint(playback.entryBlendFrom.groundPosition, groundPosition, smooth);
          }
        }
        const stageEndU = Math.max(1, core.lastKeyframeU(stage.clip.timeline));
        const procSampleAtMs = ms => {
          const clampedMs = clamp(ms, 0, Math.max(1, stage.clip.timeline.duration));
          const local = clamp(clampedMs / Math.max(1, stage.clip.timeline.duration) * core.TIMELINE_BASIS / stageEndU * stage.durationMs, 0, stage.durationMs);
          const res = evaluateStage(stage, local);
          const mapped = pointMapper(res.data.pose, actor, {rootPosition:res.rootPosition, visibility:res.data.visibility});
          return {pose:res.data.pose, visibility:res.data.visibility, attachments:res.data.attachments, attachmentTransforms:res.data.attachmentTransforms, map:mapped.map, scale:mapped.scale, origin:res.rootPosition};
        };
        return {...data, rootPosition, groundPosition, context, clipId:stage.clip.id,
          assetSource:playback.assets || assets,
          effectClip:stage.clip, effectPlayback:playback, effectAuthoredTime:stageTime,
          procSampleAtMs,
          reactionSegmentIndex:null,
          signature:`seq:${stage.index}:${stage.clip.id}:${Math.round(stageTime)}:${rootPosition.x}:${rootPosition.y}:${actor.anchor.bodyHeight}:${actor.anchor.facing}:${revision}`};
      }
      return null;
    }

    function sample(actor, now) {
      if (actor.reaction && now - actor.reaction.startedAt >= clipDuration(core, actor.reaction.clip)) {
        actor.reaction = null;
        if (actor.statusRole === 'controlled') {
          actor.statusStartedAt = now;
          actor.signature = '';
        }
      }
      if (actor.active && (actor.active.clip || actor.active.sequence) && !actor.active.syncedToPresentation) {
        const expectedMs = positiveFinite(actor.active.attackDurationMs,
          actor.active.sequence ? actor.active.sequence.baseDurationMs : clipDuration(core, actor.active.clip));
        if (now - actor.active.startedAt > expectedMs) {
          if (actor.active.sequence) {
            const fallbackOffset = actor.currentRoot && actor.anchor
              ? {dx: actor.currentRoot.x - actor.anchor.x, dy: actor.currentRoot.y - actor.anchor.y}
              : {dx:0, dy:0};
            for (const stage of actor.active.sequence.stages)
              emitStageImpacts(actor, actor.active, stage, core.lastKeyframeU(stage.clip.timeline), fallbackOffset);
          } else if (actor.active.clip) {
            emitImpacts(actor, actor.active, core.lastKeyframeU(actor.active.clip.timeline));
          }
          actor.stanceBlendFrom = actor.lastSample ? {
            sample:{pose:actor.lastSample.pose, visibility:actor.lastSample.visibility,
              attachments:actor.lastSample.attachments, rootPosition:actor.lastSample.rootPosition,
              groundPosition:actor.lastSample.groundPosition},
            startedAt:now, durationMs:STANCE_RETURN_BLEND_MS
          } : null;
          actor.active = null;
        }
      }
      const unitId = actor.node.getAttribute('data-paperdoll-unit');
      const statusClip = actor.statusRole ? actionFor(unitId, actor.statusRole, actor.statusRole) : null;
      const visibleReaction = actor.reaction && now >= actor.reaction.startedAt ? actor.reaction : null;
      const reactionOverridesStatus = Boolean(visibleReaction && actor.statusRole === 'controlled');
      const usingStatusClip = Boolean(statusClip && !reactionOverridesStatus);
      const playback = usingStatusClip ? null : visibleReaction || (actor.active && (actor.active.clip || actor.active.sequence) ? actor.active : null);
      if (playback?.kind === 'attack' && playback.sequence) {
        const playbackElapsed = Number.isFinite(playback.attackElapsedMs)
          ? playback.attackElapsedMs : Math.max(0, now - (playback.startedAt || 0));
        const timeScale = attackTimeScale(core, playback);
        const context = timelineContext(actor, playback);
        const composed = sampleComposedAttack(actor, playback, playbackElapsed * timeScale, context);
        if (composed) return composed;
      }
      let clip = usingStatusClip ? statusClip : (playback?.clip || actionFor(unitId, 'stance', 'stance'));
      if (!clip) return {pose:core.base,
        visibility:DEFAULT_VISIBILITY(), attachments:[],
        attachmentTransforms:[], rootPosition:{x:actor.anchor.x, y:actor.anchor.y},
        groundPosition:{x:actor.anchor.x, y:actor.anchor.y},
        context:timelineContext(actor, playback), clipId:'', reactionSegmentIndex:null, assetSource:assets,
        signature:`default:${revision}:${actor.anchor.x}:${actor.anchor.y}`};
      const playbackElapsed = playback?.kind === 'attack' && Number.isFinite(playback.attackElapsedMs)
        ? playback.attackElapsedMs : Math.max(0, now - (playback?.startedAt || 0));
      const timeScale = playback?.kind === 'attack' ? attackTimeScale(core, playback) : 1;
      let authoredTime = usingStatusClip ? Math.max(0, now - actor.statusStartedAt)
        : playback ? playbackElapsed * timeScale : now;
      const end = Math.max(1, core.lastKeyframeTime(clip.timeline));
      if ((!playback && !usingStatusClip) || (usingStatusClip && clip.timeline?.playback?.loop === 'loop')) authoredTime %= end;
      authoredTime = clamp(authoredTime, 0, end);
      const context = timelineContext(actor, playback);
      let data = core.evaluateTimeline(clip.timeline, authoredTime, context);
      const u = clamp(Math.round(authoredTime / clip.timeline.duration * core.TIMELINE_BASIS),
        0, core.lastKeyframeU(clip.timeline));
      // Root-motion tracks override keyframe positions. Without a root-motion
      // track, the authored keyframe position is the actor's A-to-B path.
      // Use the same resolver as impactOriginAt so the body and hit point meet.
      const useKeyframePosition = data.rootMotion?.mode === 'none';
      const authoredRoot = useKeyframePosition
        ? core.resolveKeyframePosition(data.position, context)
        : data.rootPosition;
      const groundRoot = useKeyframePosition
        ? core.resolveKeyframePosition({...data.position, vertical:0}, context)
        : core.resolveRootMotion({...data.rootMotion, vertical:0}, context);
      const contact = contactShift(actor, playback, u, context);
      let rootPosition = {...authoredRoot,
        x:authoredRoot.x + contact.dx, y:authoredRoot.y + contact.dy};
      let groundPosition = {x:groundRoot.x + contact.dx, y:groundRoot.y + contact.dy};
      if(playback?.kind==='reaction'&&playback.blendFrom){
        const blend=clamp((now-playback.startedAt)/Math.max(1,playback.blendDurationMs||40),0,1);
        if(blend<1){
          const from=playback.blendFrom;
          data = blendSamplePose(data, from, blend);
          rootPosition={x:(from.rootPosition?.x??rootPosition.x)+(rootPosition.x-(from.rootPosition?.x??rootPosition.x))*blend,
            y:(from.rootPosition?.y??rootPosition.y)+(rootPosition.y-(from.rootPosition?.y??rootPosition.y))*blend};
          groundPosition={x:(from.groundPosition?.x??groundPosition.x)+(groundPosition.x-(from.groundPosition?.x??groundPosition.x))*blend,
            y:(from.groundPosition?.y??groundPosition.y)+(groundPosition.y-(from.groundPosition?.y??groundPosition.y))*blend};
        }
      } else if (!playback && !usingStatusClip && actor.stanceBlendFrom) {
        const sb = actor.stanceBlendFrom;
        const blend = clamp((now - sb.startedAt) / Math.max(1, sb.durationMs || STANCE_RETURN_BLEND_MS), 0, 1);
        if (blend < 1) {
          data = blendSamplePose(data, sb.sample, blend);
          rootPosition = {
            x:(sb.sample.rootPosition?.x ?? rootPosition.x) + (rootPosition.x - (sb.sample.rootPosition?.x ?? rootPosition.x)) * blend,
            y:(sb.sample.rootPosition?.y ?? rootPosition.y) + (rootPosition.y - (sb.sample.rootPosition?.y ?? rootPosition.y)) * blend
          };
          groundPosition = {
            x:(sb.sample.groundPosition?.x ?? groundPosition.x) + (groundPosition.x - (sb.sample.groundPosition?.x ?? groundPosition.x)) * blend,
            y:(sb.sample.groundPosition?.y ?? groundPosition.y) + (groundPosition.y - (sb.sample.groundPosition?.y ?? groundPosition.y)) * blend
          };
        } else {
          actor.stanceBlendFrom = null;
        }
      }
      if (playback?.kind === 'attack') {
        // This callback is visual only; the engine schedules and resolves hits.
        emitImpacts(actor, playback, u);
      }
      const procSampleAtMs = ms => {
        const clampedMs = clamp(ms, 0, end);
        const s = core.evaluateTimeline(clip.timeline, clampedMs, context);
        const su = clamp(Math.round(clampedMs / Math.max(1, clip.timeline.duration) * core.TIMELINE_BASIS), 0, core.lastKeyframeU(clip.timeline));
        const sAuthored = s.rootMotion?.mode === 'none' ? core.resolveKeyframePosition(s.position, context) : s.rootPosition;
        const sContact = contactShift(actor, playback, su, context);
        const sRoot = {x:sAuthored.x + sContact.dx, y:sAuthored.y + sContact.dy};
        const mapped = pointMapper(s.pose, actor, {rootPosition:sRoot, visibility:s.visibility});
        return {pose:s.pose, visibility:s.visibility, attachments:s.attachments, attachmentTransforms:s.attachmentTransforms, map:mapped.map, scale:mapped.scale, origin:sRoot};
      };
      return {...data, rootPosition, groundPosition, context, clipId:clip.id, assetSource:playback?.assets || assets,
        effectClip:clip, effectPlayback:playback, effectAuthoredTime:authoredTime,
        procSampleAtMs,
        reactionSegmentIndex:playback?.kind === 'reaction' ? playback.event?.segmentIndex : null,
        signature:`${clip.id}:${playback?.kind || 'stance'}:${playback?.event?.segmentIndex ?? ''}:${Math.round(authoredTime)}:${rootPosition.x}:${rootPosition.y}:${actor.anchor.bodyHeight}:${actor.anchor.facing}:${revision}:${actor.stanceBlendFrom?Math.round(now):''}`};
    }

    function pointMapper(pose, actor, sampleData) {
      const anchor = actor.anchor;
      const root = sampleData.rootPosition || anchor;
      const floor = core.footBottom(pose, sampleData.visibility || DEFAULT_VISIBILITY(), 95);
      const scale = anchor.bodyHeight / 215;
      return {scale, map:point => ({x:root.x + anchor.facing * (point.x - pose.x) * scale,
        y:root.y + (point.y - floor) * scale})};
    }

    function svgPath(geometry, map) {
      const a = map(geometry.a), b = map(geometry.b), c = map(geometry.control);
      return `M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`;
    }

    function skeleton(actor, data, map, scale, slotNodes = null) {
      const pose = data.pose, visibility = data.visibility || DEFAULT_VISIBILITY();
      if (typeof core.renderSilhouetteSvg === 'function') {
        return core.renderSilhouetteSvg(make, {
          pose,
          visibility,
          map,
          scale,
          facing: actor.anchor?.facing || 1,
          idPrefix: `pd-b-${++assetSerial}`,
          inkColor: '#ffe14b',
          lineColor: 'rgba(22,16,6,0.88)',
          boneClass: 'paperdoll-battle-bone',
          headClass: 'paperdoll-battle-head',
          slotNodes
        });
      }
      const joints = core.rig(pose), shapes = [];
      for (const bone of core.boneKeys) {
        if (visibility[bone] === false) continue;
        const def = core.defs[bone], a = joints[def.a], b = joints[def.b];
        shapes.push({z:(a.z + b.z) / 2, node:make('path', {d:svgPath(core.curveGeometry(pose, bone, joints), map),
          'stroke-width':10 * scale, class:'paperdoll-battle-bone'})});
      }
      function line(a, b, width, key) {
        if (visibility[key] === false) return;
        const A = map(joints[a]), B = map(joints[b]);
        shapes.push({z:(joints[a].z + joints[b].z) / 2,
          node:make('line', {x1:A.x, y1:A.y, x2:B.x, y2:B.y,
            'stroke-width':width * scale, class:'paperdoll-battle-bone'})});
      }
      if (visibility.torso !== false) {
        const a = map(joints.hip), b = map(joints.neck);
        const node = (pose.torsoCurve || 0) === 0
          ? make('line', {x1:a.x, y1:a.y, x2:b.x, y2:b.y,
            'stroke-width':15 * scale, class:'paperdoll-battle-bone'})
          : make('path', {d:svgPath(core.curveGeometry(pose, 'torso', joints), map),
            'stroke-width':15 * scale, class:'paperdoll-battle-bone'});
        shapes.push({z:(joints.hip.z + joints.neck.z) / 2, node});
      }
      line('lsh','rsh',10,'torso');
      line('lh','rh',11,'torso');
      line('neck','head',9,'head');
      if (visibility.head !== false) {
        const head = map(joints.head);
        shapes.push({z:joints.head.z, node:make('circle', {cx:head.x, cy:head.y,
          r:core.bodyProfile.headRadius * scale, class:'paperdoll-battle-head'})});
      }
      shapes.sort((a, b) => a.z - b.z);
      return shapes.map(item => item.node);
    }

    function isolateSvgIds(rootNode) {
      const prefix = `paperdoll-battle-${++assetSerial}-`;
      const rootId = prefix + 'root';
      const ids = new Map();
      for (const node of [rootNode, ...rootNode.querySelectorAll('[id]')]) {
        const id = node.getAttribute('id');
        if (id) {
          const next = node === rootNode ? rootId : prefix + id;
          ids.set(id, next);
          node.setAttribute('id', next);
        }
      }
      rootNode.setAttribute('id', rootId);
      const rewrite = value => String(value).replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g,
        (match, quote, id) => ids.has(id) ? `url(${quote}#${ids.get(id)}${quote})` : match);
      const escapeRegex = value => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const scopeStyle = style => {
        try {
          const sheet = new CSSStyleSheet();
          sheet.replaceSync(rewrite(style.textContent));
          const scope = rules => {
            for (const rule of rules) {
              if (rule.type === CSSRule.STYLE_RULE) {
                let selector = rule.selectorText.replace(/:root\b/g, '#' + rootId);
                for (const [oldId, newId] of ids) selector = selector.replace(
                  new RegExp('#' + escapeRegex(oldId) + '(?![\\w-])', 'g'), '#' + newId);
                rule.selectorText = `#${rootId}:is(${selector}), #${rootId} :is(${selector})`;
              } else if (rule.cssRules && rule.type !== CSSRule.KEYFRAMES_RULE) scope(rule.cssRules);
            }
          };
          scope(sheet.cssRules);
          style.textContent = [...sheet.cssRules].map(rule => rule.cssText).join('\n');
        } catch (_) {
          // Never leave a global rule in an imported SVG when isolation fails.
          style.remove();
        }
      };
      for (const node of [rootNode, ...rootNode.querySelectorAll('*')]) {
        for (const attribute of [...node.attributes]) {
          let value = rewrite(attribute.value);
          if ((attribute.name === 'href' || attribute.name === 'xlink:href') && value.startsWith('#') && ids.has(value.slice(1)))
            value = '#' + ids.get(value.slice(1));
          if (value !== attribute.value) node.setAttributeNS(attribute.namespaceURI, attribute.name, value);
        }
        if (node.localName === 'style') scopeStyle(node);
      }
    }

    function attachmentNode(attachment, world, map, scale, facing, assetSource) {
      const asset = assetSource.get(attachment.assetId);
      const isEffect = attachment.kind === 'effect';
      const point = map(world);
      const sx = finite(world.scaleX, 1) * scale * (attachment.flipX ? -1 : 1) * facing;
      const sy = finite(world.scaleY, 1) * scale * (attachment.flipY ? -1 : 1);
      const group = make('g', {class:isEffect ? 'paperdoll-battle-effect' : 'paperdoll-battle-weapon',
        'data-paperdoll-asset':attachment.assetId,
        opacity:isEffect ? clamp(finite(attachment.opacity, 1), 0, 1) : 1,
        transform:`translate(${point.x} ${point.y}) rotate(${finite(world.rotation, 0) * facing}) scale(${sx} ${sy})`});
      if (!asset?.svg || !doc?.defaultView?.DOMParser) {
        group.append(make('rect', {x:-15, y:-5, width:30, height:10, rx:3, class:'paperdoll-battle-asset-missing'}));
        return group;
      }
      try {
        let source = assetTemplates.get(asset);
        if (!source) {
          const parsed = new doc.defaultView.DOMParser().parseFromString(asset.svg, 'image/svg+xml');
          if (parsed.documentElement.localName !== 'svg') throw new Error('invalid SVG');
          source = doc.importNode(parsed.documentElement, true);
          assetTemplates.set(asset, source);
        }
        const box = Array.isArray(asset.viewBox) && asset.viewBox.length === 4 && asset.viewBox.every(Number.isFinite)
          ? asset.viewBox : [0,0,100,100];
        const pivot = attachment.pivot || {x:.5, y:.5};
        const left = -box[2] * finite(pivot.x, .5);
        const top = -box[3] * finite(pivot.y, .5);
        const svg = source.cloneNode(true);
        svg.setAttribute('x', String(left));
        svg.setAttribute('y', String(top));
        svg.setAttribute('width', String(box[2]));
        svg.setAttribute('height', String(box[3]));
        svg.setAttribute('overflow', 'visible');
        isolateSvgIds(svg);
        if (isEffect && attachment.gradient?.enabled) {
          const id = `paperdoll-battle-gradient-${++assetSerial}`;
          const gradient = make('linearGradient', {id, gradientUnits:'userSpaceOnUse',
            x1:left + box[2] * finite(attachment.gradient.start?.x, 0),
            y1:top + box[3] * finite(attachment.gradient.start?.y, .5),
            x2:left + box[2] * finite(attachment.gradient.end?.x, 1),
            y2:top + box[3] * finite(attachment.gradient.end?.y, .5)});
          gradient.append(make('stop', {offset:'0%', 'stop-color':'white', 'stop-opacity':1}),
            make('stop', {offset:'100%', 'stop-color':'white', 'stop-opacity':0}));
          const maskId = id + '-mask';
          const mask = make('mask', {id:maskId, maskUnits:'userSpaceOnUse', maskContentUnits:'userSpaceOnUse',
            x:left, y:top, width:box[2], height:box[3], style:'mask-type:alpha'});
          mask.append(make('rect', {x:left, y:top, width:box[2], height:box[3], fill:`url(#${id})`}));
          const defs = make('defs'); defs.append(gradient, mask); group.append(defs);
          const masked = make('g', {mask:`url(#${maskId})`}); masked.append(svg); group.append(masked);
        } else group.append(svg);
      } catch (_) {
        group.append(make('rect', {x:-15, y:-5, width:30, height:10, rx:3, class:'paperdoll-battle-asset-missing'}));
      }
      return group;
    }

    function drawActor(actor, data) {
      actor.node.setAttribute('data-paperdoll-clip', data.clipId || '');
      if (data.reactionSegmentIndex !== null && data.reactionSegmentIndex !== undefined)
        actor.node.setAttribute('data-paperdoll-reaction-segment', String(data.reactionSegmentIndex));
      else actor.node.removeAttribute('data-paperdoll-reaction-segment');
      const pose = data.pose || core.base;
      const {map, scale} = pointMapper(pose, actor, data);
      const attachments = (data.attachments || []).filter(item => item.visible !== false);
      const transforms = new Map((data.attachmentTransforms || []).map(item => [item.id, item.world]));
      const entries = attachments.map(attachment => {
        const world = transforms.get(attachment.id) || core.attachmentWorldTransform(pose, attachment);
        const node = attachmentNode(attachment, world, map, scale, actor.anchor.facing,
          data.assetSource || assets);
        return {attachment, node};
      });
      const vfxEngine = defaultVfx || (typeof globalThis !== 'undefined' ? globalThis.Paperdoll2Vfx : null);
      const procTimeline = data.effectClip?.timeline;
      const inkOpacity = vfxEngine && procTimeline?.proceduralEffects?.length
        ? vfxEngine.computeActorOpacityFactor(core, procTimeline, finite(data.effectAuthoredTime, 0))
        : 1;
      if (inkOpacity < 0.999) actor.node.setAttribute('opacity', inkOpacity.toFixed(3));
      else actor.node.removeAttribute('opacity');
      if (typeof core.renderSilhouetteSvg === 'function' && typeof core.groupAttachmentNodesByDepthSlot === 'function') {
        const slotNodes = core.groupAttachmentNodesByDepthSlot(pose, entries);
        actor.node.replaceChildren(...skeleton(actor, {...data, pose}, map, scale, slotNodes));
      } else {
        const behind = [], ahead = [];
        for (const {attachment, node} of entries) {
          const z = finite(attachment.zIndex, 0);
          (attachment.depthLayer === 'behind_body' || attachment.depthLayer === 'between_far_and_torso' || (!attachment.depthLayer && z < 0)
            ? behind : ahead).push({node, z});
        }
        behind.sort((a,b) => a.z-b.z); ahead.sort((a,b) => a.z-b.z);
        actor.node.replaceChildren(...behind.map(item => item.node),
          ...skeleton(actor, {...data, pose}, map, scale), ...ahead.map(item => item.node));
      }
    }

    function timelineEffectSamples(data) {
      if (!core.sampleTimelineEffect) return [];
      const playback = data.effectPlayback;
      if (playback?.kind === 'attack' && playback.syncedToPresentation) {
        const timeScale = attackTimeScale(core, playback);
        if (playback.sequence && playback.sequenceEffectMap) {
          return (playback.effectInstances || []).flatMap(instance => {
            const entry = playback.sequenceEffectMap.get(instance.id);
            const clip = entry?.clip;
            if (!clip || !effectVisible(core, clip) || playback.effectElapsedMs < instance.startedElapsedMs
              || playback.effectElapsedMs > instance.startedElapsedMs + instance.durationMs) return [];
            const firstU = clip.frames[0]?.u ?? 0;
            const stageTimeline = entry.stage.clip.timeline;
            const virtualU = Math.min(clip.frames.at(-1)?.u ?? firstU,
              firstU + (playback.effectElapsedMs - instance.startedElapsedMs)
                * timeScale * core.TIMELINE_BASIS / Math.max(1, stageTimeline.duration));
            const effect = core.sampleTimelineEffect(clip, virtualU);
            return effect ? [{effect, targetId:instance.targetId,
              orderIndex:playback.sequenceOrderMap?.get(instance.id) ?? 0,
              startedElapsedMs:instance.startedElapsedMs,
              instanceKey:`${instance.id}:${instance.targetId}:${instance.startedElapsedMs}`}] : [];
          }).sort((left, right) => left.orderIndex - right.orderIndex);
        }
        const timeline = data.effectClip?.timeline;
        if (!timeline?.effects?.length) return [];
        const clips = new Map(timeline.effects.filter(effect => effectVisible(core, effect)).map(effect => [effect.id, effect]));
        const order = new Map(timeline.effects.map((effect, index) => [effect.id, index]));
        return (playback.effectInstances || []).flatMap(instance => {
          const clip = clips.get(instance.id);
          if (!clip || playback.effectElapsedMs < instance.startedElapsedMs
            || playback.effectElapsedMs > instance.startedElapsedMs + instance.durationMs) return [];
          const firstU = clip.frames[0]?.u ?? 0;
          const virtualU = Math.min(clip.frames.at(-1)?.u ?? firstU,
            firstU + (playback.effectElapsedMs - instance.startedElapsedMs)
              * timeScale * core.TIMELINE_BASIS / timeline.duration);
          const effect = core.sampleTimelineEffect(clip, virtualU);
          return effect ? [{effect, targetId:instance.targetId,
            startedElapsedMs:instance.startedElapsedMs,
            instanceKey:`${instance.id}:${instance.targetId}:${instance.startedElapsedMs}`}] : [];
        }).sort((left, right) => order.get(left.effect.id) - order.get(right.effect.id));
      }
      const timeline = data.effectClip?.timeline;
      if (!timeline?.effects?.length) return [];
      const u = data.effectAuthoredTime / Math.max(1, timeline.duration) * core.TIMELINE_BASIS;
      return timeline.effects.flatMap(clip => {
        if (!effectVisible(core, clip)) return [];
        if (clip.condition?.outcome && clip.condition.outcome !== 'always') return [];
        const effect = core.sampleTimelineEffect(clip, u);
        const targetId = playback?.kind === 'reaction' ? playback.event?.actorId
          : playback?.event?.targetId;
        return effect ? [{effect, targetId}] : [];
      });
    }

    function timelineEffectWorld(actor, data, effect, targetId, instanceKey, startedElapsedMs) {
      const playback = data.effectPlayback;
      const target = actors.get(String(targetId || playback?.event?.targetId || ''));
      const pathActorAnchor = playback?.effectOrigin || actor.anchor;
      const pathTargetAnchor = playback?.effectTargetAnchors?.get(String(targetId || playback?.event?.targetId || ''))
        || target?.anchor || pathActorAnchor;
      // A target-relative effect is positioned against the target as it was
      // when this effect instance appeared. A later dodge or hit animation
      // does not pull an already launched SVG across the battlefield.
      const owner = playback || actor;
      const snapshots = owner.targetEffectSnapshots || (owner.targetEffectSnapshots = new Map());
      const key = instanceKey || `${effect.id}:${targetId || ''}`;
      let targetSnapshot = snapshots.get(key);
      if (!targetSnapshot) {
        const atImpact = playback?.targetRootsAtImpact?.get(`${targetId}:${startedElapsedMs}`);
        const root = atImpact?.root || target?.currentRoot || target?.anchor || pathTargetAnchor;
        targetSnapshot = {root:{x:root.x,y:root.y},
          facing:atImpact?.facing || target?.anchor?.facing || pathTargetAnchor.facing,
          bodyHeight:atImpact?.bodyHeight || target?.anchor?.bodyHeight || pathTargetAnchor.bodyHeight};
        snapshots.set(key, targetSnapshot);
      }
      // Snapshot actor's visual root at the moment this effect instance appears
      // for "actor_fixed" (detached/released effects that stay put when actor retreats).
      const actorSnapshots = owner.actorEffectSnapshots || (owner.actorEffectSnapshots = new Map());
      let actorSnapshot = actorSnapshots.get(key);
      if (!actorSnapshot) {
        const aRoot = actor.currentRoot || actor.anchor;
        actorSnapshot = {root:{x:aRoot.x,y:aRoot.y}, facing:actor.anchor.facing, bodyHeight:actor.anchor.bodyHeight};
        actorSnapshots.set(key, actorSnapshot);
      }
      const enemyTeam = actor.anchor.facing === -1 ? 'ally' : 'enemy';
      const enemyFormationAnchor = stageFormationCenters?.[enemyTeam] || target?.anchor || pathTargetAnchor;
      return core.resolveTimelineEffectPosition(effect, {
        actorAnchor:actor.anchor,
        actorFixedAnchor:actorSnapshot.root,
        targetAnchor:target?.anchor || pathTargetAnchor,
        actorVisualAnchor:actor.currentRoot || actor.anchor,
        targetVisualAnchor:targetSnapshot.root,
        pathActorAnchor, pathTargetAnchor,
        enemyFormationAnchor,
        actorFacing:actor.anchor.facing, bodyHeight:actor.anchor.bodyHeight,
        targetFacing:targetSnapshot.facing, targetBodyHeight:targetSnapshot.bodyHeight
      });
    }

    function drawTimelineEffects(sampledActors) {
      if (!effectBehindLayer || !effectFrontLayer) return;
      const behind = [], front = [];
      const vfxEngine = defaultVfx || (typeof globalThis !== 'undefined' ? globalThis.Paperdoll2Vfx : null);
      for (const {actor, data} of sampledActors) {
        const source = data.assetSource || assets;
        if (vfxEngine) {
          const activeTimeline = data.effectClip?.timeline || null;
          const activeHasProc = Boolean(activeTimeline?.proceduralEffects?.some(c => c && c.visible !== false));
          const renderWeaponGhost = (att, world, map, scale, opts) => {
            const node = attachmentNode(att, world, map, scale, actor.anchor.facing, source);
            if (opts?.opacity !== undefined) node.setAttribute('opacity', String(opts.opacity));
            return node;
          };
          if (activeHasProc && typeof data.procSampleAtMs === 'function') {
            const currentMs = finite(data.effectAuthoredTime, 0);
            const commonCtx = {
              doc, core, timeline:activeTimeline, currentMs,
              facing:actor.anchor.facing, bodyHeight:actor.anchor.bodyHeight, actorColor:'#ffe14b',
              sampleAtMs:data.procSampleAtMs,
              getAsset:id => source.get(id),
              renderWeaponNode:renderWeaponGhost
            };
            behind.push(...vfxEngine.renderProceduralLayer({...commonCtx, layer:'behind'}));
            front.push(...vfxEngine.renderProceduralLayer({...commonCtx, layer:'front'}));
            const maxTailMs = Math.max(0, ...activeTimeline.proceduralEffects
              .filter(c => c && c.visible !== false && c.kind !== 'ink_phase')
              .map(c => finite(c.tailMs, 0)));
            if (maxTailMs > 0) {
              if (!actor.lingeringProc) actor.lingeringProc = new Map();
              actor.lingeringProc.set(activeTimeline, {
                timeline:activeTimeline,
                lastAuthoredTime:currentMs,
                capturedAtClockMs:clockMs,
                maxTailMs,
                sampleAtMs:data.procSampleAtMs,
                assetSource:source,
                facing:actor.anchor.facing,
                bodyHeight:actor.anchor.bodyHeight
              });
            }
          }
          // Render lingering procedural trails (tail fade-out) after transitioning to recovery/stance
          if (actor.lingeringProc && actor.lingeringProc.size) {
            for (const [tlKey, entry] of actor.lingeringProc.entries()) {
              if (tlKey === activeTimeline) continue;
              const dt = clockMs - entry.capturedAtClockMs;
              if (dt < 0 || dt > entry.maxTailMs) {
                actor.lingeringProc.delete(tlKey);
                continue;
              }
              const lingerMs = entry.lastAuthoredTime + dt;
              const lingerSource = entry.assetSource || source;
              const lingerCtx = {
                doc, core, timeline:entry.timeline, currentMs:lingerMs,
                facing:entry.facing, bodyHeight:entry.bodyHeight, actorColor:'#ffe14b',
                sampleAtMs:entry.sampleAtMs,
                getAsset:id => lingerSource.get(id),
                renderWeaponNode:(att, world, map, scale, opts) => {
                  const node = attachmentNode(att, world, map, scale, entry.facing, lingerSource);
                  if (opts?.opacity !== undefined) node.setAttribute('opacity', String(opts.opacity));
                  return node;
                }
              };
              behind.push(...vfxEngine.renderProceduralLayer({...lingerCtx, layer:'behind'}));
              front.push(...vfxEngine.renderProceduralLayer({...lingerCtx, layer:'front'}));
            }
          }
        }
        for (const {effect, targetId, instanceKey, startedElapsedMs} of timelineEffectSamples(data)) {
          const asset = source.get(effect.assetId);
          const attachment = {kind:'effect', assetId:effect.assetId,
            pivot:asset?.pivot || {x:.5,y:.5}, opacity:effect.opacity};
          const world = timelineEffectWorld(actor, data, effect, targetId, instanceKey, startedElapsedMs);
          const node = attachmentNode(attachment, world, point => point,
            actor.anchor.bodyHeight / 215, 1, source);
          node.classList.add('paperdoll-battle-timeline-effect');
          if (actor.statusRole) node.classList.add(actor.statusRole);
          node.setAttribute('data-effect-id', effect.id);
          node.setAttribute('data-effect-target', String(targetId || ''));
          (effect.layer === 'behind' ? behind : front).push(node);
        }
      }
      effectBehindLayer.replaceChildren(...behind);
      effectFrontLayer.replaceChildren(...front);
    }

    function frame(now = (typeof performance !== 'undefined' ? performance.now() : Date.now()), options = 1) {
      if (!canvas || disposed) return;
      const speed = clamp(finite(typeof options === 'object' ? options?.speed : options, 1), .05, 20);
      const status = typeof options === 'object' ? options?.status : 'running';
      const presentation = typeof options === 'object' ? options?.presentation : null;
      const runningActor = presentation?.executionId
        ? [...actors.values()].find(actor => actor.active?.executionId === presentation.executionId)
        : null;
      if (presentation?.complete && lastCompleted?.executionId === presentation.executionId) {
        clockMs = lastCompleted.clockMs;
      } else if (runningActor && Number.isFinite(Number(presentation.elapsedMs))) {
        // The engine may start an action partway through a wall frame. Its
        // elapsedMs is authoritative; advancing a full wall delta here would
        // put animation and the first damage event ahead of one another.
        clockMs = runningActor.active.startedAt + clamp(Number(presentation.elapsedMs), 0,
          Math.max(0, finite(presentation.durationMs, 120000)));
      } else if (lastWallAt !== null && status !== 'paused') {
        clockMs += clamp(now - lastWallAt, 0, 100) * speed;
      }
      if (runningActor?.active && (runningActor.active.clip || runningActor.active.sequence) && Number.isFinite(presentation?.attackElapsedMs)) {
        const fallbackMs = runningActor.active.sequence ? runningActor.active.sequence.baseDurationMs
          : clipDuration(core, runningActor.active.clip);
        const plannedMs = positiveFinite(presentation.attackDurationMs, fallbackMs);
        runningActor.active.attackDurationMs = plannedMs;
        runningActor.active.attackElapsedMs = clamp(presentation.attackElapsedMs, 0, Math.max(0, plannedMs));
        runningActor.active.syncedToPresentation = true;
        runningActor.active.effectInstances = Array.isArray(presentation.effectInstances)
          ? presentation.effectInstances : [];
        runningActor.active.effectElapsedMs = Math.max(0, finite(presentation.elapsedMs, 0));
      }
      lastWallAt = now;
      lastCompleted = null;
      for (const actor of actors.values()) if (actor.active && actor.node.parentNode === canvas
        && actor.node.nextElementSibling !== effectFrontLayer) canvas.insertBefore(actor.node, effectFrontLayer);
      const sampledActors = [];
      for (const actor of actors.values()) {
        const data = sample(actor, clockMs);
        actor.lastSample = data;
        actor.currentRoot = data.rootPosition || {x:actor.anchor.x,y:actor.anchor.y};
        paintShadow(actor, data);
        if (data.signature !== actor.signature) {
          drawActor(actor, data);
          actor.signature = data.signature;
        }
        sampledActors.push({actor, data});
      }
      drawTimelineEffects(sampledActors);
    }

    function resetPlayback() {
      clockMs = 0;
      lastWallAt = null;
      lastCompleted = null;
      for (const actor of actors.values()) {
        actor.active = null;
        actor.stanceBlendFrom = null;
        actor.reaction = null;
        actor.reactionQueue.length = 0;
        actor.lastSample = null;
        actor.statusRole = '';
        actor.statusStartedAt = 0;
        actor.currentRoot = actor.anchor ? {x:actor.anchor.x,y:actor.anchor.y} : null;
        if (actor.anchor) paintShadow(actor, {groundPosition:actor.anchor, rootPosition:actor.anchor});
        actor.targetEffectSnapshots = new Map();
        actor.signature = '';
      }
    }

    function positions() {
      return [...actors].filter(([, actor]) => actor.anchor).map(([unitId, actor]) => {
        const anchor = {x:actor.anchor.x,y:actor.anchor.y};
        const root = {x:actor.currentRoot?.x ?? anchor.x,y:actor.currentRoot?.y ?? anchor.y};
        return {unitId, anchor, root, dx:root.x-anchor.x, dy:root.y-anchor.y};
      });
    }

    function dispose() {
      disposed = true;
      generation += 1;
      layer?.replaceChildren();
      canvas = null; layer = null; stage = null;
      actors.clear(); units.clear(); bindings.clear(); assets.clear();
    }

    function pickerData() {
      return {library, assets};
    }

    setStage(stage);
    return {load, actions, pickerData, setBindings, setStage, syncUnits, playAction, completeAction,
      playReaction, frame, positions, planFor, resetPlayback, dispose};
  }

  let activePickerBackdrop = null;
  let pickerThumbSerial = 0;
  const actionThumbCache = new Map();
  const ACTION_THUMB_CACHE_LIMIT = 800;

  function actionThumbCacheKey(core, action, getAsset) {
    const frame = pickRepresentativeFrame(core, action);
    const atts = (frame.attachments || []).filter(item => item.visible !== false).map(att => {
      const asset = getAsset(att.assetId);
      return [att.assetId, asset?.sha256 || '', att.depthLayer || '', att.zIndex || 0, att.binding?.mode || '', att.binding?.socketId || '', att.transform?.x || 0, att.transform?.y || 0, att.transform?.rotation || 0, att.transform?.scaleX || 1, att.transform?.scaleY || 1, att.flipX ? 1 : 0, att.flipY ? 1 : 0, att.pivot?.x ?? '', att.pivot?.y ?? '', att.opacity ?? 1, att.gradient || null];
    });
    return JSON.stringify([action?.id || '', frame.pose || null, frame.visibility || null, atts]);
  }

  function getCachedActionThumbSvg(doc, core, action, getAsset) {
    const key = actionThumbCacheKey(core, action, getAsset);
    let template = actionThumbCache.get(key);
    if (!template) {
      template = renderActionThumbSvg(doc, core, action, getAsset);
      if (actionThumbCache.size >= ACTION_THUMB_CACHE_LIMIT) {
        const oldest = actionThumbCache.keys().next().value;
        if (oldest !== undefined) actionThumbCache.delete(oldest);
      }
      actionThumbCache.set(key, template);
    }
    return template.cloneNode(true);
  }

  function pickRepresentativeFrame(core, action) {
    const tl = action?.timeline;
    const frames = Array.isArray(tl?.frames) ? tl.frames : [];
    if (!frames.length) return {pose:core.base, visibility:DEFAULT_VISIBILITY(), attachments:[]};
    const impact = (tl.markers || []).find(m => m.kind === 'impact' && Number.isFinite(m.u));
    if (impact) {
      let best = frames[0], bestDist = Math.abs(frames[0].u - impact.u);
      for (const f of frames) {
        const d = Math.abs(f.u - impact.u);
        if (d < bestDist) { best = f; bestDist = d; }
      }
      return best;
    }
    if (frames.length > 2) return frames[Math.floor(frames.length / 2)];
    return frames[frames.length - 1] || frames[0];
  }

  function renderActionThumbSvg(doc, core, action, getAsset) {
    const makeSvg = (tag, attrs = {}) => {
      const node = doc.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      return node;
    };
    const frame = pickRepresentativeFrame(core, action);
    const pose = frame.pose || core.base;
    const visibility = frame.visibility || DEFAULT_VISIBILITY();
    const attachments = (frame.attachments || []).filter(item => item.visible !== false);
    const rig = core.rig(pose);
    const visPts = Object.entries(rig).filter(([id]) => visibility[id] !== false).map(([, pt]) => pt);
    const pts = visPts.length ? visPts : Object.values(rig);
    let minX = Math.min(...pts.map(p => p.x)) - 24;
    let maxX = Math.max(...pts.map(p => p.x)) + 24;
    let minY = Math.min(...pts.map(p => p.y)) - 32;
    let maxY = Math.max(...pts.map(p => p.y)) + 14;
    const worlds = attachments.map(att => ({att, world:core.attachmentWorldTransform(pose, att)}));
    for (const {att, world} of worlds) {
      if (!world) continue;
      const asset = getAsset(att.assetId);
      const box = Array.isArray(asset?.viewBox) && asset.viewBox.length === 4 ? asset.viewBox : [0, 0, 80, 80];
      const hw = box[2] * Math.abs(world.scaleX || 1) * 0.52;
      const hh = box[3] * Math.abs(world.scaleY || 1) * 0.52;
      minX = Math.min(minX, world.x - hw);
      maxX = Math.max(maxX, world.x + hw);
      minY = Math.min(minY, world.y - hh);
      maxY = Math.max(maxY, world.y + hh);
    }
    const W = 164, H = 120, pad = 9;
    const spanX = Math.max(60, maxX - minX), spanY = Math.max(60, maxY - minY);
    const scale = Math.min((W - pad * 2) / spanX, (H - pad * 2) / spanY);
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const map = pt => ({x:W / 2 + (pt.x - cx) * scale, y:H / 2 + (pt.y - cy) * scale});
    const svg = makeSvg('svg', {viewBox:`0 0 ${W} ${H}`, class:'pd-ap-thumb-svg', 'aria-hidden':'true'});
    const footY = map({x:cx, y:core.footBottom(pose, visibility)}).y;
    if (footY > 8 && footY < H - 4) {
      svg.append(makeSvg('line', {x1:10, y1:footY, x2:W - 10, y2:footY, class:'pd-ap-thumb-ground'}));
    }
    const makeAttachment = ({att, world}) => {
      const p = map(world);
      const sx = finite(world.scaleX, 1) * scale * (att.flipX ? -1 : 1);
      const sy = finite(world.scaleY, 1) * scale * (att.flipY ? -1 : 1);
      const g = makeSvg('g', {
        opacity:att.kind === 'effect' ? clamp(finite(att.opacity, 1), 0, 1) : 1,
        transform:`translate(${p.x} ${p.y}) rotate(${finite(world.rotation, 0)}) scale(${sx} ${sy})`
      });
      const asset = getAsset(att.assetId);
      if (asset?.svg && doc.defaultView?.DOMParser) {
        try {
          const parsed = new doc.defaultView.DOMParser().parseFromString(asset.svg, 'image/svg+xml');
          if (parsed.documentElement.localName === 'svg') {
            const box = Array.isArray(asset.viewBox) && asset.viewBox.length === 4 ? asset.viewBox : [0, 0, 100, 100];
            const pivot = att.pivot || asset.pivot || {x:0.5, y:0.5};
            const elSvg = doc.importNode(parsed.documentElement, true);
            const prefix = `pd-ap-att-${++pickerThumbSerial}-`;
            const rootId = prefix + 'root';
            const ids = new Map();
            for (const n of [elSvg, ...elSvg.querySelectorAll('[id]')]) {
              const oldId = n.getAttribute('id');
              if (oldId) {
                const nextId = n === elSvg ? rootId : prefix + oldId;
                ids.set(oldId, nextId);
                n.setAttribute('id', nextId);
              }
            }
            elSvg.setAttribute('id', rootId);
            const rewriteRef = val => String(val).replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g,
              (m, q, id) => ids.has(id) ? `url(${q}#${ids.get(id)}${q})` : m);
            for (const n of [elSvg, ...elSvg.querySelectorAll('*')]) {
              for (const attr of [...n.attributes]) {
                let v = rewriteRef(attr.value);
                if ((attr.name === 'href' || attr.name === 'xlink:href') && v.startsWith('#') && ids.has(v.slice(1))) {
                  v = '#' + ids.get(v.slice(1));
                }
                if (v !== attr.value) n.setAttributeNS(attr.namespaceURI, attr.name, v);
              }
              if (n.localName === 'style') {
                n.textContent = rewriteRef(n.textContent);
              }
            }
            elSvg.setAttribute('x', String(-box[2] * finite(pivot.x, 0.5)));
            elSvg.setAttribute('y', String(-box[3] * finite(pivot.y, 0.5)));
            elSvg.setAttribute('width', String(box[2]));
            elSvg.setAttribute('height', String(box[3]));
            elSvg.setAttribute('overflow', 'visible');
            g.append(elSvg);
          }
        } catch (_) {}
      }
      return g;
    };
    if (typeof core.renderSilhouetteSvg === 'function') {
      const slotNodes = typeof core.groupAttachmentNodesByDepthSlot === 'function'
        ? core.groupAttachmentNodesByDepthSlot(pose, worlds, item => item.att, item => makeAttachment(item))
        : null;
      if (slotNodes) {
        core.renderSilhouetteSvg(makeSvg, {
          pose, visibility, map, scale, facing:1,
          idPrefix:`pd-ap-sil-${++pickerThumbSerial}`,
          inkColor:'#ffe14b', lineColor:'rgba(22,16,6,0.82)',
          boneClass:'pd-ap-thumb-bone', headClass:'pd-ap-thumb-head',
          slotNodes
        }).forEach(n => svg.append(n));
      } else {
        const sorted = worlds.slice().sort((a, b) => (a.att.zIndex || 0) - (b.att.zIndex || 0));
        for (const item of sorted) if ((item.att.zIndex || 0) < 0) svg.append(makeAttachment(item));
        core.renderSilhouetteSvg(makeSvg, {
          pose, visibility, map, scale, facing:1,
          idPrefix:`pd-ap-sil-${++pickerThumbSerial}`,
          inkColor:'#ffe14b', lineColor:'rgba(22,16,6,0.82)',
          boneClass:'pd-ap-thumb-bone', headClass:'pd-ap-thumb-head'
        }).forEach(n => svg.append(n));
        for (const item of sorted) if ((item.att.zIndex || 0) >= 0) svg.append(makeAttachment(item));
      }
    }
    return svg;
  }

  function actionBadgeInfo(core, action) {
    if (action?.category === 'active') {
      const role = activeRoleOf(core, action);
      const map = {
        startup:{label:'起手', cls:'pd-ap-role-startup'},
        strike:{label:'攻击', cls:'pd-ap-role-strike'},
        recovery:{label:'收招', cls:'pd-ap-role-recovery'},
        full:{label:'完整', cls:'pd-ap-role-full'}
      };
      return map[role] || map.full;
    }
    if (action?.category === 'hit') {
      const region = core.HIT_REGION_LABELS?.[action.reactionRegion || core.DEFAULT_HIT_REGION] || '躯干';
      return {label:`${region}受击`, cls:'pd-ap-role-hit'};
    }
    if (action?.category === 'dodge') {
      const region = core.HIT_REGIONS?.includes(action.reactionRegion)
        ? (core.HIT_REGION_LABELS?.[action.reactionRegion] || '') : '';
      return {label:region ? `${region}闪避` : '通用闪避', cls:'pd-ap-role-dodge'};
    }
    if (action?.category === 'parry') {
      const region = core.HIT_REGIONS?.includes(action.reactionRegion)
        ? (core.HIT_REGION_LABELS?.[action.reactionRegion] || '') : '';
      return {label:region ? `${region}招架` : '通用招架', cls:'pd-ap-role-parry'};
    }
    const labels = {
      stance:{label:'站姿', cls:'pd-ap-role-stance'},
      dodge:{label:'闪避', cls:'pd-ap-role-dodge'},
      parry:{label:'招架', cls:'pd-ap-role-parry'},
      downed:{label:'击倒', cls:'pd-ap-role-hit'},
      dead:{label:'死亡', cls:'pd-ap-role-hit'},
      controlled:{label:'受控', cls:'pd-ap-role-hit'},
      reaction:{label:'受动', cls:'pd-ap-role-hit'}
    };
    return labels[action?.category] || {label:'动作', cls:'pd-ap-role-full'};
  }

  let activePickerCleanup = null;

  function closeActionPicker() {
    if (activePickerCleanup) {
      const fn = activePickerCleanup;
      activePickerCleanup = null;
      fn();
    }
    if (activePickerBackdrop) {
      activePickerBackdrop.remove();
      activePickerBackdrop = null;
    }
  }

  function openActionPicker({
    core = defaultCore,
    library = null,
    assets = null,
    actions = [],
    selectedId = '',
    title = '选择动作',
    emptyLabel = '不使用',
    allowEmpty = true,
    preferGroupId = '',
    splitStrikeAndFull = false,
    onSelect = null
  } = {}) {
    const doc = typeof document !== 'undefined' ? document : null;
    if (!doc || !core) return;
    closeActionPicker();
    const getAsset = id => !id ? null : (assets instanceof Map ? assets.get(id) : assets?.[id] || null);
    const groups = Array.isArray(library?.timelineGroups) ? library.timelineGroups : [];
    const groupById = new Map(groups.map(g => [g.id, g]));
    const groupNameOf = action => groupById.get(action?.parentId)?.name || '未分组';
    const groupIdOf = action => groupById.has(action?.parentId) ? action.parentId : '__ungrouped__';
    const list = Array.isArray(actions) ? actions.filter(Boolean) : [];

    // Determine initial group: current selected action's group > preferGroupId > first available group > '__all__'
    const selectedAction = list.find(a => a.id === selectedId) || null;
    const availableGroupIds = new Set(list.map(groupIdOf));
    let activeGroup = '__all__';
    if (selectedAction && availableGroupIds.has(groupIdOf(selectedAction))) {
      activeGroup = groupIdOf(selectedAction);
    } else if (preferGroupId && availableGroupIds.has(preferGroupId)) {
      activeGroup = preferGroupId;
    } else if (groups.length) {
      const firstGroup = groups.find(g => availableGroupIds.has(g.id));
      if (firstGroup) activeGroup = firstGroup.id;
    }

    const backdrop = doc.createElement('div');
    backdrop.className = 'pd-ap-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title);

    const modal = doc.createElement('div');
    modal.className = 'pd-ap-modal';

    const head = doc.createElement('div');
    head.className = 'pd-ap-head';
    const titleRow = doc.createElement('div');
    titleRow.className = 'pd-ap-title-row';
    const titleEl = doc.createElement('strong');
    titleEl.textContent = title;
    const closeBtn = doc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'pd-ap-close';
    closeBtn.textContent = '✕';
    closeBtn.title = '关闭（Esc）';
    closeBtn.setAttribute('aria-label', '关闭动作选择器');
    titleRow.append(titleEl, closeBtn);

    const toolsRow = doc.createElement('div');
    toolsRow.className = 'pd-ap-tools';
    const searchInput = doc.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'pd-ap-search';
    searchInput.placeholder = '搜索动作名称或武器分组…';
    searchInput.setAttribute('aria-label', '搜索动作');
    toolsRow.append(searchInput);
    let emptyBtn = null;
    if (allowEmpty) {
      emptyBtn = doc.createElement('button');
      emptyBtn.type = 'button';
      emptyBtn.className = 'pd-ap-empty-btn' + (!selectedId ? ' pd-ap-active' : '');
      emptyBtn.textContent = emptyLabel;
      emptyBtn.dataset.pdApSelect = '';
      toolsRow.append(emptyBtn);
    }
    head.append(titleRow, toolsRow);

    const body = doc.createElement('div');
    body.className = 'pd-ap-body';
    const sidebar = doc.createElement('aside');
    sidebar.className = 'pd-ap-sidebar';
    sidebar.setAttribute('aria-label', '武器分组');
    const main = doc.createElement('div');
    main.className = 'pd-ap-main';
    main.setAttribute('role', 'listbox');
    main.setAttribute('aria-label', '动作列表');
    body.append(sidebar, main);
    modal.append(head, body);
    backdrop.append(modal);

    let thumbObserver = null;
    const disconnectThumbObserver = () => {
      if (thumbObserver) {
        thumbObserver.disconnect();
        thumbObserver = null;
      }
    };
    const cleanupAndClose = () => {
      activePickerCleanup = null;
      disconnectThumbObserver();
      doc.removeEventListener('keydown', onDocKeydown, true);
      if (activePickerBackdrop) {
        activePickerBackdrop.remove();
        activePickerBackdrop = null;
      }
    };
    activePickerCleanup = () => {
      disconnectThumbObserver();
      doc.removeEventListener('keydown', onDocKeydown, true);
    };

    const choose = id => {
      cleanupAndClose();
      if (typeof onSelect === 'function') onSelect(id);
    };

    const onDocKeydown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        cleanupAndClose();
      }
    };

    const render = () => {
      const q = searchInput.value.trim().toLowerCase();
      const filteredAll = q
        ? list.filter(a => (a.name || '').toLowerCase().includes(q)
          || groupNameOf(a).toLowerCase().includes(q)
          || actionBadgeInfo(core, a).label.toLowerCase().includes(q))
        : list;

      // Render left weapon group rail
      sidebar.replaceChildren();
      const railEntries = [{id:'__all__', name:'全部武器', count:filteredAll.length, hasSelected:Boolean(selectedAction)}];
      for (const grp of groups) {
        const count = filteredAll.filter(a => groupIdOf(a) === grp.id).length;
        if (!count && !list.some(a => groupIdOf(a) === grp.id)) continue;
        railEntries.push({
          id:grp.id, name:grp.name, count,
          hasSelected:Boolean(selectedAction && groupIdOf(selectedAction) === grp.id)
        });
      }
      const ungroupedCount = filteredAll.filter(a => groupIdOf(a) === '__ungrouped__').length;
      if (ungroupedCount || list.some(a => groupIdOf(a) === '__ungrouped__')) {
        railEntries.push({
          id:'__ungrouped__', name:'未分组', count:ungroupedCount,
          hasSelected:Boolean(selectedAction && groupIdOf(selectedAction) === '__ungrouped__')
        });
      }
      if (!q && activeGroup !== '__all__' && !railEntries.some(item => item.id === activeGroup)) {
        activeGroup = '__all__';
      }
      const effectiveGroup = q ? '__all__' : activeGroup;
      for (const item of railEntries) {
        const btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'pd-ap-group-btn'
          + (item.id === effectiveGroup ? ' pd-ap-active' : '')
          + (item.hasSelected && item.id !== '__all__' ? ' pd-ap-has-selected' : '');
        btn.dataset.pdApGroup = item.id;
        btn.innerHTML = `<span class="pd-ap-group-name">${item.name.replace(/[<>&"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]))}</span><small>${item.count}</small>`;
        sidebar.append(btn);
      }

      // Filter right pane actions
      const visible = effectiveGroup === '__all__'
        ? filteredAll
        : filteredAll.filter(a => groupIdOf(a) === effectiveGroup);

      disconnectThumbObserver();
      main.replaceChildren();
      const pendingThumbs = new Map();
      const hydrateThumb = thumb => {
        const action = pendingThumbs.get(thumb);
        if (!action) return;
        pendingThumbs.delete(thumb);
        thumb.removeAttribute('data-pd-ap-thumb-pending');
        const placeholder = thumb.querySelector('.pd-ap-thumb-placeholder');
        const svg = getCachedActionThumbSvg(doc, core, action, getAsset);
        if (placeholder) placeholder.replaceWith(svg);
        else thumb.prepend(svg);
      };
      const ObserverCtor = doc.defaultView?.IntersectionObserver || (typeof IntersectionObserver === 'function' ? IntersectionObserver : null);
      if (ObserverCtor) {
        thumbObserver = new ObserverCtor(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            thumbObserver?.unobserve(entry.target);
            hydrateThumb(entry.target);
          }
        }, {root: main, rootMargin: '220px 0px'});
      }
      const buildGrid = items => {
        const grid = doc.createElement('div');
        grid.className = 'pd-ap-grid';
        for (const action of items) {
          const selected = action.id === selectedId;
          const badge = actionBadgeInfo(core, action);
          const ms = clipDuration(core, action);
          const grpName = groupNameOf(action);
          const card = doc.createElement('button');
          card.type = 'button';
          card.className = 'pd-ap-card' + (selected ? ' pd-ap-selected' : '');
          card.dataset.pdApSelect = action.id;
          card.setAttribute('role', 'option');
          card.setAttribute('aria-selected', String(selected));
          card.title = `${grpName} / ${action.name} (${ms}ms)`;

          const thumb = doc.createElement('div');
          thumb.className = 'pd-ap-thumb';
          if (thumbObserver) {
            thumb.setAttribute('data-pd-ap-thumb-pending', 'true');
            const placeholder = doc.createElement('div');
            placeholder.className = 'pd-ap-thumb-placeholder';
            placeholder.setAttribute('aria-hidden', 'true');
            thumb.append(placeholder);
            pendingThumbs.set(thumb, action);
            thumbObserver.observe(thumb);
          } else {
            thumb.append(getCachedActionThumbSvg(doc, core, action, getAsset));
          }
          if (selected) {
            const activeTag = doc.createElement('span');
            activeTag.className = 'pd-ap-current-tag';
            activeTag.textContent = '当前';
            thumb.append(activeTag);
          }

          const caption = doc.createElement('div');
          caption.className = 'pd-ap-caption';
          const nameEl = doc.createElement('div');
          nameEl.className = 'pd-ap-name';
          nameEl.textContent = action.name;
          const metaEl = doc.createElement('div');
          metaEl.className = 'pd-ap-meta';
          const badgeEl = doc.createElement('span');
          badgeEl.className = `pd-ap-badge ${badge.cls}`;
          badgeEl.textContent = badge.label;
          const durEl = doc.createElement('span');
          durEl.className = 'pd-ap-dur';
          durEl.textContent = `${ms}ms`;
          metaEl.append(badgeEl, durEl);
          if (effectiveGroup === '__all__') {
            const grpTag = doc.createElement('span');
            grpTag.className = 'pd-ap-grp-tag';
            grpTag.textContent = grpName;
            metaEl.append(grpTag);
          }
          caption.append(nameEl, metaEl);
          card.append(thumb, caption);
          grid.append(card);
        }
        return grid;
      };

      if (!visible.length) {
        const empty = doc.createElement('p');
        empty.className = 'pd-ap-empty';
        empty.textContent = q ? '没有匹配的动作' : '该武器分组下暂无符合条件的动作';
        main.append(empty);
        return;
      }

      if (splitStrikeAndFull) {
        const strikes = visible.filter(a => activeRoleOf(core, a) === 'strike');
        const fulls = visible.filter(a => activeRoleOf(core, a) !== 'strike');
        if (strikes.length) {
          const secHead = doc.createElement('div');
          secHead.className = 'pd-ap-section-head';
          secHead.innerHTML = `<strong>可复用攻击片段</strong><span>推荐用于多段连招 · ${strikes.length} 项</span>`;
          main.append(secHead, buildGrid(strikes));
        }
        if (fulls.length) {
          const secHead = doc.createElement('div');
          secHead.className = 'pd-ap-section-head pd-ap-section-secondary';
          secHead.innerHTML = `<strong>单段完整动作</strong><span>兼容旧版整条时间轴 · ${fulls.length} 项</span>`;
          main.append(secHead, buildGrid(fulls));
        }
      } else {
        main.append(buildGrid(visible));
      }
    };

    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) { cleanupAndClose(); return; }
      const groupBtn = e.target.closest('[data-pd-ap-group]');
      if (groupBtn) {
        activeGroup = groupBtn.dataset.pdApGroup;
        if (searchInput.value) searchInput.value = '';
        render();
        return;
      }
      const selectBtn = e.target.closest('[data-pd-ap-select]');
      if (selectBtn) {
        choose(selectBtn.dataset.pdApSelect);
      }
    });
    closeBtn.addEventListener('click', cleanupAndClose);
    searchInput.addEventListener('input', render);
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = main.querySelector('[data-pd-ap-select]');
        if (first) { e.preventDefault(); choose(first.dataset.pdApSelect); }
      }
    });

    doc.addEventListener('keydown', onDocKeydown, true);
    doc.body.append(backdrop);
    activePickerBackdrop = backdrop;
    render();
    requestAnimationFrame(() => searchInput.focus());
  }

  return {create, actionCatalog, planAction, buildAttackSequence, isComposedAttack, clipDuration, clipMarkers, bindingFrom, reactionBindingKey, hitBindingKey, dodgeBindingKey, parryBindingKey, boundReactionClip, boundHitClip, boundDodgeClip, boundParryClip, resolveComposedStrikePositions, openActionPicker, closeActionPicker, STAGE_TRANSITION_MS};
});

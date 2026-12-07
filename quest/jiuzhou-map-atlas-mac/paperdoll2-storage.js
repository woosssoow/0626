'use strict';
const fs = require('fs/promises');
const {constants: fsConstants} = require('fs');
const path = require('path');
const crypto = require('crypto');

// Paperdoll PRO is deliberately self-contained. Its storage module loads only
// the PRO core and never reads the retired paperdoll directory or schema.
const packagedCorePath = process.resourcesPath && path.join(process.resourcesPath, 'paperdoll2', 'paperdoll2-core.js');
const corePath = packagedCorePath && require('fs').existsSync(packagedCorePath)
  ? packagedCorePath : path.join(__dirname, 'assets/paperdoll2/paperdoll2-core.js');
const Core = require(corePath);
const {atomicWriteFile, sha256} = require('./planning-storage');

const LIBRARY_FILE = 'paperdoll2-library.json';
const HISTORY_DIRECTORY = 'history';
const BACKUPS_DIRECTORY = 'backups';
const ASSETS_DIRECTORY = 'assets';
const ASSET_MANIFEST_FILE = 'manifest.json';
const EFFECT_ASSETS_DIRECTORY = 'effects';
const TIMELINE_EFFECT_ASSETS_DIRECTORY = 'timeline-effects';
const SCENE_ASSETS_DIRECTORY = 'scenes';
const ASSET_ID_PATTERN = /^[A-Za-z0-9_-]{1,100}$/;
const ASSET_KINDS = ['weapon', 'effect', 'timeline_effect', 'scene'];
const HISTORY_TODAY_LIMIT = 10;
const HISTORY_RETENTION_DAYS = 30;
const REGULAR_HISTORY_PATTERN = /^(\d+)-[a-f0-9]{12}\.json$/;
const MIGRATION_HISTORY_PATTERN = /^([a-z0-9-]+)-(\d+)-[a-f0-9]{12}\.json$/i;
const SAFE_BACKUP_FILE_PATTERN = /^[A-Za-z0-9._-]+\.json$/;

function localDayKey(ms) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatLocalDateTime(ms) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${y}-${m}-${day} ${hh}:${mm}:${ss}`;
}

function cutoffDayKey(now = new Date(), retentionDays = HISTORY_RETENTION_DAYS) {
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  base.setDate(base.getDate() - Math.max(1, retentionDays - 1));
  return localDayKey(base.getTime());
}

function parseHistoryFileMeta(name, fallbackMtimeMs) {
  let match = REGULAR_HISTORY_PATTERN.exec(name);
  if (match) return {category: 'history', timestampMs: Number(match[1])};
  match = MIGRATION_HISTORY_PATTERN.exec(name);
  if (match) return {category: 'migration', timestampMs: Number(match[2])};
  return {category: 'other', timestampMs: Number.isFinite(fallbackMtimeMs) ? fallbackMtimeMs : Date.now()};
}

function assetKind(value) {
  if (value === undefined || value === null || value === '') return 'weapon';
  if (ASSET_KINDS.includes(value)) return value;
  throw new Error('SVG 素材类别无效');
}

function safeAssetId(value) {
  const id = String(value || '').trim();
  if (!ASSET_ID_PATTERN.test(id) || id === 'manifest') throw new Error('SVG 素材编号无效');
  return id;
}

function sanitizeSvg(value) {
  const svg = String(value || '').trim();
  if (!svg || Buffer.byteLength(svg, 'utf8') > 10 * 1024 * 1024) throw new Error('SVG 文件必须大于 0 且不超过 10 MB');
  // XML permits comments and whitespace before and after the document element.
  // Keep those comments in the stored asset, but do not make their text part of
  // the executable-resource checks below.
  const withoutComments = svg.replace(/<!--[\s\S]*?-->/g, '');
  const hasSvgRoot = /^(?:<\?xml[^>]*>\s*)?(?:<!--[\s\S]*?-->\s*)*<svg\b/i.test(svg);
  const closesSvgRoot = /<\/svg>\s*(?:<!--[\s\S]*?-->\s*)*$/i.test(svg);
  if (!hasSvgRoot || !closesSvgRoot) throw new Error('SVG 文件根元素无效');
  if (/<\s*(?:script|foreignObject|iframe|object|embed)\b/i.test(withoutComments) || /<!DOCTYPE\b|<!ENTITY\b|<\?xml-stylesheet\b/i.test(withoutComments) || /\bon[a-z]+\s*=|javascript\s*:/i.test(withoutComments) || /(?:href|xlink:href|src)\s*=\s*["']\s*(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(withoutComments) || /@import\s+(?:url\s*\(\s*)?["']?\s*(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(withoutComments) || /url\s*\(\s*["']?(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(withoutComments)) throw new Error('SVG 包含不允许的脚本、外部实体或外部资源');
  return svg.replace(/^<\?xml[^>]*>\s*/i, '').trim();
}

function svgViewBox(svg) {
  const match = /\bviewBox\s*=\s*["']\s*([-+\d.e]+)[\s,]+([-+\d.e]+)[\s,]+([-+\d.e]+)[\s,]+([-+\d.e]+)\s*["']/i.exec(svg);
  if (match) return match.slice(1).map(Number);
  const width = /\bwidth\s*=\s*["']\s*([-+\d.e]+)/i.exec(svg)?.[1];
  const height = /\bheight\s*=\s*["']\s*([-+\d.e]+)/i.exec(svg)?.[1];
  return [0, 0, Math.max(1, Number(width) || 100), Math.max(1, Number(height) || 100)];
}

function normalizedPivot(value) {
  const source = value && typeof value === 'object' ? value : {};
  const finite = (item, fallback) => Number.isFinite(Number(item)) ? Number(item) : fallback;
  return {x: Math.max(0, Math.min(1, finite(source.x, .5))), y: Math.max(0, Math.min(1, finite(source.y, .5)))};
}

function normalizedOptionalPoint(value) {
  if (!value || typeof value !== 'object') return null;
  const x = Number(value.x);
  const y = Number(value.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return {
    x: Number(Math.max(0, Math.min(1, x)).toFixed(4)),
    y: Number(Math.max(0, Math.min(1, y)).toFixed(4))
  };
}

function weaponPointFields(kind, source) {
  if (kind !== 'weapon') return {};
  const trailStart = normalizedOptionalPoint(source?.trailStart);
  const trailEnd = normalizedOptionalPoint(source?.trailEnd);
  const pointsConfigured = Boolean(source?.pointsConfigured && trailStart && trailEnd);
  if (!trailStart && !trailEnd && !pointsConfigured) return {};
  return {
    ...(trailStart ? {trailStart} : {}),
    ...(trailEnd ? {trailEnd} : {}),
    pointsConfigured
  };
}

function assetName(value, fallback = '') {
  const name = String(value ?? fallback).trim().slice(0, 80);
  if (!name) throw new Error('SVG 素材名称不能为空');
  return name;
}

function assertUniqueAssetName(manifest, name, id) {
  if (manifest.some(item => item?.id !== id && typeof item?.name === 'string' && item.name.trim() === name)) {
    throw new Error('SVG 素材名称已存在：' + name);
  }
}

function sceneAssetReferenced(planning, assetId) {
  const scene = planning?.combatSimulation?.scene;
  if (!scene || typeof scene !== 'object') return false;
  if (Array.isArray(scene.layers) && scene.layers.some(layer => layer?.assetId === assetId)) return true;
  if (Array.isArray(scene.groups) && scene.groups.some(group =>
    Array.isArray(group?.layers) && group.layers.some(layer => layer?.assetId === assetId)
  )) return true;
  return false;
}

class Paperdoll2Storage {
  constructor(directory) {
    this.directory = directory;
    this.target = path.join(directory, LIBRARY_FILE);
    this.historyDirectory = path.join(directory, HISTORY_DIRECTORY);
    this.backupsDirectory = path.join(directory, BACKUPS_DIRECTORY);
    this.assetsDirectory = path.join(directory, ASSETS_DIRECTORY);
    this.assetManifest = path.join(this.assetsDirectory, ASSET_MANIFEST_FILE);
    this.effectAssetsDirectory = path.join(this.assetsDirectory, EFFECT_ASSETS_DIRECTORY);
    this.effectAssetManifest = path.join(this.effectAssetsDirectory, ASSET_MANIFEST_FILE);
    this.timelineEffectAssetsDirectory = path.join(this.assetsDirectory, TIMELINE_EFFECT_ASSETS_DIRECTORY);
    this.timelineEffectAssetManifest = path.join(this.timelineEffectAssetsDirectory, ASSET_MANIFEST_FILE);
    this.sceneAssetsDirectory = path.join(this.assetsDirectory, SCENE_ASSETS_DIRECTORY);
    this.sceneAssetManifest = path.join(this.sceneAssetsDirectory, ASSET_MANIFEST_FILE);
    this.queue = Promise.resolve();
    this.assetQueue = Promise.resolve();
  }
  async read() {
    try {
      const value = JSON.parse(await fs.readFile(this.target, 'utf8'));
      value.library = Core.upgradeLibrary(value.library);
      Core.validateLibrary(value.library);
      if (value.schemaVersion !== 1 || !Number.isInteger(value.revision) || value.revision < 0) throw new Error('纸娃娃系统 PRO 存档版本无效');
      return value;
    } catch (error) {
      if (error.code === 'ENOENT') return {schemaVersion: 1, revision: 0, library: Core.defaultLibrary(), requests: [], audit: []};
      throw new Error('纸娃娃系统 PRO 存档读取失败，原文件已保留：' + error.message);
    }
  }
  async load() {
    const task = this.queue.then(async () => {
      const value = await this.read();
      let raw;
      try { raw = JSON.parse(await fs.readFile(this.target, 'utf8')); }
      catch (error) {
        if (error.code !== 'ENOENT') throw error;
        return {revision: value.revision, library: value.library};
      }
      let loaded = {revision: value.revision, library: value.library};
      if (raw.library?.proportionVersion !== 2) {
        // Preserve the exact pre-migration bytes, then persist the upgraded
        // library through the same revisioned transaction path as editor saves.
        await fs.mkdir(this.historyDirectory, {recursive: true});
        const backup = path.join(this.historyDirectory, `proportion-v1-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.json`);
        await fs.copyFile(this.target, backup, fsConstants.COPYFILE_EXCL);
        const migrated = await this.transaction({
          expectedRevision: value.revision,
          requestId: `proportion_v2_migration_r${value.revision}`,
          source: 'migration',
          operations: [{type: 'library.replace', library: value.library}]
        });
        loaded = {revision: migrated.revision, library: migrated.library};
      } else {
        loaded = await this.migrateLegacyAttackPoints(loaded, raw.library);
      }
      loaded = await this.migrateHitReactions(loaded, raw.library);
      loaded = await this.migrateLegacyEffectAssets(loaded);
      loaded = await this.migrateUnifiedEffectAssets(loaded);
      loaded = await this.migratePoseLinkedWeapons(loaded);
      loaded = await this.migrateAttachmentDepthLayers(loaded);
      await this.pruneBackups();
      return loaded;
    });
    this.queue = task.catch(() => {});
    return task;
  }
  async migrateLegacyAttackPoints(loaded, rawLibrary) {
    const timelines = [rawLibrary?.timeline,
      ...(rawLibrary?.timelineActions || []).map(action => action?.timeline)];
    const hasLegacyPoint = timelines.some(timeline => (timeline?.markers || []).some(marker =>
      marker?.kind === 'impact' && marker.payload?.point?.space === 'actor_local'
      && (marker.payload.attackType === undefined
        || marker.payload.attackType !== 'ranged' && !Core.HIT_REGIONS.includes(marker.payload.hitRegion))));
    if (!hasLegacyPoint) return loaded;

    await fs.mkdir(this.historyDirectory, {recursive: true});
    const backup = path.join(this.historyDirectory, `attack-points-regions-v1-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.json`);
    await fs.copyFile(this.target, backup, fsConstants.COPYFILE_EXCL);
    const migrated = await this.transaction({
      expectedRevision: loaded.revision,
      requestId: `attack_points_regions_v1_migration_r${loaded.revision}`,
      source: 'migration',
      operations: [{type: 'library.replace', library: loaded.library}]
    });
    return {revision: migrated.revision, library: migrated.library};
  }
  async migrateHitReactions(loaded, rawLibrary) {
    const hitActions = (rawLibrary?.timelineActions || []).filter(action => action?.category === 'hit');
    const outdated = hitActions.some(action => action.reactionProfile !== Core.HIT_REACTION_PROFILE
      || !Core.HIT_REGIONS.includes(action.reactionRegion)
      || action.timeline?.duration !== Core.HIT_REACTION_DURATION
      || action.timeline?.playback?.speed !== 1
      || !Core.hasHitReactionFrames(action.timeline));
    if (!outdated) return loaded;

    await fs.mkdir(this.historyDirectory, {recursive: true});
    const backup = path.join(this.historyDirectory, `hit-reaction-v1-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.json`);
    await fs.copyFile(this.target, backup, fsConstants.COPYFILE_EXCL);
    const migrated = await this.transaction({
      expectedRevision: loaded.revision,
      requestId: `hit_reaction_v1_migration_r${loaded.revision}`,
      source: 'migration',
      operations: [{type: 'library.replace', library: loaded.library}]
    });
    return {revision: migrated.revision, library: migrated.library};
  }
  async migrateLegacyEffectAssets(loaded) {
    const library = JSON.parse(JSON.stringify(loaded.library));
    const snapshots = [library.draft,
      ...(library.nodes || []).filter(node => node?.type === 'pose').map(node => node.snapshot),
      ...(library.timeline?.frames || []),
      ...(library.timelineActions || []).flatMap(action => action?.timeline?.frames || [])];
    const references = new Map();
    for (const snapshot of snapshots) for (const attachment of snapshot?.attachments || []) {
      if (attachment?.kind !== 'effect' || !ASSET_ID_PATTERN.test(attachment.assetId)) continue;
      const group = references.get(attachment.assetId) || [];
      group.push(attachment);
      references.set(attachment.assetId, group);
    }
    if (!references.size) return loaded;

    const effects = await this.listAssets('effect');
    const existingIds = new Set(effects.map(asset => asset.id));
    const pending = [];
    for (const [oldId, attachments] of references) {
      if (existingIds.has(oldId)) continue;
      let source;
      try { source = await this.loadAsset(oldId, 'weapon'); }
      catch (error) {
        if (error.message.startsWith('SVG 素材不存在：')) continue;
        throw error;
      }
      pending.push({source, attachments});
    }
    if (!pending.length) return loaded;

    // A failed migration leaves the original library and weapon files intact.
    // A later load can reuse any effect copies created before the interruption.
    await fs.mkdir(this.historyDirectory, {recursive: true});
    const backup = path.join(this.historyDirectory, `effect-assets-v1-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.json`);
    await fs.copyFile(this.target, backup, fsConstants.COPYFILE_EXCL);
    for (const {source, attachments} of pending) {
      let asset = effects.find(item => item.sha256 === source.sha256);
      if (!asset) {
        let name = assetName(source.name);
        let suffix = 2;
        while (effects.some(item => item.name === name)) {
          const end = ` (${suffix++})`;
          name = source.name.slice(0, 80 - end.length) + end;
        }
        const saved = await this.saveAsset({kind:'effect',name,svg:source.svg,pivot:source.pivot});
        asset = saved.asset;
        effects.push(asset);
      }
      for (const attachment of attachments) attachment.assetId = asset.id;
      if (!library.timelineEffectCatalog || typeof library.timelineEffectCatalog !== 'object') {
        library.timelineEffectCatalog = {groups: [], items: []};
      }
      if (!library.timelineEffectCatalog.items.some(item => item?.assetId === asset.id)) {
        library.timelineEffectCatalog.items.push({assetId: asset.id, groupId: null});
      }
    }
    const migrated = await this.transaction({
      expectedRevision:loaded.revision,
      requestId:`effect_assets_v1_migration_r${loaded.revision}`,
      source:'migration',
      operations:[{type:'library.replace',library}]
    });
    return {revision:migrated.revision,library:migrated.library};
  }
  async migrateUnifiedEffectAssets(loaded) {
    let legacyEntries = [];
    try {
      const dirEntries = await fs.readdir(this.timelineEffectAssetsDirectory, {withFileTypes: true});
      legacyEntries = dirEntries.filter(item => item.isFile() && /\.svg$/i.test(item.name));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    const existingEffects = await this.listAssets('effect');
    const catalogItems = loaded.library?.timelineEffectCatalog?.items || [];
    const catalogIds = new Set(catalogItems.map(item => item?.assetId));
    const missingFromCatalog = existingEffects.filter(asset => !catalogIds.has(asset.id));
    if (!legacyEntries.length && !missingFromCatalog.length) return loaded;

    await fs.mkdir(this.historyDirectory, {recursive: true});
    const backup = path.join(this.historyDirectory, `unified-effects-v1-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.json`);
    await fs.copyFile(this.target, backup, fsConstants.COPYFILE_EXCL);

    await fs.mkdir(this.effectAssetsDirectory, {recursive: true});
    const manifest = await this.readAssetManifest('effect');
    const byId = new Map(existingEffects.map(asset => [asset.id, asset]));
    const bySha = new Map(existingEffects.map(asset => [asset.sha256, asset]));
    const usedNames = new Set(existingEffects.map(asset => asset.name));
    const remap = new Map();

    if (legacyEntries.length) {
      let legacyManifest = [];
      try {
        const parsed = JSON.parse(await fs.readFile(this.timelineEffectAssetManifest, 'utf8'));
        if (Array.isArray(parsed)) legacyManifest = parsed;
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
      const legacyMeta = new Map(legacyManifest.filter(item => item && ASSET_ID_PATTERN.test(item.id)).map(item => [item.id, item]));
      let manifestDirty = false;
      for (const entry of legacyEntries) {
        const oldId = entry.name.slice(0, -4);
        if (!ASSET_ID_PATTERN.test(oldId)) continue;
        const srcPath = path.join(this.timelineEffectAssetsDirectory, entry.name);
        let svg;
        try { svg = sanitizeSvg(await fs.readFile(srcPath, 'utf8')); }
        catch (_) { continue; }
        const hash = sha256(svg);
        const sameId = byId.get(oldId);
        const sameSha = bySha.get(hash);
        if (sameId) {
          // Already present in unified store under the same id.
        } else if (sameSha) {
          remap.set(oldId, sameSha.id);
        } else {
          const known = legacyMeta.get(oldId) || {};
          const rawName = typeof known.name === 'string' && known.name.trim() ? known.name.trim().slice(0, 80) : oldId;
          let name = rawName;
          let suffix = 2;
          while (usedNames.has(name)) {
            const end = ` (${suffix++})`;
            name = rawName.slice(0, 80 - end.length) + end;
          }
          usedNames.add(name);
          const targetFile = path.join(this.effectAssetsDirectory, oldId + '.svg');
          await atomicWriteFile(targetFile, svg);
          const nextEntry = {
            id: oldId,
            kind: 'effect',
            name,
            fileName: oldId + '.svg',
            viewBox: Array.isArray(known.viewBox) ? known.viewBox : svgViewBox(svg),
            pivot: normalizedPivot(known.pivot),
            sha256: hash,
            updatedAt: Date.now()
          };
          const idx = manifest.findIndex(item => item?.id === oldId);
          if (idx >= 0) manifest[idx] = nextEntry; else manifest.push(nextEntry);
          byId.set(oldId, nextEntry);
          bySha.set(hash, nextEntry);
          manifestDirty = true;
        }
        await fs.rm(srcPath, {force: true});
      }
      if (manifestDirty) {
        await atomicWriteFile(this.effectAssetManifest, JSON.stringify(manifest.filter(item => item && ASSET_ID_PATTERN.test(item.id))));
      }
      try { await fs.rm(this.timelineEffectAssetManifest, {force: true}); } catch (_) {}
    }

    const library = JSON.parse(JSON.stringify(loaded.library));
    if (!library.timelineEffectCatalog || typeof library.timelineEffectCatalog !== 'object') {
      library.timelineEffectCatalog = {groups: [], items: []};
    }
    if (remap.size) {
      const timelines = [library.timeline, ...(library.timelineActions || []).map(action => action?.timeline)];
      for (const timeline of timelines) {
        for (const clip of timeline?.effects || []) {
          if (remap.has(clip.assetId)) clip.assetId = remap.get(clip.assetId);
        }
      }
      const dedupedItems = [];
      const seenItems = new Set();
      for (const item of library.timelineEffectCatalog.items || []) {
        const mappedId = remap.get(item.assetId) || item.assetId;
        if (seenItems.has(mappedId)) continue;
        seenItems.add(mappedId);
        dedupedItems.push({...item, assetId: mappedId});
      }
      library.timelineEffectCatalog.items = dedupedItems;
    }
    const finalEffects = await this.listAssets('effect');
    const seenCatalog = new Set((library.timelineEffectCatalog.items || []).map(item => item?.assetId));
    let libraryChanged = remap.size > 0;
    for (const asset of finalEffects) {
      if (!seenCatalog.has(asset.id)) {
        library.timelineEffectCatalog.items.push({assetId: asset.id, groupId: null});
        seenCatalog.add(asset.id);
        libraryChanged = true;
      }
    }
    if (!libraryChanged) return loaded;
    const migrated = await this.transaction({
      expectedRevision: loaded.revision,
      requestId: `unified_effects_v1_migration_r${loaded.revision}`,
      source: 'migration',
      operations: [{type: 'library.replace', library}]
    });
    return {revision: migrated.revision, library: migrated.library};
  }
  async migratePoseLinkedWeapons(loaded) {
    let raw;
    try { raw = JSON.parse(await fs.readFile(this.target, 'utf8')); }
    catch (error) { if (error.code === 'ENOENT') return loaded; throw error; }
    const poses = new Map((loaded.library.nodes || []).filter(node => node.type === 'pose').map(node => [node.id, node]));
    const weapons = attachments => Core.normalizeAttachments(attachments).filter(item => item.kind === 'weapon');
    const timelines = [raw.library?.timeline, ...(raw.library?.timelineActions || []).map(action => action?.timeline)];
    const outdated = timelines.some(timeline => (timeline?.frames || []).some(frame => {
      const pose = poses.get(frame.poseId);
      return pose && JSON.stringify(weapons(frame.attachments)) !== JSON.stringify(weapons(pose.snapshot.attachments));
    }));
    if (!outdated) return loaded;

    await fs.mkdir(this.historyDirectory, {recursive: true});
    const backup = path.join(this.historyDirectory, `pose-weapons-v1-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.json`);
    await fs.copyFile(this.target, backup, fsConstants.COPYFILE_EXCL);
    const migrated = await this.transaction({
      expectedRevision: loaded.revision,
      requestId: `pose_weapons_v1_migration_r${loaded.revision}`,
      source: 'migration',
      operations: [{type: 'library.replace', library: loaded.library}]
    });
    return {revision: migrated.revision, library: migrated.library};
  }
  async migrateAttachmentDepthLayers(loaded) {
    let raw;
    try { raw = JSON.parse(await fs.readFile(this.target, 'utf8')); }
    catch (error) { if (error.code === 'ENOENT') return loaded; throw error; }
    const validLayers = Core.ATTACHMENT_DEPTH_LAYERS || ['behind_body', 'between_far_and_torso', 'between_torso_and_near', 'in_front_of_body', 'follow_socket'];
    const snapshots = [raw.library?.draft,
      ...(raw.library?.nodes || []).filter(node => node?.type === 'pose').map(node => node.snapshot),
      ...(raw.library?.timeline?.frames || []),
      ...(raw.library?.timelineActions || []).flatMap(action => action?.timeline?.frames || [])];
    const outdated = snapshots.some(snapshot => (snapshot?.attachments || []).some(att =>
      !validLayers.includes(att?.depthLayer) || (att?.depthLayer === 'follow_socket' && att?.binding?.mode !== 'bone')));
    if (!outdated) return loaded;

    await fs.mkdir(this.historyDirectory, {recursive: true});
    const backup = path.join(this.historyDirectory, `depth-layer-v1-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.json`);
    await fs.copyFile(this.target, backup, fsConstants.COPYFILE_EXCL);
    const migrated = await this.transaction({
      expectedRevision: loaded.revision,
      requestId: `depth_layer_v1_migration_r${loaded.revision}`,
      source: 'migration',
      operations: [{type: 'library.replace', library: loaded.library}]
    });
    return {revision: migrated.revision, library: migrated.library};
  }
  async pruneBackups(now = new Date()) {
    let dirEntries;
    try { dirEntries = await fs.readdir(this.historyDirectory, {withFileTypes: true}); }
    catch (error) { if (error.code === 'ENOENT') return {removedCount: 0, freedBytes: 0}; throw error; }
    const today = localDayKey(now.getTime());
    const cutoff = cutoffDayKey(now, HISTORY_RETENTION_DAYS);
    const records = [];
    for (const entry of dirEntries) {
      if (!entry.isFile() || !entry.name.endsWith('.json')) continue;
      const fullPath = path.join(this.historyDirectory, entry.name);
      let stat;
      try { stat = await fs.stat(fullPath); } catch (_) { continue; }
      const meta = parseHistoryFileMeta(entry.name, stat.mtimeMs);
      records.push({name: entry.name, path: fullPath, bytes: stat.size, dayKey: localDayKey(meta.timestampMs), ...meta});
    }
    const toDelete = [];
    const regularByDay = new Map();
    for (const rec of records) {
      if (rec.dayKey < cutoff) {
        toDelete.push(rec);
        continue;
      }
      if (rec.category === 'history') {
        const list = regularByDay.get(rec.dayKey) || [];
        list.push(rec);
        regularByDay.set(rec.dayKey, list);
      }
    }
    for (const [dayKey, list] of regularByDay) {
      list.sort((a, b) => a.timestampMs - b.timestampMs || a.name.localeCompare(b.name));
      const keepCount = dayKey === today ? HISTORY_TODAY_LIMIT : 1;
      if (list.length > keepCount) {
        toDelete.push(...list.slice(0, list.length - keepCount));
      }
    }
    let freedBytes = 0;
    for (const rec of toDelete) {
      try {
        await fs.rm(rec.path, {force: true});
        freedBytes += rec.bytes;
      } catch (_) {}
    }
    return {removedCount: toDelete.length, freedBytes};
  }
  async listBackups(now = new Date()) {
    const today = localDayKey(now.getTime());
    const items = [];
    const readDirItems = async (dir, scope, defaultCat) => {
      let entries;
      try { entries = await fs.readdir(dir, {withFileTypes: true}); }
      catch (error) { if (error.code === 'ENOENT') return; throw error; }
      for (const entry of entries) {
        if (!entry.isFile() || !SAFE_BACKUP_FILE_PATTERN.test(entry.name)) continue;
        const fullPath = path.join(dir, entry.name);
        let stat;
        try { stat = await fs.stat(fullPath); } catch (_) { continue; }
        const meta = scope === 'paperdoll2_history'
          ? parseHistoryFileMeta(entry.name, stat.mtimeMs)
          : {category: defaultCat, timestampMs: stat.mtimeMs};
        const dayKey = localDayKey(meta.timestampMs);
        const categoryLabel = meta.category === 'migration'
          ? '迁移快照'
          : meta.category === 'manual_backup'
            ? '手动/升级备份'
            : dayKey === today ? '当日备份' : '历史日备份';
        items.push({
          id: `${scope}:${entry.name}`,
          scope,
          fileName: entry.name,
          category: meta.category,
          categoryLabel,
          timestampMs: meta.timestampMs,
          dateText: formatLocalDateTime(meta.timestampMs),
          dayKey,
          bytes: stat.size
        });
      }
    };
    await readDirItems(this.historyDirectory, 'paperdoll2_history', 'history');
    await readDirItems(this.backupsDirectory, 'paperdoll2_backups', 'manual_backup');
    items.sort((a, b) => b.timestampMs - a.timestampMs || b.fileName.localeCompare(a.fileName));
    const totalBytes = items.reduce((sum, item) => sum + item.bytes, 0);
    return {
      items,
      totalCount: items.length,
      totalBytes,
      rules: {
        todayLimit: HISTORY_TODAY_LIMIT,
        pastDayLimit: 1,
        retentionDays: HISTORY_RETENTION_DAYS,
        migrationRetentionDays: HISTORY_RETENTION_DAYS
      }
    };
  }
  async deleteBackups(targets = []) {
    if (!Array.isArray(targets) || !targets.length) return {ok: true, deleted: [], freedBytes: 0};
    const deleted = [];
    let freedBytes = 0;
    for (const target of targets) {
      const scope = target?.scope;
      const fileName = String(target?.fileName || '').trim();
      if (!SAFE_BACKUP_FILE_PATTERN.test(fileName) || fileName === LIBRARY_FILE) {
        throw new Error('备份文件名无效：' + fileName);
      }
      const dir = scope === 'paperdoll2_history'
        ? this.historyDirectory
        : scope === 'paperdoll2_backups'
          ? this.backupsDirectory
          : null;
      if (!dir) throw new Error('未知备份分类：' + String(scope || ''));
      const fullPath = path.join(dir, fileName);
      if (path.dirname(fullPath) !== dir) throw new Error('非法备份路径');
      try {
        const stat = await fs.stat(fullPath);
        await fs.rm(fullPath, {force: true});
        deleted.push({scope, fileName});
        freedBytes += stat.size;
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
    }
    return {ok: true, deleted, freedBytes};
  }
  assetLocation(kind = 'weapon') {
    const category = assetKind(kind);
    if (category === 'effect' || category === 'timeline_effect') return {kind:'effect', directory:this.effectAssetsDirectory, manifest:this.effectAssetManifest};
    if (category === 'scene') return {kind:category, directory:this.sceneAssetsDirectory, manifest:this.sceneAssetManifest};
    return {kind:category, directory:this.assetsDirectory, manifest:this.assetManifest};
  }
  async readAssetManifest(kind = 'weapon') {
    const location = this.assetLocation(kind);
    try {
      const value = JSON.parse(await fs.readFile(location.manifest, 'utf8'));
      return Array.isArray(value) ? value : [];
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw new Error((location.kind === 'scene' ? '场景' : '纸娃娃系统 PRO') + ' SVG 素材清单读取失败：' + error.message);
    }
  }
  async listAssets(kind = 'weapon') {
    if (kind === 'all') return [...await this.listAssets('weapon'), ...await this.listAssets('effect')];
    const location = this.assetLocation(kind);
    await fs.mkdir(location.directory, {recursive: true});
    const manifest = await this.readAssetManifest(location.kind);
    const metadata = new Map(manifest.filter(item => item && ASSET_ID_PATTERN.test(item.id)).map(item => [item.id, item]));
    const entries = await fs.readdir(location.directory, {withFileTypes: true});
    const assets = [];
    for (const entry of entries.filter(item => item.isFile() && /\.svg$/i.test(item.name))) {
      const id = entry.name.slice(0, -4);
      if (!ASSET_ID_PATTERN.test(id)) continue;
      const file = path.join(location.directory, entry.name);
      try {
        const svg = sanitizeSvg(await fs.readFile(file, 'utf8'));
        const stat = await fs.stat(file);
        const known = metadata.get(id) || {};
        assets.push({id,kind:location.kind,name:typeof known.name === 'string' && known.name.trim() ? known.name : id,fileName:entry.name,
          viewBox:Array.isArray(known.viewBox)?known.viewBox:svgViewBox(svg),pivot:normalizedPivot(known.pivot),...weaponPointFields(location.kind, known),sha256:sha256(svg),bytes:Buffer.byteLength(svg, 'utf8'),updatedAt:stat.mtimeMs});
      } catch (_) {}
    }
    return assets.sort((a,b)=>a.name.localeCompare(b.name,'zh-CN'));
  }
  async loadAsset(id, kind = 'weapon') {
    const safeId = safeAssetId(id);
    const location = this.assetLocation(kind);
    try {
      const svg = sanitizeSvg(await fs.readFile(path.join(location.directory, safeId + '.svg'), 'utf8'));
      const known = (await this.readAssetManifest(location.kind)).find(item => item?.id === safeId) || {};
      return {id:safeId,kind:location.kind,name:known.name || safeId,svg,viewBox:Array.isArray(known.viewBox)?known.viewBox:svgViewBox(svg),pivot:normalizedPivot(known.pivot),...weaponPointFields(location.kind, known),sha256:sha256(svg)};
    } catch (error) {
      if (error.code === 'ENOENT') throw new Error('SVG 素材不存在：' + safeId);
      throw new Error('SVG 素材读取失败：' + error.message);
    }
  }
  enqueueAsset(task) {
    const pending = this.assetQueue.then(task);
    this.assetQueue = pending.catch(() => {});
    return pending;
  }
  saveAsset(payload) {
    return this.enqueueAsset(() => this.saveAssetNow(payload));
  }
  async saveAssetNow(payload) {
    const svg = sanitizeSvg(payload?.svg);
    const contentHash = sha256(svg);
    const location = this.assetLocation(payload?.kind);
    const explicitId = !!payload?.id;
    const prefix = {weapon:'asset_', effect:'effect_asset_', scene:'scene_asset_'}[location.kind];
    const baseId = explicitId ? safeAssetId(payload.id) : prefix + contentHash;
    const seenDirs = new Set([location.directory]);
    const others = [];
    for (const kind of ASSET_KINDS) {
      const other = this.assetLocation(kind);
      if (!seenDirs.has(other.directory)) { seenDirs.add(other.directory); others.push(other); }
    }
    let safeId = baseId;
    let suffix = 1;
    while (await Promise.all(others.map(other => fs.access(path.join(other.directory, safeId + '.svg')).then(() => true, error => {
      if (error.code === 'ENOENT') return false;
      throw error;
    }))).then(exists => exists.some(Boolean))) {
      if (explicitId) throw new Error('SVG 素材编号已被另一类别使用：' + safeId);
      safeId = baseId + '_' + suffix++;
    }
    await fs.mkdir(location.directory, {recursive: true});
    const manifest = await this.readAssetManifest(location.kind);
    const index = manifest.findIndex(item => item?.id === safeId);
    const reuseIndex = !explicitId
      ? (index >= 0
          ? index
          : (location.kind === 'effect'
              ? manifest.findIndex(item => item?.id === 'timeline_effect_asset_' + contentHash)
              : -1))
      : -1;
    if (reuseIndex >= 0) {
      const known = manifest[reuseIndex];
      const reusePath = path.join(location.directory, known.id + '.svg');
      let existingSvg;
      try { existingSvg = sanitizeSvg(await fs.readFile(reusePath, 'utf8')); }
      catch (error) { if (error.code !== 'ENOENT') throw error; }
      if (existingSvg === svg) {
        const entry = {id:known.id,kind:location.kind,name:assetName(known.name || known.id),fileName:known.id + '.svg',
          viewBox:Array.isArray(known.viewBox)?known.viewBox:svgViewBox(svg),pivot:normalizedPivot(known.pivot),
          ...weaponPointFields(location.kind, known),
          sha256:contentHash,updatedAt:known.updatedAt};
        return {ok:true,reused:true,asset:{...entry,bytes:Buffer.byteLength(svg, 'utf8')}};
      }
    }
    const target = path.join(location.directory, safeId + '.svg');
    const name = assetName(payload?.name || safeId);
    assertUniqueAssetName(manifest, name, safeId);
    const result = await atomicWriteFile(target, svg);
    const viewBox = svgViewBox(svg);
    const entry = {id:safeId,kind:location.kind,name,fileName:safeId + '.svg',viewBox,pivot:normalizedPivot(payload?.pivot),...weaponPointFields(location.kind, payload),sha256:result.sha256,updatedAt:Date.now()};
    if (index >= 0) manifest[index] = entry; else manifest.push(entry);
    await atomicWriteFile(location.manifest, JSON.stringify(manifest.filter(item => item && ASSET_ID_PATTERN.test(item.id))));
    return {ok:true,reused:false,asset:{...entry,bytes:result.bytes}};
  }
  renameAsset(payload) {
    return this.enqueueAsset(() => this.renameAssetNow(payload));
  }
  async renameAssetNow(payload) {
    const safeId = safeAssetId(payload?.id);
    const name = assetName(payload?.name);
    const location = this.assetLocation(payload?.kind);
    const file = path.join(location.directory, safeId + '.svg');
    let svg;
    try { svg = sanitizeSvg(await fs.readFile(file, 'utf8')); }
    catch (error) {
      if (error.code === 'ENOENT') throw new Error('SVG 素材不存在：' + safeId);
      throw error;
    }
    const manifest = await this.readAssetManifest(location.kind);
    assertUniqueAssetName(manifest, name, safeId);
    const index = manifest.findIndex(item => item?.id === safeId);
    const previous = index >= 0 ? manifest[index] : {};
    const entry = {id:safeId,kind:location.kind,name,fileName:safeId + '.svg',
      viewBox:Array.isArray(previous.viewBox)?previous.viewBox:svgViewBox(svg),pivot:normalizedPivot(previous.pivot),
      ...weaponPointFields(location.kind, previous),
      sha256:sha256(svg),updatedAt:Date.now()};
    if (index >= 0) manifest[index] = entry; else manifest.push(entry);
    await atomicWriteFile(location.manifest, JSON.stringify(manifest.filter(item => item && ASSET_ID_PATTERN.test(item.id))));
    return {ok:true,asset:{...entry,bytes:Buffer.byteLength(svg, 'utf8')}};
  }
  updateAssetPivot(payload) {
    return this.enqueueAsset(() => this.updateAssetPivotNow(payload));
  }
  updateAssetPoints(payload) {
    return this.enqueueAsset(() => this.updateAssetPivotNow(payload));
  }
  async updateAssetPivotNow(payload) {
    const safeId = safeAssetId(payload?.id);
    const location = this.assetLocation(payload?.kind);
    const file = path.join(location.directory, safeId + '.svg');
    let svg;
    try { svg = sanitizeSvg(await fs.readFile(file, 'utf8')); }
    catch (error) {
      if (error.code === 'ENOENT') throw new Error('SVG 素材不存在：' + safeId);
      throw error;
    }
    const manifest = await this.readAssetManifest(location.kind);
    const index = manifest.findIndex(item => item?.id === safeId);
    const previous = index >= 0 ? manifest[index] : {};
    const pivot = payload?.pivot !== undefined ? normalizedPivot(payload.pivot) : normalizedPivot(previous.pivot);
    const nextPointsSource = {
      trailStart: payload?.trailStart !== undefined ? payload.trailStart : previous.trailStart,
      trailEnd: payload?.trailEnd !== undefined ? payload.trailEnd : previous.trailEnd,
      pointsConfigured: payload?.pointsConfigured !== undefined ? payload.pointsConfigured : previous.pointsConfigured
    };
    const name = typeof previous.name === 'string' && previous.name.trim() ? previous.name.trim().slice(0, 80) : safeId;
    const entry = {id:safeId,kind:location.kind,name,fileName:safeId + '.svg',
      viewBox:Array.isArray(previous.viewBox)?previous.viewBox:svgViewBox(svg),pivot,
      ...weaponPointFields(location.kind, nextPointsSource),
      sha256:sha256(svg),updatedAt:Date.now()};
    if (index >= 0) manifest[index] = entry; else manifest.push(entry);
    await atomicWriteFile(location.manifest, JSON.stringify(manifest.filter(item => item && ASSET_ID_PATTERN.test(item.id))));
    return {ok:true,asset:{...entry,bytes:Buffer.byteLength(svg, 'utf8')}};
  }
  deleteAsset(id, kind = 'weapon') {
    return this.enqueueAsset(() => this.deleteAssetNow(id, kind));
  }
  async deleteAssetNow(id, kind = 'weapon') {
    const safeId = safeAssetId(id);
    const location = this.assetLocation(kind);
    if (location.kind === 'effect' || location.kind === 'weapon') {
      const {library} = await this.read();
      const timelines = [library.timeline, ...(library.timelineActions || []).map(action => action.timeline)];
      if (location.kind === 'effect' && timelines.some(timeline => (timeline?.effects || []).some(clip => clip.assetId === safeId))) {
        throw new Error('特效素材正在被动作使用，请先移除对应特效实例');
      }
      const snapshots = [
        library.draft,
        ...(library.nodes || []).filter(node => node?.type === 'pose').map(node => node.snapshot),
        ...timelines.flatMap(timeline => timeline?.frames || [])
      ];
      if (snapshots.some(snapshot => (snapshot?.attachments || []).some(att => att?.kind === location.kind && att.assetId === safeId))) {
        throw new Error(location.kind === 'effect'
          ? '特效素材正在被骨骼姿势使用，请先移除对应特效实例'
          : '武器素材正在被骨骼姿势或动作使用，请先移除对应武器实例');
      }
    }
    await fs.rm(path.join(location.directory, safeId + '.svg'), {force:true});
    const manifest = (await this.readAssetManifest(location.kind)).filter(item => item?.id !== safeId);
    await fs.mkdir(location.directory, {recursive: true});
    await atomicWriteFile(location.manifest, JSON.stringify(manifest));
    return {ok:true,id:safeId,kind:location.kind};
  }
  execute(body) {
    const task = this.queue.then(() => this.transaction(body));
    this.queue = task.catch(() => {});
    return task;
  }
  async transaction(body) {
    const current = await this.read();
    if (!body || !Number.isInteger(body.expectedRevision)) throw new Error('必须提供纸娃娃系统 PRO expectedRevision');
    if (typeof body.requestId !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(body.requestId)) throw new Error('requestId 无效');
    const fingerprint = crypto.createHash('sha256').update(JSON.stringify({operations: body.operations, undoToken: body.undoToken})).digest('hex');
    const previous = (current.requests || []).find(r => r.requestId === body.requestId);
    if (previous && !body.dryRun) {
      if (previous.fingerprint !== fingerprint) throw new Error('requestId 已用于不同操作');
      return {ok: true, idempotent: true, revision: current.revision, library: current.library, undoToken: previous.undoToken};
    }
    if (body.expectedRevision !== current.revision) {
      const error = new Error('纸娃娃系统 PRO 存档已被更新，请重新读取；当前编辑草稿仍保留');
      error.code = 'REVISION_CONFLICT';
      error.currentRevision = current.revision;
      throw error;
    }
    let library;
    if (body.undoToken) {
      if (!/^[0-9]+-[a-f0-9]{12}$/.test(body.undoToken)) throw new Error('撤销标识无效');
      const old = JSON.parse(await fs.readFile(path.join(this.historyDirectory, body.undoToken + '.json'), 'utf8'));
      library = Core.validateLibrary(Core.upgradeLibrary(old.library));
    } else {
      library = Core.applyOperations(current.library, body.operations);
    }
    if (body.dryRun) return {ok: true, dryRun: true, revision: current.revision, library};
    const undoToken = Date.now() + '-' + crypto.randomBytes(6).toString('hex');
    await atomicWriteFile(path.join(this.historyDirectory, undoToken + '.json'), JSON.stringify(current));
    const revision = current.revision + 1;
    const audit = {
      requestId: body.requestId,
      revision,
      time: new Date().toISOString(),
      source: body.source === 'migration' ? 'migration' : body.source === 'ai' ? 'ai' : 'editor',
      types: body.undoToken ? ['undo'] : (body.operations || []).map(operation => operation.type),
      undoToken
    };
    const value = {
      schemaVersion: 1,
      revision,
      library,
      requests: [...(current.requests || []), {requestId: body.requestId, fingerprint, undoToken}].slice(-100),
      audit: [...(current.audit || []), audit].slice(-500)
    };
    await atomicWriteFile(this.target, JSON.stringify(value));
    await this.pruneBackups();
    return {ok: true, revision, library, undoToken};
  }
}

module.exports = {Paperdoll2Storage, LIBRARY_FILE, HISTORY_DIRECTORY, BACKUPS_DIRECTORY, HISTORY_TODAY_LIMIT, HISTORY_RETENTION_DAYS, ASSETS_DIRECTORY, ASSET_MANIFEST_FILE, sanitizeSvg, safeAssetId, sceneAssetReferenced};

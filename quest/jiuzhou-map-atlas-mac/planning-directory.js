'use strict';

const fs = require('fs');
const path = require('path');

const DEFAULT_LEGACY_PLANNING_DIR = '/Users/woosssoow/Project/mud/quest/策划编辑器存档';
const STORAGE_CONFIG_FILENAME = 'storage-config.json';

function storageConfigPath(userDataDir) {
  return path.join(String(userDataDir || ''), STORAGE_CONFIG_FILENAME);
}

function readConfiguredPlanningDirectory(configPath, fsApi = fs) {
  if (!configPath) return '';
  try {
    const raw = fsApi.readFileSync(configPath, 'utf8');
    const parsed = JSON.parse(raw);
    const value = typeof parsed?.planningDirectory === 'string' ? parsed.planningDirectory.trim() : '';
    return value ? path.resolve(value) : '';
  } catch (_) {
    return '';
  }
}

function saveConfiguredPlanningDirectory(configPath, directory, fsApi = fs) {
  const target = path.resolve(String(directory || '').trim());
  if (!target) throw new Error('存档目录路径无效');
  fsApi.mkdirSync(path.dirname(configPath), {recursive: true});
  const payload = JSON.stringify({planningDirectory: target, updatedAt: new Date().toISOString()}, null, 2);
  fsApi.writeFileSync(configPath, payload, 'utf8');
  return target;
}

function resolvePlanningDirectory({
  envDir = process.env.MUD_PLANNING_DIR,
  configPath = '',
  devRoot = __dirname,
  userDataDir = '',
  legacyDir = DEFAULT_LEGACY_PLANNING_DIR,
  fsApi = fs
} = {}) {
  const envTrimmed = typeof envDir === 'string' ? envDir.trim() : '';
  if (envTrimmed) {
    return {directory: path.resolve(envTrimmed), source: 'env'};
  }
  const configured = readConfiguredPlanningDirectory(configPath, fsApi);
  if (configured) {
    return {directory: configured, source: 'config'};
  }
  const exists = target => {
    try { return Boolean(target && fsApi.existsSync(target)); }
    catch (_) { return false; }
  };
  if (devRoot) {
    const sibling = path.resolve(devRoot, '..', '策划编辑器存档');
    if (exists(sibling)) {
      return {directory: sibling, source: 'workspace'};
    }
  }
  if (legacyDir && exists(legacyDir)) {
    return {directory: path.resolve(legacyDir), source: 'legacy-default'};
  }
  if (userDataDir) {
    return {directory: path.join(path.resolve(userDataDir), '策划编辑器存档'), source: 'user-data'};
  }
  return {directory: path.resolve(legacyDir || DEFAULT_LEGACY_PLANNING_DIR), source: 'legacy-default'};
}

module.exports = {
  DEFAULT_LEGACY_PLANNING_DIR,
  STORAGE_CONFIG_FILENAME,
  storageConfigPath,
  readConfiguredPlanningDirectory,
  saveConfiguredPlanningDirectory,
  resolvePlanningDirectory
};

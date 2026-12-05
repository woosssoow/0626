'use strict';

const fs = require('fs/promises');
const path = require('path');

function safeIconId(value) {
  const iconId = String(value || '');
  if (!/^\d+$/.test(iconId)) throw new Error('图标编号无效');
  return iconId;
}

function safeIconSourceId(value) {
  const sourceId = String(value || '');
  if (!/^[A-Za-z0-9_-]+$/.test(sourceId)) throw new Error('图标原图编号无效');
  return sourceId;
}

function decodeIconDataUrl(value) {
  const match = /^data:([^;,]+);base64,(.+)$/s.exec(String(value || ''));
  if (!match) throw new Error('图标数据格式无效');
  if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(match[1])) throw new Error('图标只支持 PNG、JPEG、WebP 或 GIF');
  const buffer = Buffer.from(match[2], 'base64');
  if (!buffer.length || buffer.length > 25 * 1024 * 1024) throw new Error('图标文件必须大于 0 且不超过 25 MB');
  return {mime: match[1].toLowerCase(), buffer};
}

function detectImageMime(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 4) return 'image/png';
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return 'image/png';
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x38) return 'image/gif';
  if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return 'image/png';
}

function iconPayloadFingerprint(dataUrl) {
  const text = String(dataUrl || '');
  const comma = text.indexOf(',');
  const payload = comma >= 0 ? text.slice(comma + 1) : text;
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i += 1) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${payload.length}:${(hash >>> 0).toString(16)}`;
}

async function verifyNonEmptyFile(filePath, fsApi = fs) {
  const stat = await fsApi.stat(filePath);
  if (!stat.isFile() || stat.size <= 0) throw new Error(`图标文件校验失败：${path.basename(filePath)}`);
  return stat.size;
}

async function externalizePlanningIcons(planningObj, iconDir, fsApi = fs) {
  const sim = planningObj?.itemSimulation;
  if (!sim || typeof sim !== 'object') return {changed: false, externalizedIcons: 0, externalizedSources: 0};
  const icons = Array.isArray(sim.icons) ? sim.icons : [];
  const sources = Array.isArray(sim.iconSources) ? sim.iconSources : [];
  let changed = false;
  let externalizedIcons = 0;
  let externalizedSources = 0;
  const sourceDir = path.join(iconDir, 'sources');
  let ensuredIconDir = false;
  let ensuredSourceDir = false;

  const ensureIconDir = async () => {
    if (!ensuredIconDir) {
      await fsApi.mkdir(iconDir, {recursive: true});
      ensuredIconDir = true;
    }
  };
  const ensureSourceDir = async () => {
    if (!ensuredSourceDir) {
      await fsApi.mkdir(sourceDir, {recursive: true});
      ensuredSourceDir = true;
    }
  };

  for (const source of sources) {
    if (!source || typeof source !== 'object') continue;
    let sourceId = '';
    try { sourceId = safeIconSourceId(source.id); } catch (_) { continue; }
    const fileName = `${sourceId}.source`;
    const filePath = path.join(sourceDir, fileName);
    if (typeof source.dataUrl === 'string' && source.dataUrl) {
      await ensureSourceDir();
      const decoded = decodeIconDataUrl(source.dataUrl);
      await fsApi.writeFile(filePath, decoded.buffer);
      await verifyNonEmptyFile(filePath, fsApi);
      if (!source.fingerprint) source.fingerprint = iconPayloadFingerprint(source.dataUrl);
      source.fileName = fileName;
      source.mime = decoded.mime;
      delete source.dataUrl;
      changed = true;
      externalizedSources += 1;
    } else if (!source.fileName) {
      source.fileName = fileName;
      changed = true;
    }
  }

  for (const icon of icons) {
    if (!icon || typeof icon !== 'object') continue;
    let iconId = '';
    try { iconId = safeIconId(icon.id); } catch (_) { continue; }
    const fileName = `${iconId}.png`;
    const filePath = path.join(iconDir, fileName);
    if (typeof icon.dataUrl === 'string' && icon.dataUrl) {
      await ensureIconDir();
      const decoded = decodeIconDataUrl(icon.dataUrl);
      await fsApi.writeFile(filePath, decoded.buffer);
      await verifyNonEmptyFile(filePath, fsApi);
      icon.fileName = fileName;
      delete icon.dataUrl;
      changed = true;
      externalizedIcons += 1;
    } else if (!icon.fileName) {
      icon.fileName = fileName;
      changed = true;
    }
    if (typeof icon.sourceDataUrl === 'string' && icon.sourceDataUrl) {
      if (icon.sourceId) {
        try {
          const sourceId = safeIconSourceId(icon.sourceId);
          const srcPath = path.join(sourceDir, `${sourceId}.source`);
          let exists = false;
          try { await verifyNonEmptyFile(srcPath, fsApi); exists = true; } catch (_) {}
          if (!exists) {
            await ensureSourceDir();
            const decodedSrc = decodeIconDataUrl(icon.sourceDataUrl);
            await fsApi.writeFile(srcPath, decodedSrc.buffer);
            await verifyNonEmptyFile(srcPath, fsApi);
          }
        } catch (_) {}
      }
      delete icon.sourceDataUrl;
      changed = true;
    }
  }

  return {changed, externalizedIcons, externalizedSources};
}

async function loadIconSourceDataUrl(iconDir, {sourceId = '', iconId = ''} = {}, fsApi = fs) {
  const candidates = [];
  if (sourceId) {
    try {
      const safeSrc = safeIconSourceId(sourceId);
      candidates.push(path.join(iconDir, 'sources', `${safeSrc}.source`));
    } catch (_) {}
  }
  if (iconId) {
    try {
      const safeId = safeIconId(iconId);
      candidates.push(path.join(iconDir, `${safeId}.source`));
      candidates.push(path.join(iconDir, `${safeId}.png`));
    } catch (_) {}
  }
  for (const candidate of candidates) {
    try {
      const buffer = await fsApi.readFile(candidate);
      if (!buffer || !buffer.length) continue;
      const mime = detectImageMime(buffer);
      return {dataUrl: `data:${mime};base64,${buffer.toString('base64')}`, mime, filePath: candidate};
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
  }
  throw new Error('找不到对应的图标原图文件');
}

module.exports = {
  safeIconId,
  safeIconSourceId,
  decodeIconDataUrl,
  detectImageMime,
  iconPayloadFingerprint,
  externalizePlanningIcons,
  loadIconSourceDataUrl
};

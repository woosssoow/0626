'use strict';

const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

function sha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest('hex');
}

async function atomicWriteFile(target, payload, fsApi = fs) {
  const directory = path.dirname(target);
  await fsApi.mkdir(directory, {recursive: true});
  const temporary = path.join(directory, `.${path.basename(target)}.${process.pid}.${Date.now()}.tmp`);
  let handle;
  try {
    handle = await fsApi.open(temporary, 'w');
    await handle.writeFile(String(payload), 'utf8');
    await handle.sync();
    await handle.close();
    handle = null;
    await fsApi.rename(temporary, target);
    return {target, bytes: Buffer.byteLength(String(payload), 'utf8'), sha256: sha256(payload)};
  } catch (error) {
    if (handle) await handle.close().catch(() => {});
    await fsApi.rm(temporary, {force: true}).catch(() => {});
    throw error;
  }
}

async function readJsonFile(target, fsApi = fs) {
  const payload = await fsApi.readFile(target, 'utf8');
  const parsed = JSON.parse(payload);
  return {payload, parsed, sha256: sha256(payload)};
}

async function readJsonWithFallback(target, fallbacks = [], fsApi = fs, validate) {
  const errors = [];
  for (const candidate of [target, ...fallbacks]) {
    try {
      const result = await readJsonFile(candidate, fsApi);
      if (typeof validate === 'function') validate(result.parsed, candidate);
      return {...result, source: candidate, recovered: candidate !== target, errors};
    } catch (error) {
      errors.push({path: candidate, code: error.code || 'INVALID_JSON', message: error.message});
    }
  }
  const error = new Error('没有找到可读取的策划存档或有效备份');
  error.code = 'PLANNING_RECOVERY_FAILED';
  error.details = errors;
  throw error;
}

module.exports = {atomicWriteFile, readJsonFile, readJsonWithFallback, sha256};

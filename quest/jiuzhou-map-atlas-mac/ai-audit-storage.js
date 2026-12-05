'use strict';

// The audit trail is intentionally a history of operations, not a second copy
// of the planning document.  Keeping full state here (especially icon data
// URLs) makes the file grow almost as quickly as the planning save itself.
const AUDIT_MAX_ENTRIES = 500;
const MAX_STRING_LENGTH = 2000;
const MAX_ARRAY_LENGTH = 200;
const MAX_OBJECT_DEPTH = 5;

const OMIT_KEYS = new Set([
  'state',
  'planning',
  'itemSimulation',
  'combatPreview',
  'fullState',
  'resultState',
  'payload',
  'dataUrl',
  'sourceDataUrl',
  'sourceData',
  'base64',
  'imageData'
]);

function compactValue(value, key = '', depth = 0) {
  if (OMIT_KEYS.has(key)) return undefined;
  if (value === null || typeof value === 'number' || typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    if (value.length <= MAX_STRING_LENGTH) return value;
    return `${value.slice(0, MAX_STRING_LENGTH)}…[已省略 ${value.length - MAX_STRING_LENGTH} 个字符]`;
  }
  if (depth >= MAX_OBJECT_DEPTH) return '[已省略过深结构]';
  if (Array.isArray(value)) {
    return value
      .slice(0, MAX_ARRAY_LENGTH)
      .map(item => compactValue(item, '', depth + 1))
      .filter(item => item !== undefined);
  }
  if (typeof value === 'object') {
    const output = {};
    for (const [childKey, childValue] of Object.entries(value)) {
      const compacted = compactValue(childValue, childKey, depth + 1);
      if (compacted !== undefined) output[childKey] = compacted;
    }
    return output;
  }
  return undefined;
}

function compactAuditResult(result) {
  if (!result || typeof result !== 'object') return result;
  const compacted = compactValue(result);
  if (compacted && typeof compacted === 'object') {
    delete compacted.state;
    delete compacted.planning;
    delete compacted.itemSimulation;
  }
  return compacted;
}

function compactAuditEntry(entry) {
  if (!entry || typeof entry !== 'object') return entry;
  const compacted = compactValue(entry);
  if (compacted && typeof compacted === 'object') {
    if (entry.result !== undefined) compacted.result = compactAuditResult(entry.result);
    delete compacted.state;
    delete compacted.planning;
    delete compacted.itemSimulation;
  }
  return compacted;
}

function compactAuditEntries(entries) {
  return (Array.isArray(entries) ? entries : [])
    .slice(-AUDIT_MAX_ENTRIES)
    .map(compactAuditEntry)
    .filter(entry => entry !== undefined);
}

function serializeAudit(entries) {
  return JSON.stringify(compactAuditEntries(entries), null, 2);
}

module.exports = {
  AUDIT_MAX_ENTRIES,
  compactAuditResult,
  compactAuditEntry,
  compactAuditEntries,
  serializeAudit
};

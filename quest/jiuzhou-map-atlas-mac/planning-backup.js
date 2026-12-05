const fs = require('fs/promises');
const path = require('path');

const AUTO_BACKUP_LIMIT = 30;
const DAILY_AUTO_BACKUP_LIMIT = 5;
const AUTO_BACKUP_PATTERN = /^dat-(\d{8})-(\d{6})(?:-(\d{3}))?(?:-(\d+))?\.json$/;

function pad(value, length = 2) {
  return String(value).padStart(length, '0');
}

function dateKey(date) {
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
}

function backupFileName(date = new Date(), suffix = '') {
  const stamp = `${dateKey(date)}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}-${pad(date.getMilliseconds(), 3)}`;
  return `dat-${stamp}${suffix ? `-${suffix}` : ''}.json`;
}

function parseBackupName(name) {
  const match = AUTO_BACKUP_PATTERN.exec(name);
  if (!match) return null;
  return {name, day: match[1], suffix: match[4] || ''};
}

async function nextBackupPath(directory, date = new Date(), fsApi = fs) {
  const baseName = backupFileName(date);
  let suffix = '';
  let attempt = 0;
  while (true) {
    const candidate = path.join(directory, suffix ? backupFileName(date, suffix) : baseName);
    try {
      await fsApi.access(candidate);
      attempt += 1;
      suffix = String(attempt);
    } catch (_) {
      return candidate;
    }
  }
}

async function listAutomaticBackups(directory, fsApi = fs) {
  const entries = await fsApi.readdir(directory, {withFileTypes: true});
  const backups = [];
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const parsed = parseBackupName(entry.name);
    if (!parsed) continue;
    const filePath = path.join(directory, entry.name);
    const stat = await fsApi.stat(filePath);
    backups.push({...parsed, path: filePath, mtimeMs: stat.mtimeMs});
  }
  return backups.sort((a, b) => a.mtimeMs - b.mtimeMs || a.name.localeCompare(b.name));
}

async function removeBackups(backups, fsApi = fs) {
  for (const backup of backups) await fsApi.rm(backup.path, {force: true});
}

async function cleanupAutomaticBackups(directory, date = new Date(), fsApi = fs) {
  let backups = await listAutomaticBackups(directory, fsApi);
  const today = dateKey(date);
  const todayBackups = backups.filter(backup => backup.day === today);
  if (todayBackups.length > DAILY_AUTO_BACKUP_LIMIT) {
    const removeToday = todayBackups.slice(0, todayBackups.length - DAILY_AUTO_BACKUP_LIMIT);
    await removeBackups(removeToday, fsApi);
    backups = backups.filter(backup => !removeToday.includes(backup));
  }
  if (backups.length > AUTO_BACKUP_LIMIT) {
    await removeBackups(backups.slice(0, backups.length - AUTO_BACKUP_LIMIT), fsApi);
  }
}

async function writeAutomaticBackup(directory, payload, date = new Date(), fsApi = fs) {
  await fsApi.mkdir(directory, {recursive: true});
  const backupPath = await nextBackupPath(directory, date, fsApi);
  await fsApi.writeFile(backupPath, payload, 'utf8');
  await cleanupAutomaticBackups(directory, date, fsApi);
  return backupPath;
}

module.exports = {
  AUTO_BACKUP_LIMIT,
  DAILY_AUTO_BACKUP_LIMIT,
  AUTO_BACKUP_PATTERN,
  backupFileName,
  cleanupAutomaticBackups,
  listAutomaticBackups,
  parseBackupName,
  writeAutomaticBackup
};

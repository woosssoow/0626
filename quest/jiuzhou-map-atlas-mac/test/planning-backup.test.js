const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const {
  AUTO_BACKUP_LIMIT,
  DAILY_AUTO_BACKUP_LIMIT,
  backupFileName,
  listAutomaticBackups,
  writeAutomaticBackup
} = require('../planning-backup');

test('自动备份文件名包含毫秒，冲突时可追加后缀', () => {
  const date = new Date(2026, 9, 1, 20, 2, 3, 45);
  assert.equal(backupFileName(date), 'dat-20261001-200203-045.json');
  assert.equal(backupFileName(date, '1'), 'dat-20261001-200203-045-1.json');
});

test('自动备份每天最多保留5个，并把当天最早的替换掉', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-planning-backup-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const base = new Date(2026, 9, 1, 8, 0, 0, 0);
  for (let index = 0; index < DAILY_AUTO_BACKUP_LIMIT + 2; index += 1) {
    const date = new Date(base.getTime() + index * 60_000);
    await writeAutomaticBackup(directory, `payload-${index}`, date);
  }
  const backups = await listAutomaticBackups(directory);
  assert.equal(backups.length, DAILY_AUTO_BACKUP_LIMIT);
  assert.deepEqual(backups.map(item => item.name), [
    'dat-20261001-080200-000.json',
    'dat-20261001-080300-000.json',
    'dat-20261001-080400-000.json',
    'dat-20261001-080500-000.json',
    'dat-20261001-080600-000.json'
  ]);
});

test('自动备份总量最多保留30个并清理跨天最早版本', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-planning-backup-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const base = new Date(2026, 9, 1, 8, 0, 0, 0);
  for (let day = 0; day < 7; day += 1) {
    for (let index = 0; index < DAILY_AUTO_BACKUP_LIMIT; index += 1) {
      const date = new Date(base.getTime() + (day * 24 * 60 + index) * 60_000);
      await writeAutomaticBackup(directory, `${day}-${index}`, date);
    }
  }
  const backups = await listAutomaticBackups(directory);
  assert.equal(backups.length, AUTO_BACKUP_LIMIT);
  assert.equal(backups.some(item => item.day === '20261001'), false);
  assert.equal(backups.filter(item => item.day === '20261007').length, DAILY_AUTO_BACKUP_LIMIT);
});

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');

test('纸娃娃旧系统入口、IPC 和打包资源均已退役，PRO 入口保留', () => {
  const html = read('assets/jiuzhou-map-atlas.html');
  assert.doesNotMatch(html, /data-app-page="paperdoll"|id="paperdoll-simulation-page"|paperdoll-simulator\.(?:js|css)/);
  assert.match(html, /data-app-page="paperdoll2"[^>]*>纸娃娃系统 PRO<\/button>/);
  assert.match(html, /paperdoll2\/paperdoll2-(?:core|editor)\.js/);

  const main = read('main.js');
  const preload = read('preload.js');
  for (const channel of ['paperdoll:list', 'paperdoll:load', 'paperdoll:save', 'paperdoll:delete']) {
    assert.ok(!main.includes(`ipcMain.handle('${channel}'`), `main still registers ${channel}`);
    assert.ok(!preload.includes(`ipcRenderer.invoke('${channel}'`), `preload still exposes ${channel}`);
  }
  assert.match(main, /ipcMain\.handle\('paperdoll2:load'/);
  assert.match(preload, /loadPaperdoll2:\s*\(\)/);

  const resources = JSON.parse(read('package.json')).build.extraResources.map(item => item.from);
  for (const relative of [
    'assets/paperdoll-simulator.js',
    'assets/paperdoll-simulator.css',
    'assets/paperdoll-workspace.js',
    'assets/character-silhouette.svg',
    'PAPERDOLL_SYSTEM_SPEC.md'
  ]) {
    assert.ok(!fs.existsSync(path.join(root, relative)), `old source remains: ${relative}`);
    assert.ok(!resources.includes(relative), `old resource remains packaged: ${relative}`);
  }
  assert.ok(resources.includes('assets/character-silhouette-v2.png'), 'shared item avatar resource must stay');
  assert.ok(resources.includes('assets/paperdoll2/paperdoll2-core.js'), 'PRO core must stay packaged');
});

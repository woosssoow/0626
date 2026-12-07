const {contextBridge, ipcRenderer} = require('electron');

contextBridge.exposeInMainWorld('jiuzhouNative', {
  loadPaperdoll2: () => ipcRenderer.invoke('paperdoll2:load'),
  executePaperdoll2: (body) => ipcRenderer.invoke('paperdoll2:execute', body),
  listPaperdoll2Assets: (kind) => ipcRenderer.invoke('paperdoll2:assets:list', kind),
  loadPaperdoll2Asset: (assetId, kind) => ipcRenderer.invoke('paperdoll2:assets:load', assetId, kind),
  savePaperdoll2Asset: (payload) => ipcRenderer.invoke('paperdoll2:assets:save', payload),
  renamePaperdoll2Asset: (payload) => ipcRenderer.invoke('paperdoll2:assets:rename', payload),
  updatePaperdoll2AssetPivot: (payload) => ipcRenderer.invoke('paperdoll2:assets:pivot', payload),
  updatePaperdoll2AssetPoints: (payload) => ipcRenderer.invoke('paperdoll2:assets:points', payload),
  deletePaperdoll2Asset: (assetId, kind) => ipcRenderer.invoke('paperdoll2:assets:delete', assetId, kind),
  listSceneAssets: () => ipcRenderer.invoke('scene:assets:list'),
  loadSceneAsset: (assetId) => ipcRenderer.invoke('scene:assets:load', assetId),
  saveSceneAsset: (payload) => ipcRenderer.invoke('scene:assets:save', payload),
  renameSceneAsset: (payload) => ipcRenderer.invoke('scene:assets:rename', payload),
  deleteSceneAsset: (assetId) => ipcRenderer.invoke('scene:assets:delete', assetId),
  onPaperdoll2Changed: (listener) => {
    const handler = (_, revision) => listener(revision);
    ipcRenderer.on('paperdoll2:changed', handler);
    return () => ipcRenderer.removeListener('paperdoll2:changed', handler);
  },
  openCombatPreviewWindow: (snapshot) => ipcRenderer.invoke('combat-preview:open', snapshot),
  hideCombatPreviewWindow: () => ipcRenderer.invoke('combat-preview:hide'),
  toggleCombatPreviewWindow: (snapshot) => ipcRenderer.invoke('combat-preview:toggle', snapshot),
  setCombatPreviewPinned: (pinned) => ipcRenderer.invoke('combat-preview:set-pinned', pinned),
  getCombatPreviewState: () => ipcRenderer.invoke('combat-preview:get-state'),
  syncCombatPreviewSnapshot: (snapshot) => ipcRenderer.invoke('combat-preview:sync-to-preview', snapshot),
  pushCombatPreviewScene: (scene) => ipcRenderer.invoke('combat-preview:scene-update', scene),
  syncCombatPreviewSceneUi: (payload) => ipcRenderer.invoke('combat-preview:scene-ui', payload),
  onCombatPreviewSync: (listener) => {
    const handler = (_, snapshot) => listener(snapshot);
    ipcRenderer.on('combat-preview:sync', handler);
    return () => ipcRenderer.removeListener('combat-preview:sync', handler);
  },
  onCombatPreviewVisibility: (listener) => {
    const handler = (_, visible) => listener(visible);
    ipcRenderer.on('combat-preview:visibility', handler);
    return () => ipcRenderer.removeListener('combat-preview:visibility', handler);
  },
  onCombatPreviewWindowState: (listener) => {
    const handler = (_, state) => listener(state);
    ipcRenderer.on('combat-preview:window-state', handler);
    return () => ipcRenderer.removeListener('combat-preview:window-state', handler);
  },
  onCombatPreviewSceneFromPreview: (listener) => {
    const handler = (_, scene) => listener(scene);
    ipcRenderer.on('combat-preview:scene-from-preview', handler);
    return () => ipcRenderer.removeListener('combat-preview:scene-from-preview', handler);
  },
  onCombatPreviewSceneUi: (listener) => {
    const handler = (_, payload) => listener(payload);
    ipcRenderer.on('combat-preview:scene-ui', handler);
    return () => ipcRenderer.removeListener('combat-preview:scene-ui', handler);
  },
  loadPlanning: () => ipcRenderer.invoke('planning:load'),
  readClipboard: () => ipcRenderer.invoke('clipboard:read'),
  writeClipboard: (value) => ipcRenderer.invoke('clipboard:write', value),
  savePlanning: (payload) => ipcRenderer.invoke('planning:save', payload),
  importPlanning: () => ipcRenderer.invoke('planning:import'),
  saveIcon: (payload) => ipcRenderer.invoke('icons:save', payload),
  getIconBaseUrl: () => ipcRenderer.invoke('icons:base-url'),
  loadIconSource: (payload) => ipcRenderer.invoke('icons:load-source', payload),
  deleteIcon: (iconId) => ipcRenderer.invoke('icons:delete', iconId),
  deleteIconSource: (sourceId) => ipcRenderer.invoke('icons:delete-source', sourceId),
  openIconFolder: () => ipcRenderer.invoke('icons:open-folder'),
  getAiStatus: () => ipcRenderer.invoke('ai:status'),
  getAiWorkDocument: () => ipcRenderer.invoke('ai:work-document'),
  copyAiConnection: () => ipcRenderer.invoke('ai:copy-connection'),
  rotateAiToken: () => ipcRenderer.invoke('ai:rotate-token'),
  enableAiLan: () => ipcRenderer.invoke('ai:enable-lan'),
  disableAiLan: () => ipcRenderer.invoke('ai:disable-lan'),
  revokeAiSession: () => ipcRenderer.invoke('ai:revoke-session'),
  getAiAudit: () => ipcRenderer.invoke('ai:audit'),
  getAiCheckpoints: () => ipcRenderer.invoke('ai:checkpoints'),
  createAiCheckpoint: (payload) => ipcRenderer.invoke('ai:create-checkpoint', payload),
  restoreAiCheckpoint: (payload) => ipcRenderer.invoke('ai:restore-checkpoint', payload),
  deleteAiCheckpoint: (id) => ipcRenderer.invoke('ai:delete-checkpoint', id),
  listArchives: () => ipcRenderer.invoke('archives:list'),
  getArchiveDirectory: () => ipcRenderer.invoke('archives:get-directory'),
  chooseArchiveDirectory: () => ipcRenderer.invoke('archives:choose-directory'),
  openArchiveDirectory: () => ipcRenderer.invoke('archives:open-directory'),
  deleteArchives: (targets) => ipcRenderer.invoke('archives:delete', {targets}),
  pruneArchives: () => ipcRenderer.invoke('archives:prune')
});

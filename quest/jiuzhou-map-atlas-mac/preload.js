const {contextBridge, ipcRenderer} = require('electron');

contextBridge.exposeInMainWorld('jiuzhouNative', {
  loadPlanning: () => ipcRenderer.invoke('planning:load'),
  savePlanning: (payload) => ipcRenderer.invoke('planning:save', payload),
  importPlanning: () => ipcRenderer.invoke('planning:import')
});

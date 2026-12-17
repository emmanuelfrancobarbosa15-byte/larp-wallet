const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('larp', Object.freeze({
  version: '0.1.0',
  mode: 'DEMO'
}));

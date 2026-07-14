// packages/desktop/preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('devquest', {
    // Ejecuta un comando en el sistema (ej: "code .", "docker-compose up -d")
    executeCommand: (command) => ipcRenderer.invoke('system:execute', command),

    // Abre un archivo/carpeta con la aplicación predeterminada
    openPath: (filePath) => ipcRenderer.invoke('system:openPath', filePath),

    // Abre una URL en el navegador por defecto
    openExternal: (url) => ipcRenderer.invoke('system:openExternal', url),
});
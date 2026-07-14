const { app, BrowserWindow, ipcMain, shell } = require('electron');
const { exec } = require('child_process');
const path = require('path');

// Detecta si estamos en modo desarrollo
const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
        },
    });

    if (isDev) {
        win.loadURL('http://localhost:3000');
        win.webContents.openDevTools();
    } else {
        // Solo para producción (cuando empaquetemos la app)
        win.loadFile(path.join(__dirname, '../frontend/out/index.html'));
    }
}

ipcMain.handle('system:execute', async (event, command) => {
    return new Promise((resolve, reject) => {
        exec(command, (error, stdout, stderr) => {
            if (error) {
                reject({ message: error.message, stderr });
                return;
            }
            resolve({ stdout, stderr });
        });
    });
});

ipcMain.handle('system:openPath', async (event, filePath) => {
    const result = await shell.openPath(filePath);
    if (result) {
        throw new Error(`Error al abrir: ${result}`);
    }
    return true;
});

ipcMain.handle('system:openExternal', async (event, url) => {
    await shell.openExternal(url);
    return true;
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
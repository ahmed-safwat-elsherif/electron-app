const { app, BrowserWindow, Menu, ipcMain } = require('electron/main')

const path = require('node:path')
if (require('electron-squirrel-startup')) app.quit();

const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    })
    win.loadFile('index.html')
}

function ping() {
    return 'pong'
}

function setupDockMenu() {
    const dockMenu = Menu.buildFromTemplate([
        {
            label: 'New Window',
            click: createWindow
        }
        // add more menu options to the array
    ])

    // Dock is undefined on platforms outside of macOS
    app.dock?.setMenu(dockMenu)
}

app.whenReady().then(() => {
    setupDockMenu()
    ipcMain.handle(ping.name, ping);
    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow()
        }
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})
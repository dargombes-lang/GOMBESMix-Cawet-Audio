const { app, BrowserWindow, session, desktopCapturer } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    title: 'GOMBESMix PRO — Cawet Audio',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Izinkan otomatis akses Audio, Mic, dan MIDI (Midiplus 4 Pro)
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const allowed = ['media', 'midi', 'midiSysex', 'display-capture'];
    callback(allowed.includes(permission));
  });

  // Izinkan tangkap audio sistem / layar (getDisplayMedia) di dalam Electron
  session.defaultSession.setDisplayMediaRequestHandler((request, callback) => {
    desktopCapturer.getSources({ types: ['screen', 'window'] }).then((sources) => {
      callback({ video: sources[0], audio: 'loopback' });
    });
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

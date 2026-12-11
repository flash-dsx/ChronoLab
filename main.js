const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    backgroundColor: '#07090e',
    autoHideMenuBar: true,
    title: 'ChronoLab'
  });
  win.loadFile('index.html');
});

app.on('window-all-closed', () => app.quit());
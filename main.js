const { app, BrowserWindow } = require('electron');

// Allow only ONE ChronoLab instance. A second launch just focuses the first window.
const gotSingleInstanceLock = app.requestSingleInstanceLock();

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const existing = BrowserWindow.getAllWindows()[0];
    if (existing) {
      if (existing.isMinimized()) existing.restore();
      existing.show();
      existing.focus();
    }
  });

  app.whenReady().then(() => {
    const win = new BrowserWindow({
      width: 1280,
      height: 820,
      backgroundColor: '#07090e',
      autoHideMenuBar: true,
      title: 'ChronoLab'
    });

    // Never let the page open extra windows.
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

    win.loadFile('index.html');
  });
}

app.on('window-all-closed', () => app.quit());

# ChronoLab — Focus, Productivity & Study Timer ⚡

**ChronoLab** is a lightweight, zero-distraction **focus timer, precision stopwatch, LED desk clock screensaver, built-in brown noise generator, and exam-pacing calculator** built for students, developers, and deep-work seekers. No ads, no accounts, and no subscriptions—just open and lock in.

[![Download Windows](https://img.shields.io/badge/Download-Windows%20v1.2.0-0078D4?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTIgMmg5djlIMnptMTEgMGg5djloLTl6TTIgMTNoOXY5SDJ6bTExIDBoOXY5aC05eiIvPjwvc3ZnPg==)](https://github.com/flash-dsx/ChronoLab/releases/latest)
[![Download Android](https://img.shields.io/badge/Download-Android%20v1.2.0-3DDC84?style=for-the-badge&logo=android&logoColor=black)](https://github.com/flash-dsx/ChronoLab/releases/tag/v1.2.0)
[![Platforms](https://img.shields.io/badge/Platforms-Windows%20%7C%20Android%20%7C%20macOS%20%7C%20Linux%20%7C%20Web-6C63FF?style=for-the-badge)](#download--install)
[![Privacy](https://img.shields.io/badge/Privacy-No%20Telemetry-2E8B57?style=for-the-badge)](#why-chronolab)
[![Security](https://img.shields.io/badge/Security-Release%20Verification-455A64?style=for-the-badge&logo=shield)](SECURITY-VERIFICATION.md)
[![GitHub Stars](https://img.shields.io/github/stars/flash-dsx/ChronoLab?style=for-the-badge&logo=github&label=Stars)](https://github.com/flash-dsx/ChronoLab/stargazers)
[![Fork ChronoLab](https://img.shields.io/badge/Fork-ChronoLab-181717?style=for-the-badge&logo=github)](https://github.com/flash-dsx/ChronoLab/fork)

---

### 🎯 Why ChronoLab?
Most study timers and Pomodoro apps are bloated with ads, paywalls, or browser tabs that pull you right back into distractions. **ChronoLab** turns your screen into a dedicated, distraction-free focus cockpit:

| Feature | What It Does | Best For |
| :--- | :--- | :--- |
| **⏱️ Smart Countdown Timer** | Instant one-click study presets (`15m`, `30m`, `45m`, `50m`, `1h`, `2h`) + custom durations with calm, non-harsh completion chimes. | Deep work sprints, Pomodoro blocks, timed study sessions |
| **🌊 Built-In Brown Noise** | Smooth, low-frequency ambient brown noise synthesized directly in the app to mask background chatter without needing a browser or streaming app. | Deep concentration, blocking room noise, quiet study sessions |
| **⏲️ Precision Stopwatch** | Clean, distraction-free elapsed time tracker for open-ended sessions. | Mock tests, coding marathons, problem-solving drills |
| **🖥️ Full-Screen LED & Desk Clock Screensavers** | Transforms your screen into a high-contrast **LED countdown timer**, **stopwatch clock**, or **iOS-style live desk clock**. | Ambient desk setup, across-the-room visibility, aesthetic study setups |
| **🧮 Subject Question-Time Calculator** | Instantly splits total exam duration across **Physics, Chemistry, Biology**, or custom question sets to show exact seconds per question. | Competitive exam prep, mock paper strategy, speed training |
| **💡 Built-In Awake Mode** | Uses native power-save blocking to keep your display awake during long study blocks without altering Windows sleep settings. | Uninterrupted reading, reference sheets, full-screen clock mode |
| **🍅 Pomodoro Session & Auto-Repeat** | Switch between `25m` and `50m` focus blocks, pick `5m` or `10m` breaks or add custom breaks, toggle **Auto-Repeat** chaining, and track 4-block sets (`Set #1`) plus focus minutes in the **Pomodoro Cycle Log**. | Structured focus cycles, timed breaks, consistent daily study blocks |
| **🎛️ Keycap UI & Pacing Polish** | Top-bar screen saver launchers, bold keycap-style buttons, dial tick rings, white Pacing Pulse text, cleaned-up bottom bars, and single-action **Exam Pace** timer launch. | Fast visual scanning, distraction-free study blocks, clean layout |
| **🔒 Zero Ads & No Telemetry** | No ads, accounts, or usage tracking. Preferences and session data are stored locally. | Private study sessions, personal use, distraction-free work |

---

### ✨ What's New in `v1.2.0`
* **Entry animation:** A short, minimal intro plays smoothly when the app opens.
* **Cleaner screensavers:** Removed the glow effect from the Timer, Stopwatch, and Pomodoro screensavers for a sharper look.
* **Balanced digits:** Refined digit sizing across all screensavers, aligning the Pomodoro timer size with the standard Timer.
* **Single-window focus:** ChronoLab now opens only one window at a time—launching it again brings the open window to the front.

**Full Changelog:** `v1.1.0...v1.2.0`

---

### 📸 Screenshots

| Exam Pace Calculator | Countdown Timer |
| :---: | :---: |
| ![ChronoLab Exam Oriented](EXAM%20ORIANTED.png) | ![ChronoLab Timer](TIMER.png) |

| Timer Screen Saver | Clock Screen Saver |
| :---: | :---: |
| ![ChronoLab Timer Screen Saver](TIMER%20SS.png) | ![ChronoLab Clock Screen Saver](CLOCK%20SS.png) |

> **What You're Seeing in `v1.2.0`:**
> * **Exam Pace Calculator:** Splits question counts and seconds-per-question across subjects with total duration, average pace, distribution bars, an optional 10-minute review buffer, and a single **Load & Start Timer** button.
> * **Countdown Timer:** Shows preset and custom durations (`HR`, `MIN`, `SEC`), the **Awake** display toggle, acoustic chime, **Brown Noise**, and **Pacing Pulse** controls, saved timer cards, and the daily **Focus Log**.
> * **Timer Screen Saver:** Displays the full-screen countdown view with theme cycling and quick transport controls for distraction-free desk setups.
> * **Clock Screen Saver:** Renders the full-screen live clock view with OLED-friendly dark styling and theme options.

---

### 📥 Download & Install

| Platform | How to run |
| :--- | :--- |
| **Windows** | Download the desktop installer. |
| **Android** | Download and install the APK. |
| **macOS / Linux** | Run from source with Node.js. |
| **Web** | Open `index.html` in a supported browser. |

### 🌐 Run Without Installing (Web Version — Windows, macOS, Linux)
Want to use ChronoLab immediately without installing Node.js or running an installer?
1. Click **Code → Download ZIP** at the top of this repository and extract the folder.
2. Double-click **`index.html`** to launch ChronoLab directly in Chrome, Edge, Safari, or Firefox.

> **Tip:** For native desktop features such as single-window focus and system-level Awake Mode on Windows, use the Electron desktop app. Android is distributed separately as an APK; available features may vary by platform.

---

### • Android — Install the APK

1. Open the [ChronoLab v1.2.0 release](https://github.com/flash-dsx/ChronoLab/releases/tag/v1.2.0).
2. Under **Assets**, download **`ChronoLab-1.2.0.apk`**.
3. Open the downloaded APK on your Android device.
4. If prompted, allow your browser or file manager to install unknown apps, then tap **Install**.
5. Launch **ChronoLab** from your app drawer.

> If you cannot install the APK, check your Android version and device compatibility.

---

### • Windows 10 / 11 — Install the Desktop App
1. Open the **[ChronoLab Latest Release](https://github.com/flash-dsx/ChronoLab/releases/latest)** page.
2. Under **Assets**, download **`ChronoLab.Setup.1.2.0.exe`**.
3. Run the installer.
4. Launch **ChronoLab** from your Desktop or Start Menu.
---

### • macOS / Linux — Run from Source

> **Note:** The prebuilt `.exe` installer on the Releases page works on **Windows only**. If you are on **macOS** or **Linux**, use this method below.

Requires **[Node.js (LTS)](https://nodejs.org/)** installed on your device.
1. Download and extract the ZIP from **Code → Download ZIP** (or clone the repository).
2. Open **Terminal** inside the extracted **`ChronoLab`** folder:
   * **macOS:** Right-click the `ChronoLab` folder → **New Terminal at Folder**.
   * **Linux:** Right-click inside the `ChronoLab` folder → **Open in Terminal**.
3. Run:
   ```bash
   npm install && npm start
   ```

---

### ⭐ Help ChronoLab reach more people

If ChronoLab is useful to you, consider giving the repository a **Star** on GitHub. It helps others discover the project.

- **Star** the repository to show your support.
- **Share** the [latest release](https://github.com/flash-dsx/ChronoLab/releases/latest) with students, developers, and anyone who could use a distraction-free focus timer.
- **Fork** the project if you would like to explore the code or build your own variation.
- **Report bugs or suggest improvements** through [GitHub Issues](https://github.com/flash-dsx/ChronoLab/issues).

Every star, useful issue, and thoughtful contribution helps the project grow. Thank you for checking out ChronoLab!

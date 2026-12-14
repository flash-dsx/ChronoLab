# ChronoLab — Focus, Productivity & Study Timer for Desktop ⚡

**ChronoLab** is a lightweight, zero-distraction **desktop focus timer, precision stopwatch, LED desk clock screensaver, built-in brown noise generator, and exam-pacing calculator** built for students, developers, and deep-work seekers. No ads, no accounts, and no subscriptions—just open and lock in.

[![Download Latest Release](https://img.shields.io/badge/Download-Windows%20Installer%20(v1.2.0)-blue?style=for-the-badge&logo=windows)](https://github.com/flash-dsx/ChronoLab/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20Web-lightgrey?style=for-the-badge)](#run-without-installing-web-version)
[![Offline First](https://img.shields.io/badge/Runs-100%25%20On--Device-brightgreen?style=for-the-badge)](#why-chronolab)
[![Security](https://img.shields.io/badge/Security-Verification%20Process-informational?style=for-the-badge)](SECURITY-VERIFICATION.md)

**Code signing policy:** See [ChronoLab Code Signing Policy](CODE_SIGNING_POLICY.md) (signing is pending external approval).

---

### 🎯 Why ChronoLab?
Most study timers and Pomodoro apps are bloated with ads, paywalls, or browser tabs that pull you right back into distractions. **ChronoLab** turns your monitor into a dedicated, distraction-free focus cockpit:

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
| **🔒 Zero Ads & 100% On-Device** | Runs 100% on-device with zero telemetry, accounts, or internet requirement. | No Wi-Fi needed, library study, distraction-free PCs |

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

### 🌐 Run Without Installing (Web Version — Windows, macOS, Linux)
Want to use ChronoLab immediately without installing Node.js or running an installer?
1. Click **Code → Download ZIP** at the top of this repository and extract the folder.
2. Double-click **`index.html`** to launch ChronoLab directly in Chrome, Edge, Safari, or Firefox.

> **Tip:** To unlock native desktop features like single-window focus and system-level Awake Mode, you must download and run ChronoLab as an Electron desktop app using the **Download Instructions** mentioned below.

---

### 📥 Download & Install (Windows 10 / 11)

ChronoLab's desktop installer is available for **Windows 10 and Windows 11**.

1. Open the **[ChronoLab Latest Release](https://github.com/flash-dsx/ChronoLab/releases/latest)** page.
2. Scroll to **Assets** and download **`ChronoLab Setup 1.2.0.exe`**. Choose the `.exe` installer—not **Source code (zip)**.
3. When the download finishes, open your **Downloads** folder and double-click `ChronoLab Setup 1.2.0.exe`.
4. Follow the setup prompts to install ChronoLab. Once installation is complete, open it from the **Start Menu** or the **Desktop shortcut**.
5. If you would like to verify the download, compare the installer's SHA-256 hash with the `SHA256SUMS.txt` file attached to the same release. The [Security Verification guide](SECURITY-VERIFICATION.md) explains how.

**Windows SmartScreen:** Windows may show a notice because the current installer is not yet code-signed. SignPath Foundation approval is pending. You can review the release and checksum information above; signing updates will be reflected in the [Code Signing Policy](CODE_SIGNING_POLICY.md).

---

### 📥 Download & Install (MacOS / Linux)

> **Note:** The pre build `.exe` installer on the Releases page works on **Windows only**. If you are on **macOS** or **Linux**, use this method below.

Requires **[Node.js (LTS)](https://nodejs.org/)** installed on your device.
1. Download and extract the ZIP from **Code → Download ZIP** (or clone the repository).
2. Open **Terminal** inside the extracted **`ChronoLab`** folder:
   * **macOS:** Right-click the `ChronoLab` folder → **New Terminal at Folder**.
   * **Linux:** Right-click inside the `ChronoLab` folder → **Open in Terminal**.
3. Run:
   ```bash
   npm install && npm start
   ```

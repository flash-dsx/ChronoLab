# ChronoLab Download Safety

ChronoLab publishes VirusTotal scan results and SHA-256 checksums for its official Windows and Android downloads.

## v1.2.0 scan results

**Scan date:** 27 December 2026

| File | Malicious detections | Suspicious detections |
|---|---:|---:|
| Windows — `ChronoLab.Setup.1.2.0.exe` | **0** | **0** |
| Android — `ChronoLab-1.2.0.apk` | **0** | **0** |

These results apply to the exact files listed above.

- [Full VirusTotal scan report](https://github.com/flash-dsx/ChronoLab/releases/download/v1.2.0/VIRUSTOTAL-RESULT.md)
- [Windows installer on VirusTotal](https://www.virustotal.com/gui/file/bec135de6cbe0be074baafc648934342d9050220e2282548cc4171b1882f5cf6)
- [Android APK on VirusTotal](https://www.virustotal.com/gui/file/d1c8712d753038c60633152e5daa3dca66fbcf856b8e3f92056fec8e74cf6c3a)

## Download integrity

Use the SHA-256 values below to verify that your downloaded file matches the file published with the release.

**Windows — `ChronoLab.Setup.1.2.0.exe`**

```text
bec135de6cbe0be074baafc648934342d9050220e2282548cc4171b1882f5cf6
```

**Android — `ChronoLab-1.2.0.apk`**

```text
d1c8712d753038c60633152e5daa3dca66fbcf856b8e3f92056fec8e74cf6c3a
```

To verify a file in Windows PowerShell:

```powershell
Get-FileHash ".\\ChronoLab.Setup.1.2.0.exe" -Algorithm SHA256
Get-FileHash ".\\ChronoLab-1.2.0.apk" -Algorithm SHA256
```

Compare the output with the matching checksum above. The [SHA256SUMS.txt file](https://github.com/flash-dsx/ChronoLab/releases/download/v1.2.0/SHA256SUMS.txt) is also published with the release.

## A note about Windows warnings

The v1.2.0 installer is not code-signed. Windows may therefore show an "Unknown publisher" or SmartScreen warning. This warning is about publisher verification; by itself, it does not mean that malware was detected.

## Official download

Download ChronoLab only from the [official GitHub Releases page](https://github.com/flash-dsx/ChronoLab/releases).

---

*Scan results and checksums apply only to the exact v1.2.0 files listed above. They should not be assumed to apply to other versions.*

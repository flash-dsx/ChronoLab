# ChronoLab Download Safety

ChronoLab includes basic release checks to help you download the official installer with confidence.

## Windows installer scan

**Version:** v1.2.0  
**File:** `ChronoLab.Setup.1.2.0.exe`  
**Scan date:** 15 December 2026

The VirusTotal scan recorded:

- **0 malicious detections**
- **0 suspicious detections**

These are the results reported for this specific file when it was scanned. Antivirus results can change as security tools update, and no scan can guarantee that a file is completely virus-free.

[View the automated release-check report](https://github.com/flash-dsx/ChronoLab/actions/runs/49520452612)

## Download integrity

ChronoLab publishes a SHA-256 checksum for the Windows installer. It lets you check that the file you downloaded matches the file published with the release.

**SHA-256 — ChronoLab.Setup.1.2.0.exe**

```text
bec135de6cbe0be074baafc648934342d9050220e2282548cc4171b1882f5cf6
```

To check it in Windows PowerShell:

```powershell
Get-FileHash ".\\ChronoLab.Setup.1.2.0.exe" -Algorithm SHA256
```

Compare the result with the checksum above. Matching values confirm that the downloaded file has not changed since the checksum was published.

The [SHA256SUMS.txt file](https://github.com/flash-dsx/ChronoLab/releases/download/v1.2.0/SHA256SUMS.txt) is also available with the v1.2.0 release.

## A note about Windows warnings

The v1.2.0 installer is not code-signed. Windows may therefore show an "Unknown publisher" or SmartScreen warning. This warning is about the installer's publisher verification; by itself, it does not mean that malware was detected.

## Official download

Download ChronoLab only from the [official GitHub Releases page](https://github.com/flash-dsx/ChronoLab/releases).

---

*Scan results and checksums apply to the exact release file listed above. They should not be assumed to apply to other versions.*

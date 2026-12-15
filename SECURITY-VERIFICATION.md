# ChronoLab Security & Release Verification

ChronoLab keeps release verification simple: published Windows installers receive automated VirusTotal analysis, and releases include SHA-256 checksums.

## At a glance

| Check | Status |
|---|---|
| Antivirus analysis | Automated VirusTotal scan enabled |
| Release integrity | SHA-256 manifest generated for releases |
| Code signing | Not currently enabled; Windows installer is unsigned |

## v1.2.0 scan results

**Installer:** `ChronoLab.Setup.1.2.0.exe`  
**Scan date:** 15 December 2026

| VirusTotal result | Count |
|---|---:|
| Malicious detections | **0** |
| Suspicious detections | **0** |
| Undetected | 65 |

The analysis completed successfully. These are the recorded findings for this installer at the time of the scan.

[View the successful GitHub Actions verification](https://github.com/flash-dsx/ChronoLab/actions/runs/49520452612)

## Release checksum

**Installer:** `ChronoLab.Setup.1.2.0.exe`

```text
bec135de6cbe0be074baafc648934342d9050220e2282548cc4171b1882f5cf6
```

The [SHA256SUMS.txt manifest](https://github.com/flash-dsx/ChronoLab/releases/download/v1.2.0/SHA256SUMS.txt) is attached to the v1.2.0 release.

### Verify a downloaded installer

1. Download the installer and `SHA256SUMS.txt` from the [official releases page](https://github.com/flash-dsx/ChronoLab/releases).
2. Open PowerShell in the download folder.
3. Run:

   ```powershell
   Get-FileHash ".\ChronoLab.Setup.1.2.0.exe" -Algorithm SHA256
   ```

4. Compare the result with the installer entry in `SHA256SUMS.txt`. The values should match.

## Automated release checks

### SHA-256 manifest

`.github/workflows/release-checksums.yml` generates a checksum manifest for release assets and attaches it to the GitHub Release. It runs when a release is published and can also be started manually.

### VirusTotal scan

`.github/workflows/virustotal-release-scan.yml` automatically submits the first matching Windows `.exe` installer for analysis when a release is published. It also supports manual scans of an existing release.

The workflow retrieves the analysis report and creates a concise GitHub Actions summary artifact, retained for 90 days. It marks the workflow as unsuccessful if VirusTotal reports a malicious detection. The scan runs after release publication.

The API key is stored in the GitHub Actions repository secret `VIRUSTOTAL_API_KEY`, not in the source code. The public release installer is submitted to VirusTotal under that service's terms.

## Code signing

Code signing is not currently enabled for ChronoLab. The v1.2.0 Windows installer is unsigned, so Windows may display a publisher or SmartScreen warning when it is downloaded or run.

## Project links

- [Download ChronoLab](https://github.com/flash-dsx/ChronoLab/releases)
- [Security policy](SECURITY.md)
- [Code signing policy](CODE_SIGNING_POLICY.md)
- [VirusTotal](https://www.virustotal.com/)

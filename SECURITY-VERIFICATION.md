# ChronoLab Security & Release Verification

ChronoLab keeps release verification simple: published Windows installers receive automated VirusTotal analysis, and releases include SHA-256 checksums.

## At a glance

| Check | Status |
|---|---|
| Antivirus analysis | Automated VirusTotal scan enabled |
| Release integrity | SHA-256 manifest generated for releases |
| Code signing | SignPath Foundation application submitted; review pending |

## v1.2.0 scan results

**File:** `ChronoLab.Setup.1.2.0.exe`  
**Scan date:** 14 December 2026

<details>
<summary><strong>VirusTotal results</strong></summary>

| Result | Count |
|---|---:|
| Malicious detections | **0** |
| Suspicious detections | **0** |
| Undetected | 64 |

</details>

The analysis completed successfully. The results above are the recorded findings for this installer at the time of the scan.

- [View the GitHub Actions scan](https://github.com/flash-dsx/ChronoLab/actions/runs/49389914096)
- [View the scan report artifact](https://github.com/flash-dsx/ChronoLab/actions/runs/49389914096/artifacts/16808562269)

## Release checksum

**Installer:** `ChronoLab.Setup.1.2.0.exe`

```text
3dfe2199059552c0b87645237385486f015234b580d1d4045ede2fd320bd055d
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

The workflow retrieves the analysis report and stores it as a GitHub Actions artifact for 90 days. It marks the workflow as unsuccessful if VirusTotal reports a malicious detection. The scan runs after release publication.

The API key is stored in the GitHub Actions repository secret `VIRUSTOTAL_API_KEY`, not in the source code. The public release installer is submitted to VirusTotal under that service's terms.

## Code signing

ChronoLab has been submitted to the SignPath Foundation's free open-source signing programme and is awaiting a decision. Code signing is not active yet; the v1.2.0 installer is unsigned.

If accepted, signing will be configured and tested using the project-specific SignPath instructions. The planned roles and process are described in [CODE_SIGNING_POLICY.md](CODE_SIGNING_POLICY.md).

## Project links

- [Download ChronoLab](https://github.com/flash-dsx/ChronoLab/releases)
- [Security policy](SECURITY.md)
- [Code signing policy](CODE_SIGNING_POLICY.md)
- [SignPath Foundation](https://signpath.org/)
- [VirusTotal](https://www.virustotal.com/)

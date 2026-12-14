# ChronoLab Security & Release Verification

ChronoLab uses automated release checks to help users verify downloaded installers and review malware-screening results. This page summarises the checks currently in place and the verified results for v1.2.0.

## Security status

| Area | Current status |
|---|---|
| SHA-256 checksums | Automated generation is enabled for releases. |
| Antivirus screening | Automated VirusTotal analysis is enabled for Windows `.exe` installers. |
| Code signing | Application submitted to the SignPath Foundation's free open-source programme; approval is pending. |

## v1.2.0 verification results

The Windows installer, `ChronoLab.Setup.1.2.0.exe`, was analysed by VirusTotal on 2026-12-14.

- **Malicious detections:** 0
- **Suspicious detections:** 0
- **Undetected:** 64
- **Other engine results:** 2 timed out, 1 failed, and 6 did not support the file type.

The scan completed successfully. These results reflect the engines' findings at the time of analysis; they are not a guarantee of future or absolute safety. The scan covered the Windows `.exe` installer only.

| Verification | Result | Record |
|---|---|---|
| VirusTotal analysis | Completed; 0 malicious and 0 suspicious detections | [View GitHub Actions run](https://github.com/flash-dsx/ChronoLab/actions/runs/49389914096) |
| Scan report | Saved as a workflow artifact | [View scan report artifact](https://github.com/flash-dsx/ChronoLab/actions/runs/49389914096/artifacts/16808562269) |
| SHA-256 manifest | Generated and attached to the release | [View SHA256SUMS.txt](https://github.com/flash-dsx/ChronoLab/releases/download/v1.2.0/SHA256SUMS.txt) |
| Code signing | Application submitted; awaiting review | [SignPath Foundation](https://signpath.org/) |

### Installer SHA-256

`ChronoLab.Setup.1.2.0.exe`

```text
3dfe2199059552c0b87645237385486f015234b580d1d4045ede2fd320bd055d
```

## Verify your download

You can compare the installer with the checksum published alongside the same release.

1. Download the installer and `SHA256SUMS.txt` from the [official ChronoLab release](https://github.com/flash-dsx/ChronoLab/releases).
2. Open PowerShell in the folder containing the installer.
3. Run:

   ```powershell
   Get-FileHash ".\ChronoLab.Setup.1.2.0.exe" -Algorithm SHA256
   ```

4. Compare the displayed SHA-256 value with the value for that file in the release's checksum manifest. They should match exactly.

A matching checksum confirms that the downloaded file matches the published file. It is an integrity check and is separate from antivirus analysis.

## How automated release checks work

### SHA-256 checksums

The workflow `.github/workflows/release-checksums.yml` generates a `SHA256SUMS.txt` manifest for release assets and attaches it to the GitHub Release. It runs automatically when a release is published and can also be started manually.

### VirusTotal analysis

The workflow `.github/workflows/virustotal-release-scan.yml`:

1. Downloads the first matching Windows `.exe` installer from the selected release.
2. Calculates its SHA-256 hash and submits the installer to VirusTotal.
3. Waits for the analysis and retrieves the file report.
4. Saves the report and summary as a GitHub Actions artifact for 90 days.
5. Marks the workflow as failed if VirusTotal reports one or more malicious detections.

The workflow currently checks the first matching `.exe` installer, not every release asset. It runs automatically for newly published releases and can be run manually for an existing release. Since the scan runs after publication, a failed workflow does not automatically unpublish or block an already published release; review its result before distributing the installer.

The VirusTotal API key is stored as the GitHub Actions repository secret `VIRUSTOTAL_API_KEY`; it is not included in the repository files. Submissions are shared under VirusTotal's service and data-handling terms. Only submit public release files unless you have reviewed and accepted those terms for other files. API usage must also comply with VirusTotal's current plan and terms.

## Code signing

ChronoLab has been submitted to the SignPath Foundation's free open-source signing programme. The application is awaiting a decision, so code signing is **not active yet** and the v1.2.0 installer is unsigned.

If the application is accepted, signing will be configured using the project-specific instructions and credentials provided by SignPath, then tested before being described as enabled. The project's intended signing roles and safeguards are documented in [CODE_SIGNING_POLICY.md](CODE_SIGNING_POLICY.md).

A valid code signature helps identify the publisher and detect changes to a signed file. It complements checksum and antivirus checks; it does not replace them.

## Related links

- [ChronoLab releases](https://github.com/flash-dsx/ChronoLab/releases)
- [Security policy](SECURITY.md)
- [Code signing policy](CODE_SIGNING_POLICY.md)
- [SignPath Foundation](https://signpath.org/)
- [SignPath programme terms](https://signpath.org/terms)
- [VirusTotal](https://www.virustotal.com/)
- [VirusTotal API overview and terms](https://docs.virustotal.com/docs/api-overview)
- [Microsoft: Code-signing options for Windows apps](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options)
- [Microsoft: SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/deploy/smartscreen/smartscreen-reputation)

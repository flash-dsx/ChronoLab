# ChronoLab Release Security Verification

This document records the security checks configured for ChronoLab and the results verified for release v1.2.0. It is not a certificate or a guarantee that software is malware-free.

## Current status

- **Automated antivirus analysis:** Configured and enabled through `.github/workflows/virustotal-release-scan.yml`. The repository Actions secret `VIRUSTOTAL_API_KEY` has been configured. New published releases trigger the workflow automatically; it can also be run manually for an existing tag.
- **v1.2.0 VirusTotal result:** The Windows installer scan completed successfully on 2026-12-14. VirusTotal reported **0 malicious**, **0 suspicious**, and **64 undetected** engines; 2 timed out, 1 failed, and 6 did not support the file type. These are point-in-time engine results, not proof that the installer is virus-free. The scan covered the Windows `.exe` installer only.
- **SHA-256 integrity checks:** The workflow at `.github/workflows/release-checksums.yml` completed successfully for v1.2.0 on 2026-12-14 and attached `SHA256SUMS.txt` to the GitHub release. The workflow also runs automatically when a new release is published.
- **Authenticode code signing:** An application has been submitted to the SignPath Foundation's free open-source signing programme. Approval is pending. Signing is not configured or active, and the v1.2.0 installer remains unsigned until a valid signature is applied and verified.

## Verified v1.2.0 release record

| Check | Result | Evidence |
|---|---|---|
| VirusTotal scan | Successful; 0 malicious and 0 suspicious detections | [GitHub Actions run #2](https://github.com/flash-dsx/ChronoLab/actions/runs/49389914096) |
| VirusTotal report artifact | Uploaded successfully; retained for 90 days | [Download scan report artifact](https://github.com/flash-dsx/ChronoLab/actions/runs/49389914096/artifacts/16808562269) |
| SHA-256 checksum manifest | Generated and attached to release | [Release checksum manifest](https://github.com/flash-dsx/ChronoLab/releases/download/v1.2.0/SHA256SUMS.txt) |
| SignPath application | Submitted; awaiting decision | [SignPath Foundation](https://signpath.org/) |

The two successful GitHub Actions runs above are the VirusTotal scan and the checksum-generation workflow. They are separate verification processes, not two independent antivirus scans.

### Installer SHA-256

File: `ChronoLab.Setup.1.2.0.exe`

```text
3dfe2199059552c0b87645237385486f015234b580d1d4045ede2fd320bd055d
```

## Verify a downloaded file

1. Download the installer and its SHA-256 digest or `SHA256SUMS.txt` from the same ChronoLab release.
2. Open PowerShell in the download folder.
3. Run:

   ```powershell
   Get-FileHash ".\\ChronoLab.Setup.1.2.0.exe" -Algorithm SHA256
   ```

4. Compare the displayed hash with the digest published for that exact file. The values must match exactly.

A matching hash confirms file integrity against the published digest. It does not prove that the file is safe or virus-free.

## Automated VirusTotal analysis

The workflow `.github/workflows/virustotal-release-scan.yml`:

1. Downloads a Windows `.exe` release asset from the selected GitHub Release.
2. Calculates the installer's SHA-256 hash.
3. Submits the installer to VirusTotal.
4. Waits for analysis completion and retrieves the multi-engine file report.
5. Uploads the analysis and file-report JSON, hash, and text summary as a GitHub Actions artifact named `virustotal-<release-tag>` for 90 days.
6. Fails the workflow if VirusTotal reports one or more malicious detections.

The current workflow scans the first matching `.exe` installer; it does not scan every asset in a release. A failed scan does not automatically remove or block an already published GitHub Release. Review the workflow result before distributing an installer.

### Secret setup and current configuration

The repository administrator configured the VirusTotal API key as an Actions secret named `VIRUSTOTAL_API_KEY`:

**Repository → Settings → Secrets and variables → Actions**

The key is stored as a GitHub secret and is not included in this document or source code. Do not publish or paste the key into issues, commits, logs, or chat.

Future published releases trigger the scan automatically. VirusTotal submissions are shared with its security partners and community. ChronoLab's public release installer is already public, but do not submit private, confidential, or unreleased builds unless you understand and accept the service's data-handling terms. The free Public API has strict rate limits and is only permitted for qualifying free-to-consumer services; it must not be used as a replacement for endpoint antivirus.

A clean scan is a point-in-time result, not a permanent virus-free certificate. Different antivirus engines can disagree, and new detections can appear later. Investigate detections rather than dismissing them solely because other engines report no detection.

## Free open-source code signing

An application has been submitted to the SignPath Foundation's free open-source programme. Acceptance is not automatic, and the application is awaiting a decision. Until approval is received, project-specific signing identifiers and credentials are issued, and the signing workflow is configured and tested, ChronoLab releases remain unsigned.

The intended role assignments and signing safeguards are documented in [CODE_SIGNING_POLICY.md](CODE_SIGNING_POLICY.md). If accepted, configure signing only with the project-specific instructions and credentials supplied by SignPath. Require the documented approval step before signing releases.

A valid code signature identifies the publisher and helps detect tampering; it does not prove that an application is free of malware or bugs. Do not use a self-signed certificate for public releases.

## Useful links

- [ChronoLab releases](https://github.com/flash-dsx/ChronoLab/releases)
- [ChronoLab security policy](SECURITY.md)
- [ChronoLab code signing policy](CODE_SIGNING_POLICY.md)
- [SignPath Foundation](https://signpath.org/)
- [SignPath Foundation eligibility conditions](https://signpath.org/terms)
- [VirusTotal](https://www.virustotal.com/)
- [VirusTotal API overview and terms](https://docs.virustotal.com/docs/api-overview)
- [Microsoft: Code-signing options for Windows apps](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options)
- [Microsoft: SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/deploy/smartscreen/smartscreen-reputation)

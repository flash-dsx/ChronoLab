# ChronoLab Release Security Verification

This document explains what ChronoLab verifies before and after a release. It is a record of the verification process, not a certificate or a guarantee that software is malware-free.

## Current status

- **Authenticode code signing:** Not yet configured. The free signing route being pursued is SignPath Foundation, subject to its application and approval. Until a release installer has a valid, verified signature, do not describe it as digitally signed.
- **Automated antivirus analysis:** The GitHub Actions workflow at `.github/workflows/virustotal-release-scan.yml` submits Windows installer assets to VirusTotal when a release is published. It can also be run manually for an existing release tag. It requires the repository Actions secret `VIRUSTOTAL_API_KEY`; no scan result exists until the workflow completes successfully.
- **SHA-256 integrity checks:** The workflow at `.github/workflows/release-checksums.yml` attaches a `SHA256SUMS.txt` manifest to releases published after that workflow was enabled. GitHub also displays SHA-256 digests for release assets.

## Verify a downloaded file

1. Download the installer and its SHA-256 digest or `SHA256SUMS.txt` from the same ChronoLab release.
2. Open PowerShell in the download folder.
3. Run:

   ```powershell
   Get-FileHash ".\ChronoLab.Setup.1.2.0.exe" -Algorithm SHA256
   ```

4. Compare the displayed hash with the digest published for that exact file. The values must match exactly.

A matching hash confirms file integrity against the published digest. It does not prove that the file is safe or virus-free.

## Automated VirusTotal analysis

The workflow `.github/workflows/virustotal-release-scan.yml`:

1. Downloads the Windows `.exe` installer from the selected GitHub Release.
2. Calculates its SHA-256 hash.
3. Submits the installer to VirusTotal for analysis.
4. Waits for analysis completion and retrieves the file report.
5. Stores the report as a GitHub Actions artifact for 90 days.
6. Fails the workflow if VirusTotal reports one or more malicious detections, so the result can be investigated.

### One-time setup

A repository administrator must add a VirusTotal API key as an Actions secret named `VIRUSTOTAL_API_KEY`:

**Repository → Settings → Secrets and variables → Actions → New repository secret**

Then run **Actions → VirusTotal release scan → Run workflow**, and enter `v1.2.0` to scan the current release. Future published releases trigger the workflow automatically.

VirusTotal submissions are shared with its security partners and community. ChronoLab's published installer is already public, but do not submit private, confidential, or unreleased builds unless you understand and accept the service's data-handling terms. The free Public API has usage limits and is only permitted for qualifying free-to-consumer services; it must not be used as a replacement for antivirus software.

A clean scan is a point-in-time result, not a permanent virus-free certificate. Different antivirus engines can disagree, and new detections can appear later. Investigate detections rather than dismissing them solely because other engines report no detection.

## Free open-source code signing

ChronoLab is pursuing the SignPath Foundation open-source programme. Acceptance is not automatic. SignPath requires an eligible open-source project, active maintenance, an existing release, documented functionality, multi-factor authentication, defined author/reviewer/approver roles, and a published code-signing policy. When the Foundation issues the certificate, SignPath Foundation—not the individual maintainer—is identified as the publisher.

No signing credentials or private keys should be committed to this repository. Signing must be configured through SignPath's managed service after the project is accepted and its required controls are in place. Every release requires manual approval for signing.

A valid code signature identifies the publisher and helps detect tampering; it does not prove that an application is free of malware or bugs. Do not use a self-signed certificate for public releases.

## Useful links

- [ChronoLab releases](https://github.com/flash-dsx/ChronoLab/releases)
- [ChronoLab security policy](SECURITY.md)
- [SignPath Foundation](https://signpath.org/)
- [VirusTotal](https://www.virustotal.com/)
- [Microsoft: Code-signing options for Windows apps](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options)
- [Microsoft: SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation)

# ChronoLab Release Security Verification

This document describes the checks used for ChronoLab releases. It is a record of the verification process, not a certificate or a guarantee that software is malware-free.

## Current status

- **Authenticode code signing:** Not yet configured. ChronoLab is preparing an application to the SignPath Foundation's free open-source signing programme. Acceptance is not automatic. Until a release installer has a valid, verified signature, it must be described as unsigned.
- **Automated antivirus analysis:** The GitHub Actions workflow at `.github/workflows/virustotal-release-scan.yml` submits Windows `.exe` release assets to VirusTotal when a release is published. It can also be run manually for an existing release tag, including `v1.2.0`. It requires the repository Actions secret `VIRUSTOTAL_API_KEY`. The workflow is configured, but no scan result exists until it has been run successfully.
- **SHA-256 integrity checks:** The workflow at `.github/workflows/release-checksums.yml` attaches a `SHA256SUMS.txt` manifest when run for a release. It supports manual execution for the existing `v1.2.0` release as well as future published releases. GitHub also displays SHA-256 digests for release assets.

## Verify a downloaded file

1. Download the installer and its SHA-256 digest or `SHA256SUMS.txt` from the same ChronoLab release.
2. Open PowerShell in the download folder.
3. Run:

   ```powershell
   Get-FileHash ".\ChronoLab Setup 1.2.0.exe" -Algorithm SHA256
   ```

4. Compare the displayed hash with the digest published for that exact file. The values must match exactly.

A matching hash confirms file integrity against the published digest. It does not prove that the file is safe or virus-free.

## Automated VirusTotal analysis

The workflow `.github/workflows/virustotal-release-scan.yml`:

1. Downloads Windows `.exe` release assets from the selected GitHub Release.
2. Calculates each installer's SHA-256 hash.
3. Submits the installer to VirusTotal for analysis (including the large-file upload route when needed).
4. Waits for analysis completion and retrieves the multi-engine file report.
5. Stores the JSON report as a GitHub Actions artifact for 90 days and adds a summary with the report link.
6. Fails the workflow if VirusTotal reports one or more malicious detections, so the result can be investigated before distribution.

### One-time setup and current release scan

A repository administrator must add a VirusTotal API key as an Actions secret named `VIRUSTOTAL_API_KEY`:

**Repository → Settings → Secrets and variables → Actions → New repository secret**

Then:

1. Open **Actions → VirusTotal release scan**.
2. Select **Run workflow**.
3. Enter `v1.2.0` as the release tag.
4. Review the workflow summary and download the `virustotal-release-report` artifact.

Future published releases trigger the scan automatically. VirusTotal submissions are shared with its security partners and community. ChronoLab's public release installer is already public, but do not submit private, confidential, or unreleased builds unless you understand and accept the service's data-handling terms. The free Public API has strict rate limits and is only permitted for qualifying free-to-consumer services; it must not be used as a replacement for endpoint antivirus.

A clean scan is a point-in-time result, not a permanent virus-free certificate. Different antivirus engines can disagree, and new detections can appear later. Investigate detections rather than dismissing them solely because other engines report no detection.

## Free open-source code signing

ChronoLab is preparing to apply to the SignPath Foundation open-source programme. Acceptance is not automatic. The Foundation's published conditions include an eligible open-source licence, active maintenance, an existing release, documented functionality, multi-factor authentication, defined author/reviewer/approver roles, and a published code-signing policy. For certificates issued by the Foundation, SignPath Foundation—not the individual maintainer—is identified as the publisher.

The policy and intended role assignments are documented in [CODE_SIGNING_POLICY.md](CODE_SIGNING_POLICY.md). Signing integration must be configured after acceptance and after SignPath provides project-specific identifiers and credentials. Every release requires manual approval for signing.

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

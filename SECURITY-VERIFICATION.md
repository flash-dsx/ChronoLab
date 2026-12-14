# ChronoLab Release Security Verification

This document explains what ChronoLab verifies before and after publishing a release. It is a record of the verification process, not a certificate or a guarantee that software is malware-free.

## Current status

- **Authenticode code signing:** Not yet configured. ChronoLab release installers must not be described as digitally signed unless the published installer has a valid signature that verifies successfully.
- **Antivirus scanning:** Each release asset should be scanned separately. A scan result applies only to the exact file hash and scan date; it does not certify every version of ChronoLab.
- **SHA-256 integrity checks:** A GitHub Actions workflow generates a `SHA256SUMS.txt` file and attaches it to each GitHub Release published after this workflow is enabled.

## Verify a downloaded file

1. Download the installer and `SHA256SUMS.txt` from the same ChronoLab release.
2. Open PowerShell in the download folder.
3. Run:

   ```powershell
   Get-FileHash ".\ChronoLab Setup.exe" -Algorithm SHA256
   ```

4. Compare the displayed hash with the matching filename in `SHA256SUMS.txt`. The values must match exactly.

A matching hash confirms file integrity against the published checksum. It does not prove that the file is safe or virus-free.

## Antivirus scanning

For each release, the maintainer should:

1. Scan the exact release installer using Microsoft Defender with current security intelligence.
2. Optionally submit the same file to [VirusTotal](https://www.virustotal.com/).
3. Record the release version, filename, SHA-256 hash, scan date, and result in the release notes or a linked verification record.
4. Investigate detections before describing the release as clean. A detection should not be dismissed solely because other engines report no detection.

VirusTotal submissions may share uploaded files and metadata with its security partners and community. Do not submit private, confidential, or unreleased builds unless you understand and accept the service's data-handling terms.

A clean scan is a point-in-time result, not a permanent virus-free certificate. Different antivirus engines can disagree, and new detections can appear later.

## Authenticode code signing

A genuine publicly trusted code-signing certificate must be issued after the certificate authority verifies the publisher's identity. The private signing key must be protected and must never be committed to this repository.

When a certificate is obtained, signing should be added to the Windows release build process using protected GitHub Actions secrets or a managed signing service. The final installer must be signed, timestamped, and verified with Microsoft's SignTool before publication.

Do not use a self-signed certificate for public releases and do not claim that an unsigned installer is signed. Code signing identifies the publisher and helps detect tampering; it does not prove that an application is free of malware or bugs.

## Useful links

- [ChronoLab releases](https://github.com/flash-dsx/ChronoLab/releases)
- [ChronoLab security policy](SECURITY.md)
- [VirusTotal](https://www.virustotal.com/)
- [Microsoft: Code-signing options for Windows apps](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options)
- [Microsoft: SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation)

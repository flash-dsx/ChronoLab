# ChronoLab Code Signing Policy

## Current status

Code signing is not currently enabled for ChronoLab. The published v1.2.0 Windows installer is unsigned.

If code signing is introduced in a future release, this document will be updated with the selected provider, certificate identity, approval process, and verification instructions. Until then, ChronoLab releases must be described as unsigned.

## Project and signing scope

- Project: ChronoLab
- Source repository: https://github.com/flash-dsx/ChronoLab
- Release page: https://github.com/flash-dsx/ChronoLab/releases
- Intended artifact: the Windows ChronoLab installer built from this repository's source and build configuration.
- Product name and version metadata must match the ChronoLab product and release.
- Only artifacts built from ChronoLab's own source code and controlled build process may be submitted for signing.

## Roles and review

ChronoLab is currently maintained by one repository owner:

- **Author / committer:** [flash-dsx](https://github.com/flash-dsx), responsible for source changes.
- **Reviewer:** [flash-dsx](https://github.com/flash-dsx), reviews external contributor pull requests before merge.
- **Signing approver:** [flash-dsx](https://github.com/flash-dsx), would explicitly approve each signing request if a signing service is adopted.

If additional maintainers join, role assignments and approval responsibilities will be updated to provide appropriate independent review. Team members should enable multi-factor authentication on GitHub and any signing service used.

## Privacy

ChronoLab does not intentionally collect or transmit personal information or usage analytics. The current interface loads styling and font resources from third-party CDNs when network access is available; those providers may receive standard connection data such as an IP address. These resources are not controlled by ChronoLab.

Third-party components and services retain their own privacy policies and terms.

## Future signing and release verification

If signing is introduced:

- Every release signing request should require explicit approval.
- Build provenance should be verifiable from the repository and its GitHub Actions workflow.
- Signing private keys, API tokens, and credentials must be kept outside the source repository.
- A valid signature identifies the publisher and helps verify that a file has not changed since signing. It complements the project's checksum and antivirus verification.
- Releases must not be described as signed until the signature has been successfully applied and verified.

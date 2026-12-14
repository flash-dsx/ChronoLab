# ChronoLab Code Signing Policy

## Status

**An application has been submitted and is awaiting a decision from the SignPath Foundation.** Code signing is not yet configured or active, and ChronoLab is not currently code-signed. See [SECURITY-VERIFICATION.md](SECURITY-VERIFICATION.md) for the current verification status.

If accepted, the intended arrangement is:

> Free code signing provided by SignPath.io, certificate by SignPath Foundation.

The certificate identifies SignPath Foundation as the publisher, not the individual maintainer.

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
- **Signing approver:** [flash-dsx](https://github.com/flash-dsx), explicitly approves each signing request.

If additional maintainers join, role assignments and approval responsibilities will be updated to provide appropriate independent review. Team members should enable multi-factor authentication on GitHub and SignPath.

## Privacy

ChronoLab does not intentionally collect or transmit personal information or usage analytics. The current interface loads styling and font resources from third-party CDNs when network access is available; those providers may receive standard connection data such as an IP address. These resources are not controlled by ChronoLab.

Third-party components and services retain their own privacy policies and terms.

## Signing and release verification

- Every release signing request requires manual approval.
- Build provenance must be verifiable from the repository and its GitHub Actions workflow.
- Signing private keys, API tokens, and credentials are kept outside the source repository.
- A valid signature identifies the publisher and helps verify that a file has not changed since signing. It complements the project's checksum and antivirus verification.
- Until SignPath approves the project and an artifact is successfully signed and verified, releases are described as **unsigned**.

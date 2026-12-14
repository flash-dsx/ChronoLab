# ChronoLab Code Signing Policy

## Status

**An application has been submitted and is awaiting a decision from the SignPath Foundation.** Code signing is not yet configured or active, and ChronoLab is not currently code-signed. This policy is not evidence that any published installer already has a digital signature. See [SECURITY-VERIFICATION.md](SECURITY-VERIFICATION.md) for the current verification status.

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

If additional maintainers join, role assignments and approval responsibilities must be updated to provide appropriate independent review. All team members must enable multi-factor authentication on GitHub and SignPath.

## Privacy

This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

Third-party components and services retain their own privacy policies and terms.

## Signing and release verification

- Every release signing request requires manual approval.
- Build provenance must be verifiable from the repository and its GitHub Actions workflow.
- Never store signing private keys, API tokens, or credentials in this repository.
- A valid signature confirms publisher identity and file integrity since signing; it does not prove that software is free of malware or defects.
- Until SignPath approves the project and an artifact is successfully signed and verified, releases must be described as **unsigned**.

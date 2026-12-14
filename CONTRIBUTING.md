# Contributing to ChronoLab

Thanks for your interest in improving ChronoLab! Bug reports, thoughtful feature suggestions, documentation improvements, and code contributions are welcome.

ChronoLab aims to remain lightweight, reliable, and distraction-free. Please keep that goal in mind when proposing changes.

## Before you start

1. Check existing Issues and Discussions to see whether the problem or idea has already been raised.
2. For a substantial change, open a Discussion or Issue first so the approach can be discussed before you spend time implementing it.
3. Keep changes focused. Avoid bundling unrelated fixes or visual changes.

## Reporting a bug

When opening a bug report, include:

- ChronoLab version.
- Operating system and version.
- Clear steps to reproduce the problem.
- What you expected to happen and what actually happened.
- Screenshots, error messages, or logs when useful (remove personal or sensitive information).

## Suggesting a feature

Explain the problem the feature would solve, how you expect it to work, and whether it should be optional. Features should respect ChronoLab's minimal, focus-first interface.

## Development setup

ChronoLab is an Electron application with its main interface in HTML, CSS, and JavaScript.

1. Install a current Node.js LTS release.
2. Fork this repository and clone your fork.
3. From the project folder, install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

The available package scripts are defined in `package.json`. A dedicated automated test script is not currently defined.

## Pull request guidelines

- Keep the pull request focused and explain why the change is needed.
- Describe what you changed and how you checked it.
- Include screenshots for user-interface changes where helpful.
- Update documentation when behaviour or setup instructions change.
- Do not commit generated installers, dependencies, credentials, personal data, or unrelated files.
- Be respectful in review discussions and be prepared to make reasonable revisions.

## Code and design principles

- Preserve existing behaviour unless the change intentionally fixes or improves it.
- Prefer simple, readable solutions over unnecessary complexity.
- Avoid adding telemetry, ads, accounts, or network dependencies without prior discussion.
- Keep screensavers and focus views clean and distraction-free.
- Consider keyboard use, different screen sizes, and clear error handling.

## Community expectations

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Thank you for helping make ChronoLab better.

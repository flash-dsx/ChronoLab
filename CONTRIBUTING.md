# Contributing to ChronoLab

Thank you for considering a contribution to ChronoLab.

Whether you're fixing a bug, improving the documentation, sharing feedback, or proposing a new idea, your time is appreciated. ChronoLab is an independent project, and thoughtful contributions help it become more useful.

## What ChronoLab is trying to be

ChronoLab is a lightweight, reliable focus companion built around clocks, timers, a stopwatch, Pomodoro sessions, and clean screensavers.

Its guiding philosophy is:

- **Less noise. More focus.**
- Performance over complexity.
- Clarity over decoration.
- Customisation without clutter.
- Purpose over feature count.

We want ChronoLab to do its core jobs well, start quickly, remain easy to understand, and stay out of the user's way.

## Before making a change

1. Check existing Issues and Discussions to see whether the problem or idea has already been raised.
2. For a substantial change, open a Discussion or Issue first. This gives us a chance to agree on the problem and approach before anyone spends time implementing it.
3. Keep each contribution focused. Avoid combining unrelated fixes, refactors, and visual changes.
4. If you're unsure whether an idea fits the project, ask. A conversation is better than building something that doesn't belong.

## A simple test for new features

New features are welcome when they solve a real problem and fit ChronoLab's purpose. More features do not automatically make a better product.

Before proposing one, please consider:

- Does it make focusing, timing, or using the screensaver meaningfully better?
- Can the same result be achieved with a simpler solution?
- Will it affect startup time, responsiveness, memory use, or reliability?
- Does it add visual noise or make the interface harder to understand?
- Could it be optional, so people who prefer a minimal experience can leave it off?
- Will it create ongoing maintenance or compatibility costs?

Prefer small, purposeful improvements. Avoid adding features simply because other productivity apps have them.

Features such as accounts, cloud services, social feeds, analytics, telemetry, ads, or unnecessary network connections are not part of the project's lightweight direction. Do not introduce them without prior discussion and clear justification.

## Reporting a bug

When opening a bug report, include:

- ChronoLab version.
- Operating system and version.
- Clear steps to reproduce the problem.
- What you expected to happen and what actually happened.
- Screenshots, error messages, or logs when useful. Remove personal or sensitive information before sharing.

Clear, reproducible reports make it much easier to investigate and fix problems.

## Suggesting an improvement

Describe the problem you're trying to solve rather than only describing the feature you have in mind. Explain who it helps, how it might work, and whether it could remain optional.

Suggestions that improve performance, accessibility, reliability, clarity, or the existing core experience are especially welcome.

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

The available package scripts are defined in `package.json`. A dedicated automated test script is not currently defined, so please describe the checks you performed when submitting a change.

## Pull request guidelines

- Keep the pull request focused and explain the problem it solves.
- Describe what changed and how you tested it.
- Include screenshots or a short recording for visible interface changes when helpful.
- Update documentation when behaviour or setup instructions change.
- Consider performance, accessibility, keyboard use, and different screen sizes.
- Do not commit generated installers, dependencies, credentials, personal data, or unrelated files.
- Be open to questions and reasonable revisions during review.

Small, complete pull requests are easier to review and maintain.

## Code and design principles

- Prefer simple, readable code over unnecessary abstraction or complexity.
- Preserve existing behaviour unless the change intentionally improves or fixes it.
- Keep the application responsive and mindful of resource use.
- Keep screensavers and focus views visually calm and distraction-free.
- Make customisation useful without overwhelming the interface.
- Avoid unnecessary animations, background work, dependencies, and network activity.
- Do not trade reliability or clarity for a feature that adds little practical value.

## Community

Please be respectful and constructive in Issues, Discussions, and pull request reviews. Different opinions are welcome; personal attacks are not.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Thank you for helping keep ChronoLab useful, focused, and lightweight.

# AGENTS.md

Keep this file under 80 lines. Once it turns into a wiki, agents skip the middle.

## Commands

- Install: `<exact install command>`
- Test (focused): `<exact single-test command>`
- Test (full suite): `<exact full test command>`
- Lint / Typecheck: `<exact lint command>`
- Build: `<exact build command>`

## Boundaries

- Never commit secrets, `.env` files, or private data.
- Never disable lint rules, skip failing tests, or edit lockfiles unless requested.
- Do not touch unrelated files outside the current task scope.
- Ask before destructive commands, force pushes, external messages, or live deploys.

## Workflow (For Non-Trivial Changes)

1. Read the relevant source files, tests, and config before editing.
2. Fill out a short plan (`docs/plan-template.md`) naming exact file paths and the 5 most likely failure modes.
3. Write a failing test first, watch it fail for the expected reason, then write the smallest change to pass.
4. Run the full test suite and inspect real output before claiming done.

## Visual & UI Changes

- Automated unit tests do not verify layout, contrast, or overflow.
- Capture and inspect real rendered screenshots on desktop and mobile before calling UI work done.

## Definition of Done

- [ ] Every requirement and named failure mode is covered by real code and tests.
- [ ] Full test suite and lint/build checks passed with fresh output in this session.
- [ ] `git status` and `git diff` contain only intentional changes.

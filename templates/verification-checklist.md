# Pre-Commit Verification Checklist

Run through this before reporting a task complete or opening a PR/MR.

## 1. Behavior & Tests
- [ ] New or changed behavior has automated tests that failed before the fix and pass after.
- [ ] Full configured test suite ran cleanly (fresh output from this session, not memory).
- [ ] No skipped, silenced, or weakened assertions added just to get green.

## 2. Scope & Hygiene
- [ ] `git diff` matches only the intended task scope.
- [ ] No stray logs, temp files, credentials, `.env` values, or unrequested lockfile changes.
- [ ] Error paths clean up temporary files, sockets, or child processes.

## 3. Runtime / Visual Proof (When Applicable)
- [ ] UI or generated visual outputs were rendered and inspected directly (desktop and mobile).
- [ ] CLI flags, exit codes, and error messages were executed once end-to-end.
- [ ] Migrations, configs, or external API changes include a readback check.

## 4. Honest Reporting
- [ ] Every claim in the final message matches fresh command output.
- [ ] Anything untested or blocked is listed explicitly rather than assumed passing.

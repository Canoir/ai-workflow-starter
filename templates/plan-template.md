# Task Plan: `<short task name>`

**Goal:** One sentence stating what observable behavior changes when this task is done.

**Non-Goals:** One or two items intentionally left out of scope.

## Files to Touch

- Modify / Create: `<exact path>` (one-line responsibility)
- Test: `<exact test path>`

## Interfaces & Contracts

- Inputs: `<types, CLI flags, API payloads>`
- Outputs / Side effects: `<return values, files written, exit codes>`

## 5 Failure Modes (Pin Each to a Test)

Write down the 5 ugly inputs or states most likely to break this change before writing implementation code:

| # | Failure Mode / Ugly Input | Expected Behavior | Test Name |
| --- | --- | --- | --- |
| 1 | Empty, missing, or malformed input | Fails loudly with a clear message | |
| 2 | Re-running when state/files already exist | Idempotent or explicit overwrite guard | |
| 3 | Boundary / large input / encoding (UTF-8, RTL, quotes) | Preserved cleanly without truncation or injection | |
| 4 | Dependency error or timeout | Cleans up temp files/processes and exits non-zero | |
| 5 | Existing behavior that must not regress | Unchanged after this diff | |

## Verification Commands

```bash
# 1. Watch new tests fail (RED)
<focused test command>

# 2. Implement minimal fix, verify GREEN
<focused test command>

# 3. Full suite + lint/build
<full test command>
```

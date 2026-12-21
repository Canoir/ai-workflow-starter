# ai-workflow-starter

Three plain markdown files you keep next to your code so AI coding sessions stop drifting after 15 messages. Zero dependencies, no framework lock-in, works with any model or CLI.

## The Problem

When repository conventions, exact test commands, and acceptance criteria only live inside chat history:
1. Context decays as the thread grows, so the agent starts guessing commands and skipping rules.
2. Edge cases get dropped silently and you end up reviewing plausible-looking code instead of verified behavior.

## 60-Second Quickstart

Requires Node.js 20+.

```bash
npx ai-workflow-starter --dir /path/to/your-repo
```

Or from a local clone:

```bash
git clone https://github.com/Canoir/ai-workflow-starter.git
cd ai-workflow-starter
node bin/init.mjs --dir /path/to/your-repo
```

Preview without writing files:

```bash
npx ai-workflow-starter --dir /path/to/your-repo --dry-run
```

Existing files are skipped automatically unless you pass `--force`.

## Generated Layout

```text
your-repo/
├── AGENTS.md                        # Under 80 lines: exact commands, boundaries, DoD
└── docs/
    ├── plan-template.md             # Scope, interfaces, and 5 failure modes before coding
    └── verification-checklist.md    # Pre-commit red-green + fresh output gate
```

After running the CLI, spend 2 minutes filling in the `<exact ... command>` placeholders in `AGENTS.md`.

## Trade-offs and Limits

- If `AGENTS.md` grows past ~100 lines, agents start ignoring rules in the middle. Prune it aggressively.
- Writing the short plan adds 5 to 10 minutes upfront, which is overkill for tiny one-file scripts (for tiny scripts, keep the test gate and skip the plan).
- Automated tests still miss visual or layout bugs, so anything visual needs an actual screenshot inspection step.

## Tests

```bash
npm test
```

## License

MIT

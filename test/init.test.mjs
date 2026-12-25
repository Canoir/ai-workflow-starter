import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { checkWorkflow, scaffoldWorkflow } from '../src/init.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const CLI = path.join(ROOT, 'bin/init.mjs');

test('scaffoldWorkflow creates the 3 plain workflow files', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-wf-create-'));
  try {
    const result = scaffoldWorkflow({ targetDir: tmp });
    assert.deepEqual(result.created, [
      'AGENTS.md',
      'docs/plan-template.md',
      'docs/verification-checklist.md',
    ]);
    assert.deepEqual(result.skipped, []);
    for (const rel of result.created) {
      assert.equal(fs.existsSync(path.join(tmp, rel)), true, `missing ${rel}`);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('scaffoldWorkflow skips existing files without force and overwrites with force', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-wf-idemp-'));
  try {
    scaffoldWorkflow({ targetDir: tmp });
    const agentsPath = path.join(tmp, 'AGENTS.md');
    fs.writeFileSync(agentsPath, '# Custom Repo Rules\n');

    const second = scaffoldWorkflow({ targetDir: tmp });
    assert.deepEqual(second.created, []);
    assert.equal(second.skipped.length, 3);
    assert.equal(fs.readFileSync(agentsPath, 'utf8'), '# Custom Repo Rules\n');

    const forced = scaffoldWorkflow({ targetDir: tmp, force: true });
    assert.equal(forced.created.length, 3);
    assert.notEqual(fs.readFileSync(agentsPath, 'utf8'), '# Custom Repo Rules\n');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('dryRun reports planned files without writing to disk', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-wf-dry-'));
  try {
    const result = scaffoldWorkflow({ targetDir: tmp, dryRun: true });
    assert.equal(result.created.length, 3);
    assert.equal(fs.existsSync(path.join(tmp, 'AGENTS.md')), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('CLI initializes target directory cleanly', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-wf-cli-'));
  try {
    const out = execFileSync(process.execPath, [CLI, '--dir', tmp], { encoding: 'utf8' });
    assert.match(out, /AGENTS\.md/);
    assert.equal(fs.existsSync(path.join(tmp, 'docs/plan-template.md')), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('templates and README stay concise and free of AI slop', () => {
  const banned = /\u2014|\b(revolutionary|game-changer|seamless|cutting-edge|next-generation)\b/i;
  for (const rel of [
    'README.md',
    'templates/AGENTS.md',
    'templates/plan-template.md',
    'templates/verification-checklist.md',
  ]) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.doesNotMatch(text, banned, `banned prose found in ${rel}`);
  }
  const agentsLines = fs
    .readFileSync(path.join(ROOT, 'templates/AGENTS.md'), 'utf8')
    .trim()
    .split('\n').length;
  assert.ok(agentsLines < 75, `templates/AGENTS.md should stay under 75 lines, got ${agentsLines}`);
});

test('checkWorkflow reports missing, partial, and complete workflow sets', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-wf-check-'));
  try {
    const empty = checkWorkflow({ targetDir: tmp });
    assert.equal(empty.ok, false);
    assert.deepEqual(empty.present, []);
    assert.deepEqual(empty.missing, [
      'AGENTS.md',
      'docs/plan-template.md',
      'docs/verification-checklist.md',
    ]);

    scaffoldWorkflow({ targetDir: tmp });
    const full = checkWorkflow({ targetDir: tmp });
    assert.equal(full.ok, true);
    assert.equal(full.present.length, 3);
    assert.deepEqual(full.missing, []);

    fs.rmSync(path.join(tmp, 'docs/plan-template.md'));
    const partial = checkWorkflow({ targetDir: tmp });
    assert.equal(partial.ok, false);
    assert.deepEqual(partial.missing, ['docs/plan-template.md']);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('CLI --check exits 1 when incomplete and 0 when complete', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-wf-cli-check-'));
  try {
    const missingRun = spawnSync(process.execPath, [CLI, '--check', '--dir', tmp], {
      encoding: 'utf8',
    });
    assert.equal(missingRun.status, 1);
    assert.match(missingRun.stdout, /missing: AGENTS\.md/);

    scaffoldWorkflow({ targetDir: tmp });
    const okRun = spawnSync(process.execPath, [CLI, '--check', '--dir', tmp], {
      encoding: 'utf8',
    });
    assert.equal(okRun.status, 0);
    assert.match(okRun.stdout, /ok: docs\/verification-checklist\.md/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('CLI --version prints semver and --dir rejects missing value', () => {
  const pkgVersion = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')
  ).version;
  const verOut = execFileSync(process.execPath, [CLI, '--version'], {
    encoding: 'utf8',
  }).trim();
  assert.equal(verOut, pkgVersion);

  const missingDir = spawnSync(process.execPath, [CLI, '--dir'], {
    encoding: 'utf8',
  });
  assert.equal(missingDir.status, 1);
  assert.match(missingDir.stderr, /Missing path value after --dir/);
});

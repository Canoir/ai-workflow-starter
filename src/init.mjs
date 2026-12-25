import fs from 'node:fs';
import path from 'node:path';

const TEMPLATES_DIR = path.resolve(import.meta.dirname, '../templates');

const FILE_MAP = Object.freeze([
  ['AGENTS.md', 'AGENTS.md'],
  ['plan-template.md', 'docs/plan-template.md'],
  ['verification-checklist.md', 'docs/verification-checklist.md'],
]);

export function scaffoldWorkflow({ targetDir, force = false, dryRun = false }) {
  if (!targetDir || typeof targetDir !== 'string') {
    throw new Error('targetDir must be a non-empty path string.');
  }

  const resolvedTarget = path.resolve(targetDir);
  const created = [];
  const skipped = [];

  for (const [templateName, destRel] of FILE_MAP) {
    const srcPath = path.join(TEMPLATES_DIR, templateName);
    const destPath = path.join(resolvedTarget, destRel);
    const exists = fs.existsSync(destPath);

    if (exists && !force) {
      skipped.push(destRel);
      continue;
    }

    if (!dryRun) {
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(srcPath, destPath);
    }
    created.push(destRel);
  }

  return { targetDir: resolvedTarget, created, skipped, dryRun };
}

export function checkWorkflow({ targetDir }) {
  if (!targetDir || typeof targetDir !== 'string') {
    throw new Error('targetDir must be a non-empty path string.');
  }

  const resolvedTarget = path.resolve(targetDir);
  const present = [];
  const missing = [];

  for (const [, destRel] of FILE_MAP) {
    const destPath = path.join(resolvedTarget, destRel);
    if (fs.existsSync(destPath)) {
      present.push(destRel);
    } else {
      missing.push(destRel);
    }
  }

  return { targetDir: resolvedTarget, present, missing, ok: missing.length === 0 };
}

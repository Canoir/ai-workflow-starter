#!/usr/bin/env node
import fs from 'node:fs';
import { checkWorkflow, scaffoldWorkflow } from '../src/init.mjs';

const PKG_VERSION = JSON.parse(
  fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')
).version;

function parseArgs(argv) {
  const args = {
    dir: process.cwd(),
    force: false,
    dryRun: false,
    check: false,
    version: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--dir' || token === '-d') {
      const next = argv[++i];
      if (!next || next.startsWith('-')) {
        throw new Error('Missing path value after --dir.');
      }
      args.dir = next;
    } else if (token === '--force') {
      args.force = true;
    } else if (token === '--dry-run') {
      args.dryRun = true;
    } else if (token === '--check') {
      args.check = true;
    } else if (token === '--version' || token === '-v') {
      args.version = true;
    } else if (token === '--help' || token === '-h') {
      args.help = true;
    } else {
      throw new Error(`Unknown argument: ${token}`);
    }
  }
  return args;
}

function printHelp() {
  console.log(`Usage:
  npx ai-workflow-starter [--dir <path>] [--force] [--dry-run] [--check] [--version]

Options:
  -d, --dir <path>   Target repository directory (default: current directory)
  --force            Overwrite existing workflow files
  --dry-run          Print planned file actions without writing anything
  --check            Verify all workflow files exist (exits 1 if any missing)
  -v, --version      Show CLI version
  -h, --help         Show this help message`);
}

try {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
  } else if (args.version) {
    console.log(PKG_VERSION);
  } else if (args.check) {
    const result = checkWorkflow({ targetDir: args.dir });
    for (const rel of result.present) console.log(`ok: ${rel}`);
    for (const rel of result.missing) console.log(`missing: ${rel}`);
    if (!result.ok) process.exit(1);
  } else {
    const result = scaffoldWorkflow({
      targetDir: args.dir,
      force: args.force,
      dryRun: args.dryRun,
    });
    const mode = result.dryRun ? '[dry-run] ' : '';
    for (const rel of result.created) console.log(`${mode}created: ${rel}`);
    for (const rel of result.skipped) console.log(`${mode}skipped (exists): ${rel}`);
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}

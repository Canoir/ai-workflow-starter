#!/usr/bin/env node
import { scaffoldWorkflow } from '../src/init.mjs';

function parseArgs(argv) {
  const args = { dir: process.cwd(), force: false, dryRun: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--dir' || token === '-d') {
      args.dir = argv[++i];
    } else if (token === '--force') {
      args.force = true;
    } else if (token === '--dry-run') {
      args.dryRun = true;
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
  node bin/init.mjs [--dir <path>] [--force] [--dry-run]

Options:
  -d, --dir <path>   Target repository directory (default: current directory)
  --force            Overwrite existing workflow files
  --dry-run          Print planned file actions without writing anything
  -h, --help         Show this help message`);
}

try {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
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

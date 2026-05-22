#!/usr/bin/env node

/**
 * bangladesh-meta-ads-skill installer
 *
 * Installs the BD Meta Ads optimizer skill into your local Claude skills folder.
 * Default destination: ~/.claude/skills/user/bd-meta-ads-optimizer
 *
 * Usage:
 *   npx bangladesh-meta-ads-skill              # install / update
 *   npx bangladesh-meta-ads-skill --dry-run    # show what would happen
 *   npx bangladesh-meta-ads-skill --force      # overwrite without prompt
 *   npx bangladesh-meta-ads-skill --path PATH  # custom install destination
 *   npx bangladesh-meta-ads-skill --uninstall  # remove the skill
 *   npx bangladesh-meta-ads-skill --help       # this help
 */

'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');

// ─── Constants ────────────────────────────────────────────────────────────────

const SKILL_NAME = 'bd-meta-ads-optimizer';
const PKG_VERSION = require('../package.json').version;
const SOURCE_DIR = path.join(__dirname, '..', 'skill');
const DEFAULT_DEST = path.join(os.homedir(), '.claude', 'skills', 'user', SKILL_NAME);

// ─── Pretty output helpers ────────────────────────────────────────────────────

const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};
// Disable colors when piped (not a TTY)
const supportsColor = process.stdout.isTTY && !process.env.NO_COLOR;
const style = (color, str) => (supportsColor ? `${c[color]}${str}${c.reset}` : str);

const log = {
  info: (msg) => console.log(`${style('cyan', 'ℹ')}  ${msg}`),
  ok: (msg) => console.log(`${style('green', '✓')}  ${msg}`),
  warn: (msg) => console.log(`${style('yellow', '⚠')}  ${msg}`),
  err: (msg) => console.error(`${style('red', '✗')}  ${msg}`),
  step: (msg) => console.log(`\n${style('bold', '→')} ${style('bold', msg)}`),
  banner: () => {
    console.log('');
    console.log(style('cyan', '┌─────────────────────────────────────────────────┐'));
    console.log(style('cyan', '│  Bangladesh Meta Ads Skill — Claude Installer   │'));
    console.log(style('cyan', `│  v${PKG_VERSION.padEnd(48)}│`));
    console.log(style('cyan', '└─────────────────────────────────────────────────┘'));
    console.log('');
  },
};

// ─── Arg parsing ──────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const args = {
    dryRun: false,
    force: false,
    uninstall: false,
    help: false,
    path: DEFAULT_DEST,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    switch (a) {
      case '--dry-run':
      case '-n':
        args.dryRun = true;
        break;
      case '--force':
      case '-f':
        args.force = true;
        break;
      case '--uninstall':
        args.uninstall = true;
        break;
      case '--help':
      case '-h':
        args.help = true;
        break;
      case '--path':
      case '-p':
        if (!argv[i + 1]) {
          log.err('--path requires a value');
          process.exit(1);
        }
        args.path = path.resolve(argv[++i]);
        break;
      case '--version':
      case '-v':
        console.log(PKG_VERSION);
        process.exit(0);
        break;
      default:
        log.warn(`Unknown argument: ${a}`);
    }
  }
  return args;
}

function printHelp() {
  console.log(`
${style('bold', 'bangladesh-meta-ads-skill')} — Claude skill installer

${style('bold', 'Usage:')}
  npx bangladesh-meta-ads-skill [options]

${style('bold', 'Options:')}
  -n, --dry-run         Show what would happen without writing files
  -f, --force           Overwrite existing skill without asking
      --uninstall       Remove the skill from your skills folder
  -p, --path <dir>      Install to a custom directory
                        (default: ${DEFAULT_DEST})
  -v, --version         Print installer version
  -h, --help            Show this help

${style('bold', 'Examples:')}
  npx bangladesh-meta-ads-skill
  npx bangladesh-meta-ads-skill --dry-run
  npx bangladesh-meta-ads-skill --path ./my-skills
  npx bangladesh-meta-ads-skill --uninstall

${style('bold', 'Docs:')} https://github.com/afnan-mahmud/bangladesh-meta-ads-skill
`);
}

// ─── FS helpers ───────────────────────────────────────────────────────────────

function copyRecursive(src, dest, dryRun) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!dryRun && !fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry), dryRun);
    }
  } else {
    if (dryRun) {
      log.info(`  would write: ${path.relative(process.cwd(), dest)}`);
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}

function removeRecursive(target, dryRun) {
  if (!fs.existsSync(target)) return false;
  if (dryRun) {
    log.info(`  would remove: ${target}`);
    return true;
  }
  // fs.rmSync available in Node >=14.14
  if (fs.rmSync) {
    fs.rmSync(target, { recursive: true, force: true });
  } else {
    // Fallback for older Node
    const stat = fs.statSync(target);
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(target)) {
        removeRecursive(path.join(target, entry), false);
      }
      fs.rmdirSync(target);
    } else {
      fs.unlinkSync(target);
    }
  }
  return true;
}

function countFiles(dir) {
  let n = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) n += countFiles(full);
    else n += 1;
  }
  return n;
}

async function prompt(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (ans) => {
      rl.close();
      resolve(ans.trim().toLowerCase());
    });
  });
}

// ─── Main flows ───────────────────────────────────────────────────────────────

async function install(args) {
  log.step('Source check');
  if (!fs.existsSync(SOURCE_DIR)) {
    log.err(`Source skill folder not found: ${SOURCE_DIR}`);
    log.err('Is this package broken? Please file an issue.');
    process.exit(1);
  }
  const fileCount = countFiles(SOURCE_DIR);
  log.ok(`Source: ${SOURCE_DIR} (${fileCount} files)`);

  log.step('Destination');
  log.info(`Target: ${args.path}`);
  if (args.dryRun) log.warn('Dry run — no files will be written.');

  const exists = fs.existsSync(args.path);
  if (exists && !args.force && !args.dryRun) {
    const ans = await prompt(
      `${style('yellow', '⚠')}  Skill already exists at this path. Overwrite? [y/N] `
    );
    if (ans !== 'y' && ans !== 'yes') {
      log.err('Aborted.');
      process.exit(1);
    }
    log.info('Removing existing version...');
    removeRecursive(args.path, false);
  } else if (exists && args.force && !args.dryRun) {
    log.info('Force flag set — removing existing version...');
    removeRecursive(args.path, false);
  }

  log.step('Installing files');
  copyRecursive(SOURCE_DIR, args.path, args.dryRun);
  if (args.dryRun) {
    log.warn('Dry run complete. Re-run without --dry-run to actually install.');
    return;
  }
  log.ok(`Installed ${fileCount} files`);

  log.step('Done');
  console.log(`
${style('green', '✅ Bangladesh Meta Ads skill is ready.')}

${style('bold', 'Installed at:')} ${args.path}

${style('bold', 'Try it:')} open Claude and ask something like:

  "ami ekta BD fashion brand er meta ads analyze korte chai.
   Last 7 days e CPM ৳185, CTR 1.2%, CPA ৳420, frequency 2.8 —
   ki situation, ki korbo?"

${style('bold', 'Update later:')}  npx bangladesh-meta-ads-skill --force
${style('bold', 'Uninstall:')}     npx bangladesh-meta-ads-skill --uninstall
${style('bold', 'Contribute:')}    https://github.com/afnan-mahmud/bangladesh-meta-ads-skill
`);
}

async function uninstall(args) {
  log.step('Uninstall');
  if (!fs.existsSync(args.path)) {
    log.warn(`Nothing to remove — no skill at ${args.path}`);
    return;
  }
  if (!args.force && !args.dryRun) {
    const ans = await prompt(
      `${style('yellow', '⚠')}  Remove ${args.path}? [y/N] `
    );
    if (ans !== 'y' && ans !== 'yes') {
      log.err('Aborted.');
      process.exit(1);
    }
  }
  removeRecursive(args.path, args.dryRun);
  if (args.dryRun) {
    log.warn('Dry run complete.');
  } else {
    log.ok('Skill removed.');
  }
}

// ─── Entry point ──────────────────────────────────────────────────────────────

(async () => {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  log.banner();

  try {
    if (args.uninstall) {
      await uninstall(args);
    } else {
      await install(args);
    }
  } catch (err) {
    log.err(`Unexpected error: ${err.message}`);
    if (process.env.DEBUG) console.error(err.stack);
    process.exit(1);
  }
})();

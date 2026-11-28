#!/usr/bin/env node

import { existsSync, mkdirSync, copyFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';
import * as readline from 'readline';
import { stdin as input, stdout as output } from 'process';

const ALL_SKILLS = [
  { id: 'domain-modelling', name: 'Domain Modeling', desc: 'Business concepts, entities, lifecycles, and rules' },
  { id: 'information-architecture', name: 'Information Architecture', desc: 'Task-driven screens, navigation, and hierarchy' }
];

const PKG_SKILLS_DIR = new URL('../skills', import.meta.url).pathname;

const PRESET_TARGETS = [
  {
    key: 'global',
    name: 'Universal / Global',
    desc: 'Shared across Claude Code, Codex, Cursor (~/.agents/skills)',
    path: join(homedir(), '.agents', 'skills')
  },
  {
    key: 'project',
    name: 'Current project only',
    desc: 'Local project repository (.agents/skills)',
    path: join(process.cwd(), '.agents', 'skills')
  },
  {
    key: 'agy',
    name: 'Antigravity / Gemini CLI',
    desc: 'User config directory (~/.gemini/config/skills)',
    path: join(homedir(), '.gemini', 'config', 'skills')
  },
  {
    key: 'claude',
    name: 'Claude Code',
    desc: 'Claude config directory (~/.claude/skills)',
    path: join(homedir(), '.claude', 'skills')
  }
];

function copyDir(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    const srcPath = join(src, entry);
    const destPath = join(dest, entry);
    if (statSync(srcPath).isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      copyFileSync(srcPath, destPath);
    }
  }
}

function installSkills(selectedSkills, targetDir) {
  mkdirSync(targetDir, { recursive: true });
  for (const skillId of selectedSkills) {
    const src = join(PKG_SKILLS_DIR, skillId);
    const dest = join(targetDir, skillId);
    copyDir(src, dest);
    console.log(`   ✓ ${skillId} → ${dest}`);
  }
}

function printBanner() {
  console.log(`
┌────────────────────────────────────────────────────────┐
│  🧠 → 🖥️   domain-to-ui                                │
│  Domain Modeling + Information Architecture skills      │
└────────────────────────────────────────────────────────┘`);
}

function printHelp() {
  console.log(`
Usage:
  npx domain-to-ui                      Interactive installer
  npx domain-to-ui install [options]    Install with specific flags
  npx domain-to-ui list                 Show installed status across targets

Options:
  --global, -g     Install to ~/.agents/skills (universal)
  --project, -p    Install to .agents/skills in current directory
  --agy            Install to ~/.gemini/config/skills (Antigravity)
  --claude         Install to ~/.claude/skills
  --target <path>  Install to custom directory path
  --skills <list>  Comma-separated list (domain-modelling, information-architecture)
  --yes, -y        Non-interactive / accept defaults
  --help, -h       Show help
`);
}

function listStatus() {
  console.log('\nInstall targets status:\n');
  for (const target of PRESET_TARGETS) {
    const exists = existsSync(target.path);
    const installed = ALL_SKILLS.filter(s => existsSync(join(target.path, s.id))).map(s => s.id);
    const status = installed.length === ALL_SKILLS.length
      ? '\x1b[32m✓ installed (both)\x1b[0m'
      : installed.length > 0
        ? `\x1b[33m~ partial (${installed.join(', ')})\x1b[0m`
        : exists ? '\x1b[90m○ dir exists, not installed\x1b[0m' : '\x1b[90m✗ not installed\x1b[0m';

    console.log(`  \x1b[1m${target.name}\x1b[0m`);
    console.log(`    Path:   ${target.path}`);
    console.log(`    Status: ${status}\n`);
  }
}

function ask(rl, prompt, defaultValue = '') {
  return new Promise((resolve) => {
    let resolved = false;
    rl.question(prompt, (answer) => {
      if (!resolved) {
        resolved = true;
        resolve(answer.trim() || defaultValue);
      }
    });
    rl.once('close', () => {
      if (!resolved) {
        resolved = true;
        resolve(defaultValue);
      }
    });
  });
}

async function runInteractive(options = {}) {
  printBanner();

  const rl = readline.createInterface({ input, output });

  try {
    // Step 1: Target Scope
    console.log('\n? Where would you like to install the skills?\n');
    PRESET_TARGETS.forEach((t, i) => {
      console.log(`  ${i + 1}) \x1b[1m${t.name}\x1b[0m`);
      console.log(`     ${t.desc}`);
      console.log(`     \x1b[90m${t.path}\x1b[0m\n`);
    });
    console.log(`  5) \x1b[1mCustom path...\x1b[0m\n`);

    const targetChoice = await ask(rl, 'Select target [1-5, default 1]: ', '1');

    let targetDir = '';
    if (targetChoice === '5') {
      const customPath = await ask(rl, 'Enter directory path: ', '');
      targetDir = customPath.trim();
      if (!targetDir) {
        console.log('No path entered. Aborting.');
        return;
      }
    } else {
      const index = parseInt(targetChoice, 10) - 1;
      const target = PRESET_TARGETS[index] || PRESET_TARGETS[0];
      targetDir = target.path;
    }

    // Step 2: Skill Selection
    console.log('\n? Which skills would you like to install?\n');
    console.log('  1) \x1b[1mBoth skills (Recommended)\x1b[0m');
    console.log('     domain-modelling + information-architecture\n');
    console.log('  2) \x1b[1mdomain-modelling only\x1b[0m');
    console.log('     Business concepts, lifecycles, and rules\n');
    console.log('  3) \x1b[1minformation-architecture only\x1b[0m');
    console.log('     Task-driven screens, navigation, and visual representations\n');

    const skillChoice = await ask(rl, 'Select skills [1-3, default 1]: ', '1');

    let selectedSkills = [];
    if (skillChoice === '2') {
      selectedSkills = ['domain-modelling'];
    } else if (skillChoice === '3') {
      selectedSkills = ['information-architecture'];
    } else {
      selectedSkills = ['domain-modelling', 'information-architecture'];
    }

    // Step 3: Confirmation
    console.log('\n────────────────────────────────────────────────────────');
    console.log(`Installing: ${selectedSkills.join(', ')}`);
    console.log(`Target:     ${targetDir}`);
    console.log('────────────────────────────────────────────────────────\n');

    installSkills(selectedSkills, targetDir);

    console.log('\n\x1b[32m✔ Installation complete!\x1b[0m');
    console.log('Restart your agent or start a new conversation to use the skills.\n');
  } finally {
    rl.close();
  }
}

// CLI Arg Parsing
const args = process.argv.slice(2);
const cmd = args[0];

if (cmd === '--help' || cmd === '-h' || cmd === 'help') {
  printHelp();
  process.exit(0);
}

if (cmd === 'list') {
  listStatus();
  process.exit(0);
}

// Flags parsing
const hasFlag = (f) => args.includes(f);
const getOption = (opt) => {
  const idx = args.indexOf(opt);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : null;
};

const isGlobal = hasFlag('--global') || hasFlag('-g');
const isProject = hasFlag('--project') || hasFlag('-p');
const isAgy = hasFlag('--agy');
const isClaude = hasFlag('--claude');
const isYes = hasFlag('--yes') || hasFlag('-y');
const customTarget = getOption('--target');
const skillsOption = getOption('--skills');

const isInteractive = !isGlobal && !isProject && !isAgy && !isClaude && !customTarget && !isYes && (cmd === undefined || cmd === 'install' || cmd === 'init');

if (isInteractive) {
  await runInteractive();
  process.exit(0);
}

// Non-interactive execution
let targetDir = customTarget;
if (!targetDir) {
  if (isProject) targetDir = PRESET_TARGETS.find(t => t.key === 'project').path;
  else if (isAgy) targetDir = PRESET_TARGETS.find(t => t.key === 'agy').path;
  else if (isClaude) targetDir = PRESET_TARGETS.find(t => t.key === 'claude').path;
  else targetDir = PRESET_TARGETS.find(t => t.key === 'global').path;
}

let selectedSkills = ALL_SKILLS.map(s => s.id);
if (skillsOption) {
  selectedSkills = skillsOption.split(',').map(s => s.trim()).filter(s => ALL_SKILLS.some(as => as.id === s));
  if (selectedSkills.length === 0) {
    console.error(`Invalid --skills option. Valid values: ${ALL_SKILLS.map(s => s.id).join(', ')}`);
    process.exit(1);
  }
}

console.log(`\nInstalling domain-to-ui skills → ${targetDir}\n`);
try {
  installSkills(selectedSkills, targetDir);
  console.log(`\n\x1b[32m✔ Done.\x1b[0m Restart your agent to pick up the skills.\n`);
} catch (err) {
  console.error(`\nFailed: ${err.message}\n`);
  process.exit(1);
}

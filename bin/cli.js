#!/usr/bin/env node

import { existsSync, mkdirSync, copyFileSync, readdirSync, statSync } from 'fs';
import { join, resolve } from 'path';
import { homedir } from 'os';

const SKILLS = ['domain-modelling', 'information-architecture'];
const PKG_SKILLS_DIR = new URL('../skills', import.meta.url).pathname;

const TARGETS = {
  global:  join(homedir(), '.agents', 'skills'),
  agy:     join(homedir(), '.gemini', 'config', 'skills'),
  claude:  join(homedir(), '.claude', 'skills'),
  project: join(process.cwd(), '.agents', 'skills'),
};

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

function install(targetDir) {
  mkdirSync(targetDir, { recursive: true });
  for (const skill of SKILLS) {
    const src = join(PKG_SKILLS_DIR, skill);
    const dest = join(targetDir, skill);
    copyDir(src, dest);
    console.log(`  ✓ ${skill} → ${dest}`);
  }
}

const args = process.argv.slice(2);
const cmd = args[0];
const flag = args[1];

function printHelp() {
  console.log(`
domain-to-ui — install domain-modeling + information-architecture agent skills

Usage:
  npx domain-to-ui install              Install to ~/.agents/skills (universal)
  npx domain-to-ui install --global     Same as above
  npx domain-to-ui install --agy        Install to ~/.gemini/config/skills (Antigravity)
  npx domain-to-ui install --claude     Install to ~/.claude/skills
  npx domain-to-ui install --project    Install to .agents/skills in current directory
  npx domain-to-ui list                 Show install targets
`);
}

if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
  printHelp();
  process.exit(0);
}

if (cmd === 'list') {
  console.log('\nInstall targets:\n');
  for (const [key, dir] of Object.entries(TARGETS)) {
    const exists = existsSync(dir);
    const skillsInstalled = SKILLS.filter(s => existsSync(join(dir, s)));
    const status = skillsInstalled.length === SKILLS.length
      ? '✓ installed'
      : skillsInstalled.length > 0
        ? `~ partial (${skillsInstalled.join(', ')})`
        : exists ? '○ dir exists, not installed' : '✗ not installed';
    console.log(`  --${key.padEnd(10)} ${dir}`);
    console.log(`             ${status}`);
  }
  console.log('');
  process.exit(0);
}

if (cmd === 'install') {
  const targetKey = flag ? flag.replace(/^--/, '') : 'global';
  const targetDir = TARGETS[targetKey];

  if (!targetDir) {
    console.error(`\nUnknown target: ${flag}`);
    printHelp();
    process.exit(1);
  }

  console.log(`\nInstalling domain-to-ui skills → ${targetDir}\n`);
  try {
    install(targetDir);
    console.log(`\nDone. Restart your agent (or start a new conversation) to pick up the skills.\n`);
  } catch (err) {
    console.error(`\nFailed: ${err.message}\n`);
    process.exit(1);
  }
  process.exit(0);
}

console.error(`\nUnknown command: ${cmd}`);
printHelp();
process.exit(1);

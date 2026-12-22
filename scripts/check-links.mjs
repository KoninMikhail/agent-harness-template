#!/usr/bin/env node
/**
 * Verifies relative markdown links across the repository.
 *
 * Scans every `.md` and `.mdc` file, skips fenced code blocks, external URLs, anchors, and
 * placeholder targets such as `…` or `<path>`, then checks that each relative target exists.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  'build',
  'coverage',
  'graphify-out',
  '.venv',
  'venv',
  'target',
  'out',
]);
const LINK_PATTERN = /!?\[[^\]]*\]\(([^)]+)\)/g;
const SCHEME_PATTERN = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
const PLACEHOLDER_PATTERN = /[<>{}…*]/;

function collectMarkdown(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // README starters are copied to the repository root; their root-relative links are checked
      // in the target repository, not from the templates directory.
      if (full === path.join(ROOT, 'templates', 'readme')) continue;
      files.push(...collectMarkdown(full));
      continue;
    }
    if (entry.isFile() && (entry.name.endsWith('.md') || entry.name.endsWith('.mdc'))) {
      files.push(full);
    }
  }
  return files;
}

function stripFencedCode(text) {
  const lines = [];
  let fence = null;
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*(```+|~~~+)/);
    if (match) {
      const marker = match[1][0];
      if (fence === null) {
        fence = marker;
        continue;
      }
      if (fence === marker) {
        fence = null;
        continue;
      }
    }
    if (fence === null) lines.push(line);
  }
  return lines.join('\n');
}

function targetsFrom(text) {
  const targets = [];
  for (const match of stripFencedCode(text).matchAll(LINK_PATTERN)) {
    let target = match[1].trim();
    if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1).trim();
    if (!target || target.startsWith('#') || target.startsWith('/')) continue;
    if (SCHEME_PATTERN.test(target) || PLACEHOLDER_PATTERN.test(target)) continue;
    target = target.split('#')[0].split('?')[0];
    if (!target) continue;
    targets.push(target);
  }
  return targets;
}

function checkFile(file) {
  const text = readFileSync(file, 'utf8');
  const errors = [];
  let linkCount = 0;
  for (const rawTarget of targetsFrom(text)) {
    let target = rawTarget;
    try {
      target = decodeURIComponent(rawTarget);
    } catch {
      // Keep the raw target when it is not valid percent-encoding.
    }
    const resolved = path.resolve(path.dirname(file), target);
    linkCount += 1;
    if (!existsSync(resolved)) {
      errors.push(
        `${path.relative(ROOT, file)}: missing link target "${rawTarget}" -> ${path.relative(ROOT, resolved)}`,
      );
    }
  }
  return { linkCount, errors };
}

let files;
try {
  files = collectMarkdown(ROOT);
} catch (error) {
  console.error(`links: failed to scan repository: ${error.message}`);
  process.exit(1);
}

let totalLinks = 0;
const errors = [];
for (const file of files) {
  const result = checkFile(file);
  totalLinks += result.linkCount;
  errors.push(...result.errors);
}

if (errors.length > 0) {
  for (const error of errors) console.error(`links: ${error}`);
  console.error(`links: FAILED ${errors.length} issue(s) across ${files.length} files`);
  process.exit(1);
}

console.log(`links: OK (${files.length} files, ${totalLinks} relative links)`);

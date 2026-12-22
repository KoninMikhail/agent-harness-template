#!/usr/bin/env node
/**
 * Cursor `stop` hook: when the agent finishes a turn with non-documentation changes that were not
 * checked yet, run `scripts/verify.sh` and send the agent back with the failure output.
 *
 * Fails open: any error in this script prints `{}` so a broken hook never blocks the agent.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const VERIFY_SCRIPT = 'scripts/verify.sh';
const IGNORED_PREFIXES = ['docs/', '.agents/', '.planning/', '.github/', '.git/'];
const TAIL_LINES = 80;

function git(args, cwd) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`git ${args.join(' ')} failed`);
  return result.stdout;
}

function sha256(text) {
  return createHash('sha256').update(text).digest('hex');
}

function isWatched(file) {
  const normalized = file.replaceAll('\\', '/');
  if (IGNORED_PREFIXES.some((prefix) => normalized.startsWith(prefix))) return false;
  if (normalized.endsWith('.md')) return false;
  return true;
}

function changedWatchedFiles(root) {
  const tracked = git(['diff', '--name-only', 'HEAD'], root).split(/\r?\n/).filter(Boolean);
  const untracked = git(['ls-files', '--others', '--exclude-standard'], root)
    .split(/\r?\n/)
    .filter(Boolean);
  return [...new Set([...tracked, ...untracked])].filter(isWatched).sort();
}

/** Hash of the watched files' current state; `null` when nothing relevant changed. */
function workingTreeFingerprint(root) {
  const files = changedWatchedFiles(root);
  if (files.length === 0) return null;
  const hash = createHash('sha256');
  for (const file of files) {
    hash.update(file).update('\0');
    try {
      hash.update(readFileSync(path.join(root, file)));
    } catch {
      hash.update('<missing>');
    }
    hash.update('\0');
  }
  return hash.digest('hex');
}

function stateFile(root) {
  return path.join(tmpdir(), `agent-harness-verify-${sha256(root).slice(0, 12)}.txt`);
}

function readLastFingerprint(file) {
  try {
    return readFileSync(file, 'utf8').trim();
  } catch {
    return '';
  }
}

function tail(text) {
  return text.trimEnd().split(/\r?\n/).slice(-TAIL_LINES).join('\n');
}

function runChecks(root) {
  const script = path.join(root, VERIFY_SCRIPT);
  if (!existsSync(script)) return null;
  const result = spawnSync('bash', [script], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.status === 0) return null;
  return tail(`${result.stdout ?? ''}\n${result.stderr ?? ''}`) || `exit code ${result.status}`;
}

function followup(failure) {
  return [
    'verify-on-stop: `bash scripts/verify.sh` failed on the current working tree.',
    '',
    '```text',
    failure,
    '```',
    '',
    'Follow the fix-failing-checks skill (.agents/skills/fix-failing-checks/SKILL.md).',
    'If the failure comes only from files you did not change in this session, do not fix it:',
    'tell the user which check fails and where, then stop.',
  ].join('\n');
}

function main() {
  const input = JSON.parse(readFileSync(0, 'utf8') || '{}');
  if (input.status !== 'completed') return {};

  const root = git(['rev-parse', '--show-toplevel'], process.cwd()).trim();
  const fingerprint = workingTreeFingerprint(root);
  if (!fingerprint) return {};

  const file = stateFile(root);
  if (readLastFingerprint(file) === fingerprint) return {};

  const failure = runChecks(root);
  writeFileSync(file, fingerprint);
  return failure ? { followup_message: followup(failure) } : {};
}

let output = {};
try {
  output = main();
} catch {
  output = {};
}
process.stdout.write(JSON.stringify(output));

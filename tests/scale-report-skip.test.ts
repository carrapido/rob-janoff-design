import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../skills/rob-janoff-design/scripts/scale-report.ts', import.meta.url));
const WORK_DIR = mkdtempSync(join(tmpdir(), 'scale-report-skip-'));
const PASSING = '<svg viewBox="0 0 100 100"><path d="M0 0 h10 v10 h-10 Z M14 0 h10 v10 h-10 Z"/></svg>';
const HIDDEN_GAP = '<svg viewBox="0 0 100 100"><path d="M0 0 h10 v10 h-10 Z M11 0 h10 v10 h-10 Z"/></svg>';

describe('scale-report command with an unreadable file among readable ones', () => {
  it('reports it on stderr as "skipped <file>: <reason>", measures the rest and exits 0', () => {
    const missing = join(WORK_DIR, 'missing.svg');
    const readable = writeSvg('readable.svg', PASSING);
    const result = run(missing, readable);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, new RegExp(`^skipped ${escape(missing)}: .+`, 'm'));
    assert.match(result.stdout, new RegExp(`scale-report ${escape(readable)}`));
    assert.doesNotMatch(result.stdout, /missing\.svg/);
  });

  it('skips an SVG without viewBox or size the same way', () => {
    const framed = writeSvg('framed.svg', PASSING);
    const frameless = writeSvg('frameless.svg', '<svg><path d="M0 0 L1 1"/></svg>');
    const result = run(frameless, framed);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, /^skipped .*frameless\.svg: .*viewBox/m);
    assert.equal(result.stdout.match(/^scale-report /gm)?.length, 1);
  });

  it('exits 1 with --strict when a readable file has a hidden detail', () => {
    const result = run(join(WORK_DIR, 'missing.svg'), writeSvg('hidden.svg', HIDDEN_GAP), '--strict');

    assert.equal(result.status, 1);
    assert.match(result.stdout, /FAIL/);
  });
});

function run(...args: string[]) {
  return spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
}

function writeSvg(name: string, svg: string): string {
  const file = join(WORK_DIR, name);
  writeFileSync(file, svg);
  return file;
}

function escape(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
}

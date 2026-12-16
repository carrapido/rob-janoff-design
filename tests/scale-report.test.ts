import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../skills/rob-janoff-design/scripts/scale-report.ts', import.meta.url));
const WORK_DIR = mkdtempSync(join(tmpdir(), 'scale-report-'));

describe('scale-report command', () => {
  it('exits 0 and prints PASS when every detail measures at least 1 px at 48 px', () => {
    const result = run(twoSquaresWithGap(4));

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /PASS/);
  });

  it('prints WARN, names the detail and exits 0 when one measures under 1 px at 48 px', () => {
    const result = run(twoSquaresWithGap(1));

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /gap/);
    assert.match(result.stdout, /WARN: 1 detail measures under 1 px at 48 px/);
    assert.doesNotMatch(result.stdout, /FAIL/);
  });

  it('prints FAIL and exits 1 for the same detail with --strict', () => {
    const result = run(twoSquaresWithGap(1), '--strict');

    assert.equal(result.status, 1);
    assert.match(result.stdout, /gap/);
    assert.match(result.stdout, /FAIL/);
  });

  it('exits 0 with --strict when every detail measures at least 1 px', () => {
    assert.equal(run(twoSquaresWithGap(4), '--strict').status, 0);
  });

  it('checks another size with --target', () => {
    const result = run(twoSquaresWithGap(4), '--target', '16');

    assert.equal(result.status, 0, 'the 4-unit gap is 0.64 px at 16 px, which only warns');
    assert.match(result.stdout, /WARN: 1 detail measures under 1 px at 16 px/);
    assert.equal(run(twoSquaresWithGap(4), '--target', '16', '--strict').status, 1);
  });

  it('exits 2 with the usage when the file is missing', () => {
    const result = spawnSync(process.execPath, [SCRIPT], { encoding: 'utf8' });

    assert.equal(result.status, 2);
    assert.match(result.stderr, /Usage/);
  });

  it('exits 2 when no file could be measured', () => {
    const result = runFiles([join(WORK_DIR, 'missing.svg')]);

    assert.equal(result.status, 2);
    assert.match(result.stderr, /missing\.svg/);
  });

  it('exits 2 when the file has no viewBox or size', () => {
    const result = run('<svg><path d="M0 0 L1 1"/></svg>');

    assert.equal(result.status, 2);
    assert.match(result.stderr, /viewBox/);
  });
});

describe('scale-report command with several files', () => {
  it('measures two files in one call, one table each in argument order, and exits 0', () => {
    const passing = writeSvg(twoSquaresWithGap(4));
    const hidden = writeSvg(twoSquaresWithGap(1));
    const result = runFiles([passing, hidden]);

    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.match(/^scale-report /gm)?.length, 2, result.stdout);
    const first = result.stdout.indexOf(passing);
    const second = result.stdout.indexOf(hidden);
    assert.ok(first >= 0 && first < second, 'the tables follow the argument order');
    assert.match(result.stdout.slice(first, second), /PASS/);
    assert.match(result.stdout.slice(second), /WARN/);
  });

  it('exits 1 with --strict when any of the files has a hidden detail', () => {
    const result = runFiles([writeSvg(twoSquaresWithGap(4)), writeSvg(twoSquaresWithGap(1))], '--strict');

    assert.equal(result.status, 1);
    assert.match(result.stdout, /PASS/);
    assert.match(result.stdout, /FAIL/);
  });
});

describe('scale-report anchors', () => {
  it('counts the on-curve points of a square as 4, as Z adds none', () => {
    assert.match(run(pathSvg('M0 0 L10 0 L10 10 L0 10 Z')).stdout, /^anchors: 4$/m);
  });

  it('counts the end point of every command kind, absolute or relative', () => {
    const everyCommand = 'M0 0 L1 0 H2 V1 C2 2 3 2 3 1 S4 0 5 1 Q6 2 7 1 T8 1 A1 1 0 0 1 9 1 Z';

    assert.match(run(pathSvg(everyCommand)).stdout, /^anchors: 9$/m);
    assert.match(run(pathSvg('m0 0 l1 0 h1 v1 c0 1 1 1 1 0 s1 -1 2 0 q1 1 2 0 t1 0 a1 1 0 0 1 1 0 z')).stdout, /^anchors: 9$/m);
  });

  it('adds up the points of every path of the file', () => {
    const svg = '<svg viewBox="0 0 100 100"><path d="M0 0 h10 v10 h-10 Z"/><path d="M20 0 l10 0 l0 10 Z"/></svg>';

    assert.match(run(svg).stdout, /^anchors: 7$/m);
  });

  it('prints one anchors line per file', () => {
    const square = writeSvg(pathSvg('M0 0 L10 0 L10 10 L0 10 Z'));
    const triangle = writeSvg(pathSvg('M0 0 L10 0 L10 10 Z'));
    const { stdout } = runFiles([square, triangle]);

    assert.deepEqual(stdout.match(/^anchors: \d+$/gm), ['anchors: 4', 'anchors: 3']);
  });
});

function pathSvg(pathData: string): string {
  return `<svg viewBox="0 0 100 100"><path d="${pathData}"/></svg>`;
}

function run(svg: string, ...options: string[]) {
  return runFiles([writeSvg(svg)], ...options);
}

function runFiles(files: string[], ...options: string[]) {
  return spawnSync(process.execPath, [SCRIPT, ...files, ...options], { encoding: 'utf8' });
}

function twoSquaresWithGap(gap: number): string {
  const right = 10 + gap;
  return `<svg viewBox="0 0 100 100"><path d="M0 0 h10 v10 h-10 Z M${right} 0 h10 v10 h-10 Z"/></svg>`;
}

function writeSvg(svg: string): string {
  const file = join(WORK_DIR, `logo-${Math.random().toString(36).slice(2)}.svg`);
  writeFileSync(file, svg);
  return file;
}

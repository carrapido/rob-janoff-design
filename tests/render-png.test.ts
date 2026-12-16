import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { decodePng, type DecodedPng } from './helpers/png.ts';

const SCRIPT = fileURLToPath(new URL('../skills/rob-janoff-design/scripts/render-png.ts', import.meta.url));
const SQUARE = '<svg viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="60"/></svg>';
const BIG_SQUARE = '<svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90"/></svg>';
const SMALL_SQUARE = '<svg viewBox="0 0 100 100"><rect x="45" y="45" width="10" height="10"/></svg>';
const STROKED_LINE = '<svg viewBox="0 0 100 100"><path d="M0 0 L100 100" stroke="#000"/></svg>';
const DARK = 64;

describe('render-png command', () => {
  it('writes the 256, 48 and 16 px renders and the sheet, and exits 0', () => {
    const { file, outDir } = writeLogo(SQUARE);
    const result = run(file, '--out', outDir);

    assert.equal(result.status, 0, result.stderr);
    for (const [suffix, width] of [['256', 256], ['48', 48], ['16', 16]] as const) {
      assert.equal(decodePng(readFileSync(join(outDir, `logo-${suffix}.png`))).width, width);
    }
    assert.ok(existsSync(join(outDir, 'logo-sheet.png')));
    assert.match(result.stdout, /logo-sheet\.png/);
  });

  it('writes next to the SVG when --out is not given', () => {
    const { file, dir } = writeLogo(SQUARE);

    assert.equal(run(file).status, 0);
    assert.ok(existsSync(join(dir, 'logo-16.png')));
  });

  it('still writes the files and exits 0 when something was not drawn, and lists it', () => {
    const { file, outDir } = writeLogo(STROKED_LINE);
    const result = run(file, '--out', outDir);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /NOT DRAWN: .*stroke/);
    assert.ok(existsSync(join(outDir, 'logo-sheet.png')));
  });

  it('exits 1 for the same file with --strict, after writing the files', () => {
    const { file, outDir } = writeLogo(STROKED_LINE);
    const result = run(file, '--out', outDir, '--strict');

    assert.equal(result.status, 1);
    assert.match(result.stdout, /NOT DRAWN: .*stroke/);
    assert.ok(existsSync(join(outDir, 'logo-sheet.png')));
  });

  it('exits 0 with --strict when everything was drawn', () => {
    const { file, outDir } = writeLogo(SQUARE);

    assert.equal(run(file, '--out', outDir, '--strict').status, 0);
  });

  it('exits 2 when the SVG has no viewBox or size', () => {
    const { file } = writeLogo('<svg><rect width="10" height="10"/></svg>');
    const result = run(file);

    assert.equal(result.status, 2);
    assert.match(result.stderr, /viewBox/);
  });

  it('exits 2 with the usage when the file is missing', () => {
    const result = run();

    assert.equal(result.status, 2);
    assert.match(result.stderr, /Usage/);
  });
});

describe('render-png command with several files', () => {
  it('renders two files in one call: each file\'s PNGs, sheet.png with the rows in argument order, exit 0', () => {
    const { first, second, outDir } = writeTwoLogos(BIG_SQUARE, SMALL_SQUARE);
    const result = run(first, second, '--out', outDir);

    assert.equal(result.status, 0, result.stderr);
    for (const name of ['first', 'second']) {
      for (const [suffix, width] of [['256', 256], ['48', 48], ['16', 16]] as const) {
        assert.equal(decodePng(readFileSync(join(outDir, `${name}-${suffix}.png`))).width, width);
      }
      assert.ok(existsSync(join(outDir, `${name}-sheet.png`)));
    }
    assert.match(result.stdout, /sheet\.png/);
    assert.ok(result.stdout.indexOf('row 1: ') < result.stdout.indexOf('row 2: '), result.stdout);
    assert.match(result.stdout, /row 1: .*first\.svg/);
    assert.match(result.stdout, /row 2: .*second\.svg/);
  });

  it('stacks the files of sheet.png in argument order, each row as wide as that file\'s own sheet', () => {
    const { first, second, outDir } = writeTwoLogos(BIG_SQUARE, SMALL_SQUARE);
    assert.equal(run(first, second, '--out', outDir).status, 0);
    assert.equal(run(second, first, '--out', join(outDir, 'reversed')).status, 0);

    const own = decodePng(readFileSync(join(outDir, 'first-sheet.png')));
    const combined = decodePng(readFileSync(join(outDir, 'sheet.png')));
    const reversed = decodePng(readFileSync(join(outDir, 'reversed', 'sheet.png')));

    assert.equal(combined.width, own.width);
    assert.ok(combined.height > own.height && combined.height <= 2 * own.height, `height ${combined.height}`);
    assert.ok(inkInTopHalf(combined) > inkInBottomHalf(combined), 'the big square is the first row');
    assert.ok(inkInTopHalf(reversed) < inkInBottomHalf(reversed), 'the big square is the second row');
  });

  it('writes sheet.png next to the first file when --out is not given', () => {
    const { first, second, dir } = writeTwoLogos(BIG_SQUARE, SMALL_SQUARE);

    assert.equal(run(first, second).status, 0);
    assert.ok(existsSync(join(dir, 'sheet.png')));
  });

  it('does not write sheet.png for a single file', () => {
    const { file, outDir } = writeLogo(SQUARE);

    assert.equal(run(file, '--out', outDir).status, 0);
    assert.ok(!existsSync(join(outDir, 'sheet.png')));
  });

  it('exits 1 with --strict when any of the files was not drawn completely', () => {
    const { first, second, outDir } = writeTwoLogos(BIG_SQUARE, STROKED_LINE);

    assert.equal(run(first, second, '--out', outDir).status, 0);
    assert.equal(run(first, second, '--out', outDir, '--strict').status, 1);
  });

  it('skips an unreadable file, reports it and renders the rest', () => {
    const { first, outDir, dir } = writeTwoLogos(BIG_SQUARE, SMALL_SQUARE);
    const missing = join(dir, 'missing.svg');
    const result = run(missing, first, '--out', outDir);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout + result.stderr, /missing\.svg/);
    assert.ok(existsSync(join(outDir, 'first-sheet.png')));
    assert.ok(!existsSync(join(outDir, 'missing-sheet.png')));
  });

  it('exits 2 when none of the files could be read', () => {
    const { dir, outDir } = writeLogo(SQUARE);
    const result = run(join(dir, 'missing-one.svg'), join(dir, 'missing-two.svg'), '--out', outDir);

    assert.equal(result.status, 2);
    assert.match(result.stdout + result.stderr, /missing-one\.svg/);
    assert.match(result.stdout + result.stderr, /missing-two\.svg/);
  });
});

function run(...args: string[]) {
  return spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
}

function writeLogo(svg: string): { file: string; dir: string; outDir: string } {
  const dir = mkdtempSync(join(tmpdir(), 'render-png-'));
  const file = join(dir, 'logo.svg');
  writeFileSync(file, svg);
  return { file, dir, outDir: mkdtempSync(join(tmpdir(), 'render-png-out-')) };
}

function writeTwoLogos(firstSvg: string, secondSvg: string): { first: string; second: string; dir: string; outDir: string } {
  const dir = mkdtempSync(join(tmpdir(), 'render-png-'));
  const first = join(dir, 'first.svg');
  const second = join(dir, 'second.svg');
  writeFileSync(first, firstSvg);
  writeFileSync(second, secondSvg);
  return { first, second, dir, outDir: mkdtempSync(join(tmpdir(), 'render-png-out-')) };
}

function inkInTopHalf(png: DecodedPng): number {
  return inkBetween(png, 0, Math.floor(png.height / 2));
}

function inkInBottomHalf(png: DecodedPng): number {
  return inkBetween(png, Math.ceil(png.height / 2), png.height);
}

// Dark pixels, as the sheet's mid-grey background and the logos' black differ by far more than DARK.
function inkBetween(png: DecodedPng, fromRow: number, toRow: number): number {
  let ink = 0;
  for (let index = fromRow * png.width; index < toRow * png.width; index += 1) {
    if (png.pixels[index * 4] < DARK) ink += 1;
  }
  return ink;
}

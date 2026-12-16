// Reports the on-screen size of every detail of an SVG logo: measurement × px ÷ frame.
// One table per file, in the order given. The checks only advise: WARN lists the hidden details.
// Exit codes: 0 by default, even with hidden details; 1 with --strict when any file has a detail under 1 px
// at the target size (the line says FAIL); 2 a usage error or no file could be measured.
// A file that cannot be measured is reported on stderr as "skipped <file>: <reason>", and the others still run.
import { readFileSync } from 'node:fs';
import {
  EXIT_ERROR,
  EXIT_PASS,
  EXIT_PROBLEMS,
  formatNumber,
  formatPoint,
  isPositive,
  readCommandLine,
  readEach,
  runCommand,
  UsageError,
} from './lib/cli.ts';
import { hiddenAt, measureScale, toPixels, type Detail, type ScaleReport } from './lib/scale.ts';

type Request = { files: string[]; target: number; strict: boolean };
type Measured = { file: string; report: ScaleReport };

const USAGE = 'Usage: node scale-report.ts <logo.svg>... [--target <px>] [--strict]';
// The README's cat keeps its 16.53-unit gap visible at 48 px; at 16 px small details are expected to go.
const DEFAULT_TARGET = 48;
const REPORT_SIZES = [256, 48, 16];
const LABEL_WIDTH = 40;
const CELL_WIDTH = 9;

runCommand(USAGE, () => main(process.argv.slice(2)));

function main(args: string[]): number {
  const { files, target, strict } = parseRequest(args);
  const measured = readEach(files, (file) => ({ file, report: measureScale(readFileSync(file, 'utf8')) }));
  if (measured.length === 0) {
    console.error('No file could be measured.');
    return EXIT_ERROR;
  }

  console.log(measured.map((entry) => formatReport(entry, target, strict)).join('\n\n'));
  return strict && measured.some(({ report }) => hiddenAt(report, target).length > 0) ? EXIT_PROBLEMS : EXIT_PASS;
}

function parseRequest(args: string[]): Request {
  const { values, positionals } = readCommandLine(args, { target: { type: 'string' }, strict: { type: 'boolean' } });
  if (positionals.length === 0) throw new UsageError('Give at least one SVG file.');

  const target = values.target === undefined ? DEFAULT_TARGET : Number(values.target);
  if (!isPositive(target)) throw new UsageError('--target must be a positive number of pixels.');
  return { files: positionals, target, strict: values.strict ?? false };
}

function formatReport({ file, report }: Measured, target: number, strict: boolean): string {
  return [
    `scale-report ${file}`,
    `frame ${report.frame} units · every detail must measure at least 1 px at ${target} px`,
    `anchors: ${report.anchors}`,
    '',
    tableHeader(),
    ...report.details.map((detail) => formatDetail(detail, report.frame)),
    '',
    ...overlapNote(report.overlaps),
    conclusion(hiddenAt(report, target).length, target, strict),
  ].join('\n');
}

function tableHeader(): string {
  const sizes = REPORT_SIZES.map((size) => `${`${size} px`.padStart(CELL_WIDTH - 2)}  `).join('');
  return `  ${'detail'.padEnd(LABEL_WIDTH)}${'units'.padStart(CELL_WIDTH)}${sizes}`;
}

function formatDetail(detail: Detail, frame: number): string {
  const pixels = REPORT_SIZES.map((size) => formatPixels(toPixels(detail.units, size, frame))).join('');
  return `  ${describe(detail).padEnd(LABEL_WIDTH)}${formatNumber(detail.units).padStart(CELL_WIDTH)}${pixels}`;
}

function describe(detail: Detail): string {
  switch (detail.kind) {
    case 'gap':
      return `gap ${detail.contours.join('–')} at ${formatPoint(detail.at)}`;
    case 'size':
      return `size of contour ${detail.contour} at ${formatPoint(detail.at)}`;
    case 'stroke-width':
      return 'stroke-width';
  }
}

// A mark after the number keeps the columns aligned whether or not the detail disappears.
function formatPixels(pixels: number): string {
  return `${formatNumber(pixels).padStart(CELL_WIDTH - 2)}${pixels < 1 ? ' ✗' : '  '}`;
}

function overlapNote(overlaps: number): string[] {
  if (overlaps === 0) return [];
  return [`overlaps: ${overlaps} contour pair(s) touch or cross, so they are not gaps`];
}

function conclusion(hidden: number, target: number, strict: boolean): string {
  if (hidden === 0) return `PASS: every detail measures at least 1 px at ${target} px`;
  const verdict = strict ? 'FAIL' : 'WARN';
  return `${verdict}: ${hidden} ${hidden === 1 ? 'detail measures' : 'details measure'} under 1 px at ${target} px`;
}

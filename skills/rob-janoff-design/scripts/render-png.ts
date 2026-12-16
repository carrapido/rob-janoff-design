// Renders SVG logos to PNG at 256, 48 and 16 px, plus a sheet per logo to look at before showing it.
// With two or more logos it also writes sheet.png: one row per logo, in the order given.
// Exit codes: 0 every readable file was rendered, even if something was not drawn; 1 with --strict
// when something was not drawn (the files are still written); 2 a usage error or no file could be read.
// A file that cannot be read is reported on stderr as "skipped <file>: <reason>", and the others still render.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { EXIT_ERROR, EXIT_PASS, EXIT_PROBLEMS, readCommandLine, readEach, runCommand, UsageError } from './lib/cli.ts';
import { contactSheet, enlarge, stackSheets, type Image } from './lib/image.ts';
import { encodePng } from './lib/png.ts';
import { rasterize } from './lib/raster.ts';
import { readSvgDocument } from './lib/svg-document.ts';

type Request = { files: string[]; outDir: string; strict: boolean };
type Render = { path: string; image: Image };
type Logo = { file: string; renders: Render[]; sheet: Render; notDrawn: string[] };

const USAGE = 'Usage: node render-png.ts <logo.svg>... [--out <dir>] [--strict]';
// The scale test of SKILL.md, from the largest size to the smallest.
const SIZES = [256, 48, 16];
// The 16 px render is enlarged ×8 on the sheet, so its real pixels can be seen.
const SMALLEST_ENLARGEMENT = 8;
const COMBINED_SHEET = 'sheet.png';

runCommand(USAGE, () => main(process.argv.slice(2)));

function main(args: string[]): number {
  const { files, outDir, strict } = parseRequest(args);
  const logos = readEach(files, (file) => renderLogo(file, outDir));
  if (logos.length === 0) {
    console.error('No file could be read.');
    return EXIT_ERROR;
  }

  const combined = logos.length > 1 ? combinedSheet(logos, outDir) : undefined;
  writeAll(outDir, [...logos.flatMap(rendersOf), ...(combined ? [combined] : [])]);
  console.log(formatReport(logos, combined));
  return strict && logos.some((logo) => logo.notDrawn.length > 0) ? EXIT_PROBLEMS : EXIT_PASS;
}

function parseRequest(args: string[]): Request {
  const { values, positionals } = readCommandLine(args, { out: { type: 'string' }, strict: { type: 'boolean' } });
  if (positionals.length === 0) throw new UsageError('Give at least one SVG file.');
  return { files: positionals, outDir: values.out ?? dirname(positionals[0]), strict: values.strict ?? false };
}

function renderLogo(file: string, outDir: string): Logo {
  const document = readSvgDocument(readFileSync(file, 'utf8'));
  const name = basename(file, extname(file));
  const renders = SIZES.map((size) => ({ path: join(outDir, `${name}-${size}.png`), image: rasterize(document, size) }));
  const sheet = { path: join(outDir, `${name}-sheet.png`), image: sheetOf(renders.map((render) => render.image)) };
  return { file, renders, sheet, notDrawn: document.notDrawn };
}

function sheetOf(images: Image[]): Image {
  const smallest = images[images.length - 1];
  return contactSheet([...images.slice(0, -1), enlarge(smallest, SMALLEST_ENLARGEMENT)]);
}

function combinedSheet(logos: Logo[], outDir: string): Render {
  return { path: join(outDir, COMBINED_SHEET), image: stackSheets(logos.map((logo) => logo.sheet.image)) };
}

function rendersOf(logo: Logo): Render[] {
  return [...logo.renders, logo.sheet];
}

function writeAll(outDir: string, renders: Render[]): void {
  mkdirSync(outDir, { recursive: true });
  for (const { path, image } of renders) writeFileSync(path, encodePng(image));
}

function formatReport(logos: Logo[], combined: Render | undefined): string {
  return [...logos.map(formatLogo), ...(combined ? [formatCombined(logos, combined)] : [])].join('\n\n');
}

function formatLogo({ file, renders, sheet, notDrawn }: Logo): string {
  return [
    `render-png ${file}`,
    ...renders.map(({ path, image }) => `  wrote ${path} (${image.width} × ${image.height})`),
    `  look at ${sheet.path}: ${SIZES.slice(0, -1).join(' px and ')} px at real size, ${SIZES.at(-1)} px enlarged ×${SMALLEST_ENLARGEMENT}`,
    '',
    conclusion(notDrawn),
  ].join('\n');
}

function formatCombined(logos: Logo[], combined: Render): string {
  return [
    `look at ${combined.path}: one row per file, each row as its own sheet`,
    ...logos.map(({ file }, index) => `  row ${index + 1}: ${file}`),
  ].join('\n');
}

function conclusion(notDrawn: string[]): string {
  if (notDrawn.length === 0) return 'PASS: everything was drawn';
  return `NOT DRAWN: ${notDrawn.join(', ')}. The PNGs leave them out; check them in a browser.`;
}

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { stackSheets, type Image } from '../skills/rob-janoff-design/scripts/lib/image.ts';

const GUTTER = 16;
const GREY = [128, 128, 128, 255];
const RED = [255, 0, 0, 255];
const BLUE = [0, 0, 255, 255];

describe('stackSheets', () => {
  it('puts each sheet in a row, in order, sharing one gutter between neighbours', () => {
    const stacked = stackSheets([solid(40, 30, RED), solid(40, 20, BLUE)]);

    assert.deepEqual([stacked.width, stacked.height], [40, 30 + 20 - GUTTER]);
    assert.deepEqual(pixel(stacked, 0, 0), RED);
    assert.deepEqual(pixel(stacked, 39, 29 - GUTTER), RED);
    assert.deepEqual(pixel(stacked, 0, 30 - GUTTER), BLUE);
    assert.deepEqual(pixel(stacked, 39, 30 + 20 - GUTTER - 1), BLUE);
  });

  it('keeps a single sheet as it is', () => {
    const sheet = solid(8, 8, RED);

    assert.deepEqual(stackSheets([sheet]), sheet);
  });

  it('fills the right of a narrower sheet with grey', () => {
    const stacked = stackSheets([solid(40, 30, RED), solid(24, 30, BLUE)]);
    const belowFirstSheet = 30 + 1;

    assert.equal(stacked.width, 40);
    assert.deepEqual(pixel(stacked, 30, belowFirstSheet), GREY);
    assert.deepEqual(pixel(stacked, 10, belowFirstSheet), BLUE);
  });
});

function solid(width: number, height: number, rgba: number[]): Image {
  return { width, height, pixels: Uint8ClampedArray.from({ length: width * height * 4 }, (_, offset) => rgba[offset % 4]) };
}

function pixel({ width, pixels }: Image, x: number, y: number): number[] {
  const offset = (y * width + x) * 4;
  return [...pixels.subarray(offset, offset + 4)];
}

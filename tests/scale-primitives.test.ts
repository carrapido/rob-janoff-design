import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { measureScale } from '../skills/rob-janoff-design/scripts/lib/scale.ts';

// Concepts may stay as overlapping primitives (references/drawing.md, section 2), so the report
// measures every shape render-png draws, not only <path> elements.
describe('measureScale with primitive shapes', () => {
  it('finds the gap between two polygons', () => {
    const svg = svgOf('<polygon points="0,0 40,0 40,40 0,40"/><polygon points="44,0 84,0 84,40 44,40"/>');

    const gaps = measureScale(svg).details.filter((detail) => detail.kind === 'gap');

    assert.equal(gaps.length, 1);
    assert.equal(gaps[0].units, 4);
  });

  it('measures rect, circle and ellipse as shapes', () => {
    const svg = svgOf('<rect x="0" y="0" width="20" height="20"/><circle cx="60" cy="10" r="10"/><ellipse cx="120" cy="10" rx="20" ry="10"/>');

    const sizes = measureScale(svg).details.filter((detail) => detail.kind === 'size');

    assert.equal(sizes.length, 3);
  });

  it('counts the anchors of a polygon', () => {
    assert.equal(measureScale(svgOf('<polygon points="0,0 10,0 10,10"/>')).anchors, 3);
  });

  it('skips a background that covers the whole frame', () => {
    const svg = svgOf('<rect width="256" height="256" fill="#fff"/><circle cx="128" cy="128" r="40"/>');
    const report = measureScale(svg);

    assert.equal(report.details.filter((detail) => detail.kind === 'gap').length, 0);
    assert.equal(report.details.filter((detail) => detail.kind === 'size').length, 1);
  });

  it('skips shapes that are not drawn', () => {
    const svg = svgOf('<defs><path id="hidden" d="M0 0 H10 V10 Z"/></defs><path fill="none" d="M20 0 H30 V10 Z"/><path d="M40 0 H50 V10 Z"/>');

    assert.equal(measureScale(svg).details.filter((detail) => detail.kind === 'size').length, 1);
  });
});

function svgOf(shapes: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">${shapes}</svg>`;
}

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { countAnchors } from '../skills/rob-janoff-design/scripts/lib/svg-path.ts';

describe('countAnchors', () => {
  it('counts one anchor per command end point and none for Z', () => {
    assert.equal(countAnchors('M0 0 L10 0 L10 10 L0 10 Z'), 4);
  });

  it('counts every end point of an implicit repeated command', () => {
    assert.equal(countAnchors('M0 0 L1 1 2 2'), 3);
    assert.equal(countAnchors('M0 0 l1 1 1 1 1 1'), 4);
    assert.equal(countAnchors('M0 0 C1 1 2 2 3 3 4 4 5 5 6 6'), 3);
  });

  it('treats the coordinate pairs after a move as implicit lines, each an anchor', () => {
    assert.equal(countAnchors('M0 0 10 0 10 10 Z'), 3);
  });

  it('counts the move of every subpath', () => {
    assert.equal(countAnchors('M0 0 L1 0 Z M5 5 L6 5 Z'), 4);
  });

  it('counts none for empty path data', () => {
    assert.equal(countAnchors(''), 0);
  });
});

# Worked Example: Ruler-and-Compass Concepts for an Audio Studio

An independent music and sound production studio called **Compás** (fictional brand; in Spanish *compás* means both a drafting compass and a musical time signature). Read this for geometric construction using **concentric arcs, exact circle–line intersections, and avoiding the `evenodd` overlap trap**. Every number below comes from `scale-report.ts` and `render-png.ts`.

## 1. Three details, three concepts

| Concept | Detail it pulls | Mark type | Idea | File |
| --- | --- | --- | --- | --- |
| A · Compass record `C` | Spinning grooves and the studio initial *C* | Graphic continuum | Concentric filled circular arcs opened by a 90° quadrant read as a vinyl record, a compass sweep and the letter `C`. | `audio-studio/a-continuum.svg` |
| B · Metronome beat | Keeping time (*compás*) | Negative-space wink | A rounded metronome silhouette whose tilted pendulum and sliding bob are cut cleanly out of one solid mass. | `audio-studio/b-negative-space.svg` |
| C · Fermata arch | Holding a note | Essential silhouette with a cut | A bold horseshoe arch hovering over a round beat dot doubles as a musical fermata (𝄐) and an acoustic canopy. | `audio-studio/c-silhouette-cut.svg` |

## 2. Construction cards

### A · `audio-studio/a-continuum.svg`

Built entirely from filled concentric arcs — zero strokes, so `render-png.ts` draws every pixel:

```text
canvas  viewBox 0 0 256 256; center (128,128); open quadrant 315° → 45° (90°)
radii   spindle r=16 · gap 11.99 · inner band r=28..44 (16 thick)
        gap 14.00 · outer band r=58..92 (34 thick)
wink    reads at once as a drafting compass sweep, vinyl grooves and the letter C
check   tightest gap 11.99 units (2.25 px at 48 px) · anchors: 11
```

### B · `audio-studio/b-negative-space.svg`

This mark demonstrates a common `evenodd` pitfall and its ruler-and-compass fix: placing a rectangular bar and a circle as two *overlapping* negative-space subpaths makes their intersection cancel back to solid ink (`#111`). Merging the tilted 14-unit bar and the `r=16` bob into **one non-self-intersecting cutout subpath** using exact circle–line intersections keeps the negative space crisp in every renderer:

```text
canvas  viewBox 0 0 256 256
shapes  rounded trapezoid: top x 108..148 at y=44, bottom x 67.4..188.6 at y=210, corners r=14
cuts    single merged pendulum+bob subpath (evenodd):
        axis from (128,184) to (154,84), bar width 14, bob r=16 centered 66 units along axis
        bar edges meet the bob at √(16² − 7²) = 14.39 units before and after its center
wink    the hidden pendulum leans mid-beat inside a quiet silhouette
check   tightest gap 9.55 units (1.79 px at 48 px) · anchors: 17
```

### C · `audio-studio/c-silhouette-cut.svg`

```text
canvas  viewBox 0 0 256 256; unit 4
shapes  arch: centered at (128,148), outer r=92, inner r=60 (32 thick), straight feet down to y=176
        dot: circle r=26 at (128,148) (bottom y=174, 2 units optical overshoot vs feet)
wink    at 256 px it reads as headphones or a sound wave; musicians recognize a fermata immediately
check   arch-to-dot gap 34.00 units (6.37 px at 48 px) · anchors: 11
```

## 3. What the commands report

| File | Anchors | Tightest measured detail | 48 px | 16 px | `scale-report` | `render-png` |
| --- | --- | --- | --- | --- | --- | --- |
| `a-continuum.svg` | 11 | gap 1–2: 11.99 units | 2.25 px | 0.75 px | PASS | PASS |
| `b-negative-space.svg` | 17 | gap 1–2: 9.55 units | 1.79 px | 0.60 px | PASS | PASS |
| `c-silhouette-cut.svg` | 11 | gap 1–2: 34.00 units | 6.37 px | 2.12 px | PASS | PASS |

**Honest limits:** `c-silhouette-cut.svg` is the only concept whose interior gap clears 1 px at 16 px (`2.12 px`). In `b-negative-space.svg`, the tilted pendulum stays readable at 48 px (`1.79 px`) but softens sharply at 16 px (`0.60 px`), so a favicon for that option would simplify to the outer silhouette or widen the pendulum bar.

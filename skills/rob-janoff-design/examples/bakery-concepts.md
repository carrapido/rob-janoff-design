# Worked Example: Three Concepts from a Brief (Bakery)

A neighborhood sourdough bakery called **Miga** (fictional brand; *miga* is Spanish for crumb). Read this for the **Design** workflow when there is no reference image: homework, dropping category clichés, picking three different mark types from three different details, and building each from a construction card with ruler-and-compass geometry. Every number below comes from `scale-report.ts` and `render-png.ts`; rerun them on the files to see the same output.

## 1. Homework (no tool calls)

- **Business & USP:** daily small-batch sourdough baked before dawn for a neighborhood table, never supermarket loaves.
- **Audience & environment:** morning commuters and local families; storefront sign, paper bag stamp, Instagram avatar (48 px) and browser favicon (16 px).
- **Adjectives:** warm, honest, quiet, tactile.
- **Category clichés to avoid:** wheat stalks, chef hats, rolling pins, oven flames.

## 2. Three details, three concepts

Each concept pulls a different detail from the brief and uses a different mark type, so none repeats a subject:

| Concept | Detail it pulls | Mark type | Idea | File |
| --- | --- | --- | --- | --- |
| A · Twin-loaf `m` | The initial *m* and two loaves cooling side by side | Letterform | A bold lowercase `m` built from two overlapping loaf domes over twin oven-door counters. | `bakery-concepts/a-letterform.svg` |
| B · Morning slice | Baked before dawn | Negative-space wink | A bread slice with a tilted crescent moon cut inside it by circle–circle intersection. | `bakery-concepts/b-negative-space.svg` |
| C · Scored boule | The baker's overhead view of the crust | Essential silhouette with a cut | A round boule cut by three diagonal lame-scoring lenses. | `bakery-concepts/c-silhouette-cut.svg` |

## 3. Construction cards

All three stay inside the `r=112` avatar circle on `viewBox="0 0 256 256"`, use one ink (`#111`), fills only, no text, strokes or masks, and use integer or exact ruler-and-compass coordinates.

### A · `bakery-concepts/a-letterform.svg`

```text
canvas  viewBox 0 0 256 256; unit 8; overall 176×108 (ratio 1.63, near φ)
shapes  two outer loaf domes r=48 at (88,122) and (168,122), meeting at (128,95.47)
        flat baseline y=182; outer walls 32 wide, center wall 40 wide
cuts    two inner counters r=18 at (90,136) and (166,136) rising from y=182
wink    the letter m reads as two loaves baking side by side
check   smallest wall 32 units (6.00 px at 48 px) · anchors: 13
```

### B · `bakery-concepts/b-negative-space.svg`

```text
canvas  viewBox 0 0 256 256; unit 8
shapes  crown: circle r=80 at (128,108) · body: x 60..196 down to y=200, bottom corners r=14
        body meets crown at y = 108 + √(80² − 68²) = 150.14
cuts    crescent: circle A r=40 at (128,128) minus circle B r=34 at (146,113), evenodd
        A and B meet at (166,140.5) and (122.56,88.37) via the circle–circle formula
wink    the loaf opens to show the morning crescent it was baked under
check   narrowest rim 31.51 units (5.91 px at 48 px) · anchors: 9
```

### C · `bakery-concepts/c-silhouette-cut.svg`

```text
canvas  viewBox 0 0 256 256; unit 8
shapes  boule: circle r=88 at (128,128)
cuts    three −45° lens cuts (evenodd), each two intersecting equal circles:
        center at (128,128), r=80, half-separation 70 (20 units wide)
        flanks at (92,96) and (164,160), r=62, half-separation 54 (16 units wide)
wink    the baker's signature scoring slashes read as leaves at 256 px and stay clean at 16 px
check   narrowest bridge 29.52 units (5.53 px at 48 px) · anchors: 12
```

## 4. What the commands report

Run `scale-report.ts` and `render-png.ts` on all three files together in one batched call:

| File | Anchors | Tightest measured detail | 48 px | 16 px | `scale-report` | `render-png` |
| --- | --- | --- | --- | --- | --- | --- |
| `a-letterform.svg` | 13 | contour 1 size: 108.00 units | 20.25 px | 6.75 px | PASS | PASS |
| `b-negative-space.svg` | 9 | gap 1–2: 31.51 units | 5.91 px | 1.97 px | PASS | PASS |
| `c-silhouette-cut.svg` | 12 | gap 1–3, 1–4: 29.52 units | 5.53 px | 1.84 px | PASS | PASS |

**Visual note from the combined sheet:** `c-silhouette-cut.svg` keeps the clearest silhouette and internal cuts at 16 px; `b-negative-space.svg` carries the sharpest negative-space wink at 48 px and 256 px; `a-letterform.svg` avoids looking too tall or skinny by holding the 176×108 proportion and thick walls.

**Honest limits:** `scale-report.ts` does not measure thin walls inside a single contour (for instance, the crescent tips in B or the lens tips in C); those were checked by arithmetic and by eye on the rendered sheet.

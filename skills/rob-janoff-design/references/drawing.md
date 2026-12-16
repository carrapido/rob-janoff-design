# Drawing the Mark

## 1. Pick the route by subject

- Letters, monograms, geometric subjects (a drop, a sun, a leaf, a mountain, a building), any brief without a reference image: **construction card** (section 2).
- An organic subject (an animal, a person, a hand) with a sketch, photo or logo supplied: **node table** read from the image (`drawing-advanced.md`).
- An organic subject with no image: a frontal or symmetric view built with the construction card, or another mark type.

## 2. The construction card
In your notes, before the SVG:

```text
canvas  viewBox 0 0 256 256; the mark stays inside the avatar crop, r=112 around (128,128)
unit    8; key sizes are multiples of it
shapes  body: circle r=88 at (128,140) · leaf: ellipse rx=24 ry=40 at (160,44) rotated 30°
cuts    bite: circle r=36 at (214,104) taken out of the body
wink    the bite's edge is the letter C of the brand
```

- **3 to 6 shapes.** More is an illustration: go back to the idea.
- **Overlap, never touch.** Parts that belong together overlap by at least one unit; parts that read apart keep one unit of space. Never meet at a point or edge to edge: that leaves seams and specks at 16 px.
- **Negative shape first.** When the wink lives in negative space (the FedEx arrow), place the hidden figure first, then build around it.
- **Concepts may stay as overlapping primitives** in one `<g fill="#111">`. Merge into one `<path>` only for the master, after the pick.
- **Holes** (an eye, a counter) are a second subpath with [`fill-rule="evenodd"`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill-rule).
- **Cuts at the edge** (a bite, a notch) are drawn, not masked: walk the outer arc to the first intersection, follow the cutting circle back with the opposite sweep flag to the second, and close. Circles (x1,y1,r1) and (x2,y2,r2): `d` = distance between centers, `a = (r1² − r2² + d²) / 2d`, `h = √(r1² − a²)`, `P = C1 + a·(C2 − C1)/d`, points `= P ± h·(−(y2 − y1), x2 − x1)/d`. One `node -e` line computes it.
- **Curves.** `A` arcs ([path commands](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/d)) for circle parts, so radii stay checkable. A cubic Bézier only where a curve must taper, anchors at the extremes, handles horizontal or vertical there.

## 3. Checks by arithmetic
On a 256 canvas a detail measures `units × px ÷ 256` on screen; under 1 px it disappears:
- At 48 px a detail needs at least 5.4 units; keep gaps and thin parts at 8 or more (one unit).
- At 16 px a detail needs 16 units; the silhouette alone must read there.
- About 50 anchors for a square symbol (`scale-report.ts` prints `anchors:`); over 80 is an illustration.

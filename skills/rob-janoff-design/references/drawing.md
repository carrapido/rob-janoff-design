# Drawing the Mark

Read this before writing the first path of a concept. You write SVG without seeing it, so every coordinate is a decision you must be able to check by arithmetic. A shape you can name and measure is fixed in one edit; a freehand curve you cannot reason about is redrawn again and again, and that loop is what burns a run.

## 1. Pick the route by subject

| Subject | Route | Why |
| --- | --- | --- |
| Letters, monograms, geometric subjects (a drop, a sun, a leaf, a mountain, a building) and any brief without a reference image | **Construction card** (section 2) | Named primitives with numbers are easy to adjust and to verify. |
| An organic subject (an animal, a person, a hand) with a sketch, photo or logo supplied | **Node table** read from the image (section 3) | The image already holds the gesture; you transcribe it. |
| An organic subject with no image | Reduce it to a frontal or symmetric view built with the construction card, or choose another mark type | A side-view figure drawn from memory in free curves floats apart, goes stiff and never converges. |

Janoff's process (observe, find the essential silhouette, cut into it) says *what* to find, not which curves to use, and his studio's marks (Crooz, Langone, Sarraf in `patterns.md`) are letters and geometry.

## 2. The construction card
Write the card in your notes before the SVG. Five lines are enough:

```text
canvas  viewBox 0 0 256 256; the mark stays inside the circle r=112 around (128,128)
unit    8; key sizes are multiples of it
shapes  body: circle r=88 at (128,140) · leaf: ellipse rx=24 ry=40 at (160,44) rotated 30°
cuts    bite: circle r=36 at (214,104) taken out of the body
wink    the bite's edge is the letter C of the brand
```

Then build it:
- **3 to 6 shapes.** More than that is an illustration; go back to the idea.
- **Overlap, never touch.** Shapes that belong together overlap by at least one unit. Shapes meant to read apart keep at least one unit of space. Never let two shapes meet at a single point or edge to edge: that leaves seams and specks at 16 px.
- **Negative shape first.** When the wink lives in negative space (the FedEx arrow), place the hidden figure first, then build the positive shapes around it, so the hidden form stays clean.
- **Concepts may stay as overlapping primitives** in one `<g fill="#111">` (`circle`, `ellipse`, `rect`, `polygon`, `path`): they render the same as a merged shape. Merge into one `<path>` only for the master, after the pick.
- **Holes** (an eye, a counter) go inside their shape as a second subpath with [`fill-rule="evenodd"`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill-rule).
- **Cuts at the edge** (a bite, a notch) are drawn, not masked: walk the outer arc to the first intersection point, follow the cutting circle back with the opposite sweep flag to the second point, and close. Intersections of circles (x1,y1,r1) and (x2,y2,r2): `d` = distance between centers, `a = (r1² − r2² + d²) / 2d`, `h = √(r1² − a²)`, `P = C1 + a·(C2 − C1)/d`, points `= P ± h·(−(y2 − y1), x2 − x1)/d`. One `node -e` line computes it.
- **Curves.** Use `A` arcs ([path commands](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/d)) for circle parts, so the radii stay checkable. Use a cubic Bézier only where a curve must taper; put its anchors at the extremes, with handles horizontal or vertical there. A quarter circle as a cubic has handles of 0.5523 × r.

## 3. The node table (organic subject with an image)
1. Trace the outer contour of the whole subject as one line, not part by part.
2. List 15 to 50 nodes in a table (x, y, smooth or corner) at the contour's extremes and turns only.
3. Smooth nodes have both handles on one line; handles about a third of the segment give an even curve (see the [Bézier primer](https://pomax.github.io/bezierinfo/)).
4. Remove what does not change the silhouette at 48 px, and fuse the wink into the silhouette (a cut, a hole, a part that becomes a letter), never beside it.

## 4. Checks you can do by arithmetic
On a 256 canvas, a detail measures `units × px ÷ 256` on screen, and anything under 1 px disappears:
- At 48 px a detail needs at least 5.4 units; keep gaps and thin parts at 8 or more (one unit).
- At 16 px a detail needs 16 units; the silhouette alone must read there.
- About 50 anchors for a square symbol (`scale-report.ts` prints `anchors:`); over 80 is an illustration.
- Everything inside the circle r=112 around the center survives an avatar crop.

## 5. Optical corrections, once, after the pick
- **Overshoot:** round and pointed shapes extend 1 to 3 % past the lines that flat shapes sit on, or they look smaller.
- **Horizontal versus vertical:** horizontal bars about 5 to 10 % thinner than vertical ones look equal.
- **Optical center:** set the mass 2 to 3 % above the geometric center.
- **Smooth joins:** where a straight edge meets an arc, ease the curvature in over a short distance, or the join looks swollen.

## 6. Traps that already showed up
- **Floating primitives:** a runner built from circles and lenses had limbs that floated and joints that touched at points; at 16 px it broke into specks. Overlap the parts or reduce the subject.
- **Straight cuts across curves** leave kinks and claws: cut with arcs that meet the contour.
- **Hairlines** between same-colored shapes that share an edge: overlap them by a unit, or merge them.
- **Strokes** go thin or flat at the tips and `render-png.ts` does not draw them: outline them as fills.
- **Invisible pieces doing work:** a paper-colored disc may be hiding the ends of other shapes. Check what it covers before you remove it.

# Drawing the Mark: Node Table, Fixes and Finishing

Read this when the route is a node table (an organic subject with an image, or a Refresh trace), in a fix round, and after the pick. The construction card and the checks by arithmetic are in `drawing.md` (read first).

## Why the routes
You draw blind, so every coordinate must be checkable by arithmetic.
- **Construction card:** named primitives with numbers are easy to adjust and to verify. A freehand curve you cannot reason about is redrawn again and again, and that loop is what burns a run.
- **Node table:** the image already holds the gesture; you transcribe it.
- **No image for an organic subject:** a side-view figure drawn from memory in free curves floats apart, goes stiff and never converges.

Concepts kept as overlapping primitives (`circle`, `ellipse`, `rect`, `polygon`, `path`) render the same as a merged shape.

Janoff's process (observe, find the essential silhouette, cut into it) says *what* to find, not which curves to use, and his studio's marks (Crooz, Langone, Sarraf in `patterns.md`) are letters and geometry.

## 1. The node table (organic subject with an image)
1. Trace the outer contour of the whole subject as one line, not part by part.
2. List 15 to 50 nodes in a table (x, y, smooth or corner) at the contour's extremes and turns only.
3. Smooth nodes have both handles on one line; handles about a third of the segment give an even curve (see the [Bézier primer](https://pomax.github.io/bezierinfo/)).
4. A quarter circle as a cubic has handles of 0.5523 × r.
5. Remove what does not change the silhouette at 48 px, and fuse the wink into the silhouette (a cut, a hole, a part that becomes a letter), never beside it.

## 2. Traps that already showed up
- **Floating primitives:** a runner built from circles and lenses had limbs that floated and joints that touched at points; at 16 px it broke into specks. Overlap the parts or reduce the subject.
- **Straight cuts across curves** leave kinks and claws: cut with arcs that meet the contour.
- **Hairlines** between same-colored shapes that share an edge: overlap them by a unit, or merge them.
- **Strokes** go thin or flat at the tips and `render-png.ts` does not draw them: outline them as fills.
- **Invisible pieces doing work:** a paper-colored disc may be hiding the ends of other shapes. Check what it covers before you remove it.

## 3. What the scripts do not check
`render-png.ts` draws fills only and lists what it skipped, and `scale-report.ts` does not measure thin parts inside one contour. Never claim a check they did not make.

## 4. Optical corrections, once, after the pick
- **Overshoot:** round and pointed shapes extend 1 to 3 % past the lines that flat shapes sit on, or they look smaller.
- **Horizontal versus vertical:** horizontal bars about 5 to 10 % thinner than vertical ones look equal.
- **Optical center:** set the mass 2 to 3 % above the geometric center.
- **Smooth joins:** where a straight edge meets an arc, ease the curvature in over a short distance, or the join looks swollen.

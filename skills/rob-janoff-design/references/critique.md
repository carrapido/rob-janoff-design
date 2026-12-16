# Critique, Refresh and Self-Critique

Read this in Critique or Refresh mode, and for the self-critique that closes a design. `../examples/cat.md` shows a critique and a refresh with real numbers.

## Critique
1. Read `method.md`, then judge the logo against its five golden rules and its reflection test.
2. If you are in branch B (see SKILL.md), measure it once: `render-png.ts` and `scale-report.ts` on the SVG, then read the sheet. With only a raster image or in branch C, judge by eye and say the numbers are missing.
3. Report with this message, and change nothing unless asked:

   ```markdown
   **Verdict:** <one sentence>
   **What people recognize (must survive):** <the shape, color or wink that carries the brand>
   **What fails, most serious first:**
   1. <problem>: <evidence, e.g. "the gap between the lock and the hood is 0.60 px at 48 px"> (<rule it breaks>)
   **Golden rules:** simplicity · homework · no passing trends · balance in its environment · a wink and a smile (one line each)
   **Next:** a refresh would <keep …, fix …>. Want me to do it?
   ```

## Refresh
Janoff's lesson: the silhouette people know stays, while color and rendering adapt to the times; a refresh beats a full rebrand.
1. Start from the critique and agree with the client on what must survive.
2. Redraw the logo cleanly with its own shape: trace it with the node table of `drawing-advanced.md` (or rebuild it with the construction card of `drawing.md` when it is geometric). Fewer nodes, smooth joins, the same silhouette; if the shape people know moved, it is not a rebuild yet.
3. Build three options of growing change and take them to the same concept checkpoint as Design, each shown beside the original:
   - *A · Rebuild:* the clean redraw, every detail widened to at least 1 px at 48 px.
   - *B · Refine:* A plus the fixes the critique found.
   - *C · Rethink one element:* the silhouette stays and one element changes (the cat's light face and its fang shaped like a 7).
4. After the pick, the preview shows the chosen option beside the original, and the self-critique closes it.

## Self-critique (after the preview)
Read `method.md` first if this run has not. Critique your own work as if another designer had made it. The aim is to show the client where the logo and the identity could be renewed, not to defend the pick: praise only what the renders or the numbers show, and name the weakest point first. Judge the mark, then the identity around it (color, type and lockup, the places it will live). Change nothing; end the delivery with:

```markdown
**Self-critique**
**Verdict:** <one sentence>
**What must survive:** <the shape, color or wink that carries the brand>
**What fails, most serious first:**
1. <problem>: <evidence> (<rule it breaks>)
**Golden rules:** simplicity · homework · no passing trends · balance in its environment · a wink and a smile (one line each)
**Where it could be renewed:**
- **Mark:** <what a refresh of the shape would change, and why>
- **Color:** <…>
- **Type and lockup:** <…>
- **Applications:** <where the identity is weakest: avatar, print, motion, dark backgrounds…>
**Next:** <the renewal you would do first>. Want me to do it, or will you adjust the logo by hand?
```

A renewal the client accepts is a Refresh: start that mode from step 1.

## When the client edits the logo by hand
1. Deliver an editable copy: one path, cubic Béziers, no transforms.
2. When they send it back, compare its paths with the copy you delivered. An editor may rewrite, reverse or round a path without changing its shape; those are not changes.
3. Clean each real change without moving it: the same end points, smooth nodes with aligned handles, no redundant nodes. Then apply it to the master, keeping their file intact, and ask what a shape represents before turning it into something else.

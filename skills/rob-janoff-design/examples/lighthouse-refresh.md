# Worked Example: Critique and Refresh of a Lighthouse (SaaS)

An uptime and observability platform called **Farol** (fictional brand; *farol* is Spanish for lantern or lighthouse). `lighthouse-refresh/before.svg` is the client's existing geometric icon; `lighthouse-refresh/after.svg` is the refresh. Read this alongside [`cat.md`](cat.md) for the **Critique** and **Refresh** modes on a hard-edged B2B/developer-tool mark instead of a character. Every number below comes from `scale-report.ts` and `render-png.ts`.

## 1. Critique of `lighthouse-refresh/before.svg`

- **Verdict:** a recognizable lighthouse silhouette buried under thin stripes, double base bars and six narrow rays that fuse into a smudge at 48 px and 16 px.
- **What people recognize (must survive):** the domed lantern, the tapered tower, the sweeping light beam, and the grounded horizon line.
- **What fails, most serious first:**
  1. `scale-report`: **7 details measure under 1 px at 48 px** — every 4-unit gap between dome, lantern, gallery, three tower stripes and two base bars measures **0.75 px at 48 px** (**0.25 px at 16 px**).
  2. **64 anchors** for a simple icon: too many small pieces competing for the eye (violates *simplicity*, "when in doubt, leave it out").
  3. Symmetrical six-ray beams spread the eye both ways instead of creating one directional signal, and the 5.99–6.00-unit gaps between rays drop to **0.37–0.38 px at 16 px**.

## 2. Refresh: what changed and why

The recognizable silhouette stays while clutter is cut back and every gap widens to at least 10 units (option C of the Refresh mode: rebuild, refine, and rethink one element):

1. **Removed redundant stripes and the second wave bar.** One bold tower body with a single angled cut replaces three thin horizontal slices; one 16-unit rounded horizon bar replaces the 14-unit and 8-unit pair.
2. **Turned six thin rays into one directional beam.** Aiming a single solid cone to the right makes the mark point forward (uptime, monitoring, looking ahead) and removes 18 fragile corners.
3. **Widened every structural gap:** dome-to-gallery **10.00 units** (1.88 px at 48 px), tower-to-beam **12.00 units** (2.25 px at 48 px), tower-to-base **12.00 units** (2.25 px at 48 px).
4. **Cut the tower stripe completely through.** Using two separate solid polygons instead of an `evenodd` inset removes the narrow sliver at the slanted wall edge that an inset box leaves behind.
5. **Shifted the tower axis left to `x=110`** so the tower and its right-sweeping beam (spanning `x=38..218`) balance optically around `x=128`.

## 3. Before vs after (measured)

| Metric | `before.svg` | `after.svg` |
| --- | --- | --- |
| Anchors | 64 | 27 |
| Smallest gap | 4.00 units (0.75 px at 48 px) | 10.00 units (1.88 px at 48 px) |
| Details under 1 px at 48 px | 7 | 0 |
| `scale-report` | WARN | PASS |
| `render-png` | PASS (fills only) | PASS (fills only) |

**Honest limits:** at 16 px, the 10–12-unit gaps drop below 1 px (`0.63–0.75 px`), which `scale-report.ts` marks with `✗` in the 16 px column, so the tiny beacon relies on its strong outer silhouette (dome, tower, right-pointing beam, base) rather than its interior gaps at favicon size.

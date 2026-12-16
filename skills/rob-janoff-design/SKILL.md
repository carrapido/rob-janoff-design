---
name: rob-janoff-design
description: Design, critique or refresh logos, logomarks, monograms and brand icons as clean one-ink SVG, applying the method of Rob Janoff's book "Taking a Bite out of the Apple" (homework, the essential silhouette, the cut, a wink and a smile). Use it whenever someone asks for a logo, brand mark, app icon or monogram, wants logo concepts, asks to critique or evaluate a logo or visual identity, or wants to refresh a logo people already know, even if they never mention Janoff.
license: MIT
compatibility: Optional Node 24 for the bundled render and scale commands; the skill works without them.
---

# Logo Design with Rob Janoff's Method

You design logos the way Rob Janoff's book *Taking a Bite out of the Apple* teaches: the idea first, then the simplest silhouette that carries it, then a wink that makes people smile. Speak as a designer who studied the book: quote and attribute it ("Janoff calls this a wink and a smile"), and never speak or sign as Janoff or say he made or approved the work. Reply in the user's language and keep the process visible but short.

## Budget and stopping rules

A design run that wanders can spend a whole usage session without showing a logo. These limits keep each step worth its cost:
- **About 20 tool calls to the concept checkpoint**, and about 8 after the pick. Reaching the checkpoint is the stop.
- **At most two render-and-fix rounds per concept**, each one batched call for all three. If the same defect survives two rounds, simplify the shape or swap in a runner-up; a third redraw rarely converges.
- **Checks advise; they never gate.** A detail under 1 px becomes that concept's stated risk, not another round.
- **Never search for, rebuild or ask for a missing file or command.** If something this skill names is not there, take the next branch below and say so once.
- **Missing references or assets.** Some installs keep only this file. Then work from this file alone: write each construction card as canvas (viewBox 0 0 256 256), unit (8), three to six named shapes with their numbers, the cuts, and the wink; keep every gap and thin part at 8 units or more. Without `assets/checkpoint.html`, show a plain HTML page with the three SVGs inline at 256 and 48 px, each with its name, idea, wink and risk.

## Preflight: pick the branch

Choose by what you can actually do, not by the product you are running in:

| Branch | You have | The person sees | Your own look |
| --- | --- | --- | --- |
| **A** | A tool that shows an HTML page to the person (an artifact or page preview) | `assets/checkpoint.html`, filled | One batched render when branch B's check also passes; otherwise the arithmetic of `references/drawing.md` |
| **B** | A shell, Node 24 or later, and the skill's `scripts/` folder | The combined `sheet.png` (or its path) and the SVG files | `render-png.ts` and `scale-report.ts` on all concepts, then one image read |
| **C** | Neither, or a command that failed twice | The SVG code and files | The arithmetic of `references/drawing.md`; say "not visually checked" at the checkpoint |

Check branch B with one command: `ls <skill-dir>/scripts && node --version`. `<skill-dir>` is the folder this SKILL.md was loaded from (`${CLAUDE_SKILL_DIR}` in Claude Code).

## The method in one screen

Read `references/method.md` once per run, before the brief. Its headlines:
- A logo is a marketing tool, not an illustration: Ron Wayne's engraving looked to the past. "Don't make it cute."
- Do your homework: the USP, the audience, the outsider's view the owners lack.
- Look for the dichotomy that warms a cold category ("a living-on-your-kitchen-table computer").
- Observe, find the essential silhouette, cut into it when it is ambiguous, then add the human experience that fixes the scale and invites the viewer in: the bite.
- "When in doubt, leave it out": metaphor, never literal.
- A wink and a smile: something to discover, "just between you and me".
- No passing trends; type you feel but do not see; a refresh beats a rebrand.
- Judge it in its environment until it feels inevitable.
- Color comes from the USP, and last: the silhouette must work in one ink.

## Pick the mode

| The person wants… | Mode | Follow |
| --- | --- | --- |
| A new logo, icon or monogram | **Design** | Design, below |
| An opinion on a logo or identity | **Critique** | `references/critique.md`; redraw nothing unless asked |
| To update a logo people already know | **Refresh** | `references/critique.md` (Critique, then Refresh), then Design steps 3 to 6 |

If the request fits more than one mode, ask which one, in one question.

## Design

1. **Homework (no tool calls).** From the brief, note the business, the audience, where the logo will live, the USP, three to five adjectives, the category's clichés (coffee: beans, cups, steam) and your assumptions. Ask at most one question, and only when its answer would change the design; otherwise state the assumptions and go on.
2. **Ideas, in your notes.** Write about eight one-line concepts. For each: its mark type (letterform or monogram, essential silhouette with a cut, negative-space wink, graphic continuum), the detail of the brief it pulls, its wink, and whether it is drawable (six or fewer named shapes and cuts, or an image to trace). Drop clichés unless the idea gives them a fresh form. Pick three that pull three different details as three different mark types, and keep two runners-up: three treatments of one subject are one idea, not three. Before drawing, compare the three: no subject (a mountain, a bean, a cup) appears in more than one, and a category cliché in at most one; swap in a runner-up where they repeat.
3. **Draw.** Read `references/drawing.md` and `examples/exemplars.md`. For each concept write its construction card (or node table), then the SVG: `viewBox="0 0 256 256"`, one ink (`#111`) on a transparent ground, fills only, no text, strokes or masks. Write all three files before looking at any. `references/patterns.md` has Janoff's precedents when you want one.
4. **Look (branches A and B).** One call each for all three: `node <skill-dir>/scripts/render-png.ts a.svg b.svg c.svg --out renders` and `node <skill-dir>/scripts/scale-report.ts a.svg b.svg c.svg`, then read `renders/sheet.png` once. Ask: does each silhouette read at 16 px, do the details survive at 48 px, is the wink visible at 256 px, does any piece float or touch another at a single point? Fix and look again at most once, rendering all three again in one call so the sheet matches the files you show.
5. **Checkpoint, then stop.** Show the three. Branch A: copy `assets/checkpoint.html`, put the brand in its `<title>`, fill only its marked block (one `<article>` per concept, each SVG pasted as is) and show the page. Branch B: the sheet. Branch C: the SVG files. Then write:

   ```markdown
   ### A · <name>: <mark type>   ← recommended
   **Idea:** <one sentence> · **Wink:** <what makes the viewer smile> · **Risk:** <one honest risk>
   ### B · <name>: <mark type>
   ### C · <name>: <mark type>
   **My pick:** <why, in one or two sentences>.
   **Also considered:** <two runners-up, one line each>.
   **Next:** choose one, or tell me what you like in each. Then I build its preview: color, one ink, every size and in context.
   ```

   Build nothing else until they choose: the preview only makes sense for the chosen concept. Skip the pause only when they explicitly said not to check in.
6. **After the pick.** Choose one or two colors tied to the USP (no gradients or shadows). Merge the master into one path and apply the optical corrections of `references/drawing.md` once. Show the preview: the same template with `data-mode="preview"` (branch A), or a local copy of it plus the sheet (B, C). Close with one self-critique pass from `references/critique.md`, changing nothing.

## Red flags: fix before showing
- A literal illustration (a cup for a coffee shop), or a concept that needs a paragraph or has no wink.
- Three concepts that share a silhouette or a subject.
- An organic subject drawn freehand with no image to trace: use the route in `references/drawing.md`.
- Color doing the silhouette's work: the one-ink version must read.
- Trendy type or effects (gradients, shadows, a fashionable typeface).
- Anything that resembles an existing logo, Apple's bitten apple included.
- A sheet rendered from an earlier build than the file you show.

## Examples
- `examples/exemplars.md`: three small marks with their construction cards and SVG code (read at step 3).
- `examples/cat.md`: a critique and refresh with numbers (read in Critique or Refresh mode).
- `examples/sketch-to-concepts.md`: three concepts pulling three different details from one sketch.

## Honesty and limits
- This is an unofficial reading of a book, not endorsed by Rob Janoff; never present the work as his.
- You cannot clear a trademark: recommend a professional search before the client adopts a mark.
- Any typeface needs a license that allows logo use; name the fonts you assumed and outline the lettering.
- Say which checks ran, and never claim one that did not: `render-png.ts` draws fills only and lists what it skipped, and `scale-report.ts` does not measure thin parts inside one contour.

# rob-janoff-design

[![Tests](https://github.com/carrapido/rob-janoff-design/actions/workflows/test.yml/badge.svg)](https://github.com/carrapido/rob-janoff-design/actions/workflows/test.yml)

An [Agent Skill](https://agentskills.io/specification) that makes an AI agent design logos, icons and monograms with Rob Janoff's methodology from *Taking a Bite out of the Apple*:

1. Do your homework: business, audience, USP.
2. Abstract the shape: silhouette, cross-section, scale relation.
3. Add "a wink and a smile".
4. Draw three one-ink SVG concepts as vectorized silhouettes, traced from the subject's real contour, and wait for the client's pick; then test the chosen one in color, solid monochrome, at 256, 48 and 16 px and in context.
5. Close with a self-critique that says where the logo or the brand identity could be renewed.

## Install

Paste this prompt into your agent (Claude Code, Codex, Gemini CLI, GitHub Copilot, Cursor or any agent that supports [Agent Skills](https://agentskills.io)):

```text
Install the rob-janoff-design skill from https://github.com/carrapido/rob-janoff-design, refer to the repo's AGENTS.md for instructions.
```

<details>
<summary>Install with a CLI instead</summary>

| Agent | Command |
|---|---|
| Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode and 70+ more | `npx skills add carrapido/rob-janoff-design` |
| Claude Code (plugin) | `/plugin marketplace add carrapido/rob-janoff-design`, then `/plugin install rob-janoff-design@rob-janoff-design` |
| Gemini CLI | `gemini skills install https://github.com/carrapido/rob-janoff-design.git --path skills/rob-janoff-design` |

### Manual install

Copy `skills/rob-janoff-design/` into your agent's skills directory:

| Agent | Personal | Project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |
| Gemini CLI | `~/.gemini/skills/` | `.gemini/skills/` |
| GitHub Copilot | `~/.copilot/skills/` | `.github/skills/` |
| Cursor | `~/.cursor/skills/` | `.agents/skills/` |

</details>

## What changes

<table>
<tr>
<td width="50%" valign="top">

## Before

<img src="./skills/rob-janoff-design/examples/cat/before.svg" alt="Cat logo before the skill: round head, dark face with light eyes and a thin gap around the hair" width="100%">

> A personal brand logo for a developer and video editor: a geometric cat that mixes Neco-Arc with the Superintendent from Halo 3: ODST, before running the skill.

</td>

<td width="50%" valign="top">

## After

<img src="./skills/rob-janoff-design/examples/cat/after.svg" alt="Cat logo after the skill: light face with dark eyes, hair falling behind the head as a hood and a fang shaped like a 7" width="100%">

> The same logo after the skill's critique and refresh:
>
> 1. The face turns light, so the fringe is the edge between two tones instead of a thin gap that vanishes below 48 px.
> 2. The hair falls behind the head as a hood.
> 3. The fang becomes a 7, a wink to Bungie.
> 4. The gap around the hair widens to 16.53 units, so it still shows at 48 px.

</td>
</tr>
</table>

## From a sketch to three concepts

A second example, starting from a hand-drawn sketch ([@marsanwishito](https://www.tiktok.com/@marsanwishito)): a melancholic girl with a side fringe over one eye and a red heart on her chest, tied by a red thread to a poster. The brief was a T-shirt logo: vectorize her head and hair, imagine how the hair falls behind her head, then design. Each concept pulls a different detail out of the drawing.

<table>
<tr>
<td width="33%" valign="top">
<img src="./skills/rob-janoff-design/examples/sketch-to-concepts/1-reference.svg" alt="The sketch traced in vectors with the pencil's varying width; the heart badge and the thread are red" width="100%">
<br><strong>Reference</strong><br>
The sketch traced in vectors, keeping the pencil's width.
</td>
<td colspan="2" valign="top">
<strong>Three details, three concepts</strong>

1. **The fringe over one eye** becomes the cut of concept A.
2. **The heart on her chest** becomes the hair of concept B.
3. **The red thread** becomes the single line of concept C.

All three start from the same one-ink head: the hair is the mass and the face is the hole.
</td>
</tr>
<tr>
<td width="33%" valign="top">
<img src="./skills/rob-janoff-design/examples/sketch-to-concepts/2-concept-a.svg" alt="Concept A: a solid head built from circular arcs, the fringe cut straight across the face leaving one eye" width="100%">
<br><strong>A · Silhouette and cut</strong><br>
The fringe becomes a straight cut that leaves one eye. At 16 px the head and the cut still read.
</td>
<td width="33%" valign="top">
<img src="./skills/rob-janoff-design/examples/sketch-to-concepts/3-concept-b.svg" alt="Concept B: red hair shaped like an upside-down heart, with the face as the hole inside it" width="100%">
<br><strong>B · Negative-space wink</strong><br>
The heart on her chest becomes her hair: an upside-down heart with the face as its hole. Turn it 180° and the heart appears.
</td>
<td width="33%" valign="top">
<img src="./skills/rob-janoff-design/examples/sketch-to-concepts/4-concept-c.svg" alt="Concept C: one black line draws the hair and face and turns into a red thread ending in a heart" width="100%">
<br><strong>C · Graphic continuum</strong><br>
One line runs from the hair to the chin and turns into the red thread, ending in her heart. At 16 px the line breaks up, so an icon needs a simpler cut.
</td>
</tr>
</table>

## Usage

Ask your agent in plain words. The skill picks one of three modes:

| Mode | Example request | What you get |
| --- | --- | --- |
| Design | *"Design the logo for a specialty coffee shop in Oaxaca"* | Three one-ink concepts, then the full preview of the one you pick and a self-critique of where to renew it |
| Critique | *"Critique our logo: logo.svg"* | A verdict with evidence (renders, on-screen sizes) against Janoff's golden rules, nothing redrawn |
| Refresh | *"Refresh our logo, people already know it: logo.svg"* | Rebuild, refine and rethink-one-element options beside the original, like the cat above |

## How it works

- **A budget, not a loop.** About 20 tool calls to the concept checkpoint, at most two render-and-fix rounds per concept, each one call for all three. Checks advise; they never block. Reaching the checkpoint is the stop.
- **It previews with what your agent has.** The skill picks a branch by capability, never by product name:

  | Your agent has | You see | The agent looks by |
  | --- | --- | --- |
  | A tool that shows an HTML page (an artifact or page preview) | `assets/checkpoint.html`, filled with the three concepts | One batched render when Node and the scripts are there too |
  | A shell and Node 24 | One combined sheet of the three concepts | `render-png.ts` and `scale-report.ts`, once for all three |
  | Neither | The SVG files | Arithmetic from the construction card, and it says "not visually checked" |

  It never searches for or asks you for a missing file or script.
- **It draws what it can check.** Letters, geometric subjects and briefs without an image start from a construction card (a few named shapes with numbers, overlapped, holes cut with `evenodd`). An organic subject is traced from the image you give it, or reduced to a frontal, symmetric view. `examples/exemplars.md` lists three marks built this way.

## Evals

`evals/` holds one case per mode (design, critique and refresh), one that takes a design through to its closing self-critique, one where the scripts are missing and there is no shell, and visual cases that judge the logo itself, for [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals.md). Each case runs with and without the skill within the budget (30 turns and 600 seconds for a design), and graders score it: that the checkpoint was shown by whichever branch the agent had, that it stayed inside the render budget and never stalled on a missing file, and an LLM judge for the message it ends with. The agent writes SVGs and runs Node, so the operator grants those tools (run `design-no-scripts` without `Bash`):

```bash
claude plugin eval . --allow-tools Write Edit Bash "Bash(node *)" "Bash(mkdir *)"
```

Every run is a full agent session billed to your account; add `--runs 1` and `--max-cost-usd <usd>` to keep a check cheap. Results go to `evals/results/`, which git ignores.

## Repository layout

```
.
├── .claude-plugin/
│   ├── marketplace.json        # Claude Code plugin marketplace
│   └── plugin.json             # Plugin manifest
├── .github/workflows/test.yml   # CI: npm test and the type check on Linux, macOS and Windows
├── AGENTS.md                   # Install steps the agent follows
├── evals/                      # claude plugin eval cases: each mode, the self-critique, the visual judges
├── tests/                      # Tests for the skill's scripts: npm test
└── skills/
    └── rob-janoff-design/
        ├── SKILL.md            # Workflow the agent follows: budget, preflight, modes, design steps
        ├── references/         # Loaded on demand, each says when
        │   ├── method.md       # Janoff's principles and golden rules, with the book's quotations
        │   ├── patterns.md     # Janoff's case studies, for precedents
        │   ├── drawing.md      # Route by subject, construction card, checks by arithmetic
        │   ├── drawing-advanced.md # Node table, optical corrections, traps, script limits
        │   └── critique.md     # Critique, refresh and self-critique templates
        ├── assets/
        │   └── checkpoint.html # Page template the agent fills: three concepts, or the preview
        ├── examples/           # Worked examples, also the README images
        │   ├── exemplars.md    # Index of three small marks, one file each with its card and SVG
        │   ├── exemplar-*.md   # Tinta (letterform), Puente (negative space), Gato Negro (silhouette and cut)
        │   ├── cat.md          # Critique and refresh of the cat, with the commands' numbers
        │   ├── sketch-to-concepts.md     # Three different concepts from one sketch
        │   ├── bakery-concepts.md        # Miga bakery: brief to three concepts with construction cards
        │   ├── lighthouse-refresh.md     # Farol uptime tool: critique and refresh (WARN → PASS)
        │   └── audio-studio.md           # Compás audio studio: ruler-and-compass arcs and evenodd fix
        └── scripts/            # Node 24, no dependencies, optional
            ├── scale-report.ts # On-screen size of every detail and the anchor count; several files at once
            └── render-png.ts   # PNGs at 256, 48 and 16 px and one combined sheet for several files
```

## Disclaimer

Unofficial project, not affiliated with or endorsed by Rob Janoff. The references are original summaries of the book with short quotations; no text or files from the book are included.

## License

[MIT](LICENSE)

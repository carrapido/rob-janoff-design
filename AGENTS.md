# Agent guide

This file tells agents how to install [rob-janoff-design](https://github.com/carrapido/rob-janoff-design). The skill itself lives in `skills/rob-janoff-design/SKILL.md`.

Only run the commands needed for the task the user approved. Do not read secrets, unrelated files or home-directory configuration beyond the skills directory below.

## Install

1. Pick the personal skills directory of the agent you are:

   | Agent | Skills directory |
   | --- | --- |
   | Claude Code | `~/.claude/skills/` |
   | Codex | `~/.agents/skills/` |
   | Gemini CLI | `~/.gemini/skills/` |
   | GitHub Copilot | `~/.copilot/skills/` |
   | Cursor | `~/.cursor/skills/` |
   | Any other agent | The skills directory your own documentation defines. |

2. Clone the repository into a temporary directory:
   `git clone --depth 1 https://github.com/carrapido/rob-janoff-design.git <temp-dir>`
3. If `<skills-directory>/rob-janoff-design/` already exists, ask the user before replacing it.
4. Copy `<temp-dir>/skills/rob-janoff-design/` into `<skills-directory>/`.
5. Check that `<skills-directory>/rob-janoff-design/SKILL.md` exists, then delete `<temp-dir>`.
6. Tell the user the final path and whether they must restart you to load the skill.

## Update

Repeat the install steps. Step 3 replaces the old copy once the user confirms.

## Uninstall

Delete `<skills-directory>/rob-janoff-design/`.

## Repository map

| Location | Purpose |
| --- | --- |
| `skills/rob-janoff-design/SKILL.md` | The skill: workflow the agent follows. |
| `skills/rob-janoff-design/references/` | Janoff's method, his case studies, how to draw the mark so it can be checked, and the critique templates, loaded on demand. |
| `skills/rob-janoff-design/assets/` | `checkpoint.html`, the page the agent fills to show the concepts or the preview. |
| `skills/rob-janoff-design/examples/` | Three exemplar marks with their construction cards, the cat's critique and refresh, three concepts from a sketch; also the README images. |
| `skills/rob-janoff-design/scripts/` | Optional Node 24 commands, several files per call: `scale-report.ts` gives the on-screen size of every detail and the anchor count; `render-png.ts` renders PNGs at 256, 48 and 16 px and one combined sheet. Both exit 0 unless `--strict`. |
| `tests/` | Tests for the scripts. |
| `evals/` | `claude plugin eval` cases: one per mode (design, critique, refresh), the closing self-critique, a run with no scripts and no shell, and visual cases that judge the logo. |
| `.claude-plugin/marketplace.json` | Claude Code plugin marketplace. |
| `.github/workflows/test.yml` | CI: `npm test` and `npm run typecheck` on Linux, macOS and Windows for every push. |

## Verification

After changing the repository, run `claude plugin validate .`, `npm test` and `npm run typecheck`, and report the results.

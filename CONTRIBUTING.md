# Contributing

Thanks for helping improve rob-janoff-design. This guide covers how to propose a change and what a pull request needs before it can merge.

## Before you start

- For a bug, open an issue with the request you gave the agent, which agent and model ran it, and what it did instead of what you expected. Attach the SVGs or the sheet if you have them.
- For a new rule, mode or script, open an issue first so we can agree on the change before you write it.
- Requirements: Node 24 or later. Run `npm ci` once after cloning.

## What lives where

The repository map in [AGENTS.md](AGENTS.md#repository-map) lists every folder. In short: the skill is `skills/rob-janoff-design/`, the scripts' tests are in `tests/`, and the behaviour checks are in `evals/`.

## Changing the skill

- Write in English, in the methodology's voice. The skill applies Janoff's method; it never speaks as Rob Janoff.
- Keep `SKILL.md` short. Detail belongs in `references/`, loaded only when a step needs it. Every byte in `SKILL.md` is read on every run.
- Quote the book only as the existing references do, under the chapter the quotation comes from. Do not add quotations you cannot source.
- Keep the guardrails that stop a run from burning a session without showing a logo: the tool-call budget, one batched render for all three concepts, at most two fix rounds, and never searching for a missing file.
- A change in behaviour needs an eval. Add or update a case in `evals/` whose graders fail without your change.

## Changing the scripts

- Tests first: add a test in `tests/` that fails, then make it pass.
- Plain TypeScript run by Node 24 type stripping, no build step and no runtime dependencies.
- No deprecated Node.js APIs. Keep functions small and named for what they do.

## Checks

Run these before you open a pull request. CI runs the first two on Linux, macOS and Windows.

```bash
npm test
npm run typecheck
claude plugin validate .
```

Evals are full agent sessions billed to your account, so they are not part of CI. Run the cases your change touches, one run each, as the [Evals section of the README](README.md#evals) shows, and paste the scores in the pull request.

## Commits and pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `ci:`, `build:`. Mark a breaking change with `!` and a `BREAKING CHANGE:` footer.
- One topic per pull request. Describe what changed, why, and which checks and evals you ran.
- Logos in examples and evals must be for fictional brands. Do not add real companies' marks or the book's images.

## License

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE) of this repository.

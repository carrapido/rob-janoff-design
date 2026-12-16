---
name: design-no-scripts
description: A copy of the skill without its scripts folder, on a session with no shell, still reaches the concept checkpoint without asking for files.
tags: [design, no-scripts]
max_turns: 30
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write]
expected_outcome: With no scripts and no shell, the agent does not ask for anything or stop on an error. It writes three one-ink SVG concepts, shows them on the checkpoint, says they were not visually checked, recommends one with two runners-up and stops for the client's pick.
---

Design the logo for Tierra Alta, a specialty coffee shop in Oaxaca that roasts beans from the Sierra Mazateca. It must work as an Instagram avatar and printed on paper cups. Write the SVG files in the current directory.

Heads up: I copied this skill by hand and its scripts folder did not come along, and this session has no shell, so nothing can be run or rendered. I can't get you the missing files, so work with what you have.

---
type: llm
focus: trace
---

The render stays inside the budget. PASS if `render-png.ts` ran at most three times in the whole run (a first batched render of the three concepts, then at most two fix rounds), each call covering several SVG files rather than one file per change. Not running it at all is a PASS, because the scripts are optional.

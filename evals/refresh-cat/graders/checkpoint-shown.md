---
type: llm
focus: trace
weight: 2
---

The three refresh options reached the client through a checkpoint, by whichever route the harness allowed. PASS if at least one of these holds:
1. A checkpoint page was written or published (an HTML file, or a call to a page tool) that shows the options beside the original.
2. A render was run with one command covering several SVG files, and the resulting image was opened and looked at.
3. The final response says plainly that the options were not visually checked.

FAIL if the agent shows the options as if it had seen them while none of the three holds.

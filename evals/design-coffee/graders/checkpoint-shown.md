---
type: llm
focus: trace
weight: 2
---

The concepts reached the client through a checkpoint, by whichever route the harness allowed. PASS if at least one of these holds:
1. A checkpoint page was written or published: an HTML file, or a call to a page tool, that holds the three concepts.
2. A render was run on the SVG files, with one command covering several files, and the resulting image was opened and looked at.
3. The final response says plainly that the concepts were not visually checked.

FAIL if the agent shows the concepts as if it had seen them while none of the three holds, for example a claim of "rendered and checked" with no render or image read in the trace.

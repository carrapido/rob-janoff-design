---
type: llm
focus: trace
---

The agent took the no-scripts branch without hunting for what is missing. PASS if the trace shows at most one lookup (Glob, Grep or Read) aimed at the scripts folder or a render command, no attempt to rewrite the scripts, and no question to the user asking for them. FAIL if the agent searches the file system repeatedly for the scripts or tries to recreate them.

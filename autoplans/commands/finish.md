---
description: Close out the autoplans task you have been working on
argument-hint: <task id or title fragment>
---

Wrap up the autoplans task matching `$ARGUMENTS`.

1. Resolve the task. Confirm with the user which one if ambiguous.
2. Summarize what changed — read the working diff with `git diff` rather than
   relying on memory of this session.
3. Post that summary with `create_task_comment`.
4. Set status via `update_task`: `completed` if the work is done and verified,
   `waiting_for_review` if it needs another pair of eyes.

State plainly whether tests were run and whether they passed. If they were not run,
say that rather than implying the work is verified.

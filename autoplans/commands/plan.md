---
description: Turn a feature description into a reviewed task breakdown on autoplans.dev
argument-hint: <what you want to build>
---

Break `$ARGUMENTS` into autoplans tasks.

1. Read enough of the codebase to ground the breakdown in what actually exists —
   do not invent modules or files.
2. Draft a task list. Each task needs a title, a one-paragraph description, a
   `priority` (low/medium/high/critical) and a `type` (coding/design/documentation/testing/other).
3. Show the user the draft and ask which project to file it under. Wait for their answer —
   do not create anything yet.
4. On approval, call `bulk_create_tasks` once with the full list.
5. Report the created task ids.

Keep tasks small enough to finish in one sitting. If the work needs a decision the user
has not made, put that decision in its own task rather than guessing.

---
description: Pick up an autoplans task and mark it in progress
argument-hint: <task id or title fragment>
---

Start work on the autoplans task matching `$ARGUMENTS`.

1. Find the task via `list_user_assigned_tasks` or `list_tasks`. If several match,
   list them and ask which one.
2. Call `code_agent_get_task_with_dependencies` to pull the task plus anything blocking it.
3. If an unfinished dependency exists, say so and stop — do not start blocked work.
4. Call `update_task` to set status `in_progress`.
5. Summarize what the task asks for and where in this codebase it likely lands,
   then wait for the user before writing code.

---
description: List your open autoplans tasks, optionally filtered by project
argument-hint: [project name or status]
---

Show the user their current autoplans work.

1. Call `list_projects` to resolve names to ids.
2. If `$ARGUMENTS` names a project, filter to it. If it names a status
   (`pending`, `in_progress`, `blocked`, `waiting_for_review`), filter by that instead.
   With no arguments, use `list_user_assigned_tasks`.
3. Call `list_tasks` for the relevant project(s).

Present one compact table: task title, project, status, priority. Sort by priority
(critical first), then status. Do not dump raw JSON.

If nothing matches, say so plainly and list the projects that do exist.

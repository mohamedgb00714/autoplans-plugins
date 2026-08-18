---
name: autoplans
description: How to work with autoplans.dev projects, tasks, business plans, and branding from Claude Code. Use when the user mentions autoplans, asks about their project tasks or backlog, wants work filed as tasks, or asks to update task status.
---

# Working with autoplans.dev

autoplans.dev tracks projects, tasks, business plans, and branding. This plugin reaches
it over MCP; tools appear as `autoplans` server tools.

## Identify before you act

Every write tool takes an id, not a name. Resolve names first with `list_projects` or
`list_tasks`. If a name matches more than one record, ask the user which — do not pick
the first match.

## Task model

- `status`: `pending`, `in_progress`, `blocked`, `completed`, `failed`, `waiting_for_review`
- `priority`: `low`, `medium`, `high`, `critical`
- `type`: `coding`, `design`, `documentation`, `testing`, `other`

Use `waiting_for_review` rather than `completed` when work is written but unverified.
Reserve `completed` for work you have actually confirmed.

## Choosing tools

| Intent | Tool |
| --- | --- |
| What am I working on | `list_user_assigned_tasks` |
| Task plus its blockers | `code_agent_get_task_with_dependencies` |
| File many tasks at once | `bulk_create_tasks` (one call, not a loop) |
| Move several tasks | `bulk_update_tasks` |
| Progress note on a task | `create_task_comment` |
| Product/market context | `get_business_plan` |
| Names, colors, voice | `get_branding` |

## Rules

- **Batch.** `bulk_create_tasks` and `bulk_update_tasks` exist so you do not loop
  single-item calls. Looping is slow and partially fails.
- **Confirm before bulk writes.** Show the user the list before creating or updating
  more than a couple of records.
- **Do not invent ids.** If a lookup fails, report the failure; a fabricated id
  silently writes to the wrong record or errors out.
- **Read before summarizing status.** Base "what's left" on a fresh `list_tasks`,
  not on earlier turns in the conversation.

## Auth

The API key comes from plugin configuration (`/plugin config autoplans`). A 401 or 403
means the key is missing or invalid — tell the user to regenerate it at
autoplans.dev → Settings → API Keys rather than retrying.

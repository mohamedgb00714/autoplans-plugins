# Autoplans.dev for Claude Code

Brings autoplans.dev projects and tasks into Claude Code over MCP.

## Install

```bash
/plugin marketplace add mohamedgb00714/autoplans.dev
/plugin install autoplans@autoplans
```

Then set your API key (stored in secure storage, not in the repo):

```bash
/plugin config autoplans
```

## Commands

| Command | Does |
| --- | --- |
| `/autoplans:tasks` | List your open tasks, filtered by project or status |
| `/autoplans:plan` | Break a feature into tasks, confirm, then file them |
| `/autoplans:start` | Pick up a task, check blockers, mark in progress |
| `/autoplans:finish` | Summarize the diff, comment, and close the task |

## Also included

- **`autoplans-planner` agent** — decomposes work into a grounded task list; read-only.
- **`autoplans` skill** — teaches Claude the task model and which of the 28 MCP tools to reach for.

## Configuration

| Key | Default |
| --- | --- |
| `api_token` | *(required, sensitive)* |
| `api_endpoint` | `https://autoplans.dev/api/v1/mcp` |

# Autoplans.dev plugins for AI coding agents

Project and task management from [autoplans.dev](https://autoplans.dev), inside the
agent you already use. Plan a feature into tasks, pick one up, and close it out
without switching to a browser.

## Claude Code

```
/plugin marketplace add mohamedgb00714/autoplans-plugins
/plugin install autoplans@autoplans
/plugin config autoplans
```

The last step stores your API key in secure storage — it is never written to the repo.

### Commands

| Command | What it does |
| --- | --- |
| `/autoplans:tasks` | List your open tasks, filtered by project or status |
| `/autoplans:plan` | Break a feature into tasks, confirm, then file them |
| `/autoplans:start` | Pick up a task, check blockers, mark it in progress |
| `/autoplans:finish` | Summarize the diff, comment, and close the task |

### Also included

- **`autoplans-planner` agent** — decomposes work into a grounded task list. Read-only;
  it never writes to autoplans without your confirmation.
- **`autoplans` skill** — teaches the task model and which of the 28 MCP tools to use.

## Other editors

| Editor | Status |
| --- | --- |
| Obsidian | [obsidian-autoplans](https://github.com/mohamedgb00714/obsidian-autoplans) |
| VS Code | Marketplace — `AutoPlansDev.autoplans-vscode` |
| OpenCode | [`opencode-autoplans`](./opencode) |

## Configuration

| Key | Default |
| --- | --- |
| `api_token` | *(required, sensitive)* |
| `api_endpoint` | `https://autoplans.dev/api/v1/mcp` |

Create a key at autoplans.dev → Settings → API Keys. API access is part of the paid
plans.

## License

MIT.

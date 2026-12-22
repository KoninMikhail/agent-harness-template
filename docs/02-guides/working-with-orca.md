# Working with Orca

Orca is a multi-agent environment around workspaces (worktrees), terminals, agents, and tasks.
This repository's rules keep all agent work visible there and forbid hidden background work.

## Is this an Orca session?

You are in an Orca session when any of `ORCA_PANE_KEY`, `ORCA_TERMINAL_HANDLE`, `ORCA_WORKTREE_ID`,
`ORCA_AGENT_SESSION_ID`, or `ORCA_CLI_COMMAND` is set and the CLI responds.

Resolve the CLI:

- use `$ORCA_CLI_COMMAND` when set;
- otherwise use `orca` inside an Orca terminal/chat;
- on Linux outside Orca use `orca-ide`. Never run bare `orca` outside an Orca terminal on Linux — it
  starts the GNOME screen reader.

Before Orca operations, load the `orca-cli` skill; before delegation or coordination, load the
`orchestration` skill. They contain the version-matched commands and recovery rules.

## What is visible where

| Orca object | Where the user sees it |
| --- | --- |
| Worktree / workspace | Sidebar: `--comment`, `--workspace-status`, `--unread` |
| Terminal / agent | Tab or pane: terminal handle or `orca_session_id` |
| Worker / task / run | Orca Tasks/Workers rows: `dispatchId`, `--task-title`, `--display-name` |
| Internal Cursor subagents, background shells | **Not visible in Orca UI** — forbidden or restricted |

## No invisible background work

Forbidden in Orca sessions:

- Cursor Task/subagent with `run_in_background: true`;
- Shell with `is_background: true`;
- shell backgrounding via `&`, `nohup`, `disown`, `setsid`, `tmux`, `screen`, `> /dev/null &`;
- launching other agents directly from shell (`cursor-agent`, `codex`, `claude`, ...);
- custom subagents configured with `background: true` / `is_background: true`;
- ending a turn while unreported background work continues.

Use instead:

- **Parallel, long, or writing work** — visible Orca workers:

  ```bash
  orca orchestration worker-start --environment local --spec "<self-contained brief>" --worktree current --agent cursor --task-title "<title>" --display-name "<title>" --keep-open --json
  ```

  Report each worker's title, `dispatchId`, agent, workspace/path, and how to inspect it
  (`orca orchestration worker-read --dispatch <id>`). Start up to about 4 at once, then end your
  turn and let Orca wake you. Do not poll or write watch scripts.

- **Servers, watchers, long-running processes** — visible Orca terminals:

  ```bash
  orca terminal create --worktree active --title "<TITLE>" --command "<command>" --json
  ```

  Report the terminal handle and title. Read with `orca terminal read --terminal <handle> --json`;
  close processes you no longer need with `orca terminal close --terminal <handle> --json`.

- **Short commands, tests, reading** — foreground with visible output.

- **Full handoff with nothing expected back**:

  ```bash
  orca worktree create --name <name> --no-parent --agent cursor --prompt "<brief>" --json
  ```

## Cursor internal subagents

Cursor Task subagents are not shown as Orca agents or terminals. They are allowed only as
foreground read-only research that finishes inside the same turn and is summarized in the final
answer. Anything that edits files, runs side-effecting commands, or outlives one step goes to an
Orca worker. If a background subagent is already running, surface it: wait for or stop it and
report the result.

## Keep the workspace legible

```bash
# at the start and at milestones
orca worktree set --worktree active --comment "<short status>" --workspace-status in-progress --json

# ready for review
orca worktree set --worktree active --comment "<what changed and what to check>" --workspace-status in-review --unread --json
```

Mark `completed` only when the user confirms. Keep chat reports short: plan first, then a line per
started worker/terminal with its id/handle, then a final summary with evidence and open items.

## Coordination and messaging

- Send a task or question to a worker with
  `orca orchestration send --to dispatch:<id> --subject '...' --body '...' --json`; never type into
  another agent's terminal.
- Chat agents: `orca agent list --json`, `orca agent read <orca_session_id> --json`,
  `orca agent send <orca_session_id> "<text>" --json`.
- Do not call `orca open` or `orca terminal switch` unless the user asked (or Orca is not running,
  per the skill). Do not poll workers; Orca wakes the coordinator.

## If Orca is not available

Say so explicitly. Do not imitate Orca state or invent worker ids. Do local work with plain
foreground tools and report everything that still runs.

## Related rules and skills

- `.cursor/rules/orca.mdc`
- Orca skills `orca-cli` and `orchestration`
- [`.agents/skills/parallel-composer/SKILL.md`](../../.agents/skills/parallel-composer/SKILL.md)

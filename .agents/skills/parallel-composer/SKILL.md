---
name: parallel-composer
description: >-
  Runs independent subtasks in parallel with visible Orca workers when Orca is available, or with
  foreground subagents that finish inside the same turn otherwise. Use when the user asks to
  parallelize, fan out, or speed up a multi-part task. Never leaves hidden background work.
disable-model-invocation: true
---

# Parallel Composer

Parallelize only what is truly independent, and keep every piece of work visible to the user.

## Visibility rule (read first)

- Nothing may keep working after your turn ends unless it is visible in Orca and announced.
- **In an Orca session**, start Orca workers (`orca orchestration worker-start ...`) so every
  subtask appears in Orca's UI and task list. Report each worker's title, dispatch id, workspace,
  and how to inspect it; then end your turn and let Orca wake you. Do not poll.
- **Without Orca**, use only foreground Task/subagent calls that finish inside the same turn, or
  ask the user. Never set `run_in_background: true` or `is_background: true`, and never use shell
  `&`, `nohup`, `setsid`, or `tmux`.
- Full Orca obligations: `.cursor/rules/orca.mdc` and
  [`docs/02-guides/working-with-orca.md`](../../../docs/02-guides/working-with-orca.md).

## Workflow

```
Progress:
- [ ] 1. Decompose into subtasks
- [ ] 2. Build the dependency graph (waves)
- [ ] 3. Launch a wave
- [ ] 4. Collect the wave's results
- [ ] 5. Repeat for the next wave until dependencies are closed
- [ ] 6. Final assembly and check
```

### 1. Decomposition

Break the task into the smallest self-contained units of work. Each unit must finish without
looking at intermediate results of other units in the same wave. If the task is essentially
linear, do it sequentially and do not spawn agents.

### 2. Dependency graph → waves

- A **wave** is a set of subtasks with no dependencies between them → they run in parallel.
- A subtask goes into the next wave only if it depends on a result from the previous one.
- Minimize waves; maximize the width of each.

### 3. Launching a wave

Give each subtask a self-contained brief: context, exact paths/write zone, what to do,
constraints, graphify instruction when code exploration is involved, and what to return. Tell
agents not to commit.

**In Orca** — load the `orchestration` skill and start up to about 4 workers at once from one
shell command, for example:

```bash
orca orchestration worker-start --environment local --spec "<brief>" --worktree current --agent cursor --task-title "<title>" --display-name "<title>" --keep-open --json
```

- Parallel **writers** must not edit the same files or the same workspace at once: give each
  writer a disjoint file zone, or give it its own workspace via `--worktree new-child --name <name>`
  (see the orchestration skill for placement rules).
- Parallel **read-only** research may share the current workspace.
- Report the started workers to the user in one list, then end your turn. Orca will wake you when
  workers report back or ask a question.

**Without Orca** — launch foreground subagents in one message, wait for all results in the same
turn, then continue. No background agents.

### 4. Non-overlapping write zones

Give each parallel writer a **non-overlapping set of files/directories**. Edit shared files
(configs, indexes, aggregation points) yourself after collecting results.

### 5. Collecting results and the next wave

Read every result, check it against the brief, and run the checks that apply. Start the next wave
only after its prerequisites are ready.

### 6. Final assembly

Do the steps that need global coordination yourself (merging, editing shared entry points,
running `scripts/verify.sh`), then verify and report.

## Prompt template for a subagent / worker

```text
Context: <what the project/task is, the minimum needed>
Files in your zone: <exact paths, only those>
Do: <the concrete result>
Constraints: <style, rules, what NOT to touch>; run `graphify query "<question>"` before
             Read/Grep/Glob when the graph exists; do not commit
Return: <a short report: what changed, problems, what is left>
```

## Anti-patterns

- Hidden background agents or shells; any work not announced to the user.
- Launching agents one at a time when they are independent (parallelism is lost).
- Giving two parallel writers the same file or workspace.
- Parallelizing steps that have a real data dependency.
- Hard-coding a model slug in this skill.
- Letting subagents commit: each prompt says "do not commit"; you commit after the final check.

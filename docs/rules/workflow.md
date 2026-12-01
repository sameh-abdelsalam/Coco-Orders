# Workflow: sessions, accounts, lanes, git

## 1. Start of a session

1. `NOW.md`: existing lane -> go to its worktree, read the last lines of its task's Progress log,
   continue from "Next". Do not redo finished steps.
2. New task: add a lane in `NOW.md` (every field), then:
   `git fetch origin && git worktree add D:/coco-orders-wt/<id> -b task/<id>-<slug> origin/main`
3. Read only the files the task file lists.

## 2. During and at the end of a session

- After every finished step: one Progress log line, update lane "Done" and "Next".
- Every 30 minutes and before stopping: commit `wip(<id>): <what>` and push the task branch.
- "Next" must let a different model on a different account continue alone: file, function, expected result.
- Blocked: write "Blocked: needs <x> from <who>" in the lane and stop; never work around it.
- Never leave uncommitted changes in a worktree.

## 3. Ownership

- A lane owns the paths listed in it; nobody else edits them while it is open.
- The manager checks for overlap before writing a task. Shared foundations are owned by one lane at a time.
- A lane untouched for 24 hours may be taken over by the manager, noted in the lane.

## 4. Pull requests

- One task, one pull request into `main`, title `<id>: <title>`.
- Description: what changed, check result lines, STATE/MAP updated yes/no, anything not done.
- The manager reviews every line; money, orders, store isolation and sign-in are read twice
  (behavior, then the tests that prove it). Only the manager merges, after the owner's yes.
- After merge: delete the task file and lane, one line in `STATE.md` "Done", remove the worktree and
  branch. A finished roadmap piece is tagged `piece-<#>` so the owner can return to it.

## 5. Commits

- Small, one purpose, English: `<id>: <what changed>`.
- Public repo: before every commit read the diff for secrets, addresses, keys, real data. None may enter.
- `main` is never rewritten and never pushed to directly (blocked by `.githooks/pre-push`).

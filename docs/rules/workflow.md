# Workflow: sessions, accounts, lanes, git

## 1. Start of every session

1. Open `NOW.md`. Find your lane, or the task you were given.
2. Existing lane: go to its worktree, read its task file's Progress log, continue from "Next".
   Do not redo finished steps, do not re-read the whole project.
3. New task: copy the lane block in `NOW.md`, fill every field, then create the worktree:
   `git worktree add D:/coco-orders-wt/<id> -b task/<id>-<slug> main`
4. Read only the files listed under "Read first" in the task file, plus `MAP.md`.

## 2. During and at the end of a session

- After every finished step: one line in the task's Progress log, update lane "Done" and "Next".
- Every 30 minutes and before stopping: commit on the task branch with message `wip(<id>): <what>`.
- "Next" must be exact enough that a different model on a different account can continue alone:
  name the file, the function and the expected result.
- Blocked: write it in the lane ("Blocked: needs <x> from <who>") and stop; do not work around it.
- Never leave uncommitted changes in a worktree at the end of a session.

## 3. Ownership

- A lane owns the paths listed in it. Nobody else edits them while the lane is open.
- The manager checks before writing a task that its owned paths do not overlap any open lane.
- Shared foundations (`engine/internal/platform`, `contracts/`, `migrations/`) are owned by one lane at
  a time; tasks that need a change there wait or get it done by that lane first.
- A lane untouched for 24 hours may be taken over by the manager with a note in the lane.

## 4. Review and merge (local git, no remote)

- One task, one branch. When done, the executor writes a "Ready for review" block at the end of the
  task file: what changed, the check result lines, STATE/MAP updated yes/no, anything not done; and
  lists the branch under "Waiting for review" in `NOW.md`.
- The manager reviews with `git diff main...task/<id>-<slug>` and merges with
  `git merge --no-ff task/<id>-<slug>`. A finished roadmap piece is tagged `piece-<#>`.
- The manager reviews every line. Protected areas (money, ledger, order engine, tenant isolation,
  auth) are read twice: once for behavior, once for tests that prove it.
- Only the manager merges, after the owner's yes. Then: delete the task file and the lane, add one
  line to `STATE.md` "Done", remove the worktree and the branch.

## 5. Commits

- Small, one purpose each. Message: `<id>: <what changed>` in English.
- Never commit secrets, `.env` files, keys, generated build output or large media.
- Never rewrite `main`. Never push to `main` directly.

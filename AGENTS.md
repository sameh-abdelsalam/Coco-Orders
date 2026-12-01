# Coco Orders: rules for every model

Binds every model and session (Claude Code, OpenCode, others). `CLAUDE.md` points here. Kept short on
purpose: it loads every session. Details live in `docs/rules/` and are read only when a task needs them.

## Start of session (cheap: read only this)

1. `NOW.md` (shown automatically in Claude Code). Find your lane; continue from its "Next".
2. Your task file in `tasks/`. It lists everything you need to read; read nothing else.
   No task file means no work. Never review or explore the whole project.

## Roles

- Owner: decides what is built, when, and approves every design. Speak to him in simple Egyptian Arabic.
- Manager (Claude): writes tasks, reviews every pull request line by line, keeps STATE/DECISIONS/MAP true.
- Executors: one task at a time, only inside its owned paths. Never merge, never push to `main`,
  never change a decision, never touch another lane's files.

## Lanes and sessions (details: `docs/rules/workflow.md`)

- One task = one file in `tasks/` = one lane in `NOW.md` = one branch `task/<id>-<slug>` = one
  worktree `D:/coco-orders-wt/<id>` = one pull request. Owned paths never overlap between lanes.
- After every step and before a session ends: one line in the task's Progress log, update the lane's
  "Done" and exact "Next", commit and push the task branch. Chats are not memory; files are.
- When merged: delete the task file and lane, one line in `STATE.md` "Done". Old notes and dead code
  are deleted; git history is the archive.

## Nothing before its time

- Nothing is designed, documented or built before the owner reaches that piece and approves it.
  No placeholder files, no "planned" sections, no guessing ahead.
- `DECISIONS.md` holds only what the owner agreed. `STATE.md` holds only what exists.

## Clean as you go (owner, 2026-12-01: there will never be a cleanup task)

- Every pull request leaves the project fully clean: code in the right place and split right, docs and
  MAP/STATE current, nothing dead, nothing duplicated, nothing half-done. Mess is not "fixed later".
- The manager rejects a pull request that would ever need a later pass to reorganize, re-document,
  re-split or tidy. Fix it in the same pull request, before merge.
- Structure is decided in the piece's design before code, so it never needs reshuffling afterwards.

## Quality (details: `docs/rules/code-quality.md`, `docs/rules/testing.md`)

- Done means: format, lint, typecheck and tests pass, result lines in the PR, STATE/MAP updated.
- Every rule about money, stock, order status, permissions or store isolation has a test that fails
  if the rule breaks. Bugs: failing test first.
- One job per file (split past about 300 lines); no duplicated logic; no TODO in merged code.
- Show only failures and the final result line of any check, never long logs.

## Git and secrets

- Repo `sameh-abdelsalam/Coco-Orders` is PUBLIC until the owner makes it private: nothing private
  is ever committed (keys, `.env`, server address, merchant data, credentials). Check every diff.
- Never push to `main`; only pull requests, merged by the manager after the owner's yes.
- Server access lives in `.access/` (ignored by git, local only). Never print the address or key.
  Reading the server is free; any change on it needs the owner's yes.

## Language and copy

- Code and model-facing docs in English; `docs/OWNER_GUIDE_AR.md` is the owner's Arabic summary.
- UI copy: simple formal Modern Standard Arabic, never first person; never the word فلوس; no emoji
  anywhere; no tatweel; digits always 0-9; currency `ج.م`. Domain from `BASE_DOMAIN`, never hard-coded.
- Fully independent project: nothing is copied from `D:/koko` or any other project; the old koko is a
  reference for which features exist only.

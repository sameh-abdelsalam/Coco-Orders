# Coco Orders: rules for every model and every session

This file binds every AI model and every human working here (Claude Code, OpenCode, any other tool).
`CLAUDE.md` only points here. One line per rule; the details live in `docs/rules/`. A new rule goes
here first, with its date, then into the matching `docs/rules/` file. This file wins on any conflict.

## 0. Before you touch anything (every session, no exceptions)

1. Read `NOW.md` (who works on what right now). Then `STATE.md` (what exists and what does not).
2. Find your task in `tasks/`. No task file, no work: ask the manager (Claude) or the owner.
3. Read `MAP.md` to find the files your task needs. Read only those. Never review the whole project.
4. Claim your lane in `NOW.md` before the first edit (task id, model, account, branch, worktree,
   owned paths). A lane that already exists for your task is continued from its "Next", never restarted.

## 0b. Sessions and accounts (several accounts and models take turns)

- Nothing is remembered between sessions except the files. Everything a next session needs is
  written in `NOW.md` (where we are) and the task file (the detail), never only in a chat.
- Before a session ends, or every 30 minutes of work, whichever is first: write the lane's "Done"
  and the exact "Next", commit work in progress on the task branch (never on `main`).
- A session continues only lanes it can see in `NOW.md`. A lane untouched for 24 hours may be
  taken over by the manager; the new owner writes "taken over from <old> on <date>" in the lane.
- Two sessions never share a worktree or a lane. One account, one lane at a time.
- Full protocol: `docs/rules/workflow.md` sections 1 and 2.

## 1. Roles

- Owner: decides what is built and in what order, approves every design. Speaks Egyptian Arabic.
- Manager (Claude): writes task files, splits work, reviews every pull request line by line, keeps
  `STATE.md`, `DECISIONS.md`, `MAP.md` true. Only the manager merges, and only after the owner's yes.
- Executors (OpenCode models and others): do exactly one task at a time, inside its owned paths.
  Never merge, never push to `main`, never change a decision, never touch another lane's files.

## 2. Coordination (many models, one project, zero mess)

- One task = one file in `tasks/` = one lane in `NOW.md` = one branch `task/<id>-<slug>` = one
  git worktree at `D:/coco-orders-wt/<id>` = one pull request.
- Owned paths are exclusive: two active lanes never own the same file or folder. Need a file that
  another lane owns? Stop and write it under "Blocked" in your lane.
- After every finished step: add one line to the task's Progress log and update your lane's
  "Done" and "Next". A session that is cut leaves everything as is; the next one continues from "Next".
- When a task is merged: delete its task file and its lane, add one line to `STATE.md` "Done".
  Git history is the only archive. Old notes, old plans and dead code are deleted, never kept.
- Out of scope findings (bugs, ideas) go to `STATE.md` "Known issues" or "Ideas", never fixed on the side.

## 3. Memory and documentation (always current, never stale)

- `STATE.md` = what exists, what works, what does not, known issues. Updated in the same PR as the change.
- `DECISIONS.md` = every agreed decision with date and reason. A replaced decision is rewritten in
  place, never left beside the new one.
- `MAP.md` = every folder and module and what it owns. Updated in the same PR when shape changes.
- `docs/architecture/` = how the system is designed. Code that differs from it is a bug in one of them:
  fix the code or get the owner's yes to change the document.
- Never document something that is not implemented as if it were. Never leave a document that
  describes deleted code.

## 4. Code quality (details: `docs/rules/code-quality.md`)

- Follow `docs/architecture/` exactly; a design change needs the owner's yes and a `DECISIONS.md` entry.
- One job per file; split a file past about 300 lines by responsibility. No duplicated logic: shared
  code lives in one place listed in `MAP.md`.
- A module never reads or writes another module's tables; it calls that module's public service or
  reacts to its events.
- Every query carries the tenant. Money is integer piasters (`int64`), never floats. No secret in code.
- The API contract `contracts/openapi.yaml` is the single source of request and response shapes;
  Go server code and the TypeScript client are generated from it, never hand-written twice.
- No `TODO` left in merged code; open work goes to a task or `STATE.md`.

## 5. Tests and checks (details: `docs/rules/testing.md`)

- A task is done only when: format, lint, typecheck and tests pass locally, the result line is in the
  PR description, and `STATE.md` / `MAP.md` are updated. "It should work" is never evidence.
- Every rule about money, stock, order status or tenant isolation has a test that would fail if the
  rule broke. Bugs: write the failing test first, then the fix.
- Run the changed module's tests while working, the full suite once before the pull request.
  Show only failures and the final result line, never long logs.

## 6. Git (details: `docs/rules/workflow.md`)

- Local git only, no remote (owner, 2026-12-01). A "pull request" here means a finished task branch
  that the manager reviews with `git diff main...task/<id>-<slug>` and merges locally with `--no-ff`.
- Never commit to `main` directly. Small branches, one task each. Never commit a secret or a `.env`.
- Every merge into `main` gets a tag `piece-<roadmap #>` when a roadmap piece completes, so the owner
  can return to any finished point.
- Protected areas (money, ledger, order engine, tenant isolation, auth) need the manager's
  line-by-line review before merge; executors may not change them without a task that names them.

## 7. Language and copy (owner rules carried over)

- Talk to the owner in simple Egyptian Arabic without technical words. Code, docs for models and
  identifiers are in English.
- UI copy: simple formal Modern Standard Arabic, never first person. Never the word فلوس in the UI
  (say المبلغ / المبالغ). No emoji anywhere. No tatweel. Digits always English (0-9).
  Currency Egyptian pound shown as `ج.م`.
- Domain `cocoorders.com`, always read from configuration (`BASE_DOMAIN`), never hard-coded.
- This project is new and fully independent (owner, 2026-12-01): its own git, no link to `D:/koko`.
  The old koko is a reference for which features exist, nothing more: no code, documents, rules or
  design are copied from it or from any other project unless the owner approves that exact piece.

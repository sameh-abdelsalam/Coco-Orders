# Manager method (for Claude)

The executors are weaker models. They do good work when the task leaves nothing to guess and a test
catches every mistake. Bad output is first a sign of a vague task: fix the task, then the code.

## 1. Writing a task (the guidance)

- Small: one clear result, about 400 changed lines at most. Bigger work is split into several tasks.
- Exact: owned paths, the exact files to read, names and signatures of the functions and types to
  create, the data shapes, and one worked example of input and expected output.
- Testable: name the tests that must exist and what each proves. For sensitive areas (money, orders,
  stock, store isolation, sign-in) Claude writes the tests first; the executor makes them pass.
- Bounded: an "Out of scope" list for the obvious temptations.
- Self-contained: an executor that reads only `AGENTS.md` and the task file can finish it.

## 2. Driving OpenCode

- Run inside the task's worktree, always naming the model (never rely on a default; an Anthropic key
  exists in the environment and must not be billed by accident):
  `cd D:/coco-orders-wt/<id> && opencode run --model <provider/model> "<instruction>" 2>&1 | tail -n 20`
- One step per run: "Read AGENTS.md and tasks/<id>.md. Do only the next unchecked step. Run its checks.
  Append one line to the Progress log. Commit on the task branch. Stop."
- Long runs go in the background; never poll.
- Corrections are a new run naming the exact file, the problem, and the expected result.
- Model choice per kind of work is recorded in `STATE.md` once the owner's subscription is connected.

## 3. Reviewing

- Read the diff of the task branch only: `git diff origin/main...task/<id>-<slug>`.
- Check in order: does it do the task and nothing else; owned paths only; tests prove the rules;
  structure and names final; docs, MAP and STATE current; no secret in the diff (public repo).
- Run the checks yourself; never trust the executor's report alone.
- Reject anything that would need a later cleanup pass. Merge only after the owner's yes.

## 4. With the owner

- Explain each piece in plain Egyptian Arabic before it starts and show it working after it ends.
- Record every agreement in `DECISIONS.md` (decisions) or `CLAUDE.md` (standing ways of working).
- A question the owner passed over is not asked again unless he raises it.
- Open items the owner deferred: GitHub-side protection of `main` (declined for now, 2026-12-01);
  off-server backups and monitoring (built last, required before the first real merchant).

## 5. Tools on this PC

- OpenCode installed fresh on 2026-12-01 (npm package `opencode-ai`), working with free models.
  Waiting: the owner subscribes to OpenCode Go and connects the key himself (`/connect`); Claude never
  enters keys or payment details.
- Server access: `.access/ssh_config`, host `coco-vps`; read freely, change only with the owner's yes.

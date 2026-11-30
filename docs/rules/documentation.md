# Documentation

## Which file holds what

| File | Holds | Who updates | When |
|---|---|---|---|
| `NOW.md` | Active lanes, waiting items, branches waiting for review | Each lane's model; manager for the rest | After every step |
| `tasks/<id>.md` | One task's goal, limits, progress log | Manager writes, executor appends log | After every step |
| `STATE.md` | What exists, works, is missing; known issues; done list | The PR that changes it | Same PR |
| `DECISIONS.md` | Agreed decisions | Manager, after the owner's yes | When agreed |
| `MAP.md` | Folders, modules, shared code | The PR that changes the shape | Same PR |
| `ROADMAP.md` | Build order and piece status | Manager | When a piece starts or ends |
| `docs/architecture/` | Design | Manager, after the owner's yes | Before code that changes it |

## Rules

- Current truth only. Replace, do not append: an outdated sentence is deleted, not marked "old".
- Never describe something unbuilt as built. Planned things are marked "(planned)".
- No duplicated information: say it in one file, point to it from the others.
- English for model-facing documents; `docs/OWNER_GUIDE_AR.md` is the owner's plain Arabic summary.
- No emoji, no long logs, no chat transcripts in documents.

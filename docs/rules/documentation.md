# Documentation

| File | Holds | Updated |
|---|---|---|
| `NOW.md` | Active lanes, waiting items, open pull requests | By each lane after every step |
| `tasks/<id>.md` | One task: goal, owned paths, what to read, criteria, progress log | Manager writes; executor appends log |
| `STATE.md` | What exists and works, known issues, done list | In the same PR as the change |
| `DECISIONS.md` | What the owner agreed, with date and reason | When agreed |
| `MAP.md` | Every existing folder and what it owns | In the same PR when the shape changes |
| `ROADMAP.md` | Pieces the owner approved, in order | When a piece is approved, starts or ends |
| `docs/design/<piece>.md` | Design of one piece, written when the owner reaches and approves it | Before its code |

Rules:
- Current truth only: replace, never append "old" notes. Delete what is outdated.
- Nothing ahead of time: no file or section for a piece the owner has not reached.
- Say each thing in one file; point to it from others.
- Keep files short: every session pays for what it reads.
- No emoji, no long logs, no chat transcripts.

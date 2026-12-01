# MAP: where everything is

Only what exists. Updated in the same pull request when the shape changes.

| Path | Holds |
|---|---|
| `AGENTS.md` | Rules for every model (loaded every session) |
| `CLAUDE.md` | Points to AGENTS.md |
| `NOW.md` | Live board: lanes, waiting items, open pull requests |
| `STATE.md` | What exists, known issues, done list |
| `DECISIONS.md` | What the owner agreed |
| `ROADMAP.md` | Approved pieces in order |
| `tasks/` | One file per open task (`_TEMPLATE.md` to copy) |
| `docs/rules/` | Workflow, code quality, testing, documentation details |
| `apps/dashboard/` | Merchant dashboard (React + TypeScript + Vite): shell, pages |
| `apps/dashboard/src/ui/` | Shared building blocks: Button, IconButton, SearchField |
| `apps/dashboard/src/shell/` | Top bar, sidebar, page frame |
| `apps/dashboard/src/pages/<page>/` | One folder per page (`orders/`) |
| `apps/dashboard/src/app/pages.tsx` | The one list of dashboard pages (sidebar and top bar read it) |
| `apps/dashboard/src/styles/fonts/` | Font files (Vodafone), declared in `src/styles/fonts.css` |
| `apps/dashboard/src/styles/tokens.css` | The only place colors, font and sizes are written |
| `docs/design/` | One approved design per piece |
| `docs/rules/manager.md` | How Claude writes tasks, drives models, reviews |
| `docs/OWNER_GUIDE_AR.md` | Plain Arabic summary for the owner |
| `.githooks/pre-push` | Blocks direct pushes to `main` |
| `.access/` | Server access, local only, never in git |

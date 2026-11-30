# MAP: where everything is

Every folder and what it owns. Updated in the same pull request when the shape changes.
Entries marked (planned) do not exist yet; remove the mark when the folder is created.

## Root

| Path | Holds |
|---|---|
| `AGENTS.md` | Binding rules for every model |
| `CLAUDE.md` | Points to AGENTS.md |
| `NOW.md` | Live board: active lanes, waiting items, branches waiting for review |
| `STATE.md` | Project memory: what exists, works, is missing, known issues |
| `DECISIONS.md` | Every agreed decision with date and reason |
| `ROADMAP.md` | Build order, piece by piece |
| `tasks/` | One file per open task; deleted when merged |
| `docs/architecture/` | System design (read the file for the area you touch) |
| `docs/rules/` | Details of workflow, code quality, testing, documentation |
| `docs/OWNER_GUIDE_AR.md` | Plain Arabic explanation for the owner |

## Architecture documents

| File | Area |
|---|---|
| `docs/architecture/01_overview.md` | Goal, layers, final stack, server budget |
| `docs/architecture/02_engine.md` | Central engine, canonical order, adapters, events, order lifecycle |
| `docs/architecture/03_modules.md` | Modules, what each owns, boundaries |
| `docs/architecture/04_data.md` | PostgreSQL, Redis, ClickHouse, files, money, ids, record numbers |
| `docs/architecture/05_realtime_notifications.md` | Live updates and the notification center |
| `docs/architecture/06_security_tenancy.md` | Tenant isolation, auth, staff, roles, approvals, audit |
| `docs/architecture/07_reliability.md` | Idempotency, transactional jobs, retries, ledger, stock reservations |
| `docs/architecture/08_integrations.md` | Public API, webhooks, plugins, shipping, payment, WhatsApp, ads |
| `docs/architecture/09_scaling_operations.md` | Scaling ladder, environments, deploy, monitoring, backups |
| `docs/architecture/10_features.md` | Full feature list with the owning module |

## Code (planned; layout fixed by `docs/architecture/03_modules.md`)

| Path | Holds |
|---|---|
| `engine/` (planned) | Go engine: `cmd/api`, `cmd/worker`, `internal/platform`, `internal/modules/<name>` |
| `engine/migrations/` (planned) | Database migrations, one direction, numbered |
| `contracts/openapi.yaml` (planned) | The API contract; source of generated Go and TypeScript types |
| `apps/dashboard/` (planned) | React dashboard for merchants and staff |
| `apps/admin/` (planned) | Coco Orders platform admin (owner's own panel) |
| `apps/landing/` (planned) | Next.js marketing pages |
| `apps/kokopay-android/` (planned) | Kotlin app that reads wallet transfer notifications |
| `deploy/` (planned) | Docker Compose, Caddy, server setup |
| `tools/` (planned) | Project scripts (quiet test runner, generators) |

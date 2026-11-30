# Code quality

## Everywhere

- Follow `docs/architecture/`. If the code needs to differ, stop and ask; never drift silently.
- One job per file; split past about 300 lines by responsibility. Names say what a thing does.
- No duplicated logic. Before writing a helper, search `MAP.md` and the shared folders.
- No dead code, no commented-out code, no `TODO` in merged code.
- Errors are never swallowed: handled, or returned with context.
- Configuration only from environment variables read in one place; no hard-coded addresses or domains.

## Go engine

- Layout per module: `internal/modules/<name>/` with `service.go` (public API of the module),
  `store.go` (its own SQL), `handlers.go` (HTTP from generated contract types), `events.go`,
  `jobs.go`, and tests next to each file.
- A module imports another module only through that module's public service interface.
- SQL is written by hand and compiled to typed Go with sqlc; no ORM. Every query takes the tenant.
- `gofmt`, `go vet` and `golangci-lint` must pass with zero findings.
- Money: `int64` piasters in one shared money type; never `float`.
- Time: stored in UTC, shown in Africa/Cairo.
- Logs: structured (`log/slog`) with request id, tenant id and record number; never log secrets,
  passwords, tokens or full card or wallet numbers.

## TypeScript dashboards

- `strict` mode, no `any`, no `@ts-ignore`. ESLint with zero warnings.
- API calls only through the client generated from `contracts/openapi.yaml`.
- Server data through TanStack Query; local UI state small and local.
- Shared components in one folder listed in `MAP.md`; never copy a component to style it differently.
- Arabic right-to-left from the first component. Digits English. No emoji.

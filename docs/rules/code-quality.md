# Code quality

## Everywhere

- Follow the approved design of the piece. If the code needs to differ, stop and ask; never drift silently.
- One job per file; split past about 300 lines by responsibility. Names say what a thing does.
- No duplicated logic: shared code lives in one place listed in `MAP.md`; search there first.
- No dead code, no commented-out code, no `TODO` in merged code.
- Errors are never swallowed: handled, or returned with context.
- Configuration only from environment variables, read in one place; no hard-coded addresses or domains.
- Never log secrets, passwords, tokens or full wallet or card numbers.

## Go engine

- `gofmt`, `go vet` and the linter pass with zero findings.
- A module never touches another module's tables; it calls that module's public functions or reacts
  to its events.
- Every query carries the store. Money is integer piasters, never floats. Time stored in UTC.

## TypeScript dashboards

- `strict`, no `any`, no `@ts-ignore`, linter with zero warnings.
- API calls only through the generated client; never hand-written request shapes.
- Shared components in one folder; never copy a component to change its look.
- Arabic right-to-left from the first component. Digits 0-9. No emoji.

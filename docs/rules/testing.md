# Testing and checks

## What must be tested

- Every rule about money, the ledger, stock, order status, permissions or tenant isolation: a test that
  fails if the rule breaks.
- Every adapter (shipping, payment, WhatsApp, ads): tests against recorded responses, including errors
  and timeouts.
- Every API endpoint: one success test and the main refusal tests (no key, wrong tenant, bad input,
  duplicate request).
- Bugs: the failing test comes first, then the fix.

## How tests run

- Go: table tests; database tests run against a real PostgreSQL in Docker, never mocks of the database.
- Tenant isolation: a shared test helper creates two stores and proves store A cannot see store B.
- Dashboards: Vitest for logic, Playwright for the main flows once screens exist.
- Load tests (k6) before launch and after big changes.

## How results are reported

- Every check runs through the quiet runner (`tools/test-quiet.sh`, created in task 1.1): it prints only
  failures and one `DONE exit=<code>` line.
- While working: the changed module's tests. Before a pull request: the full suite once.
- The PR description carries the final result lines. Never paste long logs.

## Definition of done

Format, lint, typecheck and tests all pass; acceptance criteria all checked; STATE.md and MAP.md
updated; the Progress log has the last line.

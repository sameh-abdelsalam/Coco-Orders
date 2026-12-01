# Testing and checks

## What must be tested

- Every rule about money, stock, order status, permissions or store isolation: a test that fails if
  the rule breaks.
- Every outside-service adapter: tests against recorded responses, including errors and timeouts.
- Every API endpoint: one success test and the main refusals (no key, other store, bad input, duplicate).
- Bugs: the failing test comes first, then the fix.

## How

- Database tests run against a real PostgreSQL in Docker, never a mocked database.
- Store isolation: a shared helper creates two stores and proves neither can see the other.
- While working: the changed module's tests. Before a pull request: the full suite once.
- Every check prints only failures and one final result line (quiet runner, built with the first code task).

## Definition of done

Format, lint, typecheck and tests pass; acceptance criteria all checked; STATE.md and MAP.md updated;
result lines in the PR; last Progress log line written.

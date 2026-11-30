# ROADMAP: build order, piece by piece

Proposed order, waiting for the owner's approval. Each piece is explained to the owner before it
starts and shown working before the next one. A piece is split into task files by the manager.
Status: not started | in progress | done.

## Phase 1: foundation

| # | Piece | Exit condition | Status |
|---|---|---|---|
| 1.1 | Project skeleton: engine, dashboard, contract, local Docker, quiet test runner, CI checks | Empty engine and dashboard run locally; all checks pass | not started |
| 1.2 | Merchants, stores, tenant isolation (database-level) | A query without a store is refused by the database itself (test) | not started |
| 1.3 | Sign-up, sign-in, email code, two-step sign-in, sessions | Merchant signs up and in; disabled user is cut off at once | not started |
| 1.4 | Staff, roles, permissions, approvals, audit log | A role without a permission is refused by the engine (test) | not started |
| 1.5 | Order intake: API keys, signed requests, canonical order, idempotency, record numbers | Same order sent twice is saved once (test) | not started |
| 1.6 | Order lifecycle engine: statuses and allowed next steps | No forbidden status change is possible (test) | not started |

## Phase 2: operations

Products and variants, stock and reservations, customers and rating, shipping adapters (first: Bosta),
labels and invoice printing, returns, exchange, partial delivery, damaged goods, live updates,
notification center, platform admin panel.

## Phase 3: money

Ledger, payments, cash on delivery, courier collections and settlements, Coco Pay matching,
WhatsApp confirmation and merchant WhatsApp balance, subscriptions, coupons, taxes, e-invoice.

## Phase 4: growth

Ad tracking and server-side conversions, profit per order, abandoned carts, plugins (Shopify,
WooCommerce, Zid, Salla), SDKs, file import, merchant mobile app, landing pages, load tests.

## Before launch (no real merchant before these)

Off-server encrypted backups with a tested restore, monitoring and alerts, staging environment.

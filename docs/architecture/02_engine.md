# 02 Engine

## Principles

1. The source does not matter: a store, the dashboard, a file or manual entry all enter through the
   same intake and become the same canonical order.
2. Canonical order: after intake no module asks where an order came from.
3. One adapter per outside service: a courier or wallet change touches only its adapter.
4. Events, not direct calls, for side effects: `order.confirmed` is published; stock, WhatsApp,
   notifications and ads each react on their own. A new feature is a new listener.
5. Isolation before everything: every record belongs to one store (`06_security_tenancy.md`).

## Canonical order (shape fixed in the contract)

Store, source (channel + external id), customer (name, phones, address, governorate, city),
lines (product variant, quantity, unit price, discount, tax), shipping fee, totals in piasters,
payment method, notes, tags, idempotency key, record number (`OR-<n>`).

## Order lifecycle (initial proposal; final list agreed in roadmap piece 1.6)

`new` -> `pending_confirmation` -> `confirmed` -> `preparing` -> `ready_to_ship` -> `shipped`
-> `out_for_delivery` -> `delivered` | `delivery_failed` -> `returning` -> `returned`.
`cancelled` is reachable only from the early statuses. Partial delivery, exchange and damaged
goods are handled by the returns module and recorded against the order.

Rules:
- Every status change goes through the order engine's one function; it checks the allowed next
  steps, writes the change, the audit entry and the event in one transaction.
- Screens show only the allowed next steps, which the engine returns.
- Courier statuses are mapped to order statuses by the adapter; a courier status never breaks the
  order's own lifecycle.
- Amounts and payment status come only from the ledger (`07_reliability.md`).

## Request path for intake

Check key and signature -> check idempotency key -> validate -> map to canonical order -> one
transaction: save order, record number, audit, event, jobs -> answer in milliseconds.
Everything slow (WhatsApp, courier, printing, notifications, ads) runs afterwards as jobs.

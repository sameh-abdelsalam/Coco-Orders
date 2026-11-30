# 03 Modules

One program, split inside into modules. Each module owns its tables and rules; no module touches
another module's tables. When one module becomes hot (WhatsApp, ad tracking), it moves to its own
service without a rewrite because the boundary already exists.

## Code layout (planned)

```
engine/
  cmd/api/            HTTP + WebSocket entry
  cmd/worker/         job workers
  internal/platform/  config, db, tenancy, money, ids, events, jobs, cache, realtime, files, logging
  internal/modules/<name>/  service.go store.go handlers.go events.go jobs.go *_test.go
  internal/adapters/<kind>/<provider>/  one folder per outside service
  migrations/
contracts/openapi.yaml
apps/dashboard/  apps/admin/  apps/landing/  apps/kokopay-android/
deploy/  tools/
```

## Modules

| Module | Owns | Key rules |
|---|---|---|
| tenancy | merchants, stores, plans limits | Every other table references a store |
| identity | users, sessions, sign-up, email codes, two-step sign-in | Disabled user is cut off at once |
| staff | roles, permissions, approvals, assignment | Permission checked in the engine, not only hidden in UI |
| audit | audit log | Append only, never edited or deleted |
| orders | canonical orders, lines, lifecycle, split and merge | No hard delete; cancel with status and reason |
| catalog | products, variants, prices, costs | Variant is the stock unit |
| inventory | warehouses, stock levels, reservations, movements | Every movement is a record; balance is explainable |
| customers | customer records, rating, blocklist | Rating computed from recent orders only |
| shipping | shipments, courier adapters, labels, tracking | Courier status never breaks order status |
| returns | rejections, returns, exchanges, partial delivery, damaged goods | Every return linked to its order and stock |
| ledger | accounts, double-entry records | Balances are sums; corrections are reversing entries |
| payments | payment methods, transfers, cash on delivery, Coco Pay matching | Payment status comes from the ledger |
| collections | courier settlements, differences, pending amounts | Daily reconciliation closes with zero unexplained difference |
| whatsapp | confirmation flows, templates, conversations, merchant balance | Merchant pays per message from prepaid balance |
| notifications | notification center, preferences, channels, delivery log | One place decides who is told, when, how |
| promotions | coupons, discounts, abandoned carts | Every applied discount recorded on the order |
| invoicing | invoices, taxes, credit notes, Egyptian e-invoice | Tax per order line so partial returns stay right |
| ads | tracking events, ad platform links, server-side conversions, profit per order | Raw events go to ClickHouse, never to order tables |
| integrations | API keys, outgoing webhooks, plugins, file import | Every webhook signed and logged |
| subscriptions | Coco Orders plans, trials, renewals, grace, read-only mode | Never deletes merchant data |
| support | tickets, priorities, knowledge base | Ticket linked to store and recent orders |
| platform_admin | owner's panel over all merchants | Separate permissions from store staff |
| reports | dashboards and exports | Read replicas / ClickHouse, never heavy queries on live tables |

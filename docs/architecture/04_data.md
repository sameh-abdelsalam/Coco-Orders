# 04 Data

## PostgreSQL: the only truth

- Orders, money, stock, staff, settings, audit. Atomic transactions.
- Every tenant table has `store_id` first in its main indexes; row-level security enforces it.
- Large tables (orders, ledger records, stock movements, audit, webhook deliveries) are partitioned by
  time once they grow; designed for it from the first migration.
- Later: read replicas for reports; sharding by store when one database is not enough.

## Redis: speed and short memory

- Cache of settings, lists and dashboard summaries; rate limits; live-update fan-out (pub/sub).
- Every key starts with the store id. Short expiry for sensitive data, longer for static data.
- Any change invalidates its cache through an event. No money and no single truth lives in Redis.

## ClickHouse: analytics

- Ad tracking events, page and cart events from stores, activity events, report aggregates.
- Fed by jobs from the engine; never queried inside an order request. Memory capped at 2.5 GB.

## Cloudflare R2 + CDN: files

- The dashboard asks the engine for a signed upload link; the browser uploads straight to R2.
- Public images from a CDN domain with on-the-fly resizing (AVIF / WebP). Private files (labels,
  invoices, exports) through short-lived signed links. MinIO for local development only.

## Money

- Integer piasters in a shared money type; EGP only for now; formatting only at the edge.

## Identifiers

- Internal ids: UUID v7 (time ordered, no central counter).
- Record numbers for people: two letters, dash, running number per store, for example `OR-1024`
  (orders), `SH` shipments, `RT` returns, `PY` payments, `CL` collections, `IN` invoices,
  `CU` customers, `PR` products, `TK` tickets. Issued by a per-store counter row, never a global lock.

## Lifetime

Operational, financial and audit records are never deleted. Growth is handled by partitioning and
moving cold partitions to cheaper storage that can be restored, not by deleting.

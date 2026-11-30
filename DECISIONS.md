# DECISIONS: everything agreed, with date and reason

One entry per decision. A changed decision is rewritten in place (new date, new reason); the old
wording is deleted. Changing a decision needs the owner's yes.

## Product

- D-001 (2026-12-01) Build Coco Orders from zero as a new, fully independent project with its own
  local git and no remote; the old platform (`D:/koko`) stays live and untouched until the new one
  replaces it, and serves only as a reference for which features exist. Reason: the owner wants a
  platform he understands piece by piece, with a clean history he can return to.
- D-002 (2026-12-01) The system is a central engine behind an API that works with any store in any
  language; it does not build or depend on any storefront. Reason: one engine, many sources.
- D-003 (2026-12-01) Build piece by piece in the order of `ROADMAP.md`; each piece is explained to the
  owner and approved before the next starts. Reason: understanding and control.

## Stack

- D-010 (2026-12-01) Engine in Go, one program split into modules (modular monolith). Reason: most work
  per server, cheap live connections, strict types, one binary to deploy.
- D-011 (2026-12-01) Dashboards in React + TypeScript + Vite. Reason: owner's preference, fast development.
- D-012 (2026-12-01) PostgreSQL is the only source of truth (orders, money, stock, staff).
- D-013 (2026-12-01) Background jobs in a PostgreSQL-backed queue (River), inserted in the same
  transaction as the data change. Reason: a saved order can never lose its jobs.
- D-014 (2026-12-01) Redis for cache, rate limits and live-update fan-out only; never holds truth or money.
- D-015 (2026-12-01) ClickHouse from day one for ad tracking and activity events, memory capped at
  2.5 GB on the current server. Reason: owner wants analytics scale ready from the start.
- D-016 (2026-12-01) Files and images on Cloudflare R2 + CDN, uploaded directly from the browser with
  signed links. Nothing is stored on the server disk.
- D-017 (2026-12-01) Contract first: `contracts/openapi.yaml` generates Go server types and the
  TypeScript client. Reason: many models, one shape, no drift.
- D-018 (2026-12-01) Docker Compose + Caddy on the owner's current server (6 cores, 11 GB RAM, 96 GB disk).
- D-019 (2026-12-01) Coco Pay is a native Android (Kotlin) app; the merchant mobile app is React Native
  and comes after the web dashboard.
- D-020 (open) Visual system of the dashboards: agree with the owner before the first screen.

## Money and data

- D-030 (2026-12-01) Money is integer piasters (`int64`), Egyptian pound only for now.
- D-031 (2026-12-01) Every money movement is a double-entry ledger record; balances are sums, never
  edited; corrections are reversing entries only.
- D-032 (2026-12-01) Operational, financial and audit data is never deleted; cancelled is a status.
- D-033 (2026-12-01) Every record number is two letters, a dash and a running number per store
  (for example `OR-1024`), issued by the engine.

## Work system

- D-040 (2026-12-01) Claude is the manager and reviewer; other models execute tasks. Only the manager
  merges, after the owner's yes. Reason: many models, one quality bar.
- D-041 (2026-12-01) Off-server backups and monitoring are built last, but no real merchant enters
  before both work and a restore has been tested.

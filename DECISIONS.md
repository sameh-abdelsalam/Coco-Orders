# DECISIONS: only what the owner agreed

One entry per decision, with date and reason. A changed decision is rewritten in place.

## Project

- D-001 (2026-12-01) Coco Orders is built from zero as a fully independent project. The old koko stays
  live and untouched until replaced, and is only a reference for which features exist.
  Reason: the owner wants a platform he understands piece by piece.
- D-002 (2026-12-01) It is a central engine behind an API that works with any store in any language;
  it does not build or depend on storefronts.
- D-003 (2026-12-01) Built one piece at a time; each piece is designed with the owner, approved, built,
  shown working, then the next. Nothing is prepared ahead.
- D-004 (2026-12-01) Repository `sameh-abdelsalam/Coco-Orders`, public until the work is finished,
  then private. Pull requests only; the manager merges after the owner's yes.
- D-005 (2026-12-01) Claude is the manager and reviewer; other models execute tasks.

## Stack (approved 2026-12-01)

- D-010 Engine in Go, one program split into modules. Reason: most work per server, cheap live connections.
- D-011 Dashboards in React + TypeScript + Vite. Reason: owner's preference.
- D-012 PostgreSQL is the only source of truth.
- D-013 Redis for cache, rate limits and live updates; never holds truth or money.
- D-014 ClickHouse from day one for ad tracking and analytics, memory capped on the current server.
- D-015 Files and images on Cloudflare R2 + CDN; nothing on the server disk.
- D-016 Docker + Caddy on the owner's server (6 cores, 11 GB RAM, 96 GB disk).
- D-017 Off-server backups and monitoring are built last, but no real merchant enters before both
  work and a restore is tested.

## Look and feel (approved 2026-12-01)

- D-020 Identity: font IBM Plex Sans Arabic; green palette "Midnight Emerald" (#071D16, #0E3B2E,
  #174D38, #2E7D5B, #5EBE97, #D6F7E8) with a very light page background and a success green that
  differs from the brand. Exact values live only in `apps/dashboard/src/styles/tokens.css`.
  Reason: the owner chose this palette (2026-12-01), replacing the first purple look.
- D-021 Dashboards are built from zero with plain CSS; no UI template or component kit. Outline
  icons only, never emoji. Reason: owner's request.
- D-022 Dashboard layout: fixed white top bar showing the page name, a general search field and a
  notifications bell; white sidebar on the right that
  opens and closes; pages never repeat their name inside. Reason: owner's request.

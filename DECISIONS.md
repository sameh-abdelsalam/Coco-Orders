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

- D-020 Identity (final): font Vodafone (see D-023); light palette #069A51, #FFFFFF, #F3F3F3,
  #0A0A0A; dark palette #0F0F0F, #202020, #5DD62C, #337418, #F8F8F8; a light look and a dark look with a switch in the top bar; clear borders; no flash on
  refresh. Exact values live only in `apps/dashboard/src/styles/tokens.css`.
  Reason: the owner fixed these two palettes as final (2026-12-01).
- D-021 Dashboards are built from zero with plain CSS; no UI template or component kit. Outline
  icons only, never emoji. Reason: owner's request.
- D-022 Dashboard layout: full-height sidebar holding the brand and its own open/close button;
  fixed top bar showing the page name, a general search field and a
  light/dark switch and a notifications bell; sidebar on the right that
  opens and closes; pages never repeat their name inside. Reason: owner's request.
- D-023 (2026-12-01) The dashboard font is Vodafone, regular weight only, taken from the old koko
  (the one exception to "nothing copied from koko") and committed to this public repository.
  Reason: the owner's choice. He was told the font belongs to Vodafone and has no licence file
  here, and decided to publish it because it is already public.
- D-024 (2026-12-01) Every dashboard size is in rem from one base (87.5%, 14px on a normal
  browser), so the whole dashboard keeps the same proportions on any computer. Reason: the owner
  asked for a smaller dashboard that looks the same everywhere, done the professional way.

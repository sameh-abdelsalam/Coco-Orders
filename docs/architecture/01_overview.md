# 01 Overview

## Goal

Coco Orders is one central engine for Egyptian merchants: orders, shipping, returns, payments,
collections, stock, WhatsApp confirmation, ad tracking, staff and notifications. Any store in any
language connects to it through the API. Everything updates live. The only ceiling on growth is
server capacity: scaling means adding or enlarging servers, never rewriting.

## Layers (arrows always point down; results come back as events)

1. Sources: any store, the merchant dashboard, the platform admin, Coco Pay, file import, manual entry.
2. Entry: Cloudflare (DDoS, WAF), Caddy (TLS), per-store rate limits, key and signature checks.
3. Engine (Go, stateless): modules for orders, shipping, returns, payments, WhatsApp, stock,
   customers, ads, staff, notifications, subscriptions, support. Live channel (WebSocket).
4. Background: job queue in PostgreSQL (River) with workers per job type.
5. Integrations: one adapter per outside service (couriers, wallets, WhatsApp, ad platforms).
6. Storage: PostgreSQL (truth), Redis (speed), ClickHouse (analytics), Cloudflare R2 (files).

## Final stack

| Part | Choice |
|---|---|
| Engine | Go (current stable), `net/http`, pgx, sqlc, River, go-redis, slog |
| Contract | OpenAPI 3.1 in `contracts/openapi.yaml`; oapi-codegen (Go), openapi-typescript (TS) |
| Dashboards | React + TypeScript + Vite, TanStack Query, React Router, Tailwind CSS |
| Truth database | PostgreSQL with row-level security |
| Cache, limits, live fan-out | Redis |
| Analytics events | ClickHouse |
| Files and images | Cloudflare R2 + CDN + Image Transformations |
| Edge | Cloudflare in front, Caddy on the server |
| Deploy | Docker Compose on the owner's server |
| Marketing pages | Next.js |
| Coco Pay | Native Android (Kotlin) |
| Merchant mobile app | React Native (after the web dashboard) |

## Current server budget (6 cores, 11 GB RAM, 96 GB disk)

PostgreSQL 3 GB, ClickHouse 2.5 GB (hard cap), Redis 1 GB, engine and workers 1.5 GB, about 3 GB
headroom. First scaling step: move the databases to their own server (`09_scaling_operations.md`).

## Hard prohibitions from day one

Files on the server disk; deleting financial records; editing money without a reversing entry;
a query without the store; sending WhatsApp or calling a courier inside the intake request;
secrets in code; merging without passing checks.

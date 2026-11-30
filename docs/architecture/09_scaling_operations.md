# 09 Scaling and operations

## Why there is no hidden bottleneck

| Usual choke point | Prevented by |
|---|---|
| State on the app server | Engine is stateless; sessions in the database/Redis, files on R2 |
| Files on disk | Forbidden; R2 from day one |
| Heavy work inside a request | Forbidden; jobs |
| Live connections tied to one copy | Redis pub/sub fan-out to every copy |
| One overloaded database | Indexes and time partitions from the start, then replicas, ClickHouse for analytics, sharding by store |
| One huge store hurting others | Rate limits, job fair share, option to move a big store to its own database |
| Global lock or counter | UUID v7 ids, per-store counters |

## Scaling ladder

1. One server: everything in Docker on the current server. Enough for launch and many small stores.
2. Split data: PostgreSQL, Redis and ClickHouse on their own server.
3. Many engine copies and workers behind a load balancer, scaled with load.
4. Hot modules (WhatsApp, ad tracking) become their own services.
5. Stores spread over several databases by store id.

Every step adds or enlarges servers. None is a rewrite.

## Environments and deploy

- Local (Docker Compose), staging (same as production, fake data), production. No tests on real
  merchant data.
- Pipeline: format, lint, typecheck, tests, contract check, dependency security scan, build, deploy to
  staging, smoke test, then production with no downtime and one-step rollback.
- New features behind feature flags, enabled for trial stores first.

## Monitoring and backups (built last; required before the first real merchant)

- Errors (Sentry), metrics (Prometheus) and dashboards (Grafana), tracing (OpenTelemetry), central
  searchable logs by record number, alerts with a ready response for each.
- PostgreSQL continuous backup with point-in-time restore, encrypted daily copies off the server in
  another region, restore tested every quarter, written recovery targets and disaster steps.

# 06 Security, tenancy, staff

## Tenant isolation (four layers)

1. Every tenant table has `store_id`; every query is written with it (sqlc queries take it as a param).
2. The engine sets the current store on the database connection per request; PostgreSQL row-level
   security refuses rows of other stores even if code forgets.
3. Cache keys, job payloads, file paths and live rooms all start with the store id.
4. A shared test proves store A can never read or change store B, for every module.

## Identity

- Individual accounts only. Passwords hashed with Argon2id. Email code on sign-up and reset.
- Two-step sign-in required for owners and managers. Sessions expire and are revoked at once when a
  user is disabled. Suspicious sign-ins raise a notification.
- One merchant account may own several stores.

## Staff, roles, approvals

- A permission is small ("change order price", "approve return"). A role is a set of permissions.
- Ready roles: store owner, manager, confirmation staff, shipping and warehouse staff, accountant,
  customer service, viewer. Merchants may build their own roles.
- Configurable manager approval for: discounts above a limit, cancelling a paid order, approving a
  return, editing a collection, changing payment details. The action runs only after approval;
  who asked, who approved and when is recorded.
- Optional work split: orders assigned to confirmation staff in turn or by rules; each sees their own.
- The platform admin (owner's panel) has its own permissions, separate from any store.

## Audit log

Every meaningful action: who, what, value before and after, when, from which device and address.
Append only, never edited or deleted.

## Keys, signatures, secrets

- API keys per store and per integration, with scopes, rotation and instant revoke; stored hashed,
  shown once.
- Every webhook in and out signed with HMAC, with event id and timestamp; duplicates and old ones refused.
- Rate limits per store and per key; automatic temporary block on abnormal behavior.
- TLS everywhere; sensitive fields encrypted at rest; secrets only in environment or a secrets store.

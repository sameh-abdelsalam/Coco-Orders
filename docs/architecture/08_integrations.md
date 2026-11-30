# 08 Integrations

## How stores connect

| Way | For | How |
|---|---|---|
| REST API | Any developer, any language | Versioned `/v1`, OpenAPI docs, sandbox environment |
| Webhooks | Stores receiving results | Signed events for every status change, retries, delivery log |
| Plugins | Shopify, WooCommerce, Zid, Salla | Connect a store without code |
| SDKs | Most used languages | Signing, retries and idempotency done for the developer |
| File import | Merchants without any connection | CSV / Excel in the canonical order shape |

Rules: an API version never breaks a working connection (new version, announced transition);
every incoming order has an idempotency key; every outside service sits behind an adapter with an
on/off switch and a circuit breaker.

## Adapters (Egyptian market first)

- Shipping: Bosta first, then ShipBlu, Mylerz, J&T, Turbo. Each adapter: create, cancel, label,
  track (webhook or polling), status mapping, settlement import.
- Payments: money goes from the customer straight to the merchant's own wallet or account; Coco Orders
  never holds it. Vodafone Cash, InstaPay and wallets are matched by Coco Pay (reads the merchant's
  transfer notifications on Android) or by manual match with reference and amount.
- WhatsApp: per-merchant account through a provider (Gupshup or Meta Cloud API; chosen in phase 3);
  the merchant pays per message from a prepaid balance.
- Ads: Meta, TikTok, Google, Snapchat. Store events in, and server-side conversions out: delivered
  orders are reported back so ad platforms learn from real buyers, not rejected orders.
- E-invoice: Egyptian Tax Authority system when the merchant enables tax details.
- Email: one transactional email provider for codes and critical notices.

# 10 Features: the full list and who owns each

The checklist the platform is built against. Owner module in brackets. Status lives in `STATE.md`.

## Orders and operations
- Order intake from API, plugins, file import, manual entry [orders, integrations]
- Lifecycle with allowed next steps only; cancel with reason; split and merge [orders]
- Search by record number, phone, name across millions of orders [orders]
- Products, variants (size, color), prices, cost per variant [catalog]
- Warehouses, stock, reservations, low-stock alerts, movement history [inventory]
- Customer records, delivery rating tiers, blocklist [customers]
- Shipments, courier adapters, labels and invoices printing, tracking, public tracking page [shipping]
- Rejection at door, returns, exchanges, partial delivery, damaged goods [returns]
- Excel export of any table [reports]

## Money
- Double-entry ledger, daily reconciliation [ledger]
- Wallet transfers, cash on delivery, Coco Pay automatic matching, manual matching [payments]
- Courier settlements, differences, pending amounts [collections]
- Coupons, discounts, abandoned cart recovery [promotions]
- Taxes per line, invoices, credit notes, Egyptian e-invoice [invoicing]
- Profit per order: product cost + shipping + ads + WhatsApp [ads, reports]

## Customers communication
- WhatsApp confirmation flows by customer rating, templates, conversations, merchant prepaid balance [whatsapp]
- Notification center: dashboard, push, WhatsApp, email; preferences; delivery log [notifications]

## Ads
- Tracking events from stores to ClickHouse [ads]
- Ad platform connections and server-side conversions of delivered orders [ads]
- Campaign cost, revenue and profit reports [ads, reports]

## Team and security
- Sign-up, email code, two-step sign-in, sessions, several stores per merchant [identity, tenancy]
- Roles, permissions, custom roles, approvals, work assignment [staff]
- Audit log of every action [audit]
- API keys, signed webhooks, rate limits [integrations]

## Running Coco Orders itself
- Plans, free trial, yearly payment, renewal, grace, read-only mode, founder offers [subscriptions]
- Support tickets, priorities, knowledge base, satisfaction [support]
- Platform admin panel for all merchants, subscriptions, balances, tickets [platform_admin]

## Apps
- Merchant web dashboard (React) [apps/dashboard]
- Platform admin (React) [apps/admin]
- Marketing pages (Next.js) [apps/landing]
- Coco Pay (Android, Kotlin) [apps/kokopay-android]
- Merchant mobile app (React Native, after the web dashboard)

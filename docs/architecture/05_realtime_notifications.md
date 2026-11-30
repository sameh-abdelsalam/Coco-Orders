# 05 Live updates and notifications

## Live updates

- No refresh button anywhere. A new order, a confirmation, a shipment status, a matched transfer or
  a return appears on every open screen of that store at once.
- Path: the owning module saves the change and its event in one transaction -> the event is published
  -> the realtime hub sends it over Redis pub/sub to every engine copy -> each copy pushes it on
  WebSocket to the store's room only.
- Every event has a unique id; the dashboard ignores duplicates. After a reconnect the dashboard asks
  for the changes since its last event id (delta sync).
- Live is a display layer over saved truth: if it drops for seconds nothing is lost.
- Public customer tracking pages use lighter one-way updates (SSE).

## Notification center

One module receives events from all modules and decides who is told, when and on which channel.

| Kind | Examples | Goes to |
|---|---|---|
| Orders | new, confirmed, cancelled, needs attention | Merchant and assigned staff, in dashboard |
| Payments | transfer matched, short transfer, failed, WhatsApp balance low | Merchant and accountant; WhatsApp when important |
| Collections | settlement arrived, difference, pending amount | Accountant and store manager |
| Shipping | created, out for delivery, delivered, failed | Assigned staff; customer on WhatsApp per store settings |
| Returns | rejected at door, return requested, arrived at warehouse | Returns and warehouse staff |
| WhatsApp | customer replied, confirmation done, needs a human | Assigned confirmation staff |
| System | integration down, key expiring, suspicious sign-in | Merchant and platform admin |

Channels: in dashboard (main, with read and unread history), browser and mobile push for urgent
events, WhatsApp and email for money and critical events only. Each user sets kinds, channels and
quiet hours. Every notification has a delivery state (sent, delivered, read, failed, retried);
repeated events are grouped into one summary.

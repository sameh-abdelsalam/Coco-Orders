# 07 Reliability

Networks drop, services fail, users click twice. The system must stay correct anyway.

## 1. Idempotency

- Every create or payment request from outside carries an idempotency key. The engine stores the key
  with the first result; a repeat returns the same result without running again.
- Inside: every event, job and webhook has a unique id; running it twice has no second effect.

## 2. Transactional jobs (replaces a separate outbox)

- Jobs are rows in PostgreSQL (River) inserted in the same transaction as the data change: either the
  order and its jobs are both saved, or neither is.
- Workers run each job type with its own concurrency and priority: confirmations before reports,
  money notifications before summaries. Fair share per store so one store's campaign cannot delay others.
- Failures retry with growing delays; after the limit they move to a dead state with an alert and a
  manual retry button. Nothing fails silently.

## 3. Outside services

- Every adapter has timeouts and a circuit breaker: a courier that is down is switched off alone and
  its jobs wait, the rest of the system keeps working.
- Outgoing webhooks retry for hours, then alert; full delivery log visible to the merchant with resend.

## 4. Stock reservations

- A confirmed order reserves its quantity with an expiry. Shipping turns the reservation into a real
  deduction. Cancel or expiry releases it automatically. Row locks per variant, never a global lock.
- Every movement (reserve, deduct, release, return, damaged) is a record; the balance is always explained.

## 5. Ledger

- Every money movement (payment, courier collection, fee, commission, refund, WhatsApp charge,
  subscription) is a double-entry record with debit and credit.
- A balance is the sum of records, never a stored number that is edited. Corrections are reversing entries.
- Daily reconciliation must close with zero unexplained difference; a difference raises an alert.

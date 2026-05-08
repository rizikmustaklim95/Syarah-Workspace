# Down Payment Orders

> **What it is**: Track orders where the customer has **paid the deposit (عربون) but hasn't completed the full purchase yet** — money Syarah is holding.

---

## Why This Report Matters

When a customer pays a deposit, Syarah holds that money until either:
- The order completes → deposit is applied to the total price
- The order is cancelled → deposit is refunded

This report tracks all **outstanding deposits** — money that's been collected but the order isn't finalized yet.

---

## Key Information

| Field | Description |
|-------|-------------|
| **Order ID** | The order reference |
| **Customer** | Who paid the deposit |
| **Deposit Amount** | How much was paid |
| **Payment Method** | How the deposit was paid |
| **Deposit Date** | When the deposit was received |
| **Order Status** | Current status (deposit, reservation, collection, etc.) |
| **Days Since Deposit** | How long the money has been held |

---

## Business Value

| Use Case | Value |
|----------|-------|
| **Cash flow tracking** | How much deposit money is Syarah currently holding? |
| **Aging analysis** | Are any deposits "stuck" for too long → may need refunding |
| **Conversion tracking** | What percentage of deposits convert to completed orders? |
| **Refund liability** | If these orders all cancel, how much would Syarah need to refund? |

---

> **Parent**: [← Accounting](../accounting.md)

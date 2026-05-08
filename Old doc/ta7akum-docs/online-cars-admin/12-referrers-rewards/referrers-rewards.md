# Referrers Rewards

> **What it is**: Track and manage **reward payouts to referrers** — customers and partners who referred buyers and earned rewards.

---

## What This Shows

| Field | Description |
|-------|-------------|
| **Referrer Name** | Who made the referral |
| **Referral Code** | Which code was used |
| **Referred Customer** | Who bought the car |
| **Order** | The completed order |
| **Reward Amount** | How much the referrer earned |
| **Reward Status** | Pending / Approved / Paid / Expired |
| **Payment Method** | Bank transfer, wallet, etc. |
| **Date** | When the referral converted |

---

## Workflow

```
Referrer shares code → Friend buys using the code
    │
    ▼
System creates reward entry → Status: Pending
    │
    ▼
After return/cancellation period expires → Status: Approved
    │
    ▼
Finance team processes payment → Status: Paid
```

---

> **Parent**: [← Online Cars Admin](../README.md)

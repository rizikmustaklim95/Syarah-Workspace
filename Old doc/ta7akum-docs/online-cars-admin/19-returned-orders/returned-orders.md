# Returned Orders

> **What it is**: Track **car returns** — orders where the customer returned the car after delivery, including the reason, condition, and refund status.

---

## When Cars Get Returned

Syarah has a **return policy** allowing customers to return cars within a specified period (typically 7-10 days) after delivery. Reasons include:

| Reason | Description |
|--------|-------------|
| **Undisclosed defect** | Car has an issue not mentioned in the listing |
| **Changed mind** | Customer decided they don't want the car |
| **Better deal found** | Customer found a cheaper/better option |
| **Finance fell through** | Bank cancelled the financing after delivery |
| **Not as described** | Car doesn't match listing description |

---

## Return Process

```
Customer requests return
    │
    ▼
Return inspection:
├── Assess car condition (was it damaged by the customer?)
├── Verify mileage added
├── Check for missing items (manual, spare key, etc.)
    │
    ▼
Return approved?
├── YES → Refund processed → Car goes back to inventory
└── NO → Return rejected (damage/mileage/policy violation)
```

---

## Return Tracking

| Field | Description |
|-------|-------------|
| **Order ID** | Original order |
| **Customer** | Who's returning |
| **Return Reason** | Why they're returning |
| **Return Date** | When the return was initiated |
| **Condition Check** | Inspection results vs. delivery condition |
| **Refund Amount** | How much is being refunded |
| **Refund Status** | Processing / Completed / Disputed |
| **Car Status** | What happens to the car (re-list, repair, etc.) |

---

> **Parent**: [← Online Cars Admin](../README.md)

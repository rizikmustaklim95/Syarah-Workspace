# SIMAH Auto-Cancellation

> **What it is**: Configure **automatic order cancellation based on SIMAH credit check results** — when a customer's credit score doesn't meet financing requirements.

---

## What is SIMAH?

SIMAH (سمة) is Saudi Arabia's **credit bureau** — similar to Experian or TransUnion. It provides credit reports showing:
- Outstanding debts
- Payment history
- Default records
- Credit score

---

## How Auto-Cancellation Works

```
Customer applies for car financing
    │
    ▼
System requests SIMAH credit check
    │
    ▼
SIMAH returns credit report
    │
    ├── Score ≥ threshold → Finance application proceeds ✅
    │
    └── Score < threshold → Auto-cancellation triggered ❌
        ├── Order status changes to "Cancelled - SIMAH"
        ├── Customer notified (with options: try cash, try another bank)
        └── Log entry created
```

---

## Configuration

| Setting | Description |
|---------|-------------|
| **Score Threshold** | Minimum SIMAH score required per finance partner |
| **Auto-Cancel Enabled** | Toggle automatic cancellation on/off |
| **Grace Period** | Wait X hours before auto-cancelling (allow manual override) |
| **Alternative Actions** | What to offer the customer instead (cash conversion, etc.) |
| **Notification** | What message the customer receives |

---

> **Parent**: [← Product Configuration](../product-configuration-pages.md)

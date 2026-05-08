# Order Document Configuration

> **What it is**: Configure **which documents are required at each stage of an order** — defining mandatory and optional documents per order type and status.

---

## Configuration Matrix

| Dimension | Options |
|-----------|---------|
| **Order Type** | Cash New, Cash Used, Finance New, Finance Used |
| **Order Stage** | Deposit, Collection, Registration, Delivery |
| **Document** | ID, payment proof, insurance, registration card, etc. |
| **Required** | Mandatory / Optional / Conditional |

---

## How It Works

```
Order reaches a new stage
    │
    ▼
System checks document configuration for this order type + stage
    │
    ├── Required docs uploaded? → Allow progression ✅
    └── Missing required docs? → Block progression ❌ → Prompt agent
```

---

> **Parent**: [← Product Configuration](../product-configuration-pages.md)

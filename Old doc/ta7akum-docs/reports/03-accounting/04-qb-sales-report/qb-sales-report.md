# QB Sales Report

> **What it is**: Sales data **formatted and structured for import into QuickBooks** (QB) — Syarah's accounting software.

---

## What This Is

QuickBooks requires sales data in a specific format to create invoices and recognize revenue. This report transforms Syarah's order data into QB-compatible records.

### Data Included Per Sale

| QB Field | Source |
|----------|--------|
| **Customer Name** | Order buyer name |
| **Invoice Date** | Order completion date |
| **Item/Service** | Car details (make, model, year) |
| **Amount** | Selling price (excl. VAT) |
| **VAT** | 15% VAT amount |
| **Total** | Selling price + VAT |
| **Payment Method** | How customer paid |

---

## Workflow

```
Orders completed in Syarah Dashboard
    │
    ▼
Accounting team runs this report for a date range
    │
    ▼
Report generates QB-formatted data
    │
    ▼
Team exports/copies to QuickBooks
    │
    ▼
Revenue recognized in accounting books
```

---

## Access

> Restricted to the **Accounting Team** role only.

---

> **Parent**: [← Accounting](../accounting.md)

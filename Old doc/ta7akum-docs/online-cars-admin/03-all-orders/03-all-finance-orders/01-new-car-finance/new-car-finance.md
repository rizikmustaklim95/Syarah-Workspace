# New Car Finance Orders

> **What it is**: Finance orders specifically for **brand-new cars** — customers buying a new car using bank financing or leasing.

---

## The Finance Order Lifecycle

```
Customer applies for financing on a new car
    │
    ▼
Status: Lead / Sales Opportunity (فرصة بيع)
    │
    ▼
Finance agent contacts customer
├── Explains finance products
├── Collects required documents
├── Submits to bank(s)
    │
    ▼
Status: Finance Application Submitted
    │
    ├── Bank approves → Status: Approved
    │   ├── Customer signs → Status: Contract Signed
    │   └── Bank transfers payment to Syarah
    │
    └── Bank rejects → Try another bank or convert to cash
    │
    ▼
Status: Car Reservation → Insurance → Registration → Delivery
    │
    ▼
Status: Completed ✅
```

---

## Key Differences from Used Car Finance

| Aspect | New Car Finance | Used Car Finance |
|--------|----------------|-----------------|
| **Banks available** | All partner banks | Fewer banks accept used cars |
| **Down payment** | Typically 10-20% | Typically 30-50% |
| **Interest rates** | Usually lower | Higher (older asset) |
| **Car condition** | No inspection needed | Inspection + NAAA grade required |
| **Insurance** | Standard new car | May require comprehensive |
| **Depreciation** | Higher in year one | Already depreciated |

---

## Agent Assignment

New car finance orders are assigned through the **Finance Auto-Assign Agents (New)** rules — separate from cash and used-car finance agents.

---

> **Parent**: [← All Finance Orders](../all-finance-orders.md)

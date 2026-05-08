# Invoices Approval

> **What it is**: The **accounting approval queue** — invoices and payment requests that need manual review and approval before being processed.

---

## What Gets Approved Here

Invoices from various internal and external sources need accounting sign-off before payment is released:

| Source | Example |
|--------|---------|
| **Dealers** | Car purchase invoices from dealers |
| **VAS Suppliers** | Insurance, shipping, repair service invoices |
| **Moaqib Agents** | Registration and government service fees |
| **Internal** | Team expense requests |

---

## Approval Workflow

```
Invoice submitted / system-generated
    │
    ▼
Appears in Invoices Approval queue
    │
    ▼
Accounting team member reviews
├── Verifies amount matches the service/product
├── Checks supporting documentation
├── Confirms the linked order is valid
    │
    ├── ✅ Approved → Payment processed
    └── ❌ Rejected → Returned with reason
```

---

## Access Control

> Only the **Accounting Team** role can access and approve invoices. This includes the `invoices-approval` and `invoices-approval-dealers` actions.

---

> **Parent**: [← Accounting](../accounting.md)

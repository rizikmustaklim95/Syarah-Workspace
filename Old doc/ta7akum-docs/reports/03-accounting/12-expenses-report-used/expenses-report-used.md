# Expenses Report (Used Cars)

> **What it is**: All **repair and cleaning costs** incurred on used cars before delivery — the expenses that eat into profit margins.

---

## What Expenses Are Tracked

Used cars often need work before they can be delivered to the customer. This report tracks two categories:

| Type | Arabic | Examples |
|------|--------|---------|
| **Repair** | تصليح السيارة | Mechanical fixes, body work, paint touch-up, part replacement |
| **Cleaning & Polishing** | تنظيف وتلميع | Interior detailing, exterior wash, polish, odor removal |

---

## How It Works

1. Filter by **date range** (when the expense was recorded)
2. Report shows all purchase documents (invoices/receipts) linked to repair and cleaning services
3. Each record links to the specific order it was charged against
4. Test orders are automatically excluded (orders with customer name containing "test")
5. Zero-value expenses are excluded (no cost = not relevant)

---

## ZIP Download Feature

For auditing and archival, the accounting team can **download all supporting documents** (receipts, invoices) as a ZIP file:
- Files are organized by order ID in the ZIP
- Each file is named: `[counter]-[orderID]-[تصليح السيارة or تنظيف وتلميع].[extension]`
- ZIP filename format: `[start-date] [end-date] Expenses Used Report.zip`

---

## Business Value

| Use Case | Value |
|----------|-------|
| **Margin protection** | Are repair costs making certain cars unprofitable? |
| **Vendor management** | Which repair shops provide the best value? |
| **Quality signal** | High repair costs → sourcing team buying lower-quality cars |
| **Budget forecasting** | Average repair cost per used car → predict expenses |

---

> **Parent**: [← Accounting](../accounting.md)

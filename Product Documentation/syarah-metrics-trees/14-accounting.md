# 📊 Accounting Team — Metric Tree

> **Focus Metric**: Invoice Accuracy & Compliance
> **Ladder**: Accurate invoicing → Clean financials → Business trust → Revenue integrity
> **Platforms**: Ta7akum, ERPNext

---

## How This Team Affects Revenue

Accounting issues invoices when Syarah **buys** a vehicle and when Syarah **sells** one. Invoice accuracy ensures correct VAT handling (regular invoice for fleet, margin invoice for individuals), clean P&L reporting, and regulatory compliance. Errors here create financial risk and can block transactions.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Process Inputs"]
        PURCHASE_DATA["Purchase Data Quality\n(from Purchasing Team)"]
        SALES_DATA["Sales/Order Data Quality\n(from Sales + Operations)"]
        VAT_RULES["VAT Rule Configuration\n(Fleet vs Individual)"]
        BANK_ROUTING["Bank Account Routing\n(Used vs New Cars)"]
        ERP_INTEGRATION["ERPNext Data Integrity"]
    end

    subgraph L2["L2 — Processing Quality"]
        INVOICE_SPEED["Invoice Generation Speed"]
        INVOICE_ACCURACY["Invoice Accuracy Rate"]
        RECONCILIATION["Reconciliation Accuracy"]
        VAT_COMPLIANCE["VAT Compliance Rate"]
        REPORTING_TIMELINESS["Financial Report Timeliness"]
    end

    subgraph L1["L1 — Outcomes"]
        CLEAN_BOOKS["Clean Books Rate\n(No Adjustments Needed)"]
        COMPLIANCE["Regulatory Compliance"]
        FINANCIAL_VISIBILITY["Financial Visibility\n(P&L, Balance Sheet)"]
    end

    subgraph NSM["Focus Metric"]
        ACC_FM["Invoice Accuracy\n& Compliance"]
    end

    PURCHASE_DATA --> INVOICE_ACCURACY
    SALES_DATA --> INVOICE_ACCURACY
    VAT_RULES --> VAT_COMPLIANCE
    BANK_ROUTING --> RECONCILIATION
    ERP_INTEGRATION --> INVOICE_SPEED

    INVOICE_SPEED --> CLEAN_BOOKS
    INVOICE_ACCURACY --> CLEAN_BOOKS
    RECONCILIATION --> FINANCIAL_VISIBILITY
    VAT_COMPLIANCE --> COMPLIANCE
    REPORTING_TIMELINESS --> FINANCIAL_VISIBILITY

    CLEAN_BOOKS --> ACC_FM
    COMPLIANCE --> ACC_FM
    FINANCIAL_VISIBILITY --> ACC_FM
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Invoice Accuracy Rate** | % invoices requiring no corrections | ≥ 99% | 🔴 |
| **VAT Compliance Rate** | % transactions with correct VAT treatment | 100% | 🔴 |
| **Invoice Generation Time** | Hours from transaction to invoice issued | ≤ 24h | 🟡 |
| **Reconciliation Accuracy** | % bank transactions matched correctly | ≥ 99% | 🟡 |
| **Monthly Close Time** | Days to close monthly books | — | 🟡 |

---

## Invoice Types

| Transaction | Invoice Type | VAT Rule |
|-------------|-------------|----------|
| Buy from fleet/dealer | Regular VAT invoice | Full VAT |
| Buy from individual | Margin invoice (فاتورة بهامش ربح) | Margin scheme |
| Sell to customer | Sales invoice | Full VAT |

---

## Cross-Team Dependencies

| From Team | What They Provide | Impact |
|-----------|------------------|--------|
| Purchasing | Purchase orders, pricing data | Buy-side invoice accuracy |
| Sales | Completed order data | Sell-side invoice accuracy |
| Operations | Order status transitions | Timing of invoice generation |

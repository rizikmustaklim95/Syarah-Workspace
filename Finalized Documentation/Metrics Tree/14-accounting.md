# Accounting Team -- Metric Tree

> **Focus Metric**: Monthly Invoice Accuracy Rate (% of invoices requiring no corrections)
> **Guardrail**: Monthly Close Time (days to close monthly books)
> **Owner**: Finance/Accounting Manager
> **Ladder**: Accurate invoicing -> Clean financials -> Correct GP visibility -> Business outcome integrity -> Supports North Star decision-making
> **Platforms**: Ta7akum, ERPNext

---

## How This Team Affects the North Star

Accounting issues invoices when Syarah **buys** a vehicle and when Syarah **sells** one. Invoice accuracy ensures correct VAT handling (regular invoice for fleet, margin invoice for individuals), clean P&L reporting, and regulatory compliance.

While Accounting does not directly drive the North Star (Monthly Retained 5-Star Orders), it plays a critical supporting role: **accurate GP reporting is essential for the business outcome guardrail to be trustworthy**. If GP numbers are wrong, leadership cannot make correct decisions about pricing, purchasing, or growth investment. The North Star framework requires that Revenue and GP guardrails are real -- Accounting ensures they are.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 -- Process Inputs"]
        PURCHASE_DATA["Purchase Data Quality\n(from Purchasing Team)"]
        SALES_DATA["Sales/Order Data Quality\n(from Sales + Operations)"]
        VAT_RULES["VAT Rule Configuration\n(Fleet vs Individual)"]
        BANK_ROUTING["Bank Account Routing\n(Used vs New Cars)"]
        ERP_INTEGRATION["ERPNext Data Integrity"]
    end

    subgraph L2["L2 -- Processing Quality"]
        INVOICE_SPEED["Invoice Generation Speed"]
        INVOICE_ACCURACY["Invoice Accuracy Rate"]
        RECONCILIATION["Reconciliation Accuracy"]
        VAT_COMPLIANCE["VAT Compliance Rate"]
        REPORTING_TIMELINESS["Financial Report Timeliness"]
        GP_ACCURACY["GP Accuracy\n(Reported vs Actual after Reconciliation)"]
    end

    subgraph L1["L1 -- Outcomes"]
        CLEAN_BOOKS["Clean Books Rate\n(No Adjustments Needed)"]
        COMPLIANCE["Regulatory Compliance"]
        FINANCIAL_VISIBILITY["Financial Visibility\n(P&L, Balance Sheet)"]
    end

    subgraph NSM["North Star Connection"]
        ACC_FM["Monthly Invoice Accuracy Rate\n(FOCUS METRIC)"]
        GUARDRAIL_GP["GP (Business Outcome Guardrail)\nAccuracy ensured by Accounting"]
        NS["Monthly Retained 5-Star Orders\n(NORTH STAR)"]
    end

    PURCHASE_DATA --> INVOICE_ACCURACY
    SALES_DATA --> INVOICE_ACCURACY
    VAT_RULES --> VAT_COMPLIANCE
    BANK_ROUTING --> RECONCILIATION
    ERP_INTEGRATION --> INVOICE_SPEED

    INVOICE_SPEED --> CLEAN_BOOKS
    INVOICE_ACCURACY --> CLEAN_BOOKS
    RECONCILIATION --> FINANCIAL_VISIBILITY
    RECONCILIATION --> GP_ACCURACY
    VAT_COMPLIANCE --> COMPLIANCE
    REPORTING_TIMELINESS --> FINANCIAL_VISIBILITY

    CLEAN_BOOKS --> ACC_FM
    COMPLIANCE --> ACC_FM
    FINANCIAL_VISIBILITY --> ACC_FM
    GP_ACCURACY --> ACC_FM

    ACC_FM --> GUARDRAIL_GP
    GUARDRAIL_GP --> NS
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Invoice Accuracy Rate** | % invoices requiring no corrections | >= 99% | RED |
| **VAT Compliance Rate** | % transactions with correct VAT treatment | 100% | RED |
| **Invoice Generation Time** | Hours from transaction to invoice issued | <= 24h | YELLOW |
| **Reconciliation Accuracy** | % bank transactions matched correctly | >= 99% | YELLOW |
| **Monthly Close Time** | Days to close monthly books (GUARDRAIL) | -- | YELLOW |
| **GP Accuracy** | Variance between reported GP and actual GP after reconciliation | -- | YELLOW |

---

## Invoice Types

| Transaction | Invoice Type | VAT Rule |
|-------------|-------------|----------|
| Buy from fleet/dealer | Regular VAT invoice | Full VAT |
| Buy from individual | Margin invoice | Margin scheme |
| Sell to customer | Sales invoice | Full VAT |

---

## Bridging Formula

```
GP = Revenue - COGS

Where:
  Revenue = Retained Orders x Avg Selling Price + Non-5-Star Retained Orders x ASP
  COGS    = Purchase Cost + Maintenance Cost + Logistics Cost + Overhead

Accounting ensures GP is accurately calculated and reported.
GP is the business outcome guardrail for the North Star.

GP Accuracy = 1 - |Reported GP - Actual GP after Reconciliation| / Actual GP
Target: GP Accuracy >= 99.5%

North Star connection:
  Monthly Retained 5-Star Orders (North Star) drives Revenue and GP (Business Outcome Guardrails)
  Accounting ensures those guardrails reflect reality, enabling correct strategic decisions
```

---

## Cross-Team Dependencies

| From Team | What They Provide | Impact |
|-----------|------------------|--------|
| **Purchasing** | Purchase orders, pricing data | Buy-side invoice accuracy -- incorrect purchase data = wrong COGS = wrong GP |
| **Sales** | Completed order data | Sell-side invoice accuracy -- incorrect sales data = wrong revenue recognition |
| **Operations** | Order status transitions | Timing of invoice generation -- late status updates delay invoicing |

---

## GP Accuracy Tracking

GP Accuracy measures the variance between the GP reported at month-end close and the actual GP after all reconciliations and adjustments are complete. This is the metric that validates whether the business outcome guardrail (GP) is trustworthy.

- **Reported GP**: GP as calculated at initial monthly close
- **Actual GP**: GP after all reconciliation adjustments, corrections, and late entries
- **GP Variance**: Absolute difference as a percentage
- **Root cause tracking**: Categorize variances by source (purchase data errors, sales data errors, VAT miscalculation, timing differences, bank reconciliation gaps)

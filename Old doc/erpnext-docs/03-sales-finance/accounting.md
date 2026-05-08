# Accounting

> Standard ERPNext accounting module extended with Syarah-specific financial statements and custom costing reports.

## Workspace: Accounting

**URL:** `/app/accounting`

### KPI Dashboard
| KPI | Description |
|-----|-------------|
| Total Outgoing Bills | Sum of purchase invoices |
| Total Incoming Bills | Sum of sales invoices |
| Total Incoming Payment | Cash received |
| Total Outgoing Payment | Cash paid |

### Key Shortcuts
| Shortcut | Description |
|----------|-------------|
| Chart of Accounts | Full CoA tree |
| Sales Invoice | Customer billing |
| Purchase Invoice | Vendor billing |
| Journal Entry | Manual accounting entries |
| Payment Entry | Payment processing |
| Trial Balance | Period-end trial balance |
| General Ledger | All GL transactions |

---

### Sections

#### Accounts Receivable
- Sales Invoice, Payment Entry, POS Invoice, Payment Request

#### Accounts Payable
- Purchase Invoice, Payment Entry, Payment Reconciliation

#### Syarah-Specific Financial Reports
| Report | Description |
|--------|-------------|
| **Syarah Balance Sheet** | Custom balance sheet format |
| **Syarah Profit and Loss Statement** | Custom P&L report |
| **Syarah Consolidated Financial Statement** | Multi-company consolidation |

#### Standard Reports
- General Ledger, Trial Balance, Accounts Receivable/Payable Summary
- Sales/Purchase Register, Budget Variance, Cash Flow

#### Masters & Setup
| Area | Links |
|------|-------|
| Taxes | Tax Template, Tax Category, Tax Withholding |
| Cost Centers | Cost Center tree, Distributed Cost Center |
| Multi-Currency | Currency, Exchange Rate, Currency Exchange |
| Banking | Bank, Bank Account, Bank Statement, Reconciliation |
| Share Management | Shareholder, Share Transfer |

---

## Syarah Custom Costing Reports

These reports are available in both Payables and Receivables workspaces:

| Report | Purpose |
|--------|---------|
| Car Cost Raw | Raw cost data per car |
| Cars Costing Details | Detailed breakdown of all costs |
| Cars Maintenance Costs | Maintenance spend per car |
| Fleet Sales Report | Sales performance for fleet cars |
| GP (Gross Profit) | Profit analysis per car/deal |
| Purchase Invoice+ Items Report | Extended PI details |
| Sales Analysis | Sales trends and patterns |

---

## Financial Reporting Elimination
The `Financial Reporting Elimination` doctype suggests multi-company intercompany elimination entries are used, indicating Syarah has multiple legal entities consolidated in ERPNext.

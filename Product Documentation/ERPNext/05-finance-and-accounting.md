# ERPNext — Finance & Accounting

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `syarahconnector` codebase via Syarah MCP)

---

## Overview

ERPNext manages all of Syarah's financial operations — from purchase invoicing (buying cars) through sales invoicing (selling cars) to payment processing, reconciliation, and regulatory compliance. The finance system extends standard ERPNext accounting with custom payment workflows, automated cost tracking, multi-company consolidation, and ZATCA regulatory compliance.

**Key fact**: The finance module is not just a passive ledger. It actively orchestrates business processes through automated payment creation, spare parts cost routing, and cross-platform synchronization with Ta7akum.

---

## Financial Operations Landscape

```mermaid
graph LR
    subgraph "Money In"
        A["Customer pays<br/>for car"]
        B["Deposit received<br/>(Mazad auction)"]
        C["Finance partner<br/>releases funds"]
    end

    subgraph "ERPNext Accounting"
        D["Sales Invoice"]
        E["Payment Entry"]
        F["Payment<br/>Reconciliation"]
    end

    subgraph "Money Out"
        G["Pay supplier<br/>for car"]
        H["Pay for<br/>spare parts"]
        I["Workshop<br/>expenses"]
        J["Warranty claim<br/>payments"]
    end

    subgraph "Reporting"
        K["P&L Statement"]
        L["Balance Sheet"]
        M["Car Profitability"]
    end

    A & B & C --> D --> E --> F
    G & H & I & J --> F
    F --> K & L & M
```

---

## Accounts Receivable (Money Owed to Syarah)

### Sales Invoicing

When a customer buys a car:
1. A Sales Invoice is generated from the Syarah Sales Order
2. The invoice includes: car price, add-on products (warranty, road service), and VAT
3. The invoice must comply with **ZATCA e-invoicing** (Saudi Arabia digital tax requirement)
4. Invoice status is tracked until payment is fully received

**Net-profit tax calculation**: Syarah uses a custom tax calculation method on Sales Invoices. When the `net_profit_tax_calculation` flag is enabled on an invoice, the system calculates VAT based on the net profit (selling price minus purchase price) rather than the full selling price. This is a specific tax treatment allowed under Saudi regulations for used car dealers.

### Payment Processing

| Payment Type | How It Works |
|------------|-------------|
| **Online payment** | Customer pays on Syarah.com → Moyasar gateway → Payment Entry in ERPNext |
| **Bank transfer** | Customer transfers to Syarah bank account → manually reconciled |
| **Auction deposit** | Mazad bidder's deposit recorded as a partial payment |
| **Installment (finance)** | Finance partner releases funds per financing agreement |
| **Cash payment** | Walk-in customer payment at Syarah facility → recorded manually |

### Payment Reconciliation

Matching payments to invoices:
- **Automatic matching** where payment reference matches invoice number
- **Manual reconciliation** for discrepancies — Finance team matches bank statement lines to open invoices
- **Aging reports** show overdue payments by customer and by aging bucket

---

## Accounts Payable (Money Syarah Owes)

### Purchase Invoicing

When Syarah buys a car from a supplier:
1. A Purchase Invoice is generated from the Purchase Order
2. The invoice records the purchase cost per car
3. This cost feeds into the per-car profitability analysis

**Custom tax handling**: The Purchase Invoice module (48KB of override logic) includes custom net-profit tax calculation that determines how VAT is applied on the purchase side, impacting the cost basis for each car.

### Outward Payment Request (OPR) — The Custom Payment Workflow

The OPR is Syarah's most important custom financial process. It manages all outgoing payments — supplier payments, workshop payments, warranty claim payments, and any other vendor disbursement.

#### OPR Lifecycle

```mermaid
graph TD
    A["OPR Created<br/>(Draft)"] --> B["Request<br/>(submitted for review)"]
    B --> C["Reviewed<br/>(manager approved)"]
    C --> D["Scheduled<br/>(payment date set)"]
    D --> E["Paid<br/>(payment executed)"]
    
    B --> F["Rejected"]
    C --> F
    
    style A fill:#f0f0f0
    style B fill:#fff3cd
    style C fill:#d1ecf1
    style D fill:#cce5ff
    style E fill:#d4edda
    style F fill:#f8d7da
```

| State | Who Acts | What Happens |
|-------|----------|-------------|
| **Draft** | Creator | OPR is created with vendor details, amount, and reference documents |
| **Request** | Creator → submits | OPR is submitted for managerial review |
| **Reviewed** | Manager → approves | Manager reviews the payment request and approves it |
| **Scheduled** | Finance team | Payment is scheduled for a specific date |
| **Paid** | Finance team | Payment is executed and the OPR is marked as completed |
| **Rejected** | Manager or Finance | Payment request is rejected with a reason |

#### What Happens Behind the Scenes When an OPR is Created

When an OPR is submitted, the system performs several automated operations:

1. **Automatic Purchase Invoice creation** — If no Purchase Invoice exists for the referenced document, the system creates one automatically. It copies supplier details, amounts, and items from the OPR to generate a complete Purchase Invoice.

2. **Reference document validation** — Before creating a Purchase Invoice, the system checks if the referenced document (e.g., a warranty claim or workshop job) is in a "submittable" state. If the reference document isn't ready, the Purchase Invoice creation is blocked.

3. **Company matching** — The OPR automatically determines which Syarah company entity should be charged based on the reference document's company association.

4. **Payment category tracking** — Each OPR carries a payment category (e.g., "Workshop", "Warranty", "Spare Parts") that feeds into financial reporting.

#### Ta7akum Payment Status Synchronization

When a Payment Entry is submitted against a Purchase Order, the system automatically:
1. Checks if the Purchase Order has an associated `ta7akum_sales_order_id`
2. If yes, calls the Ta7akum API (`/erpnext_v1/en/erp-next/update-order-payment-status`) with the payment details
3. Attaches any files from the Payment Entry to the API call as proof of payment
4. Logs the API call result (success/failure) in the API Calls Log

This ensures that Ta7akum's order management dashboard always reflects the latest payment status without manual updates.

#### Scheduled Payments Dashboard

The OPR system provides:
- **Payment calendar** — Pre-plan when payments should be made to each supplier
- **"Scheduled Today" view** — Dashboard showing all payments due today
- **Multi-level approval** — Configurable approval workflow before any payment is released
- **Auto-rejection rules** — Invalid payment requests are automatically flagged

#### Recurring Payment Requests

For regular vendor payments (e.g., monthly rent, subscription services, leasing), an OPR can spawn a **Recurring Payment Request**. When created:
- The system copies all financial details (supplier, amount, items, bank information) from the original OPR
- Sets up a payment frequency schedule (monthly, quarterly, etc.)
- The recurring request generates new OPRs automatically at each interval

---

## Spare Parts Expense Routing — The 4-Way Decision Tree

When spare parts are issued to a car in the workshop (via a Stock Entry), the system must determine which financial account to charge. This decision depends on the car's ownership status and is one of the most critical pieces of financial logic in the system.

```mermaid
graph TD
    A["Spare parts issued<br/>to a car"] --> B{"Is this for a<br/>warranty claim?"}
    B -->|"Yes"| C["Charge to<br/>Warranty Claims Account"]
    B -->|"No"| D{"Is the car<br/>owned by Syarah?"}
    D -->|"No (dealer car)"| E["Charge to<br/>Dealer Spare Parts Account"]
    D -->|"Yes (Syarah-owned)"| F{"Was the car purchased<br/>from a Company entity?"}
    F -->|"No (external supplier)"| G["Charge to<br/>Owned Other Expenses Account"]
    F -->|"Yes (Company purchase)"| H{"Is the car still<br/>in stock?"}
    H -->|"Yes"| I["Charge to<br/>Landed Costs Account<br/>+ Auto Stock Reconciliation"]
    H -->|"No (already sold)"| G
```

### Decision Logic Explained

| Scenario | Account Charged | Business Reason |
|----------|----------------|----------------|
| **Warranty claim** | `warranty_claims_account` | These costs are pre-allocated to warranty provisions — they don't hit the car's P&L directly |
| **Dealer (non-owned) car** | `dealer_spare_parts_account` | Syarah doesn't own the car — the repair cost is tracked separately as dealer-related expense |
| **Owned + external supplier** | `owned_other_expenses_account` | The car was bought from a non-Company source — repair costs go to general car expenses |
| **Owned + Company purchase + in stock** | `landed_costs_account` | The car is still in inventory — repair costs increase the car's valuation (landed cost) |
| **Owned + Company purchase + sold** | `owned_other_expenses_account` | The car has already been sold — can't adjust landed cost, so charge to general expenses |

### Automatic Stock Reconciliation

When spare parts are issued to a Company-purchased car that is **still in stock**, the system doesn't just charge an account — it also automatically adjusts the car's inventory value:

1. **Creates a Stock Reconciliation document** — This is an ERPNext standard document that adjusts item valuation
2. **Calculates the new valuation rate** — Adds the spare parts cost to the car's current valuation
3. **Handles accounting period conflicts** — If the current accounting period is "hard closed" (locked), the reconciliation is dated to the next open period
4. **Avoids time collisions** — If another reconciliation was submitted at the exact same time, the system delays by one minute to avoid conflicts
5. **Cross-company handling** — If the stock entry and the car belong to different Syarah companies, the system skips auto-reconciliation (requires manual adjustment)

**Business impact**: This means that when a spare part is used to refurbish a car before sale, the car's inventory value automatically increases by the spare part cost. This ensures accurate gross profit calculation when the car is eventually sold.

### Account Configuration

All four expense accounts are configured in the **Workshop Module Settings** doctype:
- `warranty_claims_account`
- `dealer_spare_parts_account`
- `owned_other_expenses_account`
- `landed_costs_account`

Changes to these settings affect how ALL future spare parts issues are accounted for.

---

## Customer Payment Requests

For processing refunds to customers (e.g., from Return Orders):

| Component | Detail |
|-----------|--------|
| **Trigger** | Return Order reaches "Processing Refund" state |
| **OPR creation** | System automatically creates an OPR linked to the Return Order |
| **Bank account** | Uses the customer's verified bank account (IBAN validated) |
| **Amount** | Calculated based on refundable items only (non-refundable item groups are excluded) |
| **Tamara orders** | If the order was financed via Tamara, refundable total is set to zero (refund goes through Tamara) |

---

## ZATCA e-Invoicing Compliance

Saudi Arabia requires all businesses to generate standardized electronic invoices. This is a **mandatory compliance system** — every sales invoice must be ZATCA-cleared before it is considered legally valid.

### ZATCA Clearance Pipeline

```mermaid
graph LR
    A["Sales Invoice<br/>submitted"] --> B["zatca_status =<br/>'Pending'"]
    B --> C["Cron job picks up<br/>pending invoices"]
    C --> D{"ZATCA API<br/>response"}
    D -->|"Approved"| E["zatca_status =<br/>'Cleared'"]
    D -->|"Error"| F["zatca_status =<br/>'Failed'"]
    F --> G["Retry logic<br/>re-queues"]
    G --> C
```

### ZATCA System Components

| Component | How It Works |
|-----------|-------------|
| **Cron job** | `create_zatc_invoice.py` (9.4KB) — Runs automatically to process pending invoices |
| **XML generation** | Dedicated cron jobs generate ZATCA-compliant XML documents for each invoice |
| **QR code generation** | ZATCA-compliant QR data generated per invoice for validation scanning |
| **Counter system** | Sequential `zatca_counter` ensures invoices are processed in the correct order |
| **Status tracking** | Every Sales Invoice carries a `zatca_status` field visible in the clearance pipeline |
| **QR download** | Separate cron downloads QR codes from ZATCA after clearance |
| **Company naming series** | Each company entity in Syarah has its own naming series with `enabled_for_integration` flags determining which series require ZATCA clearance |

### ZATCA Status Values

| Status | Meaning |
|--------|---------|
| **Pending** | Invoice submitted, awaiting ZATCA processing |
| **Cleared** | ZATCA approved — invoice is legally valid |
| **Failed** | ZATCA rejected — needs investigation and retry |
| **Not Applicable** | Invoice's naming series is not enabled for ZATCA integration |

### ZATCA Impact on Other Operations

- **Return Orders** — Before a credit note can be issued for a return, the system checks whether the original Sales Invoice has been ZATCA-cleared. Un-cleared invoices **block** the return process.
- **Clearance report** — The "Sales Invoice Clearance Status" report provides a full view of the clearance pipeline
- **Audit trail** — All generated invoices are logged and traceable for regulatory audits

---

## Automatic Payment Request Scheduling

A daily cron job (`auto_payment_requests`) runs at **9:00 AM** to automatically create payment requests for qualifying transactions. This automates routine payment scheduling and reduces manual Finance team workload.

---

## Cost Tracking Per Car

ERPNext tracks the **total cost of ownership for each car**, enabling accurate per-car profitability analysis.

### Cost Components

| Cost Component | Source Document | How It's Recorded |
|---------------|----------------|-------------------|
| **Purchase price** | Purchase Invoice | Recorded when the car is purchased from the supplier |
| **Shipping cost** | Landed Cost Voucher | Added when the car is transported (inbound shipping) |
| **Refurbishment labor** | Workshop Maintenance Expense | Workshop labor costs allocated to the car |
| **Spare parts** | Stock Entry (Material Issue) | Parts consumed during refurbishment (see 4-way routing above) |
| **Photography/content** | Content operations allocation | Cost of preparing the car's online listing |
| **Storage/holding** | Holding cost calculation | Time-based cost of keeping the car in inventory |

### Profitability Calculation

**Gross Profit = Selling Price – Total Cost (purchase + shipping + refurbishment + parts + content + holding + VAT adjustments)**

The system supports multiple profitability views:
- **Per-car GP** — Profit/loss on an individual car
- **Per-deal GP** — Including all VAS items sold with the car
- **Fleet GP** — Aggregate profitability for fleet-sourced inventory

---

## Multi-Company Financial Structure

Syarah operates multiple legal entities, all consolidated within ERPNext.

### How Multi-Company Works

| Feature | Detail |
|---------|--------|
| **Separate charts of accounts** | Each legal entity has its own complete chart of accounts |
| **Separate cost centers** | Revenue and expense tracking per business unit |
| **Intercompany transactions** | When one entity buys/sells to another, elimination entries are created automatically |
| **Consolidated financial statements** | Roll up all entities into a single group view (Syarah Consolidated Financial Statement report) |
| **Tax rules per company** | Syarah Tax Rule and Syarah Tax Account doctypes manage entity-specific tax treatment |
| **Financial elimination entries** | Intercompany transactions are eliminated during consolidation to prevent double-counting |

---

## Financial Reports

### Syarah Custom Reports

| Report | Business Value |
|--------|---------------|
| **Syarah Balance Sheet** | Custom-formatted balance sheet for Syarah's multi-entity structure |
| **Syarah Profit & Loss Statement** | Revenue, costs, and net profit/loss with Syarah-specific groupings |
| **Consolidated Financial Statement** | Multi-entity consolidation with elimination entries |
| **Car Cost Raw** | Raw acquisition cost per car (purchase price only) |
| **Cars Costing Details** | Full cost breakdown (purchase + refurbishment + parts + shipping) |
| **Cars Maintenance Costs** | Workshop spend per car — feeds into refurbishment efficiency analysis |
| **GP (Gross Profit)** | Profit analysis per car or per deal, including all cost components |
| **Fleet Sales Report** | Performance of fleet-sourced inventory vs. individual-sourced |
| **Sales Analysis** | Revenue trends, patterns, and period-over-period comparison |
| **Sales Invoice Clearance Status** | ZATCA clearance pipeline showing pending, cleared, and failed invoices |

### Standard Financial Reports

| Report | Purpose |
|--------|---------|
| **General Ledger** | All accounting transactions — the master audit trail |
| **Trial Balance** | Period-end balance verification across all accounts |
| **Accounts Receivable/Payable Summary** | Aging analysis of outstanding amounts by customer/supplier |
| **Sales/Purchase Register** | Complete invoice history for audit and analysis |
| **Cash Flow** | Cash movement tracking by operating, investing, and financing activities |
| **Budget Variance** | Actual vs. budgeted spending per cost center |

---

## Payment Integrations

| Partner | Role | Integration Type |
|---------|------|-----------------|
| **Moyasar** | Online payment gateway — customer payments on Syarah.com | Automatic — payment notifications create Payment Entries |
| **Bank reconciliation** | Statement import and matching for offline payments | Semi-automatic — bank statements imported, matching assisted |
| **IBAN validation** | Saudi bank IBAN verification via SingleView API for ownership transfers | API call before processing refunds |
| **Tamara** | Buy-now-pay-later financing for customers | Order-level integration — Tamara order flag controls refund routing |
| **Ta7akum** | Payment status synchronization for PO-linked orders | Automatic — Payment Entry submission triggers Ta7akum API update |

---

## Cross-Platform Financial Connections

| Platform | Financial Connection |
|----------|---------------------|
| **Ta7akum** | Payment status updates sent on PO payment submission; ZATCA clearance visible |
| **Syarah.com** | Online payment processing via Moyasar; refund status tracking |
| **Mazad** | Auction deposits recorded as partial payments; deposit forfeiture for non-completing bidders |
| **Syarah Ops** | Spare parts cost visibility; workshop job completion triggers cost recording |
| **KMP App** | No direct financial connection — all financial operations happen in ERPNext |

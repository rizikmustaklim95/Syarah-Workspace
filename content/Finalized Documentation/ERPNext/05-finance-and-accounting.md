# ERPNext — Finance & Accounting

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)

---

## Overview

ERPNext handles all of Syarah's financial operations — from purchase invoicing (buying cars) through sales invoicing (selling cars) to payment processing, reconciliation, and regulatory compliance. The system includes standard accounting modules extended with Syarah-specific financial reports and cost tracking.

---

## Financial Operations Landscape

```mermaid
graph LR
    subgraph "Money In"
        A["Customer pays<br/>for car"]
        B["Deposit received<br/>(Mazad auction)"]
    end

    subgraph "ERPNext Accounting"
        C["Sales Invoice"]
        D["Payment Entry"]
        E["Payment<br/>Reconciliation"]
    end

    subgraph "Money Out"
        F["Pay supplier<br/>for car"]
        G["Pay for<br/>spare parts"]
        H["Workshop<br/>expenses"]
    end

    subgraph "Reporting"
        I["P&L Statement"]
        J["Balance Sheet"]
        K["Car Profitability"]
    end

    A & B --> C --> D --> E
    F & G & H --> E
    E --> I & J & K
```

---

## Accounts Receivable (Money Owed to Syarah)

### Sales Invoicing

When a customer buys a car:
1. Sales Invoice generated from Sales Order
2. Includes car price, add-ons (warranty, road service), and VAT
3. Must comply with **ZATCA e-invoicing** (Saudi Arabia digital tax requirement)
4. Invoice status tracked until payment is fully received

### Payment Processing

| Payment Type | How It Works |
|------------|-------------|
| **Online payment** | Customer pays on Syarah.com → Moyasar gateway → Payment Entry in ERPNext |
| **Bank transfer** | Customer transfers to Syarah bank account → manually reconciled |
| **Auction deposit** | Mazad bidder's deposit recorded as a partial payment |
| **Installment (finance)** | Finance partner releases funds per financing agreement |

### Payment Reconciliation

Matching payments to invoices:
- Automatic matching where possible
- Manual reconciliation for discrepancies
- Aging reports show overdue payments

---

## Accounts Payable (Money Syarah Owes)

### Purchase Invoicing

When Syarah buys a car from a supplier:
1. Purchase Invoice generated from Purchase Order
2. Records the purchase cost per car
3. Feeds into cost tracking for profitability analysis

### Outward Payment Requests

A custom payment workflow for paying vendors:

```mermaid
graph LR
    A["Payment request<br/>created"] --> B["Approval<br/>workflow"]
    B --> C["Payment<br/>scheduled"]
    C --> D["Payment<br/>executed"]
    D --> E["Reconciled with<br/>Purchase Invoice"]
```

| Feature | Business Purpose |
|---------|-----------------|
| **Scheduled payments** | Pre-plan payment calendar — pay suppliers on agreed dates |
| **Scheduled today** | Dashboard of payments due today |
| **Approval workflow** | Multi-level approval before payment released |
| **Payment rejection criteria** | Auto-reject rules for invalid payment requests |

---

## ZATCA e-Invoicing Compliance

Saudi Arabia requires all businesses to generate standardized electronic invoices. This is a **mandatory compliance system** — every sales invoice must be ZATCA-cleared.

| Aspect | How ERPNext Handles It |
|--------|----------------------|
| **Clearance flow** | Invoice submitted → status set to "Pending" → cron job processes → "Cleared" or "Failed" |
| **Status tracking** | Every Sales Invoice carries a `zatca_status` field — visible in clearance pipeline |
| **QR code details** | ZATCA-compliant QR data generated per invoice for validation |
| **Counter system** | Sequential `zatca_counter` ensures invoices are processed in order |
| **Cron job** | Automated processing of pending invoices with retry logic |
| **Clearance report** | "Sales Invoice Clearance Status" report shows full clearance pipeline |
| **Return impact** | ⚠️ Return Orders check ZATCA clearance before allowing credit notes — un-cleared invoices block returns |
| **Audit trail** | All generated invoices logged and traceable |

---

## Financial Reports

### Syarah Custom Reports

| Report | Business Value |
|--------|---------------|
| **Syarah Balance Sheet** | Custom-formatted balance sheet for Syarah's needs |
| **Syarah Profit & Loss Statement** | Revenue, costs, and net profit/loss |
| **Consolidated Financial Statement** | Multi-entity consolidation (Syarah has multiple legal entities) |
| **Car Cost Raw** | Raw acquisition cost per car |
| **Cars Costing Details** | Full cost breakdown (purchase + refurbishment + parts + shipping) |
| **Cars Maintenance Costs** | Workshop spend per car |
| **GP (Gross Profit)** | Profit analysis per car or per deal |
| **Fleet Sales Report** | Performance of fleet-sourced inventory |
| **Sales Analysis** | Revenue trends and patterns |

### Standard Financial Reports

| Report | Purpose |
|--------|---------|
| **General Ledger** | All accounting transactions |
| **Trial Balance** | Period-end balance verification |
| **Accounts Receivable/Payable Summary** | Aging analysis of outstanding amounts |
| **Sales/Purchase Register** | Complete invoice history |
| **Cash Flow** | Cash movement tracking |
| **Budget Variance** | Actual vs. budgeted spending |

---

## Cost Tracking Per Car

ERPNext tracks the total cost of each car, including:

| Cost Component | Source |
|---------------|--------|
| **Purchase price** | Purchase Invoice |
| **Shipping cost** | Landed Cost Voucher |
| **Refurbishment cost** | Workshop Maintenance Expense |
| **Spare parts** | Spare Parts stock issue cost |
| **Photography/content** | Content operations allocation |

This enables per-car profitability analysis: **Selling Price – Total Cost = Gross Profit**.

---

## Multi-Company Structure

Syarah operates multiple legal entities consolidated in ERPNext:
- **Intercompany elimination entries** handle transactions between entities
- **Consolidated financial statements** roll up all entities
- Each entity has its own chart of accounts, cost centers, and financial reporting

---

## Payment Integrations

| Partner | Role |
|---------|------|
| **Moyasar** | Online payment gateway — customer payments on Syarah.com |
| **Bank reconciliation** | Statement import and matching for offline payments |
| **IBAN validation** | Saudi bank IBAN verification via SingleView API for ownership transfers |

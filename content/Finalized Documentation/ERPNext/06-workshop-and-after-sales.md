# ERPNext — Workshop & After-Sales

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)

---

## Overview

The Workshop module handles two distinct types of work:
1. **Pre-sale refurbishment** — Getting purchased cars ready for sale (cleaning, repairs, detailing)
2. **Post-sale after-sales** — Warranty claims, vehicle returns, and customer maintenance requests

ERPNext manages the entire lifecycle — from work order creation through parts consumption to quality checks and completion.

---

## Workshop Operations

### Pre-Sale: Car Refurbishment

```mermaid
graph TD
    A["Car arrives from<br/>purchasing pipeline"] --> B["Full refurbishment<br/>assessment"]
    B --> C["Work order<br/>created"]
    C --> D["Fixing permit<br/>authorized"]
    D --> E["Spare parts<br/>issued"]
    E --> F["Work in<br/>progress"]
    F --> G["Quality<br/>check"]
    G --> H["Refurbishment<br/>complete"]
    H --> I["Car enters<br/>publishing pipeline"]
```

Every car goes through refurbishment before publication. This involves:

| Activity | Team | Description |
|----------|------|-------------|
| **Assessment** | Workshop coordinator | Evaluate what work is needed |
| **Work order creation** | Workshop coordinator | Define the scope of repairs and detailing |
| **Authorization** | Workshop manager | Approve the repair scope (Fixing Permit) |
| **Parts allocation** | Spare parts team | Issue required parts from inventory |
| **Execution** | Workshop technicians | Perform the actual refurbishment work |
| **Quality check** | QA inspector | Verify work quality before releasing |
| **Completion** | System | Car moves to photography → posting pipeline |

### Post-Sale: Maintenance Requests

When a customer reports an issue after purchase:

```mermaid
graph TD
    A["Customer reports<br/>issue"] --> B["Maintenance<br/>request created"]
    B --> C["Workshop team<br/>reviews"]
    C --> D["Work order<br/>created"]
    D --> E["Parts issued<br/>+ repair executed"]
    E --> F["Quality<br/>verified"]
    F --> G["Car returned<br/>to customer"]
```

---

## The Fixing Permit System

Before any repair work begins, a **Fixing Permit** must be authorized:

| Component | Purpose |
|-----------|---------|
| **Permit** | Authorization document — defines what repairs are approved |
| **Jobs** | Individual tasks within the permit (e.g., "replace bumper", "repaint door") |
| **Reasons** | Why the repair is needed (damage report, customer complaint) |

This prevents unauthorized work and controls costs.

---

## Spare Parts Management

### How Spare Parts Flow

```mermaid
graph LR
    A["Work order needs<br/>specific parts"] --> B["Parts request<br/>created"]
    B --> C{"In stock?"}
    C -->|"Yes"| D["Parts issued<br/>to work order"]
    C -->|"No"| E["Purchase order<br/>created for parts"]
    E --> F["Parts received<br/>from supplier"]
    F --> D
    D --> G["Parts consumed<br/>+ cost tracked"]
```

### Spare Parts Dashboard

| Metric | Business Value |
|--------|---------------|
| **In-progress requests** | Active parts requests being processed |
| **In-progress purchases** | Parts being procured from suppliers |
| **Work orders consuming parts** | Cars currently needing parts |
| **Parts received** | Recently arrived parts |
| **Stock levels** | Current inventory of spare parts |

---

## Warranty Claims

### Warranty Claim Lifecycle

```mermaid
graph TD
    A["Customer reports<br/>issue"] --> B["New Claim"]
    B --> C["In Review<br/>(evaluate coverage)"]
    C --> D{"Covered by<br/>warranty?"}
    D -->|"Yes"| E["Document Upload<br/>(supporting evidence)"]
    D -->|"No"| F["Claim Rejected"]
    E --> G["Pricing<br/>(estimate repair cost)"]
    G --> H["Closed — Pending<br/>Payment"]
    H --> I["Payment processed<br/>+ resolved"]
```

### Warranty Claim Details

| Information | Description |
|------------|-------------|
| **Customer** | Who filed the claim |
| **Issue date** | When the problem was reported |
| **Days since delivery** | How long since the car was delivered (warranty window check) |
| **Vehicle details** | Make, model, VIN |
| **Issue description** | Detailed problem report |
| **Warranty status** | Active or Expired |
| **Expiry date** | When the warranty period ends |

### Warranty Status Breakdown

| Status | Description |
|--------|-------------|
| **New / unprocessed** | Claims submitted, awaiting initial review |
| **In review** | Under evaluation for warranty coverage |
| **Pending payment** | Approved, awaiting payment processing |

---

## Vehicle Returns

### Return Process Pipeline

```mermaid
graph TD
    A["Customer requests<br/>return"] --> B["New Request"]
    B --> C{"How will car<br/>get back?"}
    C -->|"Customer delivers"| D["Waiting<br/>Drop Off"]
    C -->|"Pickup needed"| E["Pending<br/>Shipping"]
    D & E --> F["In Inspection"]
    F --> G{"Inspection<br/>result"}
    G -->|"Return approved"| H["Ownership<br/>Transfer"]
    G -->|"Issue fixable"| I["Referred to<br/>Workshop"]
    H --> J["Refunding"]
    J --> K["Completed"]
    I --> L["Repairing"]
    L --> M["Pending<br/>Compensation"]
    M --> N["Resolution<br/>Confirmed"]
    N --> K
```

### Return Request Details

| Information | Description |
|-------------|-------------|
| **Customer mobile** | Contact number |
| **Customer language** | Arabic or English |
| **Original sale** | Link to original Sales Invoice |
| **Return reason** | Why the customer is returning |
| **Customer notes** | Additional comments |
| **Customer photos** | Photos of any issues |
| **Odometer photo** | Current mileage reading |
| **Inspection done** | Whether return inspection is complete |

### Return Outcomes

| Outcome | What Happens |
|---------|-------------|
| **Full return** | Car returned → ownership transfer reversed → refund issued → car re-enters inventory |
| **Workshop repair** | Issue fixed → car returned to customer → potential cash compensation |
| **Cash compensation** | Customer keeps car + receives compensation for issue |

### Return Status Stages

| Stage | Description |
|-------|-------------|
| **New requests** | Customer has submitted return request |
| **Waiting drop off** | Awaiting car delivery to Syarah |
| **In inspection** | Car being inspected for condition |
| **Ownership transfer** | Legal ownership being reversed |
| **Refunding** | Payment refund in process |
| **Referred to workshop** | Issue repairable, sent for fixing |

---

## Workshop Integration Points

| System | Connection |
|--------|-----------|
| **E-Workshop** | External workshop system (actively used) — bidirectional API sync via `open_work_order()`/`close_work_order()` events; manages technician scheduling while ERPNext manages approvals, costing, and SLAs |
| **Publishing pipeline** | Completed refurbishment → photography → posting |
| **Sales team** | Post-sale maintenance linked to original Sales Orders |
| **Accounting** | Refund/compensation creates credit notes and payment entries |
| **Ertah** | External consignment workshops — cars at third-party facilities tracked via Ertah Workshop ID |
| **ZATCA** | Return Orders check ZATCA clearance status before processing credit notes — invoices must be cleared first |
| **Stock** | Returned cars re-enter inventory; parts consumption updates stock levels |
| **Syarah.com** | Customers can initiate warranty claims and returns via their account |

---

## Workshop Reports

| Report | Business Value |
|--------|---------------|
| **Cars Done Full Refurbishment** | Cars that completed the full prep process |
| **Cars Maintenance Costs** | Total workshop spend per car |
| **Ready to be Published** | Cars finished in workshop, ready for photography |
| **Purchase Pending Cars** | Cars in procurement pipeline heading to workshop |

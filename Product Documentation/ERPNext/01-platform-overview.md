# ERPNext — Platform Overview & Architecture

> **Audience**: All Teams, New Hires, Product Managers, Stakeholders  
> **Last verified against**: `syarahconnector` (19 KB hooks.py, 330+ doctypes), `syarah-sales` (25 doctypes), `syarah_sourcing`, `syarah-flask` (SingleView API)

---

## What Is ERPNext at Syarah?

ERPNext is Syarah's **operational backbone** — the enterprise resource planning system that handles everything behind the scenes after a car is sourced and before (and after) it reaches a customer. While customers browse Syarah.com and operations teams manage daily work through Ta7akum, ERPNext is where the machinery actually runs: procurement, inventory tracking, pricing, finance, workshop refurbishment, shipping, warranty, returns, and CRM.

Syarah's ERPNext is not a standard, off-the-shelf installation. It runs the open-source ERPNext framework (Frappe) but has been extensively customized with **three purpose-built applications** that transform it from a generic ERP into a fully automotive-focused operations platform. These three apps add over 330 custom record types (called "doctypes"), dozens of automated background jobs, and hundreds of thousands of lines of business logic.

---

## Who Uses ERPNext?

| Team | What They Do in ERPNext | Key Modules |
|------|------------------------|-------------|
| **Procurement Team** | Source and purchase cars from fleet dealers, auctions, and individual sellers | Sourcing, Purchase Requisitions, Purchase Orders |
| **Pricing Team** | Evaluate and set selling prices for each car, run bulk adjustments | Car Pricing Evaluator, Price Adjustment tools |
| **Warehouse Team** | Receive cars, track physical locations, manage stock transfers, run inventory audits | Stock Entry, Item Location, Inventory Taking |
| **Workshop Team** | Refurbish cars, manage spare parts, execute and close work orders | Car Work Order, Fixing Permit, Spare Parts |
| **Logistics Team** | Arrange inbound, outbound, and internal car shipments | Shipping Orders, Car Carrier Trailers |
| **Finance Team** | Process invoices, payments, reconciliation, ZATCA compliance, financial reports | Sales/Purchase Invoices, Payment Entries, ZATCA |
| **Sales Team** | Manage the CRM pipeline, close deals, track performance | Frappe CRM, Sales Orders, performance dashboards |
| **Returns Team** | Handle customer return requests through inspection, ownership reversal, and refund | Return Orders (13+ status pipeline) |
| **Warranty Team** | Process warranty claims from initial report through resolution | Warranty Claims, covered parts, rejection reasons |
| **CRM / Call Center** | Manage leads, contacts, call center operations | Frappe CRM, Five9 integration, WhatsApp |
| **Operations Managers** | Monitor pipeline SLAs, publishing throughput, team performance | All-in-One Dashboard, custom reports |

---

## The Three Custom Applications

Syarah's ERPNext runs three custom Frappe applications layered on top of the base ERPNext. Each adds specialized functionality:

### 1. Syarah Connector (`syarahconnector`)

This is the **core application** — the largest and most critical. It contains the majority of Syarah's business logic.

| Aspect | Details |
|--------|---------|
| **Custom doctypes** | 300+ record types covering sourcing, inspections, inventory, shipping, pricing, workshop, integrations, and configuration |
| **Overrides** | Customizes 17 standard ERPNext doctype classes (Item, Sales Invoice, Sales Order, Purchase Invoice, Purchase Order, Payment Entry, Stock Entry, and more) |
| **Client scripts** | 25 form-level JavaScript files that customize how users interact with standard ERPNext forms |
| **Cron jobs** | 27+ scheduled background tasks (ZATCA processing, Five9 call sync, appointment management, cleanup jobs, price suggestions, and more) |
| **Sync modules** | Dedicated synchronization for products (44 KB), orders (20 KB), customers (7 KB), suppliers (7 KB), purchase orders (11 KB), and car reference data (makes/models/trims/colors) |
| **API layer** | Massive API surface — Mobile API (540 KB), General APIs (380 KB), Vue API (144 KB), inspection APIs (31 KB), car APIs (18 KB), appointment APIs (29 KB) |
| **Webhooks** | 45 KB of webhook handler logic for event-driven integrations |
| **Reports** | 25+ custom reports covering inventory, pricing, financial statements, sourcing, sales, and compliance |
| **Dashboard pages** | 12 custom pages including All-in-One Dashboard, Cars Inventory, Appointment Availability, Fleet Sourcing, Requests, Inventory Taking, and Metabase |

### 2. Syarah Sales (`syarah-sales`)

A dedicated **sales management application** built as a Frappe app with its own standalone web interface (accessible at `/syarah_sales`).

| Aspect | Details |
|--------|---------|
| **Custom doctypes** | 25 record types focused on the sales workflow — Sales Orders, Sales Invoices, Payments, Warranties, Documents, VAS (value-added services), and shipping configuration |
| **Standalone UI** | Has its own web application interface separate from the standard ERPNext desk — used by the sales team for their daily workflow |
| **CRM integration** | Provides a Frappe CRM (FCRM) front-end for sales pipeline management |
| **Multi-language** | Includes Arabic translations (17 KB translation file) for full bilingual support |
| **Key doctypes** | `Syarah Sales Order`, `Sales Invoices`, `Sales Payments`, `Syarah Warranty`, `VAS Items` (value-added services like extended warranty, paint protection), `Car Documents`, `Shipping Configuration` |

### 3. Syarah Sourcing (`syarah_sourcing`)

A dedicated **sourcing CRM application** for the procurement team.

| Aspect | Details |
|--------|---------|
| **Purpose** | Manages the car procurement pipeline — from initial dealer/seller contact through deal negotiation to purchase completion |
| **CRM frontend** | Provides a separate Frappe CRM (FCRM) interface dedicated to sourcing, distinct from the sales CRM |
| **Key flows** | Sourcing leads, sourcing deals, sourcing contacts, sourcing tasks |
| **Integration** | Feeds into the main Connector app's procurement workflow (Purchase Requisitions → Purchase Orders) |

### 4. SingleView API (`syarah-flask`)

A **Flask-based middleware** that acts as the integration hub between ERPNext and all external platforms.

| Aspect | Details |
|--------|---------|
| **Purpose** | Central routing point for all cross-platform communication — IBAN validation, banking operations, webhook management |
| **Technology** | Python Flask application (not Frappe-based), deployed separately |
| **Key functions** | IBAN validation for ownership transfers, webhook notification delivery, authentication management per consumer platform |
| **Consumers** | Ta7akum, Syarah.com, Mazad, and other internal platforms connect through SingleView |

---

## Where ERPNext Fits in the Syarah Ecosystem

```
╔═══════════════════════════════════════════════════════════════╗
║                    CUSTOMER-FACING                            ║
║   Syarah.com (Website & Apps)    Mazad (Auctions)            ║
╚═══════════════════════════╦═══════════════════════════════════╝
                            ║
                 ┌──────────╨──────────┐
                 │   SingleView API    │ ← Integration Middleware
                 │  (IBAN · Webhooks)  │
                 └──────────╥──────────┘
                            ║
╔═══════════════════════════╩═══════════════════════════════════╗
║                        ERPNext                                ║
║  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────┐  ║
║  │  Connector   │  │  Sales App   │  │  Sourcing App       │  ║
║  │  (300+ docs) │  │  (25 docs)   │  │  (Sourcing CRM)     │  ║
║  └─────────────┘  └──────────────┘  └─────────────────────┘  ║
╚═══════════════════════════╦═══════════════════════════════════╝
                            ║
         ┌──────────────────╬──────────────────┐
         ▼                  ▼                  ▼
  ┌────────────┐   ┌──────────────┐   ┌──────────────┐
  │ Syarah Ops │   │   Ta7akum    │   │  Fleet App   │
  │  (Mobile)  │   │ (Admin Panel)│   │ (Sourcing)   │
  └────────────┘   └──────────────┘   └──────────────┘
```

### External Services Connected to ERPNext

| Service | What It Does | Integration Type |
|---------|-------------|-----------------|
| **Five9** | Cloud call center — inbound/outbound calls, recordings | Cron job every 2 minutes syncs calls |
| **WhatsApp** | Customer messaging — appointment confirmations, status updates | Event-driven via Blueprint engine |
| **Mojaz** | Government vehicle history reports (VIN lookup) | API call during sourcing inspections |
| **ZATCA** | Saudi e-invoicing tax authority | Cron job every 10 minutes processes invoices |
| **Moyasar** | Online payment gateway | Payment confirmations create Payment Entries |
| **E-Workshop** | External workshop management system | Bidirectional API (`open_work_order`/`close_work_order`) |
| **Ertah** | External consignment/workshop platform | Fixing Permit job sync |
| **Zoho CRM** | Customer relationship management | Per-car sync flag controls data sharing |
| **Google BigQuery** | Analytics data warehouse | Sales maintenance data pushed every 30 minutes |
| **Firebase** | Inspection templates and mobile app config | Templates loaded by Syarah Ops mobile app |
| **MongoDB** | Real-time log storage | API logs, error logs, Syarah logs pushed in real-time |

---

## The Car's Journey Through ERPNext

Every car that enters Syarah's inventory follows this path through the system:

```
1. SOURCING (Doc 02)
   Fleet dealer offer / Individual "Sell My Car" / Auction redirect
   → Purchase Requisition → Purchase Order → Purchase Receipt
   
2. PRICING (Doc 03)
   → Auto-pricing engine evaluates → Manual review if flagged
   → Price confirmed and published
   
3. PREPARATION PIPELINE (Doc 03)
   Pending Receival → Pending Polish → Pending Photography → Pending Posting → Published
   (SLA monitored at each stage)
   
4. SALE (Doc 04)
   Customer buys on Syarah.com or wins Mazad auction
   → Sales Order created (linked to Ta7akum Order ID)
   → Sales Invoice (ZATCA e-invoicing)
   → Payment Entry
   
5. DELIVERY (Doc 07)
   → Shipping Order created (inbound/internal/outbound)
   → Ownership Transfer (Tanazul documents)
   → Car delivered
   
6. AFTER-SALES (Doc 06)
   → Warranty claims (if covered → repair → compensation)
   → Vehicle returns (13+ status pipeline → inspection → refund or workshop)
   → Maintenance requests
```

---

## Background Automation — What Runs Automatically

ERPNext runs a significant amount of business logic automatically without any human action. Understanding this is critical because these automations affect operational behavior.

### Scheduled Jobs (Cron)

| Frequency | What Runs | Business Impact |
|-----------|----------|-----------------|
| **Every minute** | Blueprint scheduled events | Workflow automation engine — triggers messages, status changes, task creation based on rules |
| **Every 2 minutes** | Five9 call processing, call verification, recording sync | Call center data stays current in ERPNext |
| **Every 10 minutes** | ZATCA invoice clearance, Ertah fixing permit sync, GL entry fixes, item re-queue | Tax compliance, workshop sync, data integrity |
| **Every 15 minutes** | Appointment auto-cancellation, IBAN extraction retry | Inspection scheduling maintenance |
| **Every 30 minutes** | BigQuery data push, Sales Invoice XML generation | Analytics and compliance |
| **Hourly** | Stock reconciliation patches, Sales Invoice Ta7akum queue, Ertah permit processing | Cross-platform data sync |
| **Daily at midnight** | Inspector slot creation, company slot creation | Next-day scheduling preparation |
| **Daily at 3:00 AM** | Customer payment request expiration check, old report cleanup | Housekeeping |
| **Daily at 7:00 AM** | Item price suggestions, review checks, requests history refresh | Daily operational preparation |
| **Daily at 7:05 AM** | Appointment SMS confirmation messages | Customer reminders |
| **Daily at 8:30 AM** | Test appointment cancellation, Swagger doc update, overdue reservation cancellation | Cleanup and maintenance |
| **Daily at 9:00 AM** | Automatic outward payment request creation | Vendor payments |
| **Daily** | Automatic period closing, Blueprint daily events, Ta7akum log cleanup, expired signature voiding | Financial operations, automation, cleanup |
| **Weekly** | Optimized log cleanup | Database maintenance |

### Document Event Hooks

When users create, edit, or submit certain records, automatic actions fire. Key hooks include:

| When | What Happens |
|------|-------------|
| **Stock bin updates** | Triggers product sync to Syarah.com (car availability) |
| **Sales Invoice submitted** | Logs purchase/sales data for audit trail |
| **Purchase Receipt submitted** | Updates car's stock status (car officially "in Syarah's inventory") |
| **Purchase Invoice submitted** | Same stock status update + audit logging |
| **Delivery Note submitted** | Triggers delivery-related actions |
| **File uploaded** | Automatically pushes file to S3 cloud storage |
| **File deleted** | Automatically removes from cloud storage |
| **Inspector/Event changes** | Recalculates inspector appointment slot availability |
| **API Call Log created** | Real-time push to MongoDB for analytics |

---

## Blueprint — The Workflow Automation Engine

The **Blueprint** system is ERPNext's internal automation engine. It runs **every minute** and executes event-driven actions based on configurable rules. Think of it as "if X happens, automatically do Y."

A Blueprint rule consists of:
- **Trigger condition**: What event or state change activates the rule (e.g., return order status changes to "In Inspection").
- **Direct events**: Actions taken immediately (e.g., send a WhatsApp message).
- **Conditional events**: Actions taken only if certain conditions are met.
- **Resolution events**: Actions to resolve or close the workflow.
- **Scheduled jobs**: Time-delayed actions (e.g., send a reminder in 24 hours if no response).
- **Logs**: Full audit trail of every Blueprint execution.

Blueprints power critical operational automations including customer notifications, task creation for specific teams, escalation alerts, and status-change cascades.

---

## Custom Report & Dashboard Inventory

### 12 Dashboard Pages

| Dashboard | What It Shows | Primary Users |
|-----------|-------------|---------------|
| **All-in-One Dashboard** | Key metrics across all business areas | Operations managers |
| **Cars Inventory Dashboard** | Real-time car inventory — locations, statuses, aging | Warehouse, operations |
| **Appointment Availability** | Inspector scheduling — available slots, capacity | Scheduling team |
| **Fleet Used Cars Sourcing** | Procurement pipeline — deals, requisitions, conversions | Procurement team |
| **Requests Dashboard** | Aggregated incoming requests (sourcing, returns, warranty) | Multiple teams |
| **Inventory Taking Process** (×2) | Physical count audit — assigned, completed, discrepancies | Warehouse team |
| **New Fleet App** | Fleet deal management | Procurement team |
| **Metabase Dashboard** | External BI tool for complex analytics | Management, analysts |
| **AAC Dashboard** | Special-purpose dashboard | Specific team |
| **Freshdesk Widget** | Customer support ticket integration | Support team |

### 25+ Custom Reports

Reports are organized by business area across inventory, pricing, financial statements, sourcing, sales, compliance, and logistics. Each report is detailed in **Doc 10**.

---

## Document Map — Full Documentation Set

| Doc # | Title | Primary Teams | Scope |
|-------|-------|--------------|-------|
| 01 | Platform Overview (this doc) | Everyone | Architecture, apps, automation, ecosystem |
| 02 | [Car Sourcing & Procurement](./02-car-sourcing-and-procurement.md) | Procurement, Inspectors | Fleet, individual, auction sourcing; procurement chain |
| 03 | [Inventory, Pricing & Car Pipeline](./03-inventory-and-car-pipeline.md) | Warehouse, Pricing, Operations | Stock, locations, pricing engine, preparation pipeline |
| 04 | [Sales & Order Management](./04-sales-and-order-management.md) | Sales, Finance | Sales orders, invoicing, payments, reservations |
| 05 | [Finance & Accounting](./05-finance-and-accounting.md) | Finance | ZATCA, cost tracking, multi-company, payment workflows |
| 06 | [Workshop, Warranty & Returns](./06-workshop-and-after-sales.md) | Workshop, Returns, Warranty | Fixing permits, work orders, returns pipeline, warranty claims |
| 07 | [Shipping & Logistics](./07-shipping-and-logistics.md) | Logistics | Shipping orders, ownership transfer, document processing |
| 08 | [CRM, Communications & Call Center](./08-crm-and-customer-support.md) | Sales, CRM, Call Center | Five9, WhatsApp, dual CRM, contacts |
| 09 | [Platform Integrations & Automation](./09-platform-integrations.md) | Technical, Operations | Sync engine, webhooks, Blueprint, API architecture |
| 10 | [Reporting & Dashboards](./10-reporting-and-dashboards.md) | All teams | Reports, dashboards, configuration |

---

*Verified against: `syarahconnector` repository — `hooks.py` (19 KB, 453 lines: 17 override classes, 48+ doc events, 27+ scheduler events), `api_helper/` directory (mobile_api.py 540 KB, apis.py 380 KB, vue_api.py 144 KB, final_appointment_apis.py 29 KB), doctype directory (330+ entries), report directory (25+ reports), page directory (12 custom pages), cron_jop/ directory (27 scheduled jobs), overrides/ directory (17 override files), client_scripts/form/ (25 form scripts), sync modules. `syarah-sales` repository — `hooks.py` (310 lines), `syarah_sales/doctype/` (25 doctypes), `fcrm/` (Frappe CRM frontend). `syarah_sourcing` repository — `hooks.py`, `fcrm_sourcing/` (sourcing CRM frontend). `syarah-flask` repository — Flask-based SingleView API with webhook management.*

# ERPNext (Ta7akum ERP) — Platform Documentation

> Comprehensive documentation of the ERPNext instance at [qa-erp.ta7akum.com](https://qa-erp.ta7akum.com) — the operational backbone for Syarah's car sourcing, inventory, sales, workshop, and financial operations.

## Platform Overview

| Attribute | Details |
|-----------|---------|
| **URL** | [qa-erp.ta7akum.com](https://qa-erp.ta7akum.com) |
| **Framework** | ERPNext (built on Frappe Framework) |
| **Custom Apps** | `syarahconnector` (~280 doctypes), `syarah-sales` (22 doctypes), `syarah_sourcing` |
| **Integration Hub** | SingleView API — `syarah-flask` Flask app (`qa-singleview.ta7akum.com`) |
| **Code Repos** | `syarahconnector`, `syarah-sales`, `syarah_sourcing`, `syarah-flask` |
| **Related Systems** | Ta7akum Admin, Syarah Frontend, Mazad, Syarah Ops, Zoho, E-Workshop, Mojaz, Five9, Fleet App |
| **Key Entities** | Items (29,703 cars), Sales Orders (4,938), Contacts (95,369), Inspection Appointments (14,154) |

## Business Purpose

ERPNext serves as the **operational ERP** for the entire Syarah ecosystem. It manages:
- **Car Sourcing** — Fleet & individual used car procurement
- **Inventory** — Stock tracking, warehouse management, car location tracking
- **Car Pipeline** — Pricing → Polish → Photography → Publishing
- **Sales & Finance** — Sales orders, invoicing, payments, and accounting
- **Workshop** — Maintenance, refurbishment, spare parts
- **Post-Sale** — Warranty claims, vehicle returns, customer support
- **Integration** — Bi-directional sync with Ta7akum, Syarah.com, Mazad, and Zoho

## Documentation Index

### 01 — Car Sourcing & Procurement

| File | Description |
|------|-------------|
| [Fleet Sourcing](01-sourcing/fleet-sourcing.md) | Fleet-level car procurement, purchase requisitions, external Fleet app |
| [Individual Car Process](01-sourcing/individual-car-process.md) | Individual car requests, inspection appointments, Mojaz integration |
| [Buying & Procurement](01-sourcing/buying-procurement.md) | Purchase orders, supplier management, procurement tracking |

### 02 — Inventory & Car Pipeline

| File | Description |
|------|-------------|
| [Car Pricing](02-inventory/car-pricing.md) | Price evaluation, bulk adjustments, pricing review |
| [Cars Publishing](02-inventory/cars-publishing.md) | Receival → Polish → Photography → Posting pipeline |
| [Receiving & Tracking](02-inventory/receiving-tracking.md) | SLA monitoring, publishing timeline, bottleneck identification |
| [Stock & Warehouse](02-inventory/stock-warehouse.md) | Stock entries, delivery notes, inventory reports, car locations |

### 03 — Sales & Finance

| File | Description |
|------|-------------|
| [Sales Orders](03-sales-finance/sales-orders.md) | Sales orders with Ta7akum/Mazad linking, dealer subscriptions |
| [Accounting](03-sales-finance/accounting.md) | Chart of accounts, invoicing, Syarah-specific financial reports |
| [Payments](03-sales-finance/payments.md) | Payment requests, payables, receivables, payment reconciliation |

### 04 — Workshop & After-Sales

| File | Description |
|------|-------------|
| [Syarah Workshop](04-workshop/syarah-workshop.md) | Work orders, maintenance requests, full refurbishment |
| [Spare Parts](04-workshop/spare-parts.md) | Parts procurement, stock tracking |
| [Warranty](04-workshop/warranty.md) | Warranty claims lifecycle management |
| [Returns](04-workshop/returns.md) | Vehicle return process, inspection, compensation |

### 05 — Shipping & Logistics

| File | Description |
|------|-------------|
| [Shipping Management](05-logistics/shipping.md) | Inbound/outbound/internal shipping, Tanazul documents |

### 06 — CRM & Support

| File | Description |
|------|-------------|
| [CRM](06-crm-support/crm.md) | Leads, deals, contacts, assignment rules |
| [Support](06-crm-support/support.md) | Issues, SLAs, maintenance visits |

### 07 — Integrations

| File | Description |
|------|-------------|
| [Integration Map](07-integrations/integration-map.md) | Complete mapping of ERPNext ↔ Ta7akum ↔ Syarah ↔ Mazad integrations |

### 08 — Standard ERPNext Modules

| File | Description |
|------|-------------|
| [Standard Modules](08-standard-modules/standard-modules.md) | Projects, Quality, Manufacturing, Assets, HR |

---

## System Architecture (Code-Verified)

```mermaid
graph TB
    subgraph "Customer-Facing"
        SY[Syarah.com Frontend]
        MZ[Mazad.syarah.com]
    end
    
    subgraph "Admin & Operations"
        TA[Ta7akum Admin Panel]
        FL[Fleet Sourcing App]
        OPS[Syarah Ops Mobile]
    end
    
    subgraph "ERPNext — 3 Frappe Apps"
        SC["syarahconnector\n~280 doctypes\n18 overridden classes"]
        SS["syarah-sales\n22 doctypes\nFrappe CRM"]
        SSR["syarah_sourcing\nSourcing CRM"]
        ERP_CORE["Core ERPNext Modules\nAccounting · Stock · Buying · Selling"]
    end
    
    subgraph "SingleView — Flask App"
        SV["syarah-flask\nadmin routes: 106.8KB\nwebhook routes: 19.7KB\nIBAN · Banking · Auth"]
    end
    
    subgraph "External Services"
        ZO[Zoho CRM]
        MJ[Mojaz]
        F9[Five9]
        EW[E-Workshop]
        ZT[ZATCA e-Invoicing]
    end
    
    SY <-->|Car listings, orders| SV
    MZ <-->|Auction results, orders| SV
    TA <-->|Order management, status| SV
    FL -->|Deals & sourcing| SC
    OPS <-->|Inspections, photos, check-in/out| SC
    
    SV <--> SC
    SC <--> ERP_CORE
    SS <--> ERP_CORE
    SSR <--> SC
    
    SC <-->|CRM sync| ZO
    SC <-->|Vehicle history| MJ
    SC <-->|Call center| F9
    SC <-->|Workshop ops| EW
    SC -->|e-Invoicing| ZT
```

## Code Repos & Custom Apps

### Repo: `syarahconnector` (Main ERP App)

The core Frappe app containing **~280 custom doctypes**, 18 overridden ERPNext standard classes, and the bulk of business logic.

| Category | Key Doctypes | Count |
|----------|-------------|-------|
| **Car Master Data** | Cars, Car Make, Car Model, Car Trim, Car Color, Car Template, Car Shapes | ~15 |
| **Pricing** | Car Pricing Evaluator, Pricing Config, Bulk Adjustment, Price Suggestions | ~12 |
| **Inspections** | Inspection Appointment, Cars Inspection, Inspector, Inspection Rules, Daily Inspector Slots | ~20 |
| **Purchasing** | Used Cars Purchase Requisition, Individual Purchase Request, Buying Recommendation Review | ~15 |
| **Shipping** | Shipping Order, Shipping Request, Car Carrier Trailer, Item Location Ledger Entry | ~10 |
| **Workshop** | Car Work Order, Fixing Permit, Maintenance Expense, Spare Parts Request | ~15 |
| **Documents** | Document Upload, AI Documents, AI Extraction Retry, Document Signature Template | ~10 |
| **Integration** | Singleview Connector Settings, Ta7akum Integration, Ertah Settings, Mazad Config, E-Workshop Settings | ~10 |
| **Sales** | Business Sales Orders, Dealer Subscription, Sales Performance | ~10 |
| **Warranty/Returns** | Syarah Warranty Claim, Return Order, Return Process Settings, Warranty Claim Log | ~8 |
| **CRM** | Call Logs, Five9 Calls, Communication Log, Leads Sources, WhatsApp Event/Log | ~10 |
| **Blueprint/Workflow** | Blueprint, Blueprint Block Row, Workflow Documents, Workflow Event | ~12 |
| **ZATCA** | ZATCA Config (e-invoicing compliance) | ~1 |
| **Mobile/Ops** | Mobile App Module, Has Mobile Role, Mobile App Site Data, QR Code Batch | ~5 |
| **Inventory Taking** | Inventory Taking, Inventory Checking, Inventory Status | ~4 |

**18 Overridden ERPNext Classes** (in `overrides/`):
`Item` (20.7KB), `Sales Order` (15.4KB), `Sales Invoice` (45KB), `Purchase Invoice` (48.4KB), `Purchase Order` (15.5KB), `Purchase Receipt` (19.2KB), `Stock Entry` (24.6KB), `Payment Entry` (9.8KB), `Task` (39.2KB), `Workflow` (24.3KB), `Customer`, `User`, `Bank Account`, `Stock Reconciliation`, `Payment Reconciliation`, `ToDo`, `Assignment Rule`, `Email Queue`

**27 Custom Reports** including: Cars Inventory, Car Publishing Tracking, Fleet Sales Orders, Inspectors Productivity, KPIs Dashboard, Spare Key Task, Syarah Balance Sheet, Profitability Analysis

**12 Custom Pages** including: All-in-One Dashboard, Appointment Availability, Cars Inventory Dashboard, Fleet Used Cars Sourcing, Inventory Taking Process, Requests Dashboard, Metabase Dashboard

### Repo: `syarah-sales` (Sales App)

Separate Frappe app (module: `Syarah Sales`) with **22 doctypes** focused on the sales workflow:

| Doctype | Purpose |
|---------|---------|
| `Syarah Sales Order` | Custom sales order view/logic |
| `Syarah Warranty` / `Syarah Warranty Configuration` | Warranty management |
| `VAS Items` / `VAS Items Settings` / `VAS Items Table` | Value-added services |
| `Shipping Configuration` | Shipping workflow config |
| `Sales App Settings` / `Sales View Settings` | UI and workflow settings |
| `Car Documents` / `Sales Documents Config` / `Sourcing Documents Config` | Document management |
| `Cars Purchase Request` / `Syarah Purchase Request` | Purchase request flow |
| `Sales Payments` | Payment tracking |
| `Status Log` / `Workflow Step Icon` | Workflow visualization |
| `Sales Car Items` / `Sales Fields Layout` / `Sales Dropdown Item` | UI customization |

Also includes: `fcrm/` (Frappe CRM integration for sales pipeline)

### Repo: `syarah_sourcing` (Sourcing App)

Separate Frappe app (module: `Syarah Sourcing`) focused on car procurement CRM:
- Contains `fcrm_sourcing/` — Frappe CRM integration for sourcing pipeline
- Leverages `syarahconnector` doctypes for actual sourcing operations

### Repo: `syarah-flask` (SingleView API)

A **standalone Flask web application** (NOT a Frappe app) serving as the integration middleware:

| Component | File | Size | Purpose |
|-----------|------|------|---------|
| Admin API | `app/admin/routes.py` | 106.8KB | Full admin API for all integrations |
| User API | `app/user/routes.py` | 26.7KB | User-facing API endpoints |
| Webhook Routes | `app/webhook/routes.py` | 19.7KB | Webhook forwarding and processing |
| Data Models | `app/models/` | 13 files | Bank accounts, service consumers, IBAN validation, webhook settings |
| Auth | `app/utils/authenticate_consumer.py` | 7.5KB | Service consumer authentication |
| Logging | `app/utils/singleview_logger.py` | 22.6KB | Comprehensive API logging |

Key models: `BankAccount`, `VirtualBankAccount`, `ServiceConsumer`, `ServiceConsumerPermission`, `WebhookSettings`, `WebhookNotificationLog`

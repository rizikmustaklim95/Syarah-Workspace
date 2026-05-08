# ERPNext — Platform Integrations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `syarahconnector` codebase via Syarah MCP)

---

## Overview

ERPNext is the most connected system in the Syarah ecosystem. It integrates with every internal platform and several external services through a centralized middleware layer (SingleView API), direct API connections, and background synchronization jobs. This document maps all integration points with verified operational detail.

**Key fact**: The integration layer is massive. Product sync alone is 43.9KB of logic, order sync is 19.5KB, and the `syarah-flask` middleware provides the SingleView API that routes all platform-to-platform communication. Every API call is logged in the API Calls Log for audit and debugging.

---

## Integration Architecture

```mermaid
graph TB
    subgraph "Internal Platforms"
        SY["Syarah.com<br/>(Frontend)"]
        MZ["Mazad<br/>(Auctions)"]
        TA["Ta7akum<br/>(Admin Panel)"]
        OPS["Syarah Ops<br/>(Mobile App)"]
        KMP["KMP App<br/>(Customer Mobile)"]
        FL["Fleet App"]
    end

    subgraph "Central Middleware"
        SV["SingleView API<br/>(syarah-flask)"]
    end

    subgraph "ERPNext"
        ERP["ERPNext Core<br/>(syarahconnector)"]
    end

    subgraph "External Services"
        ZO["Zoho CRM"]
        MJ["Mojaz"]
        F9["Five9"]
        MY["Moyasar"]
        EW["E-Workshop"]
        ZT["ZATCA"]
        ER["Ertah"]
        WH["WhatsApp"]
        TM["Tamara"]
        IN["Infobip"]
    end

    SY <-->|"via"| SV
    MZ <-->|"via"| SV
    TA <-->|"via"| SV
    KMP <-->|"via"| SV
    SV <--> ERP
    OPS <-->|"direct API"| ERP
    FL --> ERP
    ERP <--> ZO & MJ & F9 & MY & EW & ZT & ER & WH & TM & IN
```

---

## The SingleView API (Integration Middleware)

### What Is SingleView?

SingleView is the **central middleware** that all platform-to-platform communication routes through. It's built as the `syarah-flask` application and provides a unified integration layer.

### SingleView Capabilities

| Capability | Business Impact |
|-----------|----------------|
| **Central routing** | Single integration point — all platforms connect to one system rather than each other directly |
| **Service authentication** | Each consuming platform has its own credentials, permissions, and rate limits |
| **IBAN validation** | Saudi bank account verification for ownership transfers and refund processing |
| **Webhook processing** | Real-time event notifications between platforms ("Webhook Data New" doctype stores incoming hooks) |
| **Comprehensive logging** | Full audit trail of all data flowing between systems — request, response, timestamps, status |
| **Banking operations** | Virtual bank account management and balance queries |
| **Mock testing** | "Mock IBAN Validation" doctype available for testing in non-production environments |

### Webhook Architecture

| Component | Description |
|-----------|-------------|
| **Webhook Data New** | Doctype storing incoming webhook payloads from external systems |
| **Event-based triggers** | Specific ERPNext events (e.g., order status change) fire webhooks to consuming platforms |
| **Payload processing** | Incoming webhooks are parsed and routed to the appropriate handler |
| **Retry logic** | Failed webhook deliveries are retried with exponential backoff |
| **Audit logging** | Every webhook (inbound and outbound) is logged with full payload for debugging |

---

## Internal Platform Integrations

### ERPNext ↔ Ta7akum Admin

Ta7akum is the operational admin panel used by Syarah's internal teams to manage orders, content, and customer operations.

| Data | ERPNext → Ta7akum | Ta7akum → ERPNext |
|------|-------------------|-------------------|
| **Car listings** | Sync flag pushes car data (specs, photos, pricing) to admin panel | — |
| **Orders** | Order status changes (`update-order-payment-status`, `update-return-flags`) | New orders created with `ta7akum_order_id` and `ta7akum_sales_order_id` |
| **Pricing** | Published prices from the pricing engine | — |
| **Inventory** | Real-time stock availability | — |
| **Order completion** | — | Completion checkbox updated when order is fulfilled |
| **Order type** | — | Cash/Finance classification synced |
| **Return status** | Return Order workflow transitions trigger Ta7akum API calls | — |
| **Payment status** | Payment Entry submission triggers payment status update | — |
| **Shipping documents** | — | Shipping documents issued via Ta7akum API |

#### Ta7akum-Specific Doctypes

| Doctype | Purpose |
|---------|---------|
| **Ta7akum Post** | Manages the content state of a car listing on Ta7akum — tracks sync status, post ID, and publication state |
| **Ta7akum Sales Order Step** | Tracks each step of an order as it progresses through Ta7akum's workflow — mapped to ERPNext's Sales Order Steps |
| **Ta7akum Updates** | Change notification tracking — logs every data change sent between ERPNext and Ta7akum for audit |
| **Send Invoices to Ta7akum Queue** | Asynchronous queue for invoice delivery — ensures invoices are reliably sent even during API downtime |

### ERPNext ↔ Syarah.com (Frontend)

The customer-facing website where cars are listed for sale and customers can browse, inquire, purchase, and manage their accounts.

| Data | ERPNext → Syarah.com | Syarah.com → ERPNext |
|------|---------------------|---------------------|
| **Car listings** | Sync flag publishes car data to the website | — |
| **Photos** | Professional photos pushed via publishing pipeline | — |
| **Specs & pricing** | All car details populate the listing page | — |
| **Availability** | Stock status (in stock / sold / reserved) | — |
| **Orders** | — | Customer purchases create Syarah Sales Orders |
| **Customers** | — | Customer sign-ups create Contact records |
| **Sell requests** | — | "Sell My Car" forms create Individual Opportunities |
| **Warranty claims** | — | Customer warranty filings create Warranty Request records |
| **Return requests** | — | Customer return requests create Return Order records |
| **Insurance requests** | — | Insurance quote requests create records in the Insurance Request workflow |

### ERPNext ↔ Mazad (Auction Platform)

The auction platform where used cars are sold through competitive bidding. See the [Mazad documentation](../Mazad/) for the full auction platform specification.

| Data | ERPNext → Mazad | Mazad → ERPNext |
|------|----------------|----------------|
| **Car data** | Shared Item records — same car inventory visible in both systems | — |
| **Auction config** | Mazad Config doctype controls integration settings | — |
| **Auction results** | — | Won auctions create Sales Orders linked via Mazad ID |
| **Deposits** | — | Bidder deposits recorded as partial payments |
| **Settlements** | — | Final auction payments reconciled against Sales Orders |

### ERPNext ↔ Syarah Ops (Mobile App)

The field operations app used by inspectors, photographers, warehouse staff, and workshop technicians.

| Data | ERPNext → Ops | Ops → ERPNext |
|------|--------------|--------------| 
| **Inspection tasks** | Appointments with GPS, time slots, car details via `syarahconnector.api_helper.mobile_api` | — |
| **Warehouse data** | Car stock information, QR codes, location data | — |
| **Workshop data** | Fixing permits, repair jobs, car work orders | — |
| **Shipped orders** | Shipping tracking data | — |
| **Drivers list** | Driver assignments for logistics | — |
| **Inspection reports** | — | Photos, checklists, damage assessments, cost estimates |
| **Check-in/check-out** | — | Field agent warehouse operations update Item Location Ledger |
| **Item location** | — | Physical car location updates via QR/VIN scanning |
| **Workshop completion** | — | Fixing Permit Job completion updates |

> [!NOTE]
> **Inspections Service**: While ERPNext manages inspection **appointments and scheduling**, a separate [Inspections Service](../Microservices/04-inspections-service.md) microservice handles **templates, findings, and ratings**. The [Multimedia Extractor AI](../Microservices/10-multimedia-extractor-ai.md) provides server-side AI damage detection via Gemini.

### ERPNext ↔ KMP App (Customer Mobile)

The customer-facing mobile application (Kotlin Multiplatform).

| Data | ERPNext → KMP | KMP → ERPNext |
|------|--------------|--------------|
| **Car listings** | Search results, car details, pricing | — |
| **Order status** | Real-time order tracking and delivery updates | — |
| **Orders** | — | Customer purchases from mobile app |
| **Warranty claims** | — | In-app warranty filing |
| **Financing** | Financing options and calculations | — |

### ERPNext ↔ Fleet App

| Data | Fleet App → ERPNext |
|------|-------------------|
| **Sourcing deals** | Fleet deals feed into Purchase Requisitions |
| **Fleet data** | Company fleet inventory details |

---

## External Service Integrations

### Zoho CRM

| Aspect | Details |
|--------|---------|
| **Purpose** | Customer relationship management — sales pipeline visibility and analytics |
| **Sync mechanism** | Per-car "Sync with Zoho" flag on each Item record |
| **Data exchanged** | Car data, lead/contact records, deal status |
| **Direction** | Bidirectional — sync flags on records control which direction data flows |
| **Sync jobs** | Background jobs keep data synchronized between ERPNext and Zoho |

### Mojaz (Vehicle History)

| Aspect | Details |
|--------|---------|
| **Purpose** | Government-backed vehicle history and inspection reports |
| **When used** | During individual car sourcing — inspector pulls Mojaz report by VIN |
| **Data exchanged** | VIN sent → vehicle history, accident records, ownership chain returned |
| **Direction** | Bidirectional API |

### Five9 (Cloud Call Center)

| Aspect | Details |
|--------|---------|
| **Purpose** | Customer service phone system — inbound/outbound calls, recordings |
| **Data exchanged** | Call logs, recordings (stored in S3), customer data for outbound calls |
| **Integration** | Three cron jobs every 2 minutes: `process_five9_calls`, `process_five9_call_verification`, `process_five9_recordings` |
| **Doctypes** | Five9 Calls, Five9 Doctypes, Inspector Calls |
| **Direction** | Bidirectional — Five9 → ERPNext for call data; ERPNext → Five9 for customer context |

### Moyasar (Payment Gateway)

| Aspect | Details |
|--------|---------|
| **Purpose** | Online payment processing for customer purchases on Syarah.com |
| **Data exchanged** | Payment confirmations → automatic Payment Entry creation in ERPNext |
| **Direction** | Moyasar → ERPNext (payment notifications) |

### E-Workshop (External Workshop System)

| Aspect | Details |
|--------|---------|
| **Purpose** | Detailed workshop operations management — technician scheduling, bay allocation |
| **Integration** | Bidirectional API — `open_work_order()` and `close_work_order()` events |
| **Linking** | Each Car Work Order stores an `eworkshop_id` linking to the E-Workshop job |
| **Auth** | Dedicated E-Workshop Settings doctype with token management |
| **Role split** | E-Workshop handles technician logistics; ERPNext handles approvals, costing, parts, SLAs |
| **Status** | ✅ Actively used — NOT legacy |

### ZATCA (Saudi E-Invoicing)

| Aspect | Details |
|--------|---------|
| **Purpose** | Saudi tax authority electronic invoicing — **mandatory** for all sales invoices |
| **Clearance flow** | Invoice submitted → status = "Pending" → cron processes → "Cleared" or "Failed" |
| **Cron job** | `create_zatc_invoice.py` — processes pending invoices ordered by `zatca_counter` |
| **QR codes** | ZATCA-compliant QR data generated per invoice; separate download cron |
| **Company naming series** | Each company's naming series has `enabled_for_integration` flags |
| **Return impact** | Return Orders check ZATCA clearance before allowing credit notes |
| **Direction** | ERPNext → ZATCA Saudi authority |

### Ertah (External Consignment/Workshop)

| Aspect | Details |
|--------|---------|
| **Purpose** | External consignment and workshop management for cars at third-party facilities |
| **Auth** | API credentials: Base Endpoint, App ID, App Key, Source Name |
| **Role mapping** | Individual Consignment Leader Role + Dealer Consignment Leader Role |
| **Service Centers** | Each Service Center has an `ertah_workshop_id` linking to Ertah location |
| **Direction** | Bidirectional — ERPNext ↔ Ertah API |

### WhatsApp (Customer Communication)

| Aspect | Details |
|--------|---------|
| **Purpose** | Primary customer messaging channel for notifications and updates |
| **Architecture** | 4 doctypes: WhatsApp Settings, WhatsApp Event, WhatsApp Parameter, WhatsApp Log |
| **Trigger** | Blueprint-driven — workflow state transitions trigger WhatsApp messages |
| **Auth** | Access key with expiration date (auto-rotated via cron) |
| **Direction** | ERPNext → WhatsApp API → Customer |

### Tamara (Buy-Now-Pay-Later)

| Aspect | Details |
|--------|---------|
| **Purpose** | Installment payment option for customers |
| **Impact** | Orders with `tamara_order` flag have different refund routing (refundable total = 0) |
| **Integration** | Tamara handles the payment schedule; ERPNext tracks the order flag |
| **Direction** | Bidirectional |

### Infobip (SMS/Communication)

| Aspect | Details |
|--------|---------|
| **Purpose** | SMS gateway for transactional messages and OTP |
| **Direction** | ERPNext → Infobip API → Customer |

---

## The Requests List — Cross-Platform Request Hub

The **Requests List** doctype (4,500+ lines of Python) is one of the largest and most critical doctypes in the system. It serves as a **unified request hub** that tracks cross-platform workflows spanning multiple ERPNext modules.

### What the Requests List Does

| Capability | Description |
|------------|-------------|
| **Unified workflow** | A single request can span sourcing, inspection, purchase, refurbishment, photography, shipping, and delivery |
| **Step tracking** | Each request has a `current_step_status` that advances through defined steps |
| **Five9 calls embed** | Each request can display its related Five9 call history inline |
| **Cross-doctype linking** | Links to Purchase Orders, Sales Orders, Shipping Orders, Inspection Tasks, and more |
| **Completion callbacks** | When linked Shipping Orders complete, the Requests List step auto-advances |
| **Insurance integration** | Insurance Request workflows linked to requests |

### Ownership Transfer → Requests List Chain

When a car purchase involves an individual seller:
1. **Individual Purchase Request** created
2. Purchase Order generated
3. **Ownership Transfer Order** created (tracks original owner, vehicle registration, expiry)
4. When ownership transfer completes → `ownership_transfer_completed()` callback → Requests List step advances
5. Car enters the standard pipeline (shipping, inspection, refurbishment, photography, publishing)

---

## Value-Added Services (VAS)

VAS products are upsell items sold alongside cars on Syarah.com and through the sales team.

| Component | Description |
|-----------|-------------|
| **VAS Items** | Product catalog — extended warranty, paint protection, window tinting, road service, etc. |
| **VAS Items Settings** | Configuration — which VAS items are active, pricing rules, eligibility criteria |
| **VAS Items Table** | Linking table that associates VAS items with Sales Orders and Sales Invoices |
| **VAS Item Groups** | Grouping for reporting — each group has a `custom_refundable` flag that determines refund eligibility in Return Orders |
| **Location** | VAS logic lives in the `syarah-sales` app (separate from `syarahconnector`) |

---

## Data Sync Configuration

### Sync Flags Per Car

Each car record (Item) carries flags that control what systems it's synced to:

| Flag | Target System | When Active |
|------|--------------|-------------|
| **Sync with Syarah** | Syarah.com | Car published for sale on the website |
| **Sync with Ta7akum** | Ta7akum Admin | Car data visible in the admin panel |
| **Sync with Zoho** | Zoho CRM | Car data shared with the CRM system |
| **Synced with E-Workshop** | E-Workshop | Car sent for workshop operations |

### Automated Sync Jobs

Key background processes that keep data synchronized across the ecosystem:

| Schedule | What Runs | Size (Logic) | Business Impact |
|----------|-----------|:------------:|----------------|
| **Continuous** | Product sync | 43.9KB | Cars always up-to-date across all platforms — photos, specs, pricing, availability |
| **Continuous** | Order sync | 19.5KB | Orders flow between platforms in real-time — status, payment, delivery |
| **Continuous** | Customer/supplier sync | — | Contact data consistent across ERPNext, Ta7akum, and Syarah.com |
| **Every 2 min** | Five9 call processing (3 jobs) | — | Call center data near-real-time in ERPNext |
| **Every 12 hours** | API key rotation | — | Security — prevents stale credentials |
| **Daily** | ZATCA XML generation and QR download | 9.4KB | Tax compliance — pending invoices processed |
| **Daily 9:00 AM** | Automatic payment requests | — | Vendor payments initiated on schedule |
| **Daily 7:05 AM** | Appointment SMS reminders | — | Customers reminded of inspection appointments |

---

## API Calls Log — Integration Audit Trail

Every external API call made by ERPNext is recorded in the **API Calls Log** doctype:

| Field | Description |
|-------|-------------|
| **API name** | Human-readable label for the call type |
| **Action** | What triggered the call |
| **Description** | Additional context |
| **Method type** | GET, POST, etc. |
| **Reference doctype** | Which document triggered the call |
| **Document name** | Specific document ID |
| **Request** | Full request URL and payload |
| **Response** | Full response body |
| **Response status** | HTTP status code or custom status |

This provides a complete audit trail for debugging integration issues and verifying that cross-platform operations completed successfully.

---

## Integration Health Monitoring

| System | Purpose |
|--------|---------|
| **API Calls Log** | Every SingleView and external API call logged with full request/response |
| **Webhook Data New** | All incoming webhook events recorded |
| **Datadog Settings** | Application performance monitoring — configured per workspace |
| **MongoDB Settings** | Analytics and logging database connection for third-party log aggregation |
| **Google Cloud Platform Settings** | Cloud infrastructure configuration for AI services and storage |
| **WhatsApp Log** | All outgoing WhatsApp messages tracked with delivery status |
| **Five9 Calls** | Call center activity monitored in near-real-time |

---

## Syarah Config — The Central Integration Settings

The **Syarah Config** singleton doctype contains all critical integration settings:

| Category | Settings |
|----------|---------|
| **Ta7akum** | Base URL, new URL, token, inspection app token |
| **Warranty** | Warranty cap amount (used for auto-calculation) |
| **API keys** | Various service authentication tokens |
| **Feature flags** | System-wide feature toggles |
| **Financial** | Default accounts, tax rules, cost center mappings |

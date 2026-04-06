# ERPNext — Platform Integrations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)

---

## Overview

ERPNext is the most connected system in the Syarah ecosystem. It integrates with every internal platform and several external services through a centralized middleware layer (SingleView API) and direct connections. This document maps all integration points.

---

## Integration Architecture

```mermaid
graph TB
    subgraph "Internal Platforms"
        SY["Syarah.com"]
        MZ["Mazad"]
        TA["Ta7akum"]
        OPS["Syarah Ops<br/>(Mobile)"]
        FL["Fleet App"]
    end

    subgraph "Central Middleware"
        SV["SingleView API"]
    end

    subgraph "ERPNext"
        ERP["ERPNext Core"]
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
    end

    SY <-->|"via"| SV
    MZ <-->|"via"| SV
    TA <-->|"via"| SV
    SV <--> ERP
    OPS <--> ERP
    FL --> ERP
    ERP <--> ZO & MJ & F9 & MY & EW & ZT & ER & WH
```

---

## Internal Platform Integrations

### ERPNext ↔ Ta7akum Admin

| Data | ERPNext → Ta7akum | Ta7akum → ERPNext |
|------|-------------------|-------------------|
| **Car listings** | Sync flag pushes car data to admin panel | — |
| **Orders** | Status changes reflected | New orders created with Ta7akum Order ID |
| **Pricing** | Published prices from pricing engine | — |
| **Inventory** | Real-time stock availability | — |
| **Order completion** | — | Completion checkbox updated |
| **Order type** | — | Finance/Cash classification |

### ERPNext ↔ Syarah.com

| Data | ERPNext → Syarah.com | Syarah.com → ERPNext |
|------|---------------------|---------------------|
| **Car listings** | Sync flag publishes car to website | — |
| **Photos** | Professional photos via publishing pipeline | — |
| **Specs & pricing** | All car details populate the listing | — |
| **Availability** | Stock status (in stock / sold) | — |
| **Orders** | — | Customer orders create Sales Orders |
| **Customers** | — | Sign-ups create Contact records |
| **Sell requests** | — | "Sell My Car" creates Individual Opportunities |
| **Warranty claims** | — | Customer claims create Warranty Requests |
| **Returns** | — | Return requests create Workshop Requests |

### ERPNext ↔ Mazad

| Data | ERPNext → Mazad | Mazad → ERPNext |
|------|----------------|----------------|
| **Car data** | Shared Item records — same car in both systems | — |
| **Auction results** | — | Won auctions create Sales Orders (linked via Mazad ID) |
| **Settlements** | — | Auction payments reconciled |

### ERPNext ↔ Syarah Ops (Mobile App)

| Data | ERPNext → Ops | Ops → ERPNext |
|------|--------------|--------------|
| **Inspection tasks** | Appointments with GPS, time slots, car details | — |
| **Shipped orders** | Warehouse tracking data | — |
| **Item information** | Car details for field reference | — |
| **Drivers list** | Driver assignments for logistics | — |
| **Inspection reports** | — | Photos, checklists, damage assessments |
| **Check-in/check-out** | — | Field agent location tracking |

> [!NOTE]
> **Inspections Service**: While ERPNext manages inspection **appointments and scheduling**, a separate [Inspections Service](../Microservices/04-inspections-service.md) microservice handles **templates, findings, and ratings**. The [Multimedia Extractor AI](../Microservices/10-multimedia-extractor-ai.md) provides server-side AI damage detection via Gemini.
| **Item location** | — | Physical car location updates |
| **Inventory search** | — | Car lookup from the field |

### ERPNext ↔ Fleet App

| Data | Fleet App → ERPNext |
|------|-------------------|
| **Sourcing deals** | Fleet deals feed into Purchase Requisitions |

---

## External Service Integrations

### Zoho CRM

| Aspect | Details |
|--------|---------|
| **Purpose** | Customer relationship management and sales pipeline |
| **Sync mechanism** | Per-car sync flag on each Item record |
| **Data exchanged** | Car data, lead/contact records |
| **Direction** | Bidirectional |

### Mojaz (Vehicle History)

| Aspect | Details |
|--------|---------|
| **Purpose** | Government-backed vehicle history and inspection reports |
| **When used** | During individual car sourcing — inspector pulls Mojaz report by VIN |
| **Data exchanged** | VIN out → vehicle history, accident records, ownership chain back |
| **Direction** | Bidirectional |

### Five9 (Cloud Call Center)

| Aspect | Details |
|--------|---------|
| **Purpose** | Customer service phone system |
| **Data exchanged** | Call logs, recordings, customer data for outbound calls |
| **Integration** | Calls linked to CRM records and customer profiles |
| **Direction** | Bidirectional |

### Moyasar (Payment Gateway)

| Aspect | Details |
|--------|---------|
| **Purpose** | Online payment processing for customer purchases |
| **Data exchanged** | Payment confirmations → Payment Entries in ERPNext |
| **Direction** | Moyasar → ERPNext |

### E-Workshop (External Workshop System)

| Aspect | Details |
|--------|---------|
| **Purpose** | Detailed workshop operations management (technician scheduling, bay allocation) |
| **Integration** | Bidirectional API — `open_work_order()` and `close_work_order()` events |
| **Linking** | Each Car Work Order stores an `eworkshop_id` linking to the E-Workshop job |
| **Auth** | Dedicated E-Workshop Settings doctype with token management |
| **Role split** | E-Workshop handles logistics; ERPNext handles approvals, costing, parts, SLAs |
| **Status** | ✅ Actively used — NOT legacy |

### ZATCA (Saudi E-Invoicing Compliance)

| Aspect | Details |
|--------|---------|
| **Purpose** | Saudi tax authority electronic invoicing — mandatory for all sales invoices |
| **Clearance flow** | Invoice submitted → status set to "Pending" → cron processes → Cleared or Failed |
| **Fields** | `zatca_status`, `zatca_qr_details`, `zatca_counter` on every Sales Invoice |
| **Cron job** | `create_zatc_invoice.py` — processes pending invoices ordered by counter, handles retries |
| **API** | `zatca_api.py` — validation and integration checking |
| **Report** | Sales Invoice Clearance Status — pipeline visibility |
| **Return impact** | Return Orders check ZATCA clearance status before allowing credit notes |
| **Direction** | ERPNext → ZATCA Saudi authority |

### Ertah (External Consignment/Workshop Platform)

| Aspect | Details |
|--------|---------|
| **Purpose** | External consignment and workshop management for cars at third-party facilities |
| **Auth** | API credentials: Base Endpoint, App ID, App Key, Source Name |
| **Role mapping** | Individual Consignment Leader Role + Dealer Consignment Leader Role |
| **Service Centers** | Each Service Center has an `ertah_workshop_id` linking to Ertah location |
| **Use case** | Cars sent to external workshops (not Syarah-owned) for specialist work |
| **Direction** | Bidirectional — ERPNext ↔ Ertah API |

### WhatsApp (Customer Communication Gateway)

| Aspect | Details |
|--------|---------|
| **Purpose** | Primary customer messaging channel for notifications and updates |
| **Gateway** | Configurable WhatsApp Gateway URL with message/receiver parameters |
| **Auth** | Access key with expiration date (auto-rotated) |
| **Logging** | Tracks: number requested, number sent, response status, full curl details |
| **Blueprint integration** | Workflow events trigger WhatsApp messages (e.g., status change → customer notification) |
| **Cron integration** | Appointment confirmation messages sent automatically |
| **Direction** | ERPNext → WhatsApp API → Customer |

### Ownership Transfer (Internal System)

| Aspect | Details |
|--------|---------|
| **Purpose** | Legal vehicle registration transfer between owners |
| **Triggered by** | Individual Purchase Requests (buying) and Return Orders (returns) |
| **Fields** | Original owner, vehicle registration ID, purchase date, purchase order, task owner, expiry date |
| **Callback** | `ownership_transfer_completed()` confirms completion in Requests List |

### Value-Added Services / VAS (Internal System)

| Aspect | Details |
|--------|---------|
| **Purpose** | Upselling add-on services at point of sale |
| **Doctypes** | VAS Items (catalog), VAS Items Settings (config), VAS Items Table (linked to orders) |
| **Examples** | Extended warranty, paint protection, window tinting |
| **Location** | `syarah-sales` app |

---

## The SingleView API (Integration Middleware)

All platform-to-platform communication routes through SingleView:

| Capability | Business Impact |
|-----------|-----------------|
| **Central routing** | Single integration point — simpler to maintain |
| **IBAN validation** | Saudi bank account verification for ownership transfers |
| **Service authentication** | Each consuming platform has its own credentials and permissions |
| **Webhook processing** | Real-time event notifications between platforms |
| **Comprehensive logging** | Full audit trail of all data flowing between systems |
| **Banking operations** | Virtual bank account management |

---

## Data Sync Configuration

### Sync Flags Per Car

Each car record carries flags that control what systems it's synced to:

| Flag | Target System | When Active |
|------|--------------|-------------|
| **Sync with Syarah** | Syarah.com | Car published for sale on website |
| **Sync with Ta7akum** | Ta7akum Admin | Car data visible in admin panel |
| **Sync with Zoho** | Zoho CRM | Car data shared with CRM system |
| **Synced with E-Workshop** | E-Workshop | Car sent for workshop operations |

### Automated Sync Jobs

Key background processes keep data synchronized:

| Schedule | What Runs | Business Impact |
|----------|-----------|-----------------|
| **Continuous** | Product sync (43.9KB of logic) | Cars always up-to-date across platforms |
| **Continuous** | Order sync (19.5KB of logic) | Orders flow between platforms in real-time |
| **Continuous** | Customer/supplier sync | Contact data consistent everywhere |
| **Every 12 hours** | API key rotation | Security — prevents stale credentials |
| **Daily** | ZATCA XML generation | Tax compliance |
| **Daily 9:00 AM** | Automatic payment requests | Vendor payments initiated on schedule |
| **Daily 7:05 AM** | Appointment SMS reminders | Customers reminded of inspection appointments |

---

## Integration Health Monitoring

| Monitoring | Purpose |
|-----------|---------|
| **API logging** | Every SingleView API call is logged with request/response |
| **Webhook logs** | All webhook events recorded |
| **Datadog** | Application performance monitoring |
| **MongoDB** | Analytics and logging database |
| **Google Cloud Platform** | Cloud infrastructure settings |

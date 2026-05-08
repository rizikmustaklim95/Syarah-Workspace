# Integration Map — ERPNext ↔ Ta7akum ↔ Syarah ↔ Mazad

> Complete mapping of how ERPNext integrates with all systems in the Syarah ecosystem.

## Architecture Overview

```mermaid
graph TB
    subgraph "Customer-Facing Platforms"
        SY["Syarah.com<br/>(Frontend)"]
        MZ["Mazad.syarah.com<br/>(Auctions)"]
    end
    
    subgraph "Admin & Ops Platforms"
        TA["Ta7akum<br/>(Admin Panel)"]
        FL["Fleet App<br/>(qa-fleet.ta7akum.com)"]
        OPS["Syarah Ops<br/>(Mobile App)"]
        EW["E-Workshop<br/>(External)"]
    end
    
    subgraph "ERPNext — 3 Frappe Apps"
        SC["syarahconnector<br/>(~280 doctypes)"]
        SS["syarah-sales<br/>(22 doctypes, Frappe CRM)"]
        SSR["syarah_sourcing<br/>(Sourcing CRM)"]
        ERP_CORE["Core Modules<br/>Accounting · Stock · Buying · Selling"]
    end
    
    subgraph "SingleView — Flask App (syarah-flask)"
        SV["admin routes: 106.8KB<br/>user routes: 26.7KB<br/>webhook routes: 19.7KB<br/>IBAN · Banking · Auth"]
    end
    
    subgraph "External Services"
        ZO["Zoho CRM"]
        MJ["Mojaz<br/>(Vehicle History)"]
        F9["Five9<br/>(Call Center)"]
        MY["Moyasar<br/>(Payments)"]
        ER["Ertah<br/>(Integration)"]
        ZT["ZATCA<br/>(e-Invoicing)"]
    end
    
    SY <-->|"Orders, Car Data, Pricing"| SV
    MZ <-->|"Auction Results, Orders"| SV
    TA <-->|"Order Management, Status"| SV
    FL -->|"Deals, Sourcing"| SC
    OPS <-->|"Inspections, Photos, Check-in/out"| SC
    EW <-->|"Workshop Data"| SC
    
    SV <--> SC
    SC <--> ERP_CORE
    SS <--> ERP_CORE
    SSR <--> SC
    
    SC <-->|"CRM Sync"| ZO
    SC <-->|"Inspection Reports"| MJ
    SC <-->|"Call Logs"| F9
    SC <-->|"Payment Processing"| MY
    SC <-->|"Data Sync"| ER
    SC -->|"e-Invoicing XML"| ZT
```

---

## Integration Hub: SingleView API (`syarah-flask`)

| Attribute | Value |
|-----------|-------|
| **URL** | `https://qa-singleview.ta7akum.com` |
| **Repo** | `syarah-flask` (Flask web application — **not** a Frappe app) |
| **Consumer ID** | `ERP` |
| **Purpose** | Central API + IBAN validation + banking middleware |
| **Config Doctype** | `Singleview Connector Settings` (in ERPNext) |

SingleView is more than just an API gateway — it's a full Flask application with:
- **Admin routes** (106.8KB) — comprehensive API for all platform integrations
- **User routes** (26.7KB) — user-facing endpoints
- **Webhook routes** (19.7KB) — webhook forwarding and processing
- **Own database models**: `BankAccount`, `VirtualBankAccount`, `ServiceConsumer`, `WebhookSettings`
- **Service consumer authentication**: API key/secret per consumer with permission controls
- **IBAN validation**: Validates Saudi bank IBANs for ownership transfers

---

## ERPNext ↔ Ta7akum Admin

### Data Flow: ERPNext → Ta7akum
| Data | Mechanism | Description |
|------|-----------|-------------|
| Car Listings | Sync flag `Sync With Thkm` on Item | Car data synced to Ta7akum |
| Sales Order Status | Automated updates | Order status changes reflected |
| Inventory Status | Real-time sync | Stock availability |
| Pricing | Via Car Pricing Evaluator | Published prices |

### Data Flow: Ta7akum → ERPNext
| Data | Mechanism | Description |
|------|-----------|-------------|
| Customer Orders | `Ta7akum Order Id` on Sales Order | New orders created |
| Order Type | `Ta7akum Order Type` field | Finance/Cash classification |
| Completion Status | `Ta7akum completed` checkbox | Order lifecycle tracking |

### Key Integration Fields on Sales Order
```
Ta7akum Order Id:    911351
Ta7akum Order Type:  Finance
Ta7akum completed:   ☑️
Order Link:          http://qa.ta7akum.com/new-online-finance...
```

### Config Doctype
`Ta7akum Integration Settings` — API URLs, credentials, and sync configuration.

---

## ERPNext ↔ Syarah.com Frontend

### Data Flow: ERPNext → Syarah.com
| Data | Mechanism | Description |
|------|-----------|-------------|
| Car Listings | Sync flag `Sync With syarah` on Item | Cars published to website |
| Car Photos | Via Cars Publishing pipeline | Professional photos |
| Car Specs | Car Master Data | Make, model, year, trim, color, etc. |
| Pricing | Car Pricing Evaluator | Listed price |
| Availability | Stock/Inventory status | In stock / sold |

### Data Flow: Syarah.com → ERPNext
| Data | Mechanism | Description |
|------|-----------|-------------|
| Customer Orders | Via SingleView API | Creates Sales Orders |
| Customer Data | Contact sync | Customer records in CRM |
| Individual Seller Requests | Via API | Creates Individual Opportunities |
| Warranty Claims | Via API | Creates Warranty Requests |
| Return Requests | Via API | Creates Workshop Requests |

---

## ERPNext ↔ Mazad

### Data Flow
| Data | Mechanism | Description |
|------|-----------|-------------|
| Auction Results | `Mazad ID` on Sales Order | Won auctions create Sales Orders |
| Car Data | Shared Item records | Auction cars are the same Items |
| Settlement | Financial entries | Auction payments reconciled |

### Config Doctype
`Mazad Config` — Auction platform integration settings.

---

## ERPNext ↔ Zoho CRM

| Data | Mechanism | Description |
|------|-----------|-------------|
| CRM Sync | `Sync With ZOHO` flag on Items | Car data shared with Zoho |
| Lead/Contact Sync | Via syarahconnector | CRM records exchanged |

---

## ERPNext ↔ External Services

### Mojaz (Vehicle History)
| Direction | Data |
|-----------|------|
| ERPNext → Mojaz | VIN Number for history lookup |
| Mojaz → ERPNext | Vehicle history and inspection report |

### Five9 (Call Center)
| Direction | Data |
|-----------|------|
| Five9 → ERPNext | Call logs, call recordings |
| ERPNext → Five9 | Customer data for outbound calls |
| Config | `Five9 Calls` and `Five9 Doctypes` |

### Moyasar (Payments)
| Direction | Data |
|-----------|------|
| Moyasar → ERPNext | Payment confirmations |
| Config | `Moyasar Payment` doctype |

### Ertah Integration
| Direction | Data |
|-----------|------|
| Bi-directional | Data synchronization (details in `Ertah Integration Settings`) |

### E-Workshop
| Direction | Data |
|-----------|------|
| ERPNext ↔ E-Workshop | Workshop operations sync |
| Config | `E-Workshop Settings`, `Synced With EWorkshop` flag on Items |

---

## Sync Flags on Item (Car) Records

Each car Item in ERPNext has these sync integration flags:

| Flag | Target System | Purpose |
|------|---------------|---------|
| `Sync With ZOHO` | Zoho CRM | CRM data exchange |
| `Sync With syarah` | Syarah.com | Frontend listing publication |
| `Sync With Thkm` | Ta7akum Admin | Admin panel data sync |
| `Synced With EWorkshop` | E-Workshop | Workshop system sync |

---

## Data Replication & Master-Replica Architecture

ERPNext uses a **Master-Replica database architecture** controlled by:
- `Master-Replica Config` doctype — global toggle + config
- `Master-Replica Doctypes` — which doctypes use replica reads
- `Master-Replica Log` — replication audit trail

This is implemented via **monkey-patching** Frappe's database methods at runtime (see `monkey_patches/master_replica_patches.py` in `syarahconnector`). Can be toggled via site config: `use_master_replica_patches` and `read_from_replica`.

---

## Sync Scripts (syarahconnector)

The following sync scripts handle data synchronization:

| Script | Size | Purpose |
|--------|------|---------|
| `sync_products.py` | 43.9KB | Car product data sync (largest sync script) |
| `sync_orders.py` | 19.5KB | Order sync (WooCommerce-style API) |
| `sync_purchase_orders.py` | 11.4KB | Purchase order sync |
| `sync_customers.py` | 7.0KB | Customer data sync |
| `sync_suppliers.py` | 7.2KB | Supplier data sync |
| `sync_car_makes.py` | 2.1KB | Car make master data |
| `sync_car_models.py` | 2.3KB | Car model master data |
| `sync_car_trims.py` | 2.5KB | Car trim master data |
| `sync_car_colors.py` | 2.2KB | Car color master data |
| `webhooks.py` | 44.7KB | Webhook handlers (inbound/outbound) |
| `zohoapi.py` | 9.7KB | Zoho CRM integration |

---

## Cron Jobs (from hooks.py)

| Schedule | Job | Purpose |
|----------|-----|---------|
| Every minute | `blueprint.execute_scheduled_events` | Blueprint workflow engine |
| Every 15 min | `cancel_appointment`, `retry_process_iban_extraction` | Appointment cleanup, IBAN retry |
| Daily midnight | `queue_create_inspector_slots`, `queue_create_company_slots` | Inspector scheduling |
| Daily 7:00 AM | `get_request_history` | Request tracking |
| Daily 7:05 AM | `send_appointments_confirmation_messages` | SMS appointment reminders |
| Daily 8:30 AM | `cancel_test_appointments`, `cancel_overdue_reservations` | Cleanup |
| Daily 3:00 AM | `check_customer_payment_requests_expiration`, `delete_old_prepared_reports` | Payment/report cleanup |
| Daily 9:00 AM | `create_outward_payment_requests` | Automatic payment requests |
| Every 12 hours | `update_access_key` | API key rotation |
| Daily | `get_stander_sales_invoices_xml` | ZATCA e-invoicing XML generation |

---

## ERPNext ↔ Syarah Ops Mobile App

| Data | Direction | Mechanism |
|------|-----------|-----------|
| Login/Auth | Ops → ERPNext | `api/mobile.py` with session ID auth |
| Inspection Tasks | ERPNext → Ops | Appointments with GPS, time slots, car details |
| Inspection Reports | Ops → ERPNext | Photos, checklist results, damage assessment |
| Check-in/Check-out | Ops → ERPNext | `create_check_in_entry()`, `create_check_out_entry()` |
| Shipped Orders | ERPNext → Ops | `get_shipped_orders()` for warehouse tracking |
| Item Location | Ops → ERPNext | `create_item_location_entry()` for car movements |
| Inventory Search | Ops → ERPNext | `search_item_records_inventory()` |
| Drivers List | ERPNext → Ops | `get_drivers_list()` for logistics |
| Item Info | ERPNext → Ops | `get_item_information()` for car details |

The mobile API (`api/mobile.py`, 17.1KB) proxies requests through the Frappe API to `syarahconnector.api_helper.mobile_api`.

---

## ZATCA e-Invoicing Integration

| Attribute | Details |
|-----------|---------|
| Config | `ZATCA Config` doctype |
| Override | `zatca_integration.py` in overrides |
| Cron | Daily XML generation via `get_stander_sales_invoices_xml` |
| Purpose | Saudi Arabia e-invoicing compliance (Fatoora) |

---

## Complete Integration Settings Doctypes

| Doctype | Purpose |
|---------|---------|
| `Singleview Connector Settings` | Main connector config (SingleView API) |
| `Ta7akum Integration Settings` | Ta7akum admin integration |
| `Ertah Integration Settings` | Ertah platform integration |
| `Mazad Config` | Mazad auction integration |
| `E-Workshop Settings` | E-Workshop sync config |
| `Fleet Used Cars Sourcing Settings` | Fleet sourcing config |
| `Individual Cars Process Setting` | Individual sourcing config |
| `MongoDB Settings` | MongoDB connection (for analytics/logging) |
| `GCP Config` | Google Cloud Platform settings |
| `Link Shortner Service Settings` | URL shortener for share links |
| `Datadog Settings` | APM and monitoring |
| `WhatsApp Settings` | WhatsApp messaging config |
| `ZATCA Config` | e-Invoicing compliance |
| `Workshop Module Settings` | Workshop KPIs and settings |
| `Cars Reservation Settings` | Car reservation config |
| `Return Process Settings` | Return workflow config |
| `Receiving and Publishing SLAs` | SLA configuration for car pipeline |

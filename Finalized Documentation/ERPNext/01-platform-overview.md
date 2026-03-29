# ERPNext — Platform Overview

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## What Is ERPNext?

ERPNext is **Syarah's operational backbone** — the enterprise resource planning (ERP) system that handles everything behind the scenes after a car is sourced and before (and after) it reaches a customer. While Ta7akum is the business team's control panel, ERPNext is where the operational machinery runs: inventory, finance, workshop, shipping, and after-sales.

Think of it as the **engine room** — it powers procurement, tracks every car's physical location, manages refurbishment, processes payments, handles shipping, and manages warranty claims and returns.

---

## Who Uses ERPNext?

| Team | What They Do in ERPNext |
|------|------------------------|
| **Procurement Team** | Source and purchase cars from fleet dealers, auctions, and individual sellers |
| **Pricing Team** | Evaluate and set selling prices for each car |
| **Warehouse Team** | Receive cars, track locations, manage stock transfers |
| **Workshop Team** | Refurbish cars, manage spare parts, execute maintenance work orders |
| **Logistics Team** | Arrange inbound, outbound, and internal car shipments |
| **Finance Team** | Process invoices, payments, reconciliation, and generate financial reports |
| **Returns Team** | Handle customer return requests through inspection and refund |
| **Warranty Team** | Process warranty claims from initial report to resolution |
| **CRM / Sales Team** | Manage leads, deals, contacts, and the sales pipeline |
| **Operations Manager** | Monitor SLAs, publishing pipeline health, and team performance dashboards |

---

## Where ERPNext Fits in the Syarah Ecosystem

```mermaid
graph TB
    subgraph "Customer-Facing"
        SY["Syarah.com<br/>(Website & Apps)"]
        MZ["Mazad<br/>(Auctions)"]
    end

    subgraph "Operations Hub"
        TA["Ta7akum<br/>(Admin Panel)"]
    end

    subgraph "Field Operations"
        OPS["Syarah Ops<br/>(Mobile App)"]
        FL["Fleet App<br/>(Sourcing Deals)"]
    end

    subgraph "Back-Office ERP"
        ERP["ERPNext<br/>(Inventory · Finance · Workshop · Shipping)"]
    end

    subgraph "Integration Middleware"
        SV["SingleView API<br/>(Central Hub)"]
    end

    SY <-->|"Orders, car data"| SV
    MZ <-->|"Auction results"| SV
    TA <-->|"Config, orders"| SV
    SV <-->|"All business data"| ERP
    OPS <-->|"Inspections, photos"| ERP
    FL -->|"Sourcing deals"| ERP
```

### ERPNext's Role by Business Function

| Business Function | ERPNext's Responsibility | Receives From / Sends To |
|-------------------|-------------------------|--------------------------|
| **Car Sourcing** | Purchase requisitions, purchase orders, supplier management | Fleet App sends deals; Syarah.com sends sell-my-car requests |
| **Car Pricing** | Price evaluation, bulk adjustments, pricing review | Prices published to Syarah.com via Ta7akum |
| **Inventory** | Stock tracking, warehouse management, car locations | Cars flow through receival → polish → photography → posting pipeline |
| **Workshop** | Work orders, refurbishment, spare parts, maintenance | Pre-sale refurbishment + post-sale warranty repairs |
| **Sales** | Sales orders, invoicing, delivery notes | Orders from Syarah.com and Mazad; linked to Ta7akum Order ID |
| **Finance** | Accounting, payments, reconciliation, financial reports | Payments from customers; payouts to suppliers |
| **Shipping** | Inbound/outbound/internal shipments, ownership transfer | Delivery status visible on Syarah.com |
| **After-Sales** | Warranty claims, vehicle returns, refunds | Claims from customers via Syarah.com |
| **CRM** | Leads, deals, contacts, call center integration | 95K+ contacts; Five9/Zoho integrations |

---

## The Car's Journey Through ERPNext

```mermaid
graph TD
    subgraph "1. SOURCING"
        A1["Fleet dealer submits offer"]
        A2["Individual seller via Syarah.com"]
        A3["Auction car (from Mazad)"]
    end

    subgraph "2. PROCUREMENT"
        B1["Purchase Requisition"]
        B2["Purchase Order"]
        B3["Purchase Receipt<br/>(Car enters inventory)"]
    end

    subgraph "3. PREPARATION"
        C1["Car Pricing<br/>(Price evaluation)"]
        C2["Workshop<br/>(Refurbishment & polish)"]
        C3["Photography<br/>(via Syarah Ops)"]
    end

    subgraph "4. PUBLISHING"
        D1["Content review<br/>(in Ta7akum)"]
        D2["Car goes live on<br/>Syarah.com or Mazad"]
    end

    subgraph "5. SALE & DELIVERY"
        E1["Sales Order created"]
        E2["Shipping arranged"]
        E3["Ownership transfer<br/>(Tanazul document)"]
        E4["Car delivered"]
    end

    subgraph "6. AFTER-SALES"
        F1["Warranty claims"]
        F2["Vehicle returns"]
        F3["Post-sale maintenance"]
    end

    A1 & A2 & A3 --> B1 --> B2 --> B3
    B3 --> C1 --> C2 --> C3
    C3 --> D1 --> D2
    D2 --> E1 --> E2 --> E3 --> E4
    E4 --> F1 & F2 & F3
```

---

## The SingleView API — Integration Middleware

All communication between ERPNext and external platforms goes through the **SingleView API**, a dedicated integration layer:

| What It Does | Business Impact |
|-------------|-----------------|
| Routes data between ERPNext and Ta7akum/Syarah.com/Mazad | Single point of integration, easier to manage |
| Handles banking operations (IBAN validation) | Ownership transfers require Saudi bank account verification |
| Manages authentication per consumer | Each platform has its own API credentials and permissions |
| Logs all API calls | Full audit trail of data flowing between systems |
| Processes webhooks | Real-time event notifications between platforms |

---

## Key Platform Metrics (Reference)

| Entity | Volume |
|--------|--------|
| Car items in system | ~29,700 |
| Sales orders | ~4,900 |
| Customer contacts | ~95,300 |
| Inspection appointments | ~14,100 |
| Purchase requisitions | ~16 active |
| Warranty claims | ~674 |
| Return requests | ~500+ |
| Spare parts work orders | ~960 |

---

## ERPNext Custom Extensions

ERPNext is extended with three custom applications built specifically for Syarah's car business:

| Custom App | Business Purpose |
|-----------|-----------------|
| **Syarah Connector** | Core business logic — sourcing, inspections, shipping, workshop, integrations (~280 custom record types) |
| **Syarah Sales** | Sales workflow — custom sales views, warranty management, document handling (22 custom record types) |
| **Syarah Sourcing** | Sourcing CRM — dedicated pipeline for car procurement leads and deals |

These extensions transform standard ERPNext (designed for generic manufacturing/trading) into a **purpose-built automotive operations platform**.

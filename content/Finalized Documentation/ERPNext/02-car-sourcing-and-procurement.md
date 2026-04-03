# ERPNext — Car Sourcing & Procurement

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Car sourcing is how Syarah's inventory gets filled. There are three distinct channels for acquiring cars, each with its own workflow and team. ERPNext manages the entire procurement lifecycle — from initial contact with a seller to the car entering Syarah's warehouse.

---

## Three Sourcing Channels

```mermaid
graph LR
    subgraph "Channel 1: Fleet Deals"
        F1["Dealer offers<br/>bulk inventory"]
        F2["Fleet App<br/>(deal management)"]
    end

    subgraph "Channel 2: Individual Sellers"
        I1["Person submits<br/>'Sell My Car' on Syarah.com"]
        I2["Inspector dispatched<br/>via Syarah Ops"]
    end

    subgraph "Channel 3: Auctions"
        A1["Unsold Mazad cars<br/>(80+ days on auction)"]
    end

    F1 --> F2 --> PR["Purchase<br/>Requisition"]
    I1 --> I2 --> PR
    A1 --> PR
    PR --> PO["Purchase<br/>Order"]
    PO --> REC["Car Received<br/>at Warehouse"]
```

---

## Channel 1: Fleet Sourcing (Bulk Purchases)

Fleet sourcing is the primary channel for acquiring used car inventory at scale from dealers and suppliers.

### How It Works

| Step | What Happens | Who's Involved |
|------|-------------|----------------|
| 1. Deal sourced | A fleet dealer offers cars for bulk purchase | Procurement team + Fleet App |
| 2. Deal evaluated | Team reviews the offer (price, condition, market demand) | Procurement team |
| 3. Buying recommendation | System generates data-driven sourcing suggestions based on inventory needs | System + pricing team |
| 4. Requisition created | A purchase requisition is created with deal value and car details | Procurement team |
| 5. Approval | Requisition reviewed and approved | Procurement manager |
| 6. Purchase order | Confirmed order sent to supplier | Procurement team |
| 7. Car received | Cars arrive at Syarah warehouse | Warehouse team |

### Fleet Sourcing Tools

| Tool | Business Purpose |
|------|-----------------|
| **Price Guide** | Reference pricing for sourcing decisions — helps evaluate if a deal is good |
| **Turnover Report** | Inventory turnover analytics — identifies which car types sell fast vs. slow |
| **Buying Recommendation** | Data-driven suggestions on what to buy based on demand and inventory gaps |

### Fleet App (External)

An external application at `fleet.ta7akum.com` serves as the front-line deal management tool:
- **Deal prefix**: AUC-XXXXX format
- **Data tracked**: Supplier, city, agent, deal status
- **Integration**: Deals created in the Fleet App feed into ERPNext as Purchase Requisitions

---

## Channel 2: Individual Car Sourcing (Sell-to-Syarah)

When individual car owners want to sell their car to Syarah, they submit a request through Syarah.com.

### Process Flow

```mermaid
graph TD
    A["Customer submits<br/>'Sell My Car' request<br/>on Syarah.com"] --> B{"Auto-Screening"}
    B -->|"Meets criteria"| C["Request enters<br/>pending queue"]
    B -->|"Doesn't meet criteria"| D["Auto-Rejected"]
    C --> E["Inspection appointment<br/>scheduled"]
    E --> F["Inspector visits<br/>car location via<br/>Syarah Ops app"]
    F --> G{"Inspector evaluation"}
    G -->|"Approved"| H["Purchase request<br/>created with<br/>pricing"]
    G -->|"Rejected"| I["Rejected by<br/>inspector"]
    H --> J{"Purchase decision"}
    J -->|"Approved"| K["Car added to<br/>Syarah inventory"]
    J -->|"Declined"| L["Offer declined"]
    K --> M["Enters preparation<br/>pipeline"]
```

### Auto-Rejection Criteria

The system automatically filters out cars that don't meet minimum thresholds, saving inspector time. Criteria typically include:
- Vehicle age limits
- Maximum mileage thresholds
- Condition requirements
- Market demand viability

### Inspection Appointment

When a car passes auto-screening:

| Detail | Description |
|--------|-------------|
| **Seller name** | Private seller's identity |
| **Car specs** | Make, model, year provided by seller |
| **Date & time slot** | Scheduled inspection time |
| **Location** | Seller's address with GPS coordinates/map link |
| **Inspector** | Assigned field inspector |
| **Status** | Assigned → Rescheduled → Inspected → Cancelled |

### Purchase Decision

After a successful inspection, the team evaluates:

| Factor | What's Assessed |
|--------|----------------|
| **Offered price (SAR)** | What Syarah will pay the seller |
| **Expected selling price (SAR)** | What the car can sell for on Syarah.com |
| **Estimated profit (SAR)** | Margin between purchase and selling price |
| **Supporting documents** | Vehicle registration, ID, any relevant paperwork |

### Mojaz Integration

**Mojaz** is a government-backed vehicle history service used during individual sourcing:
- Reports pulled by VIN number
- Provides accident history, ownership records, and technical inspection status
- Linked directly into the inspection process for verification

---

## Channel 3: Auction Sourcing

Cars that remain unsold on the Mazad auction platform for extended periods (typically 80+ days) may be redirected back into Syarah's direct purchase pipeline.

---

## Procurement Process (All Channels)

Regardless of the sourcing channel, the procurement flow follows these standard steps:

```mermaid
graph LR
    A["Purchase<br/>Requisition"] --> B["Purchase<br/>Order"]
    B --> C["Purchase<br/>Receipt"]
    C --> D["Purchase<br/>Invoice"]
    D --> E["Car enters<br/>inventory"]
    E --> F["Pricing<br/>pipeline"]
```

| Step | Business Purpose |
|------|-----------------|
| **Purchase Requisition** | Internal request to buy — includes car details, quantities, and estimated cost |
| **Purchase Order** | Confirmed commitment to the supplier — legally binding |
| **Purchase Receipt** | Physical confirmation that the car has arrived at the warehouse |
| **Purchase Invoice** | Supplier's invoice for payment processing |
| **Inventory entry** | Car is now a tracked stock item with location and status |

---

## Supplier Management

Every entity Syarah buys cars from is tracked as a supplier:

| Feature | Business Purpose |
|---------|-----------------|
| **Supplier profiles** | Master records for all dealers, auction houses, and individual sellers |
| **Supplier groups** | Categorize suppliers (Fleet Dealer, Individual, Auction House) |
| **Supplier scorecard** | Performance tracking with criteria-based ratings |
| **Scorecard variables** | Metrics used for evaluation (delivery speed, car quality, pricing) |
| **Linked history** | All purchase orders and invoices per supplier |

---

## Sourcing Reports

| Report | What It Shows |
|--------|-------------|
| **Inspectors Productivity** | Inspector efficiency and output metrics |
| **Procurement Reporting** | Procurement pipeline analytics |
| **All Completed Inspections** | Historical inspection data |
| **Won Opportunities** | Successful sourcing deals |
| **Purchased Cars Pending Shipping** | Cars bought but awaiting transport |
| **Inventory Report** | Current stock overview |
| **Cars Inventory Locations** | Physical location of each car |

---

## Cross-Platform Connections

| Connection | Data Flow |
|-----------|-----------|
| **Syarah.com → ERPNext** | "Sell My Car" requests create Individual Opportunities |
| **Fleet App → ERPNext** | Deals feed into Purchase Requisitions |
| **Mazad → ERPNext** | Unsold auction cars redirect to procurement |
| **Syarah Ops → ERPNext** | Inspectors submit reports and photos via mobile app |
| **ERPNext → Ta7akum** | Purchase data (sourcing history) visible in car listings |

# ERPNext — Inventory & Car Pipeline

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Once a car is purchased, it enters a structured preparation pipeline before becoming visible to customers on Syarah.com. ERPNext tracks every car's physical location, pricing status, and readiness stage — from warehouse receival through refurbishment and photography to publication.

---

## The Car Preparation Pipeline

Every purchased car moves through this pipeline:

```mermaid
graph LR
    A["Pending<br/>Receival"] --> B["Pending<br/>Polish"]
    B --> C["Pending<br/>Photography"]
    C --> D["Pending<br/>Posting"]
    D --> E["Published on<br/>Syarah.com"]
```

| Stage | Responsible Team | What Happens |
|-------|-----------------|-------------|
| **Pending Receival** | Warehouse team | Car has been purchased but hasn't physically arrived at the warehouse yet |
| **Pending Polish** | Workshop / Detailing team | Car received, needs cleaning, minor touchups, and detailing |
| **Pending Photography** | Photography team | Car polished, ready for professional photo shoot via Syarah Ops app |
| **Pending Posting** | Content / Publishing team | Photos taken, listing under review before going live |
| **Published** | Automated | Car is live on Syarah.com — visible to customers |

### SLA Monitoring

Operations managers have a real-time dashboard to monitor pipeline health:

| Metric | What It Shows | Why It Matters |
|--------|-------------|---------------|
| **Cars at each stage** | Count of cars pending at each pipeline step | Identifies bottlenecks (e.g., 177 cars stuck at polish) |
| **SLA compliance** | Whether each stage completes within target time | Flags when processing is too slow |
| **Days from Purchase to Post** | Average time from buying to publishing | Key operational KPI (~15 days average) |
| **Publishing volume** | Daily/monthly cars published | Measures team throughput |

### Bottleneck Identification

When cars accumulate at a specific stage (e.g., many cars pending photography but few pending polish), managers can:
- Reallocate staff to the bottleneck stage
- Prioritize high-value or aging inventory
- Investigate root causes (equipment issues, staffing, etc.)

---

## Car Pricing

### Price Evaluation Process

```mermaid
graph TD
    A["Car enters inventory"] --> B["Auto-pricing engine<br/>sets initial price"]
    B --> C{"Price acceptable?"}
    C -->|"Yes"| D["Price confirmed"]
    C -->|"No"| E["Flagged for<br/>manual review"]
    E --> F["Pricing evaluator<br/>reviews and adjusts"]
    F --> D
    D --> G["Price published<br/>to Syarah.com"]
```

### Pricing Tools

| Tool | Business Purpose |
|------|-----------------|
| **Car Pricing Evaluator** | Evaluate and set individual car prices based on market conditions |
| **Bulk Adjustment** | Batch update prices across multiple cars (e.g., seasonal markdown) |
| **Pricing Review Queue** | Cars flagged for pricing problems — need human review |
| **Adjustment Reasons** | Track why prices were changed (market shift, aging inventory, etc.) |
| **Price History** | Full audit trail of price changes per car |
| **Pricing Configuration** | Global rules and criteria for the pricing engine |

---

## Stock & Warehouse Management

### Cars as Inventory Items

Every car in the system is tracked as a stock item with:

| Information | Details |
|------------|---------|
| **Identity** | VIN number, plate number, make, model, year, trim |
| **Condition** | New or Used |
| **Ownership** | Syarah-owned or dealer consignment |
| **Location** | Current warehouse and specific storage spot |
| **Status** | Publication status (pending, published, sold) |

### Warehouse Structure

Cars are tracked across multiple physical locations:

| Warehouse Type | Purpose |
|---------------|---------|
| **Receiving warehouses** | Where cars first arrive (per city) |
| **Workshop warehouses** | Cars under refurbishment |
| **Photography/staging areas** | Cars ready for photo shoots |
| **Sales-ready warehouses** | Cars published and available for sale |

### Car Location Tracking

Beyond warehouse-level tracking, ERPNext provides granular location management:

| Feature | Business Purpose |
|---------|-----------------|
| **Item location** | Exact physical position of each car |
| **Location history** | Full log of every time a car moves |
| **Location types** | Categories of locations (showroom floor, parking lot, workshop bay) |
| **Shift-based tracking** | Location tracking per work shift |
| **Storage spots** | Individual parking spot or bay assignment |

### Inventory Operations

| Operation | What It Does |
|-----------|-------------|
| **Stock entry** | Record stock movements (receipt, transfer, issue) |
| **Stock reconciliation** | Match physical count with system records |
| **Stock aging** | Identify how long each car has been in inventory |
| **Inventory taking** | Physical count audits |
| **Periodic inspection** | Regular condition checks on stored cars |

---

## Inventory Reports

| Report | Business Value |
|--------|---------------|
| **Cars Inventory** | Complete view of all cars in stock |
| **Cars Inventory Locations** | Where every car is physically located |
| **Stock Balance** | Current levels by warehouse |
| **Stock Aging** | Age of inventory — identifies cars sitting too long |
| **Warehouse-wise Balance** | Stock split by warehouse location |
| **Cars Done Full Refurbishment** | Cars that completed manufacturing/refurbishment |
| **Cars Costing Summary** | Total cost breakdown per car |
| **Cars Periodic Inspection** | Regular inventory check results |

---

## Publishing Integration

When a car moves through the pipeline to "Published":

1. Car data syncs from ERPNext to Syarah.com
2. Professional photos (taken via Syarah Ops) accompany the listing
3. Pricing, specs, and condition data all populate the car listing page
4. The car becomes searchable and available for purchase

A sync flag on each car controls whether it appears on:
- **Syarah.com** — customer-facing website
- **Ta7akum** — admin panel for management
- **Zoho** — CRM data exchange

---

## Key Business Rules

1. **SLA enforcement** — Each pipeline stage has a target completion time; exceeding it triggers alerts
2. **Price auditing** — All pricing changes are logged with reason, who changed it, and when
3. **Physical verification** — Regular inventory counts ensure system records match actual stock
4. **Cost tracking** — Total cost (purchase + refurbishment + parts + logistics) tracked per car for profitability analysis

# 💰 Syarah North Star — Revenue

> **North Star**: Monthly Revenue
> **Natural Frequency**: Monthly (rolling 30-day)
> **Owner**: Entire organization

---

## Why Revenue?

Revenue is the single metric that captures the full business outcome. Every team's work either **grows** revenue (more orders, better conversion) or **protects** it (fewer returns, higher satisfaction, repeat customers).

The ⭐ **5-Star Completed Order Rating** is the most powerful L1 input metric — it represents customer satisfaction on retained orders (past 10-day trial) and drives retention, referrals, and repeat purchases.

---

## Unified Formula

```
Revenue = Monthly Completed Orders × Avg Order Value

Monthly Completed Orders = Monthly Total Orders × Order→Completed CR

Where:
  Monthly Total Orders     = f(Traffic, Shopping Funnel CR, Inventory Volume)
  Order→Completed CR       = f(⭐ 5-Star Rating Drivers)
  Avg Order Value           = f(Inventory Mix, Pricing Strategy)

⭐ 5-Star Rating Drivers:
  = f(Vehicle Quality, Delivery Speed, Purchase Experience, Post-Delivery Support)
```

---

## Metric Tree — L0 to L2

```mermaid
graph TB
    NS["💰 Monthly Revenue\n(North Star)"]

    subgraph L1["L1 — Direct Drivers"]
        ORDERS["🛍️ Monthly Total Orders\n(Shopping Team Focus)"]
        COMPLETION["📦 Order→Completed CR"]
        AOV["💵 Avg Order Value"]
    end

    subgraph L2_ORDERS["L2 — Order Volume Drivers"]
        TRAFFIC["Qualified Traffic\n(Marketing + SEO)"]
        FUNNEL_CR["Shopping Funnel CR\n(Sessions→Order)"]
        INVENTORY["Inventory Volume & Variety\n(Purchasing + Content)"]
    end

    subgraph L2_COMPLETION["L2 — Completion Rate Drivers (⭐ 5-Star)"]
        VEH_QUALITY["🚗 Vehicle Quality\n(Content + Workshop + Purchasing)"]
        DELIVERY_SPEED["🚚 Delivery Speed\n(Warehouse + Workshop + Logistics)"]
        PURCHASE_EXP["🤝 Purchase Experience\n(Sales + Financing + Operations)"]
        POST_DELIVERY["🎧 Post-Delivery Support\n(CS + Returns & Warranty)"]
    end

    subgraph L2_AOV["L2 — AOV Drivers"]
        INV_MIX["Inventory Mix\n(New vs Used, Segments)"]
        PRICING["Pricing Strategy\n(Purchasing)"]
    end

    ORDERS --> NS
    COMPLETION --> NS
    AOV --> NS

    TRAFFIC --> ORDERS
    FUNNEL_CR --> ORDERS
    INVENTORY --> ORDERS

    VEH_QUALITY --> COMPLETION
    DELIVERY_SPEED --> COMPLETION
    PURCHASE_EXP --> COMPLETION
    POST_DELIVERY --> COMPLETION

    INV_MIX --> AOV
    PRICING --> AOV
```

---

## Team → Revenue Mapping

| Team | Primary Lever | How It Affects Revenue |
|------|--------------|----------------------|
| **Shopping** | Monthly Total Orders | Customer funnel: Sessions → Browse → View → Checkout → Order |
| **Marketing** | Qualified Traffic | Paid & organic campaigns driving purchase-intent users |
| **SEO** | Organic Traffic | Right customers finding right cars via search |
| **New Cars Sales** | Order→Completed CR | Fast assignment & processing → fewer cancellations |
| **Used Cars Sales** | Order→Completed CR | Fast assignment & processing → fewer cancellations |
| **Financing** | Order→Completed CR | Approval rate & speed → fewer financing drop-offs |
| **Content** | Vehicle Quality + Inventory | Inspection accuracy, listing quality → expectation match |
| **Purchasing** | Inventory + AOV + GP | Volume, pricing, vehicle quality → supply + margin |
| **Warehouse** | Delivery Speed | Check-in/check-out speed → faster pipeline |
| **Workshop** | Delivery Speed + Quality | Prep turnaround + quality → faster, better deliveries |
| **Logistics** | Delivery Speed | Transit time → customer receives car sooner |
| **Operations** | Order→Completed CR | SLA coordination → smooth end-to-end process |
| **Customer Service** | Order→Completed CR | Issue resolution → saves borderline orders |
| **Returns & Warranty** | Revenue Protection | Fair handling → retained orders, fewer losses |
| **Accounting** | Revenue Integrity | Accurate invoicing on buy & sell → clean books |

---

## Supply → Demand → Revenue Flow

```
SUPPLY SIDE                        DEMAND SIDE
─────────────                      ────────────
┌─────────────────┐                ┌─────────────────┐
│  Purchasing     │                │  Marketing      │
│  (Source + Price)│                │  + SEO          │
└────────┬────────┘                │  (Drive Traffic) │
         │                         └────────┬────────┘
         ▼                                  │
┌─────────────────┐                         │
│  Warehouse      │                         │
│  (Receive)      │                         │
└────────┬────────┘                         │
         ▼                                  │
┌─────────────────┐                         │
│  Workshop       │                         │
│  (Prep & Polish)│                         │
└────────┬────────┘                         │
         ▼                                  ▼
┌─────────────────┐                ┌─────────────────┐
│  Content        │──── cars ────→ │  Shopping Team   │
│  (Inspect/List) │   on website   │  (Customer       │
└─────────────────┘                │   Funnel)        │
                                   └────────┬────────┘
                                            │ orders
                                            ▼
                                   ┌─────────────────┐
                                   │  Sales +         │
                                   │  Financing       │
                                   │  (Process Orders)│
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │  Logistics       │
                                   │  (Ship & Deliver)│
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │  CS + Returns    │
                                   │  (Support)       │
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │ ⭐ 5-Star Order  │
                                   │ (Retained Post   │
                                   │  10-Day Trial)   │
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │ 💰 REVENUE       │
                                   └─────────────────┘
```

---

## File Index

| # | File | Team | Focus Metric |
|---|------|------|-------------|
| 00 | [00-north-star.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/00-north-star.md) | 🌐 All | 💰 Revenue |
| 01 | [01-shopping-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/01-shopping-team.md) | 🛍️ Shopping | Monthly Total Orders |
| 02 | [02-sales-teams.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/02-sales-teams.md) | 💼 Sales | Order Processing Speed |
| 03 | [03-financing-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/03-financing-team.md) | 🏦 Financing | Approval Rate & Speed |
| 04 | [04-content-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/04-content-team.md) | 📸 Content | Listing Accuracy & Throughput |
| 05 | [05-purchasing-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/05-purchasing-team.md) | 🚗 Purchasing | Vehicles Sourced & GP |
| 06 | [06-warehouse-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/06-warehouse-team.md) | 🏭 Warehouse | Check-in → Ready Time |
| 07 | [07-workshop-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/07-workshop-team.md) | 🔧 Workshop | Prep Turnaround & Quality |
| 08 | [08-logistics-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/08-logistics-team.md) | 🚚 Logistics | Transit Time |
| 09 | [09-operations-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/09-operations-team.md) | 🏗️ Operations | End-to-End SLA |
| 10 | [10-customer-service.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/10-customer-service.md) | 🎧 Customer Service | Response & Resolution |
| 11 | [11-returns-warranty.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/11-returns-warranty.md) | 🔄 Returns & Warranty | Claim Resolution |
| 12 | [12-marketing-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/12-marketing-team.md) | 📢 Marketing | Traffic Quality & ROI |
| 13 | [13-seo-team.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/13-seo-team.md) | 🔍 SEO | Organic Rankings |
| 14 | [14-accounting.md](file:///Users/mac/Documents/Syarah%20Workspace/syarah-metrics-trees/14-accounting.md) | 📊 Accounting | Invoice Accuracy |

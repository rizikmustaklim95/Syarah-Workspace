# Syarah North Star — Monthly Retained 5-Star Orders

> **North Star (Focus Metric)**: Monthly Retained 5-Star Orders
> **Definition**: Number of orders per month where the customer kept the car past the 10-day return window AND rated the overall experience 5 stars
> **Natural Frequency**: Monthly (rolling 30-day)
> **Owner**: CEO / General Manager
> **Guardrail**: Gross Profit Margin (must not degrade while growing retained orders)

---

## Why This Metric?

Per the North Star ebook framework: `Focus Metric = Business Value Moment + Natural Frequency`

**The value moment** is when a customer receives their car, chooses to keep it past the 10-day trial, and rates the experience 5 stars. This is the moment Syarah has delivered *sustainable* value — the customer is happy AND revenue is realized.

**Why not Revenue?** Revenue is a lagging output. It tells you *what happened*, not *why* or *what to do*. You can grow revenue by selling bad cars at high prices — temporarily. Revenue is tracked as a **business outcome**, not the focus metric teams rally around.

**Why not GP?** GP alone incentivizes cost-cutting over value creation. A company can have great margins while hemorrhaging customers.

**Why Retained 5-Star Orders works:**
- It naturally **drives Revenue** — more retained orders = more realized revenue
- It naturally **drives GP** — fewer returns = lower reverse-logistics cost = better margins
- It naturally **drives growth** — happy customers refer others, reducing CAC
- It **prevents gaming** — you can't inflate it by selling bad cars cheaply (they'd return or rate poorly)
- Every team can answer: *"How does my work help more customers keep their car and rate 5 stars?"*

---

## Master Formula

```
Monthly Retained 5★ Orders = Monthly Total Orders × Retention Rate × 5★ Rating Rate

Where:
  Monthly Total Orders    = Qualified Traffic × Shopping Funnel CR
  Retention Rate          = 1 − Return Rate (within 10-day trial)
  5★ Rating Rate          = % of retained orders rated 5 stars

Business Outcomes (tracked, not focus):
  Revenue = Retained Orders × Avg Selling Price
  GP      = Revenue − COGS
  COGS    = Purchase Cost + Maintenance Cost + Logistics Cost + Overhead
```

---

## Metric Tree — L0 to L2

```mermaid
graph TB
    NS["⭐ Monthly Retained 5★ Orders\n(North Star)"]

    subgraph L1["L1 — Direct Drivers"]
        ORDERS["Monthly Total Orders\n(Volume)"]
        RETENTION["Post-Trial Retention Rate\n(% kept past 10 days)"]
        STAR_RATE["5★ Rating Rate\n(% retained rated 5★)"]
    end

    subgraph GUARDRAIL["Business Outcome Guardrails"]
        REVENUE["Revenue\n(Retained Orders × ASP)"]
        GP["Gross Profit\n(Revenue − COGS)"]
    end

    subgraph L2_ORDERS["L2 — Order Volume Drivers"]
        TRAFFIC["Qualified Traffic\n(Marketing + SEO)"]
        FUNNEL_CR["Shopping Funnel CR\n(Sessions → Order)"]
        INVENTORY["Inventory Volume & Variety\n(Purchasing + Content)"]
    end

    subgraph L2_RETENTION["L2 — Retention Drivers"]
        VEH_MATCH["Vehicle-to-Listing Match\n(Content + Workshop)"]
        DELIVERY_SPEED["Time-to-Delivery\n(Warehouse + Workshop + Logistics)"]
        PRICING_FAIR["Price Fairness Perception\n(Purchasing)"]
        FINANCE_SMOOTH["Finance Process Smoothness\n(Financing)"]
    end

    subgraph L2_STAR["L2 — 5★ Rating Drivers"]
        SALES_EXP["Sales Experience Quality\n(Sales Teams)"]
        DELIVERY_EXP["Delivery Experience\n(Logistics)"]
        POST_SUPPORT["Post-Delivery Support\n(CS + Returns)"]
        CAR_CONDITION["Vehicle Condition at Delivery\n(Workshop + Content)"]
    end

    subgraph L2_GP["L2 — GP Drivers"]
        ASP["Avg Selling Price\n(Purchasing)"]
        PURCHASE_COST["Purchase Cost\n(Purchasing)"]
        MAINTENANCE_COST["Maintenance Cost\n(Workshop)"]
        LOGISTICS_COST["Logistics Cost\n(Logistics)"]
        OVERHEAD["Operational Overhead\n(Operations)"]
    end

    ORDERS --> NS
    RETENTION --> NS
    STAR_RATE --> NS

    NS --> REVENUE
    NS --> GP

    TRAFFIC --> ORDERS
    FUNNEL_CR --> ORDERS
    INVENTORY --> ORDERS

    VEH_MATCH --> RETENTION
    DELIVERY_SPEED --> RETENTION
    PRICING_FAIR --> RETENTION
    FINANCE_SMOOTH --> RETENTION

    SALES_EXP --> STAR_RATE
    DELIVERY_EXP --> STAR_RATE
    POST_SUPPORT --> STAR_RATE
    CAR_CONDITION --> STAR_RATE

    ASP --> GP
    PURCHASE_COST --> GP
    MAINTENANCE_COST --> GP
    LOGISTICS_COST --> GP
    OVERHEAD --> GP
```

---

## Bridging Formulas — How Team Trees Connect

These formulas show how individual team outputs feed into each other and up to the North Star. Every team metric should ultimately trace back to one of these chains.

### Chain 1: Supply Pipeline (Time-to-Live)

```
Time-to-Live = Purchasing Lead Time + Warehouse Check-in Time + Workshop Prep Time + Content Pipeline Time
               (Purchasing)           (Warehouse)               (Workshop)            (Content)

Purchasing Lead Time:    Days from lead identification to vehicle purchased
Warehouse Check-in:     Hours from vehicle arrival to checked-in and queued
Workshop Prep:          Days from workshop entry to prep complete
Content Pipeline:       Hours from prepped vehicle to live listing on website

Target: ≤ 7 days end-to-end
Impact: Shorter Time-to-Live → More inventory available → More orders → More retained 5★ orders
```

### Chain 2: Order Processing (Time-to-Delivery)

```
Time-to-Delivery = Sales Processing + Finance Processing + Logistics Transit
                   (Sales Teams)      (Financing)           (Logistics)

Sales Processing:     Hours from order submit to customer contacted and docs collected
Finance Processing:   Days from finance application to bank decision
Logistics Transit:    Days from warehouse dispatch to customer doorstep

Target: ≤ 5 days for cash, ≤ 8 days for finance
Impact: Shorter Time-to-Delivery → Higher retention rate → More retained 5★ orders
```

### Chain 3: Customer Experience (5-Star Drivers)

```
5★ Rating Rate = f(Pre-Purchase Experience, Vehicle Match, Delivery Experience, Post-Purchase Support)

Pre-Purchase Experience:   Shopping UX + Sales communication quality
Vehicle Match:             Listing accuracy (Content) × Prep quality (Workshop)
Delivery Experience:       On-time delivery (Logistics) × Vehicle condition at arrival
Post-Purchase Support:     CS responsiveness × Returns/warranty fairness

Impact: Higher 5★ rate × retained orders = North Star
```

### Chain 4: Traffic-to-Order Funnel

```
Monthly Total Orders = (Organic Sessions + Paid Sessions) × Session→View CR × View→Checkout CR × Checkout→Order CR
                        (SEO)              (Marketing)       (Shopping)         (Shopping)          (Shopping)

Impact: More qualified orders × retention × 5★ rate = North Star
```

### Chain 5: Revenue & GP (Business Outcomes)

```
Revenue = Monthly Retained 5★ Orders × Avg Selling Price + Non-5★ Retained Orders × ASP
GP = Revenue − (Purchase Cost + Maintenance + Logistics + Overhead + Return Processing Cost)

GP Margin = GP / Revenue

Revenue Growth Drivers:
  Volume:     More retained 5★ orders (North Star)
  Price:      Inventory mix toward higher-value segments (Purchasing)
  Efficiency: Lower COGS per vehicle (Workshop, Logistics, Operations)
  Expansion:  Repeat purchases + referrals from satisfied customers
```

### Chain 6: Sell-to-Syarah (C2B Supply Funnel)

```
C2B Vehicles Purchased = Sell-Your-Car Starts × Inspection Rate × Offer Rate × Offer Acceptance Rate
                         (134K starts/mo)       (Content)         (Purchasing)   (Purchasing)

Impact: Additional supply channel → More inventory → More orders → More retained 5★ orders
```

---

## Team → North Star Mapping

| Team | Focus Metric | Primary Lever on North Star | Guardrail |
|------|-------------|---------------------------|-----------|
| **Shopping** | Monthly Total Orders | Volume of orders entering the pipeline | Qualified Lead Rate |
| **Marketing** | Monthly Qualified Sessions | Top-of-funnel traffic quality | Customer Acquisition Cost |
| **SEO** | Monthly Organic Sessions | Free, high-intent traffic volume | Organic Bounce Rate |
| **New Cars Sales** | Monthly Sales Conversion Rate | Order→completed without cancellation | Customer Satisfaction Score |
| **Used Cars Sales** | Monthly Sales Conversion Rate | Order→completed without cancellation | Customer Satisfaction Score |
| **Financing** | Monthly Finance Completion Rate | Finance orders that clear all stages | Post-Approval Default Rate |
| **Content** | Monthly Vehicles Posted at ≥95% Accuracy | Listing quality → retention + inventory | Content-Related Return Rate |
| **Purchasing** | Monthly Vehicles Sourced at Target GP | Supply volume + margin | 90-Day Sell-Through Rate |
| **Warehouse** | Weekly Avg Check-in-to-Ready Hours | Supply pipeline speed | Stock Location Accuracy |
| **Workshop** | Weekly Avg Prep Turnaround Days | Supply pipeline speed + vehicle quality | Rework Rate |
| **Logistics** | Weekly Avg Transit Days | Delivery speed → retention + rating | Transit Damage Rate |
| **Operations** | Weekly E2E SLA Adherence Rate | Process coordination → fewer failures | Process Failure Rate |
| **Customer Service** | Monthly First-Contact Resolution Rate | Saves borderline orders → retention | Avg Handle Time |
| **Returns & Warranty** | Monthly Return Rate (lower = better) | Revenue protection | Post-Return CSAT |
| **Accounting** | Monthly Invoice Accuracy Rate | Revenue integrity | Monthly Close Time |

---

## Supply → Demand → North Star Flow

```
SUPPLY SIDE                        DEMAND SIDE
─────────────                      ────────────
┌─────────────────┐                ┌─────────────────┐
│  Purchasing     │                │  Marketing      │
│  (Source cars)  │                │  + SEO          │
│  Focus: Monthly │                │  Focus: Monthly │
│  Sourced at GP  │                │  Qualified      │
└────────┬────────┘                │  Sessions       │
         │                         └────────┬────────┘
         ▼                                  │
┌─────────────────┐                         │
│  Warehouse      │                         │
│  Focus: Weekly  │                         │
│  Check-in Hours │                         │
└────────┬────────┘                         │
         ▼                                  │
┌─────────────────┐                         │
│  Workshop       │                         │
│  Focus: Weekly  │                         │
│  Turnaround Days│                         │
└────────┬────────┘                         │
         ▼                                  ▼
┌─────────────────┐                ┌─────────────────┐
│  Content        │──── cars ────→ │  Shopping Team  │
│  Focus: Monthly │   on website   │  Focus: Monthly │
│  Posted ≥95%    │                │  Total Orders   │
└─────────────────┘                └────────┬────────┘
                                            │ orders
                                            ▼
                                   ┌─────────────────┐
                                   │  Sales +        │
                                   │  Financing      │
                                   │  Focus: Monthly │
                                   │  Conversion Rate│
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │  Logistics      │
                                   │  Focus: Weekly  │
                                   │  Transit Days   │
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │  CS + Returns   │
                                   │  Focus: FCR +   │
                                   │  Return Rate    │
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │ ⭐ Retained 5★   │
                                   │ Order            │
                                   │ (NORTH STAR)     │
                                   └────────┬────────┘
                                            │
                                            ▼
                                   ┌─────────────────┐
                                   │ Revenue + GP    │
                                   │ (Business       │
                                   │  Outcomes)      │
                                   └─────────────────┘
```

---

## File Index

| # | File | Team | Focus Metric | Guardrail |
|---|------|------|-------------|-----------|
| 00 | 00-north-star.md | All | ⭐ Monthly Retained 5★ Orders | GP Margin |
| 01 | 01-shopping-team.md | Shopping | Monthly Total Orders | Qualified Lead Rate |
| 02 | 02-sales-teams.md | Sales (New + Used) | Monthly Sales Conversion Rate | Customer Satisfaction |
| 03 | 03-financing-team.md | Financing | Monthly Finance Completion Rate | Default Rate |
| 04 | 04-content-team.md | Content | Monthly Vehicles Posted ≥95% Accuracy | Content-Related Return Rate |
| 05 | 05-purchasing-team.md | Purchasing | Monthly Vehicles Sourced at Target GP | 90-Day Sell-Through |
| 06 | 06-warehouse-team.md | Warehouse | Weekly Avg Check-in-to-Ready Hours | Stock Accuracy |
| 07 | 07-workshop-team.md | Workshop | Weekly Avg Prep Turnaround Days | Rework Rate |
| 08 | 08-logistics-team.md | Logistics | Weekly Avg Transit Days | Damage Rate |
| 09 | 09-operations-team.md | Operations | Weekly E2E SLA Adherence Rate | Process Failure Rate |
| 10 | 10-customer-service.md | Customer Service | Monthly First-Contact Resolution Rate | Avg Handle Time |
| 11 | 11-returns-warranty.md | Returns & Warranty | Monthly Return Rate | Post-Return CSAT |
| 12 | 12-marketing-team.md | Marketing | Monthly Qualified Sessions | CAC |
| 13 | 13-seo-team.md | SEO | Monthly Organic Sessions | Bounce Rate |
| 14 | 14-accounting.md | Accounting | Monthly Invoice Accuracy Rate | Monthly Close Time |

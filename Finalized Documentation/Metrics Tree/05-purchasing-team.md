# Purchasing Team -- Metric Tree

> **Focus Metric**: Monthly Vehicles Sourced at Target GP
> **Guardrail**: 90-Day Sell-Through Rate
> **Owner**: Purchasing Team Lead
> **Ladder**: More vehicles at better prices -> More inventory + healthy margins -> More orders -> North Star
> **Platform**: ERPNext

---

## How This Team Affects the North Star

Purchasing is the **start of the supply chain**. They source vehicles (fleet, auction, individual, distributor), negotiate prices, and set selling prices. They control both **volume** (how many cars are available to sell) and **margin** (gross profit per vehicle).

Buying poorly priced or low-quality cars cascades into:
- **Returns** -- kills the retention rate component of North Star
- **Slow sales** -- inventory sits, capital locked up, fewer orders flowing to North Star
- **Margin erosion** -- violates the GP guardrail

Revenue and GP are business outcome guardrails. The Purchasing Team's job is to source the right cars at the right price so they sell fast, get kept, and get rated 5 stars.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 -- Sourcing Inputs"]
        FLEET_LEADS["Fleet Leads\n(Wholesale + Auction)"]
        DISTRIBUTOR_LEADS["Distributor Leads"]
        INDIVIDUAL_LEADS["Individual Sourcing Leads\n(Sell Your Car: 134K starts)"]
        INSPECT_CAPACITY["Inspector Capacity (Fleet)"]
        MARKET_INTEL["Market Intelligence\n(Demand Signals, Segment Gaps)"]
    end

    subgraph L2["L2 -- Procurement Quality"]
        VEHICLES_INSPECTED["Vehicles Inspected\n(Buy/No-Buy)"]
        BID_WIN_RATE["Auction Bid Win Rate"]
        DEAL_CLOSE_RATE["Wholesale Deal Close Rate"]
        PRICE_ACCURACY["Purchase Price vs Market"]
        MAINTENANCE_EST["Maintenance Cost\nEstimation Accuracy"]
        PRICING_STRATEGY["Selling Price Strategy\n(vs Competition)"]
        DAYS_ON_LOT["Days on Lot\n(Inventory Aging)"]
    end

    subgraph L1["L1 -- Outcomes"]
        MONTHLY_SOURCED["Monthly Vehicles Sourced"]
        AVG_GP["Avg Gross Profit per Vehicle"]
        SELL_THROUGH["90-Day Sell-Through Rate"]
        INVENTORY_MIX["Inventory Mix Quality\n(Demand-Aligned Segments)"]
    end

    subgraph C2B["C2B Funnel (Sell-to-Syarah)"]
        C2B_STARTS["Sell-Your-Car Starts\n(134K/mo)"]
        C2B_INSPECTIONS["Inspections Completed"]
        C2B_OFFERS["Offers Made"]
        C2B_ACCEPTED["Offers Accepted"]
        C2B_PURCHASED["Vehicles Purchased"]
    end

    subgraph FM["Focus Metric"]
        PURCH_FM["Monthly Vehicles Sourced\nat Target GP"]
    end

    subgraph GR["Guardrail"]
        GUARDRAIL["90-Day Sell-Through Rate"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
    end

    FLEET_LEADS --> VEHICLES_INSPECTED
    DISTRIBUTOR_LEADS --> VEHICLES_INSPECTED
    INDIVIDUAL_LEADS --> VEHICLES_INSPECTED
    INSPECT_CAPACITY --> VEHICLES_INSPECTED
    MARKET_INTEL --> PRICING_STRATEGY

    VEHICLES_INSPECTED --> MONTHLY_SOURCED
    BID_WIN_RATE --> MONTHLY_SOURCED
    DEAL_CLOSE_RATE --> MONTHLY_SOURCED
    PRICE_ACCURACY --> AVG_GP
    MAINTENANCE_EST --> AVG_GP
    PRICING_STRATEGY --> SELL_THROUGH
    PRICING_STRATEGY --> DAYS_ON_LOT

    MONTHLY_SOURCED --> PURCH_FM
    AVG_GP --> PURCH_FM
    SELL_THROUGH --> GUARDRAIL
    INVENTORY_MIX --> PURCH_FM
    DAYS_ON_LOT --> GUARDRAIL

    C2B_STARTS --> C2B_INSPECTIONS
    C2B_INSPECTIONS --> C2B_OFFERS
    C2B_OFFERS --> C2B_ACCEPTED
    C2B_ACCEPTED --> C2B_PURCHASED
    C2B_PURCHASED --> MONTHLY_SOURCED

    PURCH_FM --> NORTH_STAR
    GUARDRAIL -.->|must stay healthy| NORTH_STAR
```

---

## Formula

```
Purchasing Revenue Impact = Monthly Sourced x Sell-Through Rate x Avg GP per Vehicle

Where:
  Avg GP = Selling Price - (Purchase Price + Maintenance Cost + Shipping Cost)

  Monthly Sourced = Fleet Purchased (~1,200) + Individual Purchased (~400)

  Sell-Through Rate = % vehicles sold within 90 days of posting
```

---

## C2B Funnel: Sell-to-Syarah (Individual Sourcing)

```
Sell-Your-Car Starts: 134K/mo
    |
    v  (Inspection Rate)
Inspections Completed       <-- Content Team inspectors perform
    |
    v  (Offer Rate)
Offers Made                 <-- Purchasing Team sets price
    |
    v  (Offer Acceptance Rate)
Offers Accepted             <-- Purchasing Team negotiates
    |
    v
Vehicles Purchased          <-- Added to fleet inventory

Key conversion rates to track:
  - Start -> Inspection rate
  - Inspection -> Offer rate
  - Offer -> Acceptance rate
  - End-to-end: Start -> Purchase rate
```

---

## Inventory Aging: Days on Lot

```
Why this matters:
  - Old inventory = capital locked up
  - Longer a car sits, the more margin erodes (storage, depreciation)
  - Aging inventory often requires price cuts to move = GP compression
  - Forces sell-through at lower margin or write-off

Avg Days on Lot = Sum of (Current Date - Post Date) for all unsold vehicles / Count of unsold vehicles

Segments to monitor:
  - 0-30 days:   Healthy (target: majority of inventory)
  - 31-60 days:  Attention needed (review pricing)
  - 61-90 days:  Action required (price reduction or promotion)
  - 90+ days:    Critical (liquidation or auction consideration)
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Monthly Vehicles Sourced** | Total fleet + individual purchases | -- | RED |
| **Avg Gross Profit per Vehicle** | Revenue - all costs per car | -- | RED |
| **90-Day Sell-Through Rate** | % inventory sold within 90 days (GUARDRAIL) | -- | RED |
| **Purchase Price vs Market** | % below/above market average | Below market | YELLOW |
| **Maintenance Cost Accuracy** | Estimated vs actual repair cost | +/- 10% | YELLOW |
| **Inventory Demand Alignment** | % sourced vehicles in high-demand segments | -- | YELLOW |
| **Avg Days on Lot** | Average age of unsold inventory | -- | YELLOW |
| **C2B Funnel Conversion** | Sell-Your-Car start-to-purchase rate | -- | YELLOW |

---

## Bridging Formula: Time-to-Live

```
Time-to-Live = Purchasing Lead Time + Warehouse Check-in + Workshop Prep + Content Pipeline
               (THIS TEAM)            (Warehouse)           (Workshop)      (Content)

Purchasing Lead Time = Days from lead identification to vehicle purchased and delivered to warehouse

Impact: Shorter Purchasing Lead Time -> Shorter Time-to-Live -> More inventory available
        -> More orders -> More retained 5-star orders (North Star)
```

---

## Cross-Team Dependencies

| Direction | Team | Relationship | Impact on North Star |
|-----------|------|-------------|---------------------|
| TO | Warehouse | Purchased vehicles arrive at warehouse | Volume feeding into supply pipeline |
| TO | Content | Vehicles ready for inspection/listing | Pipeline throughput for posting |
| TO | Shopping | Inventory volume and variety | More cars = more orders = more North Star units |
| TO | Accounting | Purchase invoices (VAT/margin) | Financial compliance and GP tracking |
| FROM | Moaqib (External) | Ownership transfers | Final sourcing step for vehicle acquisition |
| FROM | Dealers (External) | Consignment vehicles | Supplemental inventory source |
| FROM | Content | C2B inspection reports | Individual sourcing quality assessment |

---

## How Focus Metric Connects to North Star

```
Monthly Vehicles Sourced at Target GP
    |
    |--> Volume (Monthly Sourced) --> More inventory on website
    |       --> More orders (Order Volume UP)
    |       --> More retained 5-star orders
    |       --> North Star UP
    |
    |--> Quality (at Target GP) --> Cars priced fairly
    |       --> Cars sell faster (Sell-Through UP)
    |       --> Customers perceive fair value (Retention UP, 5-star UP)
    |       --> North Star UP
    |
    |--> Right Cars (Demand-Aligned) --> Customers find what they want
            --> Higher conversion rate
            --> Lower return rate (car matches needs)
            --> North Star UP
```

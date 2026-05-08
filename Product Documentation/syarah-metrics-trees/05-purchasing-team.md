# 🚗 Purchasing Team — Metric Tree

> **Focus Metric**: Monthly Vehicles Sourced & Gross Profit Margin
> **Ladder**: More vehicles at better prices → More inventory + healthy GP → Revenue
> **Platform**: ERPNext

---

## How This Team Affects Revenue

Purchasing is the **start of the supply chain**. They source vehicles (fleet, auction, individual, distributor), negotiate prices, and set selling prices. They control both **volume** (how many cars are available to sell) and **margin** (gross profit per vehicle). Buying poorly priced or low-quality cars cascades into returns, slow sales, and margin erosion.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Sourcing Inputs"]
        FLEET_LEADS["Fleet Leads\n(Wholesale + Auction)"]
        DISTRIBUTOR_LEADS["Distributor Leads"]
        INDIVIDUAL_LEADS["Individual Sourcing Leads\n(Sell Your Car: 134K starts)"]
        INSPECT_CAPACITY["Inspector Capacity (Fleet)"]
        MARKET_INTEL["Market Intelligence\n(Demand Signals, Segment Gaps)"]
    end

    subgraph L2["L2 — Procurement Quality"]
        VEHICLES_INSPECTED["Vehicles Inspected\n(Buy/No-Buy)"]
        BID_WIN_RATE["Auction Bid Win Rate"]
        DEAL_CLOSE_RATE["Wholesale Deal Close Rate"]
        PRICE_ACCURACY["Purchase Price vs. Market"]
        MAINTENANCE_EST["Maintenance Cost\nEstimation Accuracy"]
        PRICING_STRATEGY["Selling Price Strategy\n(vs. Competition)"]
    end

    subgraph L1["L1 — Outcomes"]
        MONTHLY_SOURCED["Monthly Vehicles Sourced"]
        AVG_GP["Avg Gross Profit per Vehicle"]
        SELL_THROUGH["90-Day Sell-Through Rate"]
        INVENTORY_MIX["Inventory Mix Quality\n(Demand-Aligned Segments)"]
    end

    subgraph NSM["Focus Metric"]
        PURCH_FM["Monthly Vehicles Sourced\n& Gross Profit Margin"]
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

    MONTHLY_SOURCED --> PURCH_FM
    AVG_GP --> PURCH_FM
    SELL_THROUGH --> PURCH_FM
    INVENTORY_MIX --> PURCH_FM
```

---

## Formula

```
Purchasing Revenue Impact = Monthly Sourced × Sell-Through Rate × Avg GP per Vehicle

Where:
  Avg GP = Selling Price − (Purchase Price + Maintenance Cost + Shipping Cost)
  
  Monthly Sourced = Fleet Purchased (~1,200) + Individual Purchased (~400)
  
  Sell-Through Rate = % vehicles sold within 90 days of posting
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Monthly Vehicles Sourced** | Total fleet + individual purchases | — | 🔴 |
| **Avg Gross Profit per Vehicle** | Revenue − all costs per car | — | 🔴 |
| **90-Day Sell-Through Rate** | % inventory sold within 90 days | — | 🔴 |
| **Purchase Price vs. Market** | % below/above market average | Below market | 🟡 |
| **Maintenance Cost Accuracy** | Estimated vs. actual repair cost | ± 10% | 🟡 |
| **Inventory Demand Alignment** | % sourced vehicles in high-demand segments | — | 🟡 |

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| **→ Warehouse** | Purchased vehicles arrive | Volume feeding into warehouse |
| **→ Content** | Vehicles ready for inspection/listing | Pipeline throughput |
| **→ Shopping** | Inventory volume & variety | More cars = more orders |
| **→ Accounting** | Purchase invoices (VAT/margin) | Financial compliance |
| Moaqib (External) | Ownership transfers | Final sourcing step |
| Dealers (External) | Consignment vehicles | Supplemental inventory |

# Logistics Team — Metric Tree

> **Focus Metric**: Weekly Avg Transit Days
> **Guardrail**: Transit Damage Rate (must stay ≤ 1%)
> **Owner**: Logistics Team Lead
> **Ladder**: Faster, safer transit → Faster delivery → Higher retention + better delivery experience → Higher 5-star rating → North Star
> **Platform**: ERPNext

---

## How This Team Affects the North Star

Logistics controls the **last leg before the customer receives their car**. Transit time directly determines the delivery date. Delays here are felt most acutely because the customer has already paid and is waiting. For consignment vehicles, the critical path can be 5-9 days — shipping speed is a make-or-break factor. Transit damage directly ruins any chance of a 5-star rating.

**Connection to North Star**: Monthly Retained 5-Star Orders = Total Orders x Retention Rate x 5-Star Rating Rate. Logistics affects **both** Retention Rate (delivery speed) and 5-Star Rating Rate (delivery experience + car condition at arrival).

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Operational Inputs"]
        CARRIER_CAPACITY["Carrier/Transporter Capacity\n(In-House + 3PL)"]
        THREE_PL["3PL Partner Performance"]
        ROUTE_PLANNING["Route Optimization"]
        PICKUP_SPEED["Warehouse Pickup Speed"]
        CROSS_CITY["Cross-City Transfer Volume"]
    end

    subgraph L2["L2 — Speed & Reliability"]
        TRANSIT_TIME["Avg Transit Time\n(Warehouse → City)"]
        LAST_MILE["Last-Mile Delivery Time"]
        ON_TIME_RATE["On-Time Delivery Rate"]
        DAMAGE_RATE["Transit Damage Rate\n(Guardrail ≤ 1%)"]
    end

    subgraph L1["L1 — Outcomes"]
        DELIVERY_SPEED["Total Delivery Time\n(Ready → Customer)"]
        DELIVERY_QUALITY["Delivery Experience Score"]
    end

    subgraph NSM["Focus Metric"]
        LOG_FM["Weekly Avg Transit Days"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
    end

    CARRIER_CAPACITY --> TRANSIT_TIME
    THREE_PL --> TRANSIT_TIME
    ROUTE_PLANNING --> TRANSIT_TIME
    PICKUP_SPEED --> TRANSIT_TIME
    CROSS_CITY --> TRANSIT_TIME

    TRANSIT_TIME --> DELIVERY_SPEED
    LAST_MILE --> DELIVERY_SPEED
    ON_TIME_RATE --> DELIVERY_QUALITY
    DAMAGE_RATE --> DELIVERY_QUALITY

    DELIVERY_SPEED --> LOG_FM
    DELIVERY_QUALITY --> LOG_FM

    LOG_FM --> NORTH_STAR
```

---

## KPIs

| KPI | Definition | Target | Priority | Notes |
|-----|-----------|--------|:--------:|-------|
| **Avg Transit Time** | Days from warehouse dispatch to destination city | — | Red | Core speed metric |
| **Last-Mile Delivery Time** | Hours from city arrival to customer doorstep | — | Red | Final customer-facing step |
| **On-Time Delivery Rate** | % deliveries within promised window | >= 90% | Yellow | Reliability measure |
| **Transit Damage Rate** | % vehicles damaged during shipping | <= 1% | Yellow | **Guardrail** — quality floor |

---

## Cross-Team Dependencies

| Direction | Team | Relationship | Impact |
|-----------|------|-------------|--------|
| FROM | Warehouse | Vehicle checked-out for shipping | Can't ship until warehouse releases |
| FROM | Workshop | Vehicle prep completion | Can't ship an unfinished car |
| FROM | Sales | Customer address & delivery window | Routing and scheduling inputs |
| FROM | Operations | Tanazul coordination via Moaqib | Ownership transfer must complete before/during delivery |
| FROM | 3PL Partners (External) | Outsourced shipping capacity | Used when in-house capacity is limited or for specific routes |
| TO | Customer | Delivery experience | Direct impact on 5-star rating |

---

## Bridging Formulas

### Time-to-Delivery Chain

```
Time-to-Delivery = Sales Processing + Finance Processing + **Logistics Transit Time**
                   (Sales Teams)      (Financing)           (Logistics)

Logistics owns the final segment. Every day saved in transit = one day closer to delivery promise.
Impact: Shorter Time-to-Delivery → Higher Retention Rate → More Retained 5-Star Orders
```

### 5-Star Rating Chain

```
5-Star Rating Rate = f(Sales Experience, **Delivery Experience**, Post-Delivery Support, Car Condition)

Logistics directly controls Delivery Experience through:
  - On-time arrival
  - Vehicle condition at delivery (no transit damage)
  - Professional handoff
```

### GP Chain

```
COGS = Purchase Cost + Maintenance Cost + **Logistics Cost** + Overhead

Logistics Cost includes: Carrier fees, fuel, 3PL charges, cross-city transfer costs, last-mile delivery
Efficiency here protects GP Margin (business outcome guardrail)
```

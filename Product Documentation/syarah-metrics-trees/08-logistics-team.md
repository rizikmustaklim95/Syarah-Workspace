# 🚚 Logistics Team — Metric Tree

> **Focus Metric**: Shipping Transit Time
> **Ladder**: Faster transit → Faster delivery → Higher ⭐ rating → Revenue
> **Platform**: ERPNext

---

## How This Team Affects Revenue

Logistics controls the **last leg before the customer receives their car**. Transit time directly determines the delivery date promise. Delays here are felt most acutely by the customer because they've already paid and are waiting. For معروض (consignment) vehicles, the critical path can be 5-9 days — shipping speed is a make-or-break factor.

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
        DAMAGE_RATE["Transit Damage Rate"]
    end

    subgraph L1["L1 — Outcomes"]
        DELIVERY_SPEED["Total Delivery Time\n(Ready → Customer)"]
        DELIVERY_QUALITY["Delivery Experience Score"]
    end
    subgraph NSM["Focus Metric"]
        LOG_FM["Shipping Transit Time"]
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
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Avg Transit Time** | Days from warehouse dispatch to destination city | — | 🔴 |
| **Last-Mile Delivery Time** | Hours from city arrival to customer doorstep | — | 🔴 |
| **On-Time Delivery Rate** | % deliveries within promised window | ≥ 90% | 🟡 |
| **Transit Damage Rate** | % vehicles damaged during shipping | ≤ 1% | 🟡 |

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| Warehouse | Vehicle checked-out for shipping | Can't ship until warehouse releases |
| Workshop | Vehicle prep completion | Can't ship unfinished car |
| Sales | Customer address & delivery window | Routing and scheduling |
| Operations | Tanazul coordination (via Moaqib) | Ownership transfer must complete before/during delivery |
| 3PL Partners (External) | Outsourced shipping capacity | Used when in-house capacity is limited or for specific routes |
| **→ Customer** | Delivery experience | Direct impact on ⭐ rating |

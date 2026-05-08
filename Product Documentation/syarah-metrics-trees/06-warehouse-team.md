# 🏭 Warehouse Team — Metric Tree

> **Focus Metric**: Check-in → Ready Time
> **Ladder**: Faster receiving & readiness → Faster time-to-delivery → Higher ⭐ rating → Revenue
> **Platforms**: ERPNext, Syarah Ops

---

## How This Team Affects Revenue

The Warehouse Team is the **handoff point** between sourcing and preparation. Every hour a car sits waiting to be checked in, assigned to workshop, or made available is an hour added to the customer's delivery wait time. Given the 10-day trial starts at delivery, faster warehouse processing means more time buffer before the trial expires.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Operational Inputs"]
        STAFF_CAPACITY["Warehouse Staff Capacity"]
        BAY_AVAILABILITY["Receiving Bay Availability"]
        CHECKIN_PROCESS["Check-in Process Time"]
        LOCATION_ACCURACY["Location Tracking Accuracy"]
        HANDOFF_PROCESS["Workshop Handoff Process"]
        CHECKOUT_PROCESS["Check-out Process Time"]
    end

    subgraph L2["L2 — Throughput"]
        DAILY_CHECKINS["Daily Check-ins Completed"]
        QUEUE_TIME["Avg Queue Time\n(Arrival → Check-in)"]
        STOCK_ACCURACY["Stock Location Accuracy"]
        HANDOFF_SPEED["Warehouse → Workshop\nHandoff Speed"]
        CHECKOUT_SPEED["Check-out Speed\n(for Shipping)"]
    end

    subgraph L1["L1 — Outcomes"]
        CHECKIN_TO_READY["Avg Time: Check-in → Ready"]
        INVENTORY_ACCURACY["Inventory Count Accuracy"]
        THROUGHPUT["Monthly Vehicles Processed"]
    end

    subgraph NSM["Focus Metric"]
        WH_FM["Check-in → Ready Time"]
    end

    STAFF_CAPACITY --> DAILY_CHECKINS
    BAY_AVAILABILITY --> QUEUE_TIME
    CHECKIN_PROCESS --> DAILY_CHECKINS
    LOCATION_ACCURACY --> STOCK_ACCURACY
    HANDOFF_PROCESS --> HANDOFF_SPEED
    CHECKOUT_PROCESS --> CHECKOUT_SPEED

    DAILY_CHECKINS --> CHECKIN_TO_READY
    QUEUE_TIME --> CHECKIN_TO_READY
    HANDOFF_SPEED --> CHECKIN_TO_READY
    STOCK_ACCURACY --> INVENTORY_ACCURACY
    CHECKOUT_SPEED --> THROUGHPUT

    CHECKIN_TO_READY --> WH_FM
    INVENTORY_ACCURACY --> WH_FM
    THROUGHPUT --> WH_FM
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Avg Queue Time: Arrival → Check-in** | Hours from vehicle arrival to check-in | ≤ 4h | 🔴 |
| **Warehouse → Workshop Handoff** | Hours from check-in to workshop queue | ≤ 8h | 🔴 |
| **Check-out Speed** | Minutes from release order to vehicle dispatched | — | 🟡 |
| **Stock Location Accuracy** | % vehicles findable on first attempt | ≥ 98% | 🟡 |
| **Monthly Vehicles Processed** | Total check-ins + check-outs | — | 🟡 |

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| Purchasing | Vehicles arrive from sourcing | Input volume |
| **→ Workshop** | Vehicles handed off for prep | Delay here = delivery delay |
| **→ Logistics** | Vehicles checked out for shipping | Must be fast for delivery SLA |
| Content | Photography scheduling | Car must be accessible |

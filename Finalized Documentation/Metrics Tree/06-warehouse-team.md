# Warehouse Team -- Metric Tree

> **Focus Metric**: Weekly Avg Check-in-to-Ready Hours
> **Guardrail**: Stock Location Accuracy
> **Owner**: Warehouse Team Lead
> **Ladder**: Faster receiving -> Faster Time-to-Live -> More inventory available -> More orders -> North Star
> **Platforms**: ERPNext, Syarah Ops

---

## How This Team Affects the North Star

The Warehouse Team is the **handoff point** between sourcing and preparation. Every hour a car sits waiting to be checked in, assigned to workshop, or made available is an hour added to the customer's delivery wait time. The warehouse is part of the Time-to-Live supply chain metric.

Given the 10-day trial starts at delivery, faster warehouse processing means:
- More time buffer before the trial expires
- More inventory flowing to Content for listing
- More cars available for customers to buy

Revenue and GP are business outcome guardrails. The Warehouse Team's job is to minimize check-in-to-ready time so cars flow through the supply pipeline faster.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 -- Operational Inputs"]
        STAFF_CAPACITY["Warehouse Staff Capacity"]
        BAY_AVAILABILITY["Receiving Bay Availability"]
        CHECKIN_PROCESS["Check-in Process Time"]
        LOCATION_ACCURACY["Location Tracking Accuracy"]
        HANDOFF_PROCESS["Workshop Handoff Process"]
        CHECKOUT_PROCESS["Check-out Process Time"]
    end

    subgraph L2["L2 -- Throughput"]
        DAILY_CHECKINS["Daily Check-ins Completed"]
        QUEUE_TIME["Avg Queue Time\n(Arrival -> Check-in)"]
        STOCK_ACCURACY["Stock Location Accuracy"]
        HANDOFF_SPEED["Warehouse -> Workshop\nHandoff Speed"]
        CHECKOUT_SPEED["Check-out Speed\n(for Shipping)"]
    end

    subgraph L1["L1 -- Outcomes"]
        CHECKIN_TO_READY["Avg Time: Check-in -> Ready"]
        INVENTORY_ACCURACY["Inventory Count Accuracy"]
        THROUGHPUT["Monthly Vehicles Processed"]
    end

    subgraph FM["Focus Metric"]
        WH_FM["Weekly Avg\nCheck-in-to-Ready Hours"]
    end

    subgraph GR["Guardrail"]
        GUARDRAIL["Stock Location Accuracy\n(>=98%)"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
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

    STOCK_ACCURACY --> GUARDRAIL

    WH_FM --> NORTH_STAR
    GUARDRAIL -.->|must stay >=98%| NORTH_STAR
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Avg Queue Time: Arrival -> Check-in** | Hours from vehicle arrival to check-in complete | <= 4h | RED |
| **Warehouse -> Workshop Handoff** | Hours from check-in to workshop queue | <= 8h | RED |
| **Check-out Speed** | Minutes from release order to vehicle dispatched | -- | YELLOW |
| **Stock Location Accuracy** | % vehicles findable on first attempt (GUARDRAIL) | >= 98% | YELLOW |
| **Monthly Vehicles Processed** | Total check-ins + check-outs | -- | YELLOW |

---

## Bridging Formula: Time-to-Live

```
Time-to-Live = Purchasing Lead Time + Warehouse Check-in Time + Workshop Prep + Content Pipeline
               (Purchasing)           (THIS TEAM)               (Workshop)      (Content)

Warehouse Check-in Time = Hours from vehicle arrival at warehouse to checked-in and queued for workshop

Impact: Shorter Warehouse Check-in Time -> Shorter Time-to-Live -> More inventory available
        -> More orders -> More retained 5-star orders (North Star)
```

---

## Cross-Team Dependencies

| Direction | Team | Relationship | Impact on North Star |
|-----------|------|-------------|---------------------|
| FROM | Purchasing | Vehicles arrive from sourcing = input volume | No arrivals = nothing to process |
| TO | Workshop | Vehicles handed off for prep = delay here = delivery delay | Handoff delay adds to Time-to-Live |
| TO | Logistics | Vehicles checked out for shipping = must be fast for delivery SLA | Slow check-out = late delivery = lower retention |
| TO | Content | Photography scheduling = car must be accessible | Car not findable = photography delayed = listing delayed |

---

## How Focus Metric Connects to North Star

```
Weekly Avg Check-in-to-Ready Hours
    |
    |--> Faster check-in -> Cars reach Workshop sooner
    |       -> Cars get prepped sooner
    |       -> Cars get listed sooner (Time-to-Live DOWN)
    |       -> More inventory available for customers
    |       -> More orders -> North Star UP
    |
    |--> Faster check-out -> Cars ship sooner
            -> Faster delivery to customer (Time-to-Delivery DOWN)
            -> Customer has more trial days to enjoy the car
            -> Higher retention rate -> North Star UP
```

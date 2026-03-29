# Workshop Team -- Metric Tree

> **Focus Metric**: Weekly Avg Prep Turnaround Days
> **Guardrail**: Rework Rate (must stay <=5%)
> **Owner**: Workshop Team Lead
> **Ladder**: Faster + better prep -> Faster Time-to-Live + higher quality at delivery -> Higher retention + 5-star rating -> North Star
> **Platform**: ERPNext

---

## How This Team Affects the North Star

The Workshop Team is the **dual impact team** -- affecting both **speed** and **quality**.

1. **Speed**: Workshop delays are the single biggest contributor to the critical path. A car that sits in workshop for 4 days instead of 2 adds 2 days to Time-to-Live and potentially to Time-to-Delivery.
2. **Quality**: A well-polished, properly repaired car matches customer expectations at delivery. Vehicle condition at delivery directly affects both retention rate (customer keeps it) and 5-star rating rate.

Revenue and GP are business outcome guardrails. The Workshop Team's job is to turn around vehicles fast and at high quality so customers keep their cars and rate 5 stars.

Workshop also contributes to COGS through maintenance cost, which is part of the GP guardrail.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 -- Operational Inputs"]
        TECHNICIAN_CAP["Technician Capacity"]
        SPARE_PARTS["Spare Parts Availability"]
        WORK_ORDER_CLARITY["Work Order Clarity\n(from Inspection Report)"]
        BAY_UTILIZATION["Workshop Bay Utilization"]
        DIAGNOSTIC_SPEED["Diagnostic Assessment Speed"]
    end

    subgraph L2["L2 -- Workshop Quality"]
        REPAIR_TIME["Avg Repair Time"]
        POLISH_TIME["Avg Polish Time"]
        REWORK_RATE["Rework Rate\n(Failed QC on First Check)"]
        PARTS_WAIT_TIME["Parts Waiting Time"]
        COST_ACCURACY["Repair Cost vs Estimate"]
    end

    subgraph L1["L1 -- Outcomes"]
        TURNAROUND["Avg Turnaround Time\n(Received -> Ready)"]
        PREP_QUALITY["Vehicle Prep Quality Score"]
        COST_EFFICIENCY["Prep Cost per Vehicle"]
    end

    subgraph FM["Focus Metric"]
        WS_FM["Weekly Avg Prep\nTurnaround Days"]
    end

    subgraph GR["Guardrail"]
        GUARDRAIL["Rework Rate\n(<=5%)"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
    end

    TECHNICIAN_CAP --> REPAIR_TIME
    SPARE_PARTS --> PARTS_WAIT_TIME
    WORK_ORDER_CLARITY --> DIAGNOSTIC_SPEED
    BAY_UTILIZATION --> REPAIR_TIME
    DIAGNOSTIC_SPEED --> REPAIR_TIME

    REPAIR_TIME --> TURNAROUND
    POLISH_TIME --> TURNAROUND
    PARTS_WAIT_TIME --> TURNAROUND
    REWORK_RATE --> TURNAROUND
    COST_ACCURACY --> COST_EFFICIENCY

    REWORK_RATE --> GUARDRAIL

    TURNAROUND --> WS_FM
    PREP_QUALITY --> WS_FM
    COST_EFFICIENCY --> WS_FM

    WS_FM --> NORTH_STAR
    GUARDRAIL -.->|must stay <=5%| NORTH_STAR
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Avg Turnaround Time** | Days from workshop entry to ready | <= 2 days | RED |
| **Rework Rate** | % vehicles failing QC on first check (GUARDRAIL) | <= 5% | RED |
| **Parts Wait Time** | Avg hours waiting for spare parts | -- | YELLOW |
| **Prep Quality Score** | Post-prep inspection pass rate | >= 95% | YELLOW |
| **Cost per Vehicle** | Avg prep cost (repair + polish) | -- | YELLOW |

---

## Impact on Delivery Critical Path

```
Order -> Inspection -> Workshop -> Photography -> Shipping -> Delivery
                       ^^^^^^^^
         Workshop = 1-2 days of the 5-9 day critical path
         Anything over 2 days risks breaching 10-day trial comfort zone
```

---

## Bridging Formulas

### Time-to-Live (Supply Pipeline Speed)

```
Time-to-Live = Purchasing Lead Time + Warehouse Check-in + Workshop Prep Time + Content Pipeline
               (Purchasing)           (Warehouse)           (THIS TEAM)         (Content)

Workshop Prep Time = Days from workshop entry to prep complete (repair + polish + QC)

Impact: Shorter Workshop Prep -> Shorter Time-to-Live -> More inventory available
        -> More orders -> More retained 5-star orders (North Star)
```

### Vehicle Condition at Delivery

```
Vehicle Condition at Delivery = f(Workshop Prep Quality, Transit Care)
                                  (THIS TEAM)              (Logistics)

Impact: Higher prep quality -> Vehicle matches listing -> Customer keeps car (Retention UP)
        -> Customer rates 5 stars (5-star Rate UP) -> North Star UP
```

### COGS / Maintenance Cost

```
COGS = Purchase Cost + Maintenance Cost + Logistics Cost + Overhead
                       (THIS TEAM)

Maintenance Cost = Repair Parts + Labor + Polish Materials

Impact: Maintenance Cost is part of GP calculation (business outcome guardrail).
        Workshop must balance speed and quality without inflating costs.
```

---

## Cross-Team Dependencies

| Direction | Team | Relationship | Impact on North Star |
|-----------|------|-------------|---------------------|
| FROM | Warehouse | Vehicles handed off from receiving | Input flow -- delay here = cascading delay |
| FROM | Content (Inspection) | Inspection report = work order basis | Clear scope = faster work = better turnaround |
| FROM | Purchasing | Maintenance cost estimate accuracy | Budget alignment -- inaccurate estimates = GP surprise |
| TO | Content | Prepped vehicle ready for photography | Photography cannot start until polish done |
| TO | Logistics | Ready vehicle available for shipping | Delivery SLA depends on workshop completion |

---

## How Focus Metric Connects to North Star

```
Weekly Avg Prep Turnaround Days
    |
    |--> Speed (turnaround time) -> Cars ready for photography sooner
    |       -> Cars listed sooner (Time-to-Live DOWN)
    |       -> More inventory available -> More orders
    |       -> North Star UP
    |
    |--> Quality (prep quality score, rework rate)
    |       -> Vehicle condition matches listing at delivery
    |       -> Customer keeps car past 10-day trial (Retention UP)
    |       -> Customer rates 5 stars (5-star Rate UP)
    |       -> North Star UP
    |
    |--> Guardrail check: Rework Rate <=5%
            -> Ensures speed is not achieved by cutting quality corners
            -> Rework = car goes back through workshop = ADDS time
            -> Keeping rework low = genuinely faster turnaround
```

# 🔧 Workshop Team — Metric Tree

> **Focus Metric**: Prep Turnaround Time & Quality
> **Ladder**: Faster + better prep → Faster delivery + fewer returns → Higher ⭐ rating → Revenue
> **Platform**: ERPNext

---

## How This Team Affects Revenue

The Workshop Team is the **dual impact team** — affecting both **speed** and **quality**. A well-polished, properly repaired car delivers faster AND matches customer expectations better. Workshop delays are the single biggest contributor to the critical path between order and delivery.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Operational Inputs"]    
        TECHNICIAN_CAP["Technician Capacity"]
        SPARE_PARTS["Spare Parts Availability"]
        WORK_ORDER_CLARITY["Work Order Clarity\n(from Inspection Report)"]
        BAY_UTILIZATION["Workshop Bay Utilization"]
        DIAGNOSTIC_SPEED["Diagnostic Assessment Speed"]
    end

    subgraph L2["L2 — Workshop Quality"]
        REPAIR_TIME["Avg Repair Time"]
        POLISH_TIME["Avg Polish Time"]
        REWORK_RATE["Rework Rate\n(Failed QC on First Check)"]
        PARTS_WAIT_TIME["Parts Waiting Time"]
        COST_ACCURACY["Repair Cost vs. Estimate"]
    end

    subgraph L1["L1 — Outcomes"]
        TURNAROUND["Avg Turnaround Time\n(Received → Ready)"]
        PREP_QUALITY["Vehicle Prep Quality Score"]
        COST_EFFICIENCY["Prep Cost per Vehicle"]
    end

    subgraph NSM["Focus Metric"]
        WS_FM["Prep Turnaround\n& Quality"]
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

    TURNAROUND --> WS_FM
    PREP_QUALITY --> WS_FM
    COST_EFFICIENCY --> WS_FM
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Avg Turnaround Time** | Days from workshop entry to ready | ≤ 2 days | 🔴 |
| **Rework Rate** | % vehicles failing QC on first check | ≤ 5% | 🔴 |
| **Parts Wait Time** | Avg hours waiting for spare parts | — | 🟡 |
| **Prep Quality Score** | Post-prep inspection pass rate | ≥ 95% | 🟡 |
| **Cost per Vehicle** | Avg prep cost (repair + polish) | — | 🟡 |

---

## Impact on Delivery Critical Path

```
Order → Inspection (if معروض) → Workshop → Photography → Shipping → Delivery
                                  ▲
                    Workshop = 1-2 days of the 5-9 day critical path
                    Anything over 2 days risks breaching 10-day trial comfort zone
```

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| Warehouse | Vehicles handed off from receiving | Input flow |
| Content (Inspection) | Inspection report = work order basis | Clear scope = faster work |
| Purchasing | Maintenance cost estimate accuracy | Budget alignment |
| **→ Content** | Prepped vehicle ready for photography | Photography can't start until polish done |
| **→ Logistics** | Ready vehicle available for shipping | Delivery SLA depends on this |

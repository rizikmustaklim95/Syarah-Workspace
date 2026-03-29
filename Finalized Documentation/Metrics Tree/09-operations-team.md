# Operations Team — Metric Tree

> **Focus Metric**: Weekly E2E SLA Adherence Rate (% of orders meeting all stage SLAs within the week)
> **Guardrail**: Process Failure Rate (% of orders requiring manual intervention)
> **Owner**: Operations Manager
> **Ladder**: Smooth coordination → Fewer process failures → Faster cycle time → Higher retention + 5-star rating → North Star
> **Platforms**: Ta7akum, ERPNext

---

## How This Team Affects the North Star

Operations is the **orchestration layer** — they don't own one step but coordinate the entire order lifecycle. They configure auto-assignment rules, monitor SLAs, manage escalations, and ensure handoffs between teams don't stall. A breakdown in operations coordination causes cascading delays across sales, logistics, and delivery — directly killing retention and ratings.

**Connection to North Star**: Monthly Retained 5-Star Orders = Total Orders x Retention Rate x 5-Star Rating Rate. Operations affects **all three** factors by ensuring every stage runs on time. When operations breaks down, orders stall, customers cancel, and ratings drop.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Process Inputs"]
        ASSIGNMENT_RULES["Auto-Assignment Rule Accuracy"]
        SLA_CONFIG["SLA Configuration\n(Per Stage)"]
        ESCALATION_RULES["Escalation Trigger Rules"]
        MOAQIB_MGMT["Moaqib Management\n(Tanazul/Ownership Transfer)"]
        MANAGER_OVERSIGHT["Operations Manager\nDashboard Usage"]
        PROCESS_DOCUMENTATION["Process Documentation\nCompleteness"]
    end

    subgraph L2["L2 — Process Quality"]
        SLA_BREACH_RATE["SLA Breach Rate per Stage"]
        HANDOFF_DELAY["Avg Handoff Delay\nBetween Stages"]
        ESCALATION_RATE["Escalation Rate"]
        PROCESS_COMPLIANCE["Process Compliance Rate"]
        TANAZUL_TIME["Tanazul Completion Time\n(via Moaqib)"]
        BOTTLENECK_DETECTION["Bottleneck Detection Speed"]
    end

    subgraph L1["L1 — Outcomes"]
        E2E_SLA["E2E SLA Adherence Rate"]
        ORDER_CYCLE_TIME["Avg Order Cycle Time\n(Submit → Completed)"]
        PROCESS_FAILURES["Process Failure Rate\n(Guardrail)"]
    end

    subgraph NSM["Focus Metric"]
        OPS_FM["Weekly E2E SLA\nAdherence Rate"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
    end

    ASSIGNMENT_RULES --> SLA_BREACH_RATE
    SLA_CONFIG --> SLA_BREACH_RATE
    ESCALATION_RULES --> ESCALATION_RATE
    MOAQIB_MGMT --> TANAZUL_TIME
    MANAGER_OVERSIGHT --> BOTTLENECK_DETECTION
    PROCESS_DOCUMENTATION --> PROCESS_COMPLIANCE

    SLA_BREACH_RATE --> E2E_SLA
    HANDOFF_DELAY --> ORDER_CYCLE_TIME
    ESCALATION_RATE --> PROCESS_FAILURES
    PROCESS_COMPLIANCE --> E2E_SLA
    TANAZUL_TIME --> ORDER_CYCLE_TIME
    BOTTLENECK_DETECTION --> ORDER_CYCLE_TIME

    E2E_SLA --> OPS_FM
    ORDER_CYCLE_TIME --> OPS_FM
    PROCESS_FAILURES --> OPS_FM

    OPS_FM --> NORTH_STAR
```

---

## KPIs

| KPI | Definition | Target | Priority | Notes |
|-----|-----------|--------|:--------:|-------|
| **E2E SLA Adherence** | % orders meeting all stage SLAs | >= 85% | Red | Primary focus metric |
| **Avg Order Cycle Time** | Days from order submit to completed | — | Red | End-to-end speed |
| **SLA Breach Rate** | % orders with at least one stage breach | — | Yellow | Stage-level visibility |
| **Handoff Delay** | Avg hours between stages | — | Yellow | Inter-team friction |
| **Process Failure Rate** | % orders requiring manual intervention | — | Yellow | **Guardrail** — automation health |

---

## Cross-Team Dependencies

Operations coordinates across **all** teams:

| Team | What Operations Manages |
|------|------------------------|
| Sales | Auto-assignment rules, agent workload balancing |
| Financing | Stage transition SLAs for finance processing |
| Warehouse | Check-in/check-out timing expectations |
| Workshop | Prep completion deadlines |
| Logistics | Shipping schedules and delivery windows |
| Customer Service | Escalation routing and priority |
| Moaqib (External) | Tanazul/ownership transfer coordination |

---

## Bridging Formulas

### Orchestration of Time-to-Live and Time-to-Delivery

Operations owns the orchestration of both supply and demand chains:

```
Time-to-Live = Purchasing Lead Time + Warehouse Check-in + Workshop Prep + Content Pipeline
               (Operations monitors SLAs at each handoff)

Time-to-Delivery = Sales Processing + Finance Processing + Logistics Transit
                   (Operations monitors SLAs at each handoff)
```

### End-to-End Cycle Time

```
Avg Order Cycle Time = Sales Processing + Finance Processing + Logistics Transit + Inter-Stage Delays
                                                                                   ^^^^^^^^^^^^^^^^^^^^
                                                                        Operations directly controls this

Inter-Stage Delays = sum of all handoff gaps between teams
When Operations runs well, inter-stage delays approach zero.
```

### North Star Connection

```
Monthly Retained 5-Star Orders = Total Orders × Retention Rate × 5-Star Rating Rate

Operations affects all three:
  - Total Orders:    Efficient processing = higher throughput capacity
  - Retention Rate:  Faster cycle time = fewer cancellations during wait
  - 5-Star Rating:   Smooth process = better customer experience at every touchpoint
```

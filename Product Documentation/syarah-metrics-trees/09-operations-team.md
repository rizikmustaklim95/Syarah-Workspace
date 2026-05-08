# 🏗️ Operations Team — Metric Tree

> **Focus Metric**: End-to-End SLA Adherence
> **Ladder**: Smooth coordination → Fewer process failures → Higher ⭐ rating → Revenue
> **Platforms**: Ta7akum, ERPNext

---

## How This Team Affects Revenue

Operations is the **orchestration layer** — they don't own one step but coordinate the entire order lifecycle. They configure auto-assignment rules, monitor SLAs, manage escalations, and ensure handoffs between teams don't stall. A breakdown in operations coordination causes cascading delays across sales, logistics, and delivery.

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
        E2E_SLA["End-to-End SLA\nAdherence Rate"]
        ORDER_CYCLE_TIME["Avg Order Cycle Time\n(Submit → Completed)"]
        PROCESS_FAILURES["Process Failure Rate"]
    end

    subgraph NSM["Focus Metric"]
        OPS_FM["End-to-End SLA\nAdherence"]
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
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **E2E SLA Adherence** | % orders meeting all stage SLAs | ≥ 85% | 🔴 |
| **Avg Order Cycle Time** | Days from order submit to completed | — | 🔴 |
| **SLA Breach Rate** | % orders with at least one stage breach | — | 🟡 |
| **Handoff Delay** | Avg hours between stages | — | 🟡 |
| **Process Failure Rate** | % orders requiring manual intervention | — | 🟡 |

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

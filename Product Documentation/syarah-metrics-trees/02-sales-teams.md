# 💼 Sales Teams — Metric Tree

> **Focus Metric**: Order Assignment → Processing Speed
> **Teams**: New Cars Sales, Used Cars Sales
> **Ladder**: Faster processing → Higher Order→Completed CR → Revenue
> **Platform**: Ta7akum

---

## How This Team Affects Revenue

Sales agents are the first human touchpoint after a customer submits an order. The **speed** of assignment and **quality** of communication directly affect whether an order converts to a completed, retained sale — or gets cancelled.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Operational Inputs"]
        AGENT_CAPACITY["Agent Capacity\n(Headcount × Availability)"]
        AUTO_ASSIGN["Auto-Assignment Speed\n(Ta7akum Config)"]
        ASSIGNMENT_RULES["Assignment Rules Accuracy\n(City, Type, Workload)"]
        RESPONSE_TIME["First Response Time to Customer"]
        FOLLOWUP_CADENCE["Follow-up Cadence"]
        CALL_QUALITY["Call Quality Score"]
    end

    subgraph L2["L2 — Experience Quality"]
        SPEED_TO_CONTACT["Time: Order → First Contact"]
        CUSTOMER_CLARITY["Customer Understands Next Steps"]
        DOC_COLLECTION["Document Collection Rate"]
        PAYMENT_FACILITATION["Payment Facilitation Success"]
        UPSELL_RATE["Insurance/Add-on Upsell Rate"]
    end

    subgraph L1["L1 — Conversion Outcomes"]
        CANCEL_RATE["Order Cancellation Rate\n(Sales-Stage)"]
        HANDOFF_RATE["Successful Handoff to\nLogistics/Financing"]
        NPS_SALES["Customer Satisfaction\n(Sales Interaction)"]
    end

    subgraph NSM["Focus Metric"]
        PROCESSING["Order Assignment →\nProcessing Speed"]
    end

    AGENT_CAPACITY --> SPEED_TO_CONTACT
    AUTO_ASSIGN --> SPEED_TO_CONTACT
    ASSIGNMENT_RULES --> SPEED_TO_CONTACT
    RESPONSE_TIME --> CUSTOMER_CLARITY
    FOLLOWUP_CADENCE --> DOC_COLLECTION
    CALL_QUALITY --> CUSTOMER_CLARITY

    SPEED_TO_CONTACT --> CANCEL_RATE
    CUSTOMER_CLARITY --> HANDOFF_RATE
    DOC_COLLECTION --> HANDOFF_RATE
    PAYMENT_FACILITATION --> HANDOFF_RATE
    UPSELL_RATE --> HANDOFF_RATE

    CANCEL_RATE --> PROCESSING
    HANDOFF_RATE --> PROCESSING
    NPS_SALES --> PROCESSING
```

---

## Formula

```
Sales Conversion Rate = Orders Successfully Handed Off / Orders Assigned

Where:
  Orders Lost at Sales Stage = Cancellations (customer-initiated + timeout)
  
  Key Drivers:
    Speed to Contact: Faster → fewer cancellations
    Document Collection: Faster → smoother handoff to logistics
    Customer Clarity: Better communication → fewer "changed mind" cancellations
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Time: Order → First Contact** | Minutes from order submit to agent calls customer | ≤ 15 min | 🔴 |
| **Order Cancellation Rate (Sales-Stage)** | % orders cancelled before handoff | — | 🔴 |
| **Document Collection Time** | Hours from assignment to all docs received | ≤ 24h | 🟡 |
| **First Call Resolution Rate** | % customers with all questions answered on first call | ≥ 80% | 🟡 |
| **Agent Utilization Rate** | Active orders per agent vs. capacity | — | 🟡 |

---

## New Cars vs. Used Cars Split

| Dimension | New Cars | Used Cars |
|-----------|----------|-----------|
| Inventory source | Distributors, dealers | Fleet, individuals, consignment |
| Typical order value | Higher | Varies |
| Customer expectation | Pristine, zero defects | Inspected, documented condition |
| Key challenge | Availability / wait times | Condition accuracy |

---

## Cross-Team Dependencies

| From Team | What They Provide | Impact on Sales |
|-----------|------------------|----------------|
| Shopping | Order volume | Workload for agents |
| Operations | Auto-assignment rules | Speed of order assignment |
| Financing | Finance application status | Handoff readiness |
| Content | Accurate listings | Fewer "not as described" complaints |
| Moaqib (External) | Ownership transfer | Final step for completed orders |

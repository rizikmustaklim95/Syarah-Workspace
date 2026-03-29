# Sales Teams — Metric Tree

> **Focus Metric**: Monthly Sales-Stage Conversion Rate (% of assigned orders successfully handed off to the next stage)
> **Guardrail**: Customer Satisfaction Score (post-sales-interaction rating)
> **Owner**: New Cars Sales Manager, Used Cars Sales Manager
> **Ladder**: Higher conversion --> Fewer lost orders --> More completed orders --> More retained 5-star orders --> North Star
> **Platform**: Ta7akum

---

## How This Team Affects the North Star

Sales agents are the **first human touchpoint** after a customer submits an order. The speed of assignment and quality of communication directly affect whether an order converts to a completed, retained sale — or gets cancelled.

Poor sales experience = low 5-star rating even if the car is great. Speed and empathy at this stage protect both conversion rate and rating quality.

Revenue and GP are **business outcome guardrails**, not the focus. The Sales Teams drive the North Star by ensuring orders flow through the sales stage without unnecessary cancellations, and that customers feel well-served during the process.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Operational Inputs"]
        AGENT_CAPACITY["Agent Capacity\n(Headcount x Availability)"]
        AUTO_ASSIGN["Auto-Assignment Speed\n(Ta7akum Config)"]
        ASSIGNMENT_RULES["Assignment Rules Accuracy\n(City, Type, Workload)"]
        RESPONSE_TIME["First Response Time\nto Customer"]
        FOLLOWUP_CADENCE["Follow-up Cadence"]
        CALL_QUALITY["Call Quality Score"]
    end

    subgraph L2["L2 — Experience Quality"]
        SPEED_TO_CONTACT["Time: Order -> First Contact"]
        CUSTOMER_CLARITY["Customer Understands\nNext Steps"]
        DOC_COLLECTION["Document Collection Rate"]
        PAYMENT_FACILITATION["Payment Facilitation\nSuccess"]
        ATTACH_RATE["Insurance/Add-on\nAttach Rate"]
    end

    subgraph L1["L1 — Conversion Outcomes"]
        CANCEL_RATE["Sales-Stage\nCancellation Rate"]
        HANDOFF_RATE["Successful Handoff to\nLogistics/Financing"]
        CSAT_SALES["Customer Satisfaction\n(Sales Interaction)\n-- GUARDRAIL --"]
    end

    subgraph NSM["Focus Metric"]
        CONVERSION["Monthly Sales-Stage\nConversion Rate"]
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
    ATTACH_RATE --> HANDOFF_RATE

    CANCEL_RATE --> CONVERSION
    HANDOFF_RATE --> CONVERSION
    CSAT_SALES --> CONVERSION

    CONVERSION -->|"Higher conversion =\nmore completed orders =\nmore retained 5-star orders"| NS_LINK["North Star:\nMonthly Retained\n5-Star Orders"]
```

---

## Formula

```
Sales-Stage Conversion Rate = Orders Successfully Handed Off / Orders Assigned

Where:
  Orders Lost at Sales Stage = Cancellations (customer-initiated + timeout)

Key Drivers:
  Speed to Contact:     Faster -> fewer cancellations
  Document Collection:  Faster -> smoother handoff to logistics/financing
  Customer Clarity:     Better communication -> fewer "changed mind" cancellations
```

---

## Bridging Formula — Connection to Other Teams

```
Time-to-Delivery = Sales Processing Time + Finance Processing Time + Logistics Transit Time
                   (Sales Teams)           (Financing Team)          (Logistics Team)

Order->Completed CR = 1 - (Sales Cancellation Rate + Finance Drop Rate + Return Rate)
                           (Sales Teams)              (Financing Team)    (Returns Team)

Ladder to North Star:
  Monthly Retained 5-Star Orders = Completed Orders x Retention Rate x 5-Star Rating Rate
  Completed Orders = Monthly Total Orders x (1 - Sales Cancellation Rate - Finance Drop Rate)
                     (Shopping Team)         (Sales Teams)                 (Financing Team)
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Time: Order -> First Contact** | Minutes from order submit to agent calls customer | <= 15 min | Red |
| **Sales-Stage Cancellation Rate** | % of orders cancelled before handoff to next stage | -- | Red |
| **Document Collection Time** | Hours from assignment to all docs received | <= 24h | Yellow |
| **First Call Resolution Rate** | % of customers with all questions answered on first call | >= 80% | Yellow |
| **Agent Utilization Rate** | Active orders per agent vs. capacity | -- | Yellow |
| **Customer Satisfaction Score** | Post-sales-interaction rating from customer | -- | Yellow (Guardrail) |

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
| Shopping | Order volume | Workload for agents — more orders = more assignments |
| Operations | Auto-assignment rules | Speed of order assignment to correct agent |
| Financing | Finance application status | Handoff readiness — agents need to know when finance is cleared |
| Content | Accurate listings | Fewer "not as described" complaints during sales calls |
| Moaqib (External) | Ownership transfer | Final step for completed orders |

---

## Guardrail: Customer Satisfaction Score

| Dimension | Detail |
|-----------|--------|
| **Definition** | Post-sales-interaction rating collected after agent communication |
| **Why it matters** | Pushing conversion rate by rushing customers or pressuring them degrades the experience and ultimately hurts the 5-star rating component of the North Star |
| **Threshold** | If CSAT drops while conversion rate rises, investigate agent behavior and process quality |
| **Owner** | New Cars Sales Manager, Used Cars Sales Manager |

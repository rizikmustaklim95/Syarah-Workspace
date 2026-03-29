# Returns & Warranty — Metric Tree

> **Focus Metric**: Monthly Return Rate (lower is better — % of completed orders returned within 10-day trial)
> **Guardrail**: Post-Return CSAT (even when processing returns, customer experience matters)
> **Owner**: Returns & Warranty Manager
> **Ladder**: Fewer returns → More retained orders → North Star. Fair handling → Customer trust → Higher 5-star rating even on imperfect experiences
> **Platform**: ERPNext

---

## How This Team Affects the North Star

Returns & Warranty is the **revenue protection team**. Every return is a DIRECT subtraction from the North Star — a returned order is not retained and cannot be a 5-star order. But how returns are handled also shapes the customer's final perception. A well-handled warranty claim can still produce a positive rating.

**Connection to North Star**: Monthly Retained 5-Star Orders = Total Orders x **Retention Rate** x 5-Star Rating Rate. Returns & Warranty has the most direct mathematical link: Retention Rate = 1 - Return Rate. Every percentage point of return rate reduction directly increases the North Star.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Process Inputs"]
        RETURN_POLICY["Return Policy Clarity\n(10-Day Trial)"]
        INSPECTION_QUALITY["Pre-Sale Inspection Quality"]
        CLAIM_PROCESS["Claim Intake Process"]
        RETURN_LOGISTICS["Return Pickup Logistics"]
        WARRANTY_TERMS["Warranty Terms Clarity"]
    end

    subgraph L2["L2 — Process Quality"]
        CLAIM_TO_DECISION["Time: Claim → Decision"]
        RETURN_PICKUP["Time: Decision → Pickup"]
        REFUND_SPEED["Time: Return → Refund"]
        DISPUTE_RATE["Dispute Escalation Rate"]
        WARRANTY_APPROVAL["Warranty Claim Approval Rate"]
    end

    subgraph L1["L1 — Outcomes"]
        RESOLUTION_TIME["Avg Claim Resolution Time"]
        RETURN_RATE["Overall Return Rate"]
        POST_RETURN_CSAT["Post-Return CSAT\n(Guardrail)"]
        RETURN_REASON_DIST["Return Reason Distribution\n(by Upstream Team Cause)"]
    end

    subgraph NSM["Focus Metric"]
        RW_FM["Monthly Return Rate\n(Lower = Better)"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
    end

    RETURN_POLICY --> CLAIM_TO_DECISION
    INSPECTION_QUALITY --> RETURN_RATE
    CLAIM_PROCESS --> CLAIM_TO_DECISION
    RETURN_LOGISTICS --> RETURN_PICKUP
    WARRANTY_TERMS --> WARRANTY_APPROVAL

    CLAIM_TO_DECISION --> RESOLUTION_TIME
    RETURN_PICKUP --> RESOLUTION_TIME
    REFUND_SPEED --> POST_RETURN_CSAT
    DISPUTE_RATE --> POST_RETURN_CSAT
    WARRANTY_APPROVAL --> POST_RETURN_CSAT

    RESOLUTION_TIME --> RW_FM
    RETURN_RATE --> RW_FM
    POST_RETURN_CSAT --> RW_FM
    RETURN_REASON_DIST --> RW_FM

    RW_FM --> NORTH_STAR
```

---

## KPIs

| KPI | Definition | Target | Priority | Notes |
|-----|-----------|--------|:--------:|-------|
| **Overall Return Rate** | % completed orders returned within 10-day trial | <= 5% | Red | Primary focus metric |
| **Avg Claim Resolution Time** | Days from claim filed to resolution | — | Red | Speed of process |
| **Refund Processing Time** | Days from return receipt to refund issued | <= 5 days | Yellow | Customer trust driver |
| **Dispute Escalation Rate** | % claims escalated beyond first-level | — | Yellow | Process quality signal |
| **Post-Return CSAT** | Customer satisfaction after return/warranty process | — | Yellow | **Guardrail** — experience floor |

---

## Return Root Cause Analysis

| Return Reason | Upstream Team | Preventable? |
|---------------|-------------|:------------:|
| Car doesn't match description | Content (Inspection) | Preventable |
| Delivery took too long | Logistics / Workshop | Preventable |
| Hidden fees/costs | Sales / Pricing | Preventable |
| Better deal found elsewhere | Purchasing (Pricing) | Partially |
| Financing fell through | Financing | Partially |
| Changed mind | N/A | Not preventable |

---

## Return Reason Distribution

Returns data is categorized by upstream team cause to close the feedback loop:

```
Return Reason Distribution (Monthly)
─────────────────────────────────────
Content-Related Returns:    __% → feeds back to Content Team
Logistics-Related Returns:  __% → feeds back to Logistics Team
Sales-Related Returns:      __% → feeds back to Sales Teams
Finance-Related Returns:    __% → feeds back to Financing Team
Pricing-Related Returns:    __% → feeds back to Purchasing Team
Non-Preventable Returns:    __% → baseline (target: majority here)

Action: Each upstream team receives their return attribution monthly.
Goal: Shift distribution toward non-preventable categories over time.
```

---

## Cross-Team Dependencies

Returns data feeds back to **every upstream team** as a signal of where the process broke:

| Upstream Team | Signal from Returns | Action |
|---------------|-------------------|--------|
| Content | "Not as described" returns | Improve listing accuracy, inspection depth |
| Logistics | "Took too long" returns | Reduce transit time, improve delivery communication |
| Workshop | Condition-related returns | Improve prep quality, QC rigor |
| Sales | "Hidden fees" returns | Improve pricing transparency, communication |
| Financing | "Finance fell through" returns | Improve pre-qualification, expectation setting |
| Purchasing | "Better deal elsewhere" returns | Review pricing competitiveness |

---

## Bridging Formulas

### Direct North Star Connection

```
Retention Rate = 1 − **Return Rate**

This is the most direct mathematical link to the North Star:
  Monthly Retained 5-Star Orders = Total Orders × (1 − Return Rate) × 5-Star Rating Rate

Every 1% reduction in Return Rate directly increases Retained Orders.
```

### Full Order Funnel

```
Order → Completed Conversion Rate = 1 − (Sales Cancellation Rate + Finance Drop Rate + **Return Rate**)

Returns is the final filter. Even orders that survive sales and finance can still be lost here.
```

### GP Protection

```
Return Cost = Return Pickup + Re-inspection + Re-listing + Depreciation + Refund Processing

Every prevented return saves this cost, directly protecting GP Margin (business outcome guardrail).
```

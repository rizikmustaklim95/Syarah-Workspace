# 🔄 Returns & Warranty — Metric Tree

> **Focus Metric**: Claim Resolution Time & Satisfaction
> **Ladder**: Fair, fast handling → Customer trust → Retained orders → Revenue protected
> **Platform**: ERPNext

---

## How This Team Affects Revenue

Returns & Warranty is the **revenue protection** team. Every return is lost revenue + cost (reshipping, re-inspection, depreciation). But more importantly, how returns and warranty claims are *handled* shapes the customer's final perception — and their ⭐ rating. A well-handled return can still produce a positive rating; a poorly handled one guarantees a low rating.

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
        POST_RETURN_CSAT["Post-Return CSAT"]
    end

    subgraph NSM["Focus Metric"]
        RW_FM["Claim Resolution\nTime & Satisfaction"]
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
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Overall Return Rate** | % completed orders returned within trial | ≤ 5% | 🔴 |
| **Avg Claim Resolution Time** | Days from claim to resolution | — | 🔴 |
| **Refund Processing Time** | Days from return receipt to refund | ≤ 5 days | 🟡 |
| **Dispute Escalation Rate** | % claims escalated beyond first-level | — | 🟡 |
| **Post-Return CSAT** | Customer satisfaction after return process | — | 🟡 |

---

## Return Root Cause Analysis

| Reason | Upstream Team | Preventable? |
|--------|-------------|:------------:|
| Car doesn't match description | Content (Inspection) | ✅ |
| Delivery took too long | Logistics, Workshop | ✅ |
| Hidden fees/costs | Sales, Pricing | ✅ |
| Better deal found elsewhere | Purchasing (Pricing) | ⚠️ |
| Financing fell through | Financing | ⚠️ |
| Changed mind | — | ❌ |

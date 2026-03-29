# Financing Team — Metric Tree

> **Focus Metric**: Monthly Finance Completion Rate (% of finance applications that result in approved, completed finance orders)
> **Guardrail**: Post-Approval Default Rate (do not approve bad credit just to hit completion targets)
> **Owner**: Finance Team Lead
> **Ladder**: Higher completion + faster processing --> More completed orders --> More retained 5-star orders --> North Star
> **Platform**: Ta7akum

---

## How This Team Affects the North Star

Finance orders are the **largest order type** (~10K/mo out of 14.8K total). If a finance application stalls or gets rejected, the order is lost. The Financing Team's speed and success rate in processing applications directly drives completed order volume.

A smooth finance experience also affects the 5-star rating — customers who endure a frustrating, slow, or opaque finance process are less likely to rate 5 stars even if the car itself is perfect.

Revenue and GP are **business outcome guardrails**, not the focus. The Financing Team drives the North Star by maximizing the rate at which finance applications convert to completed orders, without compromising credit quality.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Process Inputs"]
        DOC_QUALITY["Document Quality\nfrom Customer"]
        BANK_RESPONSE["Bank Response Time"]
        ARIB_ELIGIBILITY["ARIB Eligibility Check"]
        AGENT_WORKLOAD["Finance Agent Workload"]
        SYSTEM_UPTIME["Finance System Uptime\n(Bank APIs, ARIB)"]
        PRODUCT_OPTIONS["Finance Product Variety\n(Banks, Tenure, Down Payment)"]
    end

    subgraph L2["L2 — Funnel Quality"]
        APP_COMPLETE["Application\nCompletion Rate"]
        BANK_APPROVAL["Bank Approval Rate"]
        TIME_TO_APPROVAL["Time: Submit -> Approval"]
        REJECTION_CLARITY["Rejection Communication\nQuality"]
        FALLBACK_RATE["Fallback to Alt Payment\n(Cash/BNPL after rejection)"]
    end

    subgraph L1["L1 — Outcomes"]
        APPROVAL_RATE["Overall Finance\nApproval Rate"]
        PROCESSING_SPEED["Avg Processing Time"]
        FINANCE_CANCEL["Finance-Stage\nCancellation Rate"]
    end

    subgraph NSM["Focus Metric"]
        FINANCE_FM["Monthly Finance\nCompletion Rate"]
    end

    subgraph GUARDRAIL["Guardrail"]
        DEFAULT_RATE["Post-Approval\nDefault Rate"]
    end

    DOC_QUALITY --> APP_COMPLETE
    BANK_RESPONSE --> TIME_TO_APPROVAL
    ARIB_ELIGIBILITY --> BANK_APPROVAL
    AGENT_WORKLOAD --> PROCESSING_SPEED
    SYSTEM_UPTIME --> TIME_TO_APPROVAL
    PRODUCT_OPTIONS --> FALLBACK_RATE

    APP_COMPLETE --> APPROVAL_RATE
    BANK_APPROVAL --> APPROVAL_RATE
    TIME_TO_APPROVAL --> PROCESSING_SPEED
    REJECTION_CLARITY --> FALLBACK_RATE

    APPROVAL_RATE --> FINANCE_FM
    PROCESSING_SPEED --> FINANCE_FM
    FINANCE_CANCEL --> FINANCE_FM
    FALLBACK_RATE --> FINANCE_FM

    FINANCE_FM --> DEFAULT_RATE

    FINANCE_FM -->|"Higher completion =\nmore completed orders =\nmore retained 5-star orders"| NS_LINK["North Star:\nMonthly Retained\n5-Star Orders"]
```

---

## Formula

```
Finance Completion Rate = Approved Finance Orders / Total Finance Applications

Finance Revenue Impact = Finance Orders x Avg Finance Order Value

Key Drivers:
  Application Completion:  Customer submits all docs promptly
  Bank Approval:           ARIB eligibility + bank credit decision
  Speed:                   Days from application to approval/rejection
  Fallback:                If rejected, can customer switch to cash/BNPL?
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
| **Finance Approval Rate** | % of applications approved by banks | -- | Red |
| **Time: Application -> Decision** | Days from finance submit to bank response | <= 3 days | Red |
| **Document Completion Rate** | % of applications with all docs within 24h | >= 90% | Yellow |
| **Finance-Stage Cancellation** | % of orders lost during financing process | -- | Red |
| **Fallback Conversion Rate** | % of rejected applicants who switch to cash/BNPL | -- | Yellow |
| **Post-Approval Default Rate** | % of approved finance customers who default | -- | Yellow (Guardrail) |

---

## Cross-Team Dependencies

| From Team | What They Provide | Impact on Financing |
|-----------|------------------|-------------------|
| Sales | Customer docs handoff | Quality of initial application — incomplete docs = delays |
| Shopping | Presented financing options to customer | Customer expectation setting — if terms shown on site differ from reality, applications stall |
| Customer Service | Escalation handling for stuck applications | Recovery of borderline cases that would otherwise cancel |
| Operations | SLA coordination | Process flow between stages — ensures finance stage has clear handoff points |

---

## Guardrail: Post-Approval Default Rate

| Dimension | Detail |
|-----------|--------|
| **Definition** | % of approved finance customers who default on payments post-delivery |
| **Why it matters** | Aggressively approving marginal credit applications inflates Finance Completion Rate but creates downstream losses and damages bank partnerships |
| **Threshold** | If default rate rises while completion rate rises, the team is approving bad credit to hit targets |
| **Owner** | Finance Team Lead |

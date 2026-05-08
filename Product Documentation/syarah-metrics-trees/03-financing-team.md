# 🏦 Financing Team — Metric Tree

> **Focus Metric**: Finance Approval Rate & Processing Speed
> **Ladder**: Higher approval + faster processing → Higher Order→Completed CR → Revenue
> **Platform**: Ta7akum

---

## How This Team Affects Revenue

Finance orders represent the **largest order type** (~10K/mo out of 14.8K total). If a finance application stalls or gets rejected, the order is lost. The Financing Team's speed and success rate in processing applications directly drives completed order volume.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Process Inputs"]
        DOC_QUALITY["Document Quality from Customer"]
        BANK_RESPONSE["Bank Response Time"]
        ARIB_ELIGIBILITY["ARIB Eligibility Check"]
        AGENT_WORKLOAD["Finance Agent Workload"]
        SYSTEM_UPTIME["Finance System Uptime\n(Bank APIs, ARIB)"]
        PRODUCT_OPTIONS["Finance Product Variety\n(Banks, Tenure, Down Payment)"]
    end

    subgraph L2["L2 — Funnel Quality"]
        APP_COMPLETE["Application Completion Rate"]
        BANK_APPROVAL["Bank Approval Rate"]
        TIME_TO_APPROVAL["Time: Submit → Approval"]
        REJECTION_CLARITY["Rejection Communication Quality"]
        FALLBACK_RATE["Fallback to Alt Payment\n(Cash/BNPL after rejection)"]
    end

    subgraph L1["L1 — Outcomes"]
        APPROVAL_RATE["Overall Finance Approval Rate"]
        PROCESSING_SPEED["Avg Processing Time"]
        FINANCE_CANCEL["Finance-Stage Cancellation Rate"]
    end

    subgraph NSM["Focus Metric"]
        FINANCE_FM["Finance Approval Rate\n& Processing Speed"]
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
```

---

## Formula

```
Finance Completion Rate = Approved Finance Orders / Total Finance Applications

Finance Revenue Impact = Finance Orders × Avg Finance Order Value

Key Drivers:
  Application Completion: Customer submits all docs promptly
  Bank Approval: ARIB eligibility + bank credit decision
  Speed: Days from application to approval/rejection
  Fallback: If rejected, can customer switch to cash/BNPL?
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Finance Approval Rate** | % applications approved by banks | — | 🔴 |
| **Time: Application → Decision** | Days from finance submit to bank response | ≤ 3 days | 🔴 |
| **Document Completion Rate** | % applications with all docs within 24h | ≥ 90% | 🟡 |
| **Finance-Stage Cancellation** | % orders lost during financing process | — | 🔴 |
| **Fallback Conversion** | % rejected applicants who switch to cash/BNPL | — | 🟡 |

---

## Cross-Team Dependencies

| From Team | What They Provide | Impact on Financing |
|-----------|------------------|-------------------|
| Sales | Customer docs handoff | Quality of initial application |
| Shopping | Presented financing options to customer | Customer expectation setting |
| Customer Service | Escalation handling for stuck applications | Recovery of borderline cases |
| Operations | SLA coordination | Process flow between stages |

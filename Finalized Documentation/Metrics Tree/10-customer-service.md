# Customer Service — Metric Tree

> **Focus Metric**: Monthly First-Contact Resolution Rate (% of issues resolved without followup needed)
> **Guardrail**: Avg Handle Time (don't rush interactions just to close tickets)
> **Owner**: Customer Service Manager
> **Ladder**: Fast, effective support → Saves borderline orders → Higher retention + better experience → Higher 5-star rating → North Star
> **Platforms**: Ta7akum, ERPNext

---

## How This Team Affects the North Star

Customer Service is the **safety net**. When something goes wrong — a delay, a question, a concern about the car — CS rescues the experience. Fast responses and first-call resolution prevent cancellations and turn negative experiences into positive ones. CS directly affects the 5-star rating through Post-Delivery Support quality.

**Connection to North Star**: Monthly Retained 5-Star Orders = Total Orders x Retention Rate x 5-Star Rating Rate. CS affects **Retention Rate** (saving borderline orders from cancellation/return) and **5-Star Rating Rate** (post-delivery support quality is a direct rating driver).

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Operational Inputs"]
        AGENT_CAPACITY["CS Agent Capacity"]
        FIVE9_ROUTING["Five9 Call Routing Efficiency"]
        KNOWLEDGE_BASE["Knowledge Base Quality"]
        CHANNEL_MIX["Channel Mix\n(Call, Chat, WhatsApp, Email)"]
        ESCALATION_PATH["Escalation Path Clarity"]
    end

    subgraph L2["L2 — Service Quality"]
        RESPONSE_TIME["Avg First Response Time"]
        HANDLE_TIME["Avg Handle Time\n(Guardrail)"]
        FCR["First Contact Resolution Rate"]
        CSAT_CS["CS-Specific CSAT Score"]
        ESCALATION_RATE_CS["Escalation Rate"]
        TICKET_VOLUME["Ticket Volume per Order"]
    end

    subgraph L1["L1 — Outcomes"]
        RESOLUTION_RATE["Issue Resolution Rate"]
        SAVE_RATE["Order Save Rate\n(Prevented Cancellations)"]
        CS_SATISFACTION["Customer Satisfaction\n(Post-Interaction)"]
    end

    subgraph NSM["Focus Metric"]
        CS_FM["Monthly First-Contact\nResolution Rate"]
    end

    subgraph NS["North Star"]
        NORTH_STAR["Monthly Retained\n5-Star Orders"]
    end

    AGENT_CAPACITY --> RESPONSE_TIME
    FIVE9_ROUTING --> RESPONSE_TIME
    KNOWLEDGE_BASE --> FCR
    CHANNEL_MIX --> HANDLE_TIME
    ESCALATION_PATH --> ESCALATION_RATE_CS

    RESPONSE_TIME --> RESOLUTION_RATE
    HANDLE_TIME --> RESOLUTION_RATE
    FCR --> SAVE_RATE
    CSAT_CS --> CS_SATISFACTION
    ESCALATION_RATE_CS --> RESOLUTION_RATE
    TICKET_VOLUME --> RESOLUTION_RATE

    RESOLUTION_RATE --> CS_FM
    SAVE_RATE --> CS_FM
    CS_SATISFACTION --> CS_FM

    CS_FM --> NORTH_STAR
```

---

## KPIs

| KPI | Definition | Target | Priority | Notes |
|-----|-----------|--------|:--------:|-------|
| **Avg First Response Time** | Seconds to answer call / minutes to respond to chat | <= 30s call, <= 5min chat | Red | Speed of initial contact |
| **First Contact Resolution** | % issues resolved without followup needed | >= 70% | Red | Primary focus metric |
| **Order Save Rate** | % at-risk orders saved by CS intervention | — | Yellow | Direct retention impact |
| **CSAT Score** | Post-interaction satisfaction rating | >= 4.0/5.0 | Yellow | Quality check |
| **Ticket Volume per Order** | Avg support tickets generated per order | — | Yellow | Upstream quality signal |
| **Avg Handle Time** | Avg duration of customer interaction | — | Yellow | **Guardrail** — prevents rushing |

---

## Cross-Team Dependencies

| From Team | What They Cause | CS Impact |
|-----------|----------------|-----------|
| Sales | Unclear communication to customer | More "where's my order?" calls |
| Financing | Stuck applications | Anxious customers calling for updates |
| Logistics | Delivery delays | Highest-volume complaint type |
| Content | Listing inaccuracy | "Car not as described" complaints |
| Workshop | Prep delays | "When will my car be ready?" calls |

---

## Bridging Formulas

### 5-Star Rating Chain

```
5-Star Rating Rate = f(Sales Experience, Delivery Experience, **Post-Delivery Support**, Car Condition)

CS directly controls Post-Delivery Support quality through:
  - Response speed
  - First-contact resolution
  - Empathy and professionalism
  - Accurate information
```

### Retention Chain

```
Order Save Rate directly increases Retention Rate

Retention Rate = 1 − Return Rate
Where Return Rate is reduced by CS intervention on borderline cases:
  - Customer considering return due to minor issue → CS resolves → order retained
  - Customer frustrated by delay → CS provides transparency → customer stays
  - Customer confused about feature → CS educates → prevents unnecessary return
```

### Upstream Signal

```
Ticket Volume per Order = signal of upstream team quality

High ticket volume from specific complaint types indicates:
  - Sales communication gaps
  - Logistics delivery failures
  - Content listing inaccuracies
  - Finance process confusion

CS data feeds back to Operations for process improvement.
```

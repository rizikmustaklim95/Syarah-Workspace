# 🎧 Customer Service — Metric Tree

> **Focus Metric**: Response Time & Resolution Rate
> **Ladder**: Fast, effective support → Saves borderline orders → Higher ⭐ rating → Revenue
> **Platforms**: Ta7akum, ERPNext

---

## How This Team Affects Revenue

Customer Service is the **safety net**. When something goes wrong in the order process — a delay, a question, a concern about the car — CS is the team that can rescue the experience. Fast responses and first-call resolution prevent cancellations and turn negative experiences into neutral or positive ones.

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
        HANDLE_TIME["Avg Handle Time"]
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
        CS_FM["Response Time &\nResolution Rate"]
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
    TICKET_VOLUME --> RESOLUTION_RATE

    RESOLUTION_RATE --> CS_FM
    SAVE_RATE --> CS_FM
    CS_SATISFACTION --> CS_FM
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Avg First Response Time** | Seconds to answer call / minutes to respond to chat | ≤ 30s call, ≤ 5min chat | 🔴 |
| **First Contact Resolution** | % issues resolved without followup | ≥ 70% | 🔴 |
| **Order Save Rate** | % at-risk orders saved by CS intervention | — | 🟡 |
| **CSAT Score** | Post-interaction satisfaction rating | ≥ 4.0/5.0 | 🟡 |
| **Ticket Volume per Order** | Avg support tickets generated per order | — | 🟡 |

---

## Cross-Team Dependencies

| From Team | What They Cause | CS Impact |
|-----------|----------------|-----------|
| Sales | Unclear communication to customer | More "where's my order?" calls |
| Financing | Stuck applications | Anxious customers calling for updates |
| Logistics | Delivery delays | Highest-volume complaint type |
| Content | Listing inaccuracy | "Car not as described" complaints |
| Workshop | Prep delays | "When will my car be ready?" |

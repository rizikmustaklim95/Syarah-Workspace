# Call Forwarding Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The Call Forwarding Service routes **phone calls through Ziwo VoIP** so that agent-to-customer calls are recorded, tracked, and linked to specific transactions. Currently used in the UAE market.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Enables call recording and tracking for compliance, quality assurance, and dispute resolution |
| **Who uses it?** | Ta7akum (sales agents making customer calls) |
| **What problem does it solve?** | Standard phone calls leave no record — VoIP routing captures call recordings and links them to specific deals |

> [!WARNING]
> **Not in Syarah Ops mobile app**: Despite previous documentation suggesting Ziwo integration in Syarah Ops, code verification confirmed **zero references** to Ziwo or VoIP in the KMP codebase. Call forwarding is a **server-side/Ta7akum feature only**.

---

## How Call Forwarding Works

```mermaid
sequenceDiagram
    participant Agent as Sales Agent (Ta7akum)
    participant CFS as Call Forwarding Service
    participant Ziwo as Ziwo VoIP (UAE)
    participant Customer

    Agent->>CFS: Initiate call to customer
    CFS->>Ziwo: Route call via VoIP
    Ziwo->>Customer: Connect call
    Note over Ziwo: Call is recorded
    Ziwo-->>CFS: Call completed (recording URL)
    CFS-->>Agent: Call logged with recording
```

---

## Key Features

| Feature | Description |
|---------|-------------|
| **Call routing** | Routes outbound calls through Ziwo VoIP |
| **Call recording** | All calls recorded for quality and compliance |
| **Call tracking** | Links calls to specific customer deals |
| **gRPC support** | High-performance communication protocol for real-time call handling |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **UAE-only** | Currently integrates with Ziwo for the UAE market |
| **Compliance** | Call recordings ensure regulatory compliance |
| **Agent performance** | Call data enables QA review and coaching |
| **Cost** | VoIP calls have per-minute and recording storage costs |

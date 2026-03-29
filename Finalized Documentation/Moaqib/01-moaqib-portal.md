# Moaqib — Vehicle Registration Transfer Portal

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP — 3 controllers, 9 models, 18 actions)
> **Team**: CP Team

---

## What Is Moaqib?

Moaqib (المعقب) is the **vehicle registration and ownership transfer portal** used by authorized agents ("Mo'aqib" — government follow-up agents) who handle the official transfer of vehicle registrations when Syarah buys or sells a car.

In Saudi Arabia, transferring vehicle registration requires in-person visits to government offices. Moaqib gives external agents a dedicated portal to manage these orders, upload required documents, and communicate with the Syarah operations team.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Vehicle registration transfer is a manual, government-dependent process. Moaqib digitalizes the tracking and document management |
| **Who uses it?** | External agents (معقبين) hired by Syarah to handle vehicle transfers at traffic departments |
| **What problem does it solve?** | Tracks every transfer order from assignment to completion, ensures all documents are uploaded, and maintains accountability for fees and expenses |

---

## User Roles

| Role | What They Do |
|------|-------------|
| **Moaqib (Agent)** | External contractor who visits traffic departments to process transfers |
| **Syarah Staff (Agent)** | Internal operations team member who assigns orders and reviews completions |

---

## Order Lifecycle

```mermaid
stateDiagram-v2
    [*] --> ASSIGNED : Order created & assigned to agent

    ASSIGNED --> PENDING_APPROVAL : Agent submits completed work
    ASSIGNED --> REJECTED_BY_AGENT : Agent rejects the order

    REJECTED_BY_AGENT --> REASSIGNED_TO_MOAQIB : Staff reassigns to same/different agent

    PENDING_APPROVAL --> COMPLETED : Staff approves the work
    PENDING_APPROVAL --> REJECTED_BY_MOAQIB : Staff rejects (missing docs, errors)

    REJECTED_BY_MOAQIB --> REASSIGNED_TO_MOAQIB : Staff sends back to agent
    REASSIGNED_TO_MOAQIB --> PENDING_APPROVAL : Agent resubmits

    ASSIGNED --> CANCELED : Order canceled
    ASSIGNED --> MANUALLY_CLOSED : Staff closes order manually
    COMPLETED --> ARCHIVED : Order archived after completion
```

### Order Statuses

| Status | Arabic | Meaning |
|--------|--------|---------|
| **ASSIGNED** | تم الإسناد | Order assigned to an agent |
| **PENDING_APPROVAL** | بانتظار الموافقة | Agent submitted work, awaiting Syarah review |
| **REJECTED_BY_MOAQIB** | مرفوض من المعقب | Syarah staff rejected the submission |
| **REASSIGNED_TO_MOAQIB** | أعيد للمعقب | Order sent back to the agent for corrections |
| **REJECTED_BY_AGENT** | مرفوض من الموظف | Agent declined the order |
| **COMPLETED** | مكتمل | Transfer successfully completed |
| **CANCELED** | ملغي | Order canceled |
| **MANUALLY_CLOSED** | مغلق يدويًا | Closed manually by staff |
| **ARCHIVED** | مؤرشف | Old completed orders archived |

---

## Portal Features

### Order Management

| Feature | Description |
|---------|-------------|
| **Order dashboard** | Lists all assigned orders with status filtering |
| **Pending review queue** | Orders awaiting Syarah staff approval |
| **Blocked orders** | Orders rejected by Moaqib/staff, needing attention |
| **Completed orders** | Finished orders archive |
| **Order details** | Full order view with customer info, car details, and status history (30.3KB view) |
| **Advanced search** | Search orders by order ID across all status tabs |

### Document Management

| Feature | Description |
|---------|-------------|
| **Upload documents** | Upload registration papers, ID copies, and other required docs |
| **Bulk document upload** | Upload multiple documents at once |
| **Delete documents** | Remove incorrectly uploaded files |
| **Download files** | Download individual documents |
| **Download all as PDF** | Bulk download all order documents as a combined PDF |

### Communication

| Feature | Description |
|---------|-------------|
| **Agent notes** | Agent-specific notes visible only to the assigned agent |
| **Moaqib notes** | Notes from the Moaqib (shared between staff and agent) |
| **InfoBip messaging** | WhatsApp/SMS notifications to agents about order updates |
| **Note history** | Full audit trail of all communications per order |

### Financial Tracking

| Feature | Description |
|---------|-------------|
| **Taqeeb claims** | Financial claims tracking for agent expenses |
| **Fees paid tracking** | Mark whether transfer fees have been paid |
| **Send to accounting** | Batch-send claims to the accounting department |
| **Excel export** | Export claims data as Excel for reconciliation |
| **Claim statuses** | Not Sent (غير مرسل), In Process (قيد المعالجة), Paid (مدفوع) |

---

## Authentication

| Feature | Description |
|---------|-------------|
| **Login method** | Phone number + OTP verification |
| **OTP delivery** | SMS via the centralized [Notifications Service](../Microservices/03-notifications-service.md) |
| **Session management** | Standard session-based authentication with logout |



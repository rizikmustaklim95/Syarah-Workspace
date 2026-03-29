# Syarah Ops — Workshop Operations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

When a car enters Syarah's pipeline — whether from fleet sourcing, individual purchase, or a customer return — it may need physical work before sale. The Workshop module in Syarah Ops allows staff to quickly create repair requests with photo evidence, directly from the warehouse or preparation center.

---

## Creating a Repair Job

The primary workshop action in the app. Staff create a **Fixing Permit** request to authorize repair work.

```mermaid
graph TD
    A["Select the car<br/>needing repair"] --> B["Choose repair type<br/>(mechanical, cosmetic, etc.)"]
    B --> C["Select specific<br/>repair reason"]
    C --> D["Capture photos<br/>(evidence of issue)"]
    D --> E["Submit request"]
    E --> F{"Validation"}
    F -->|"Syarah-owned car"| G["✅ Repair job queued<br/>'We'll notify you when ready'"]
    F -->|"Not Syarah-owned"| H["⚠️ Waiver required<br/>'Please request a waiver<br/>to get permission'"]
    F -->|"Missing registration"| I["⚠️ Registration needed<br/>'We will notify the<br/>responsible department'"]
```

### Required Fields

| Field | Description |
|-------|-------------|
| **Repair Type** | Category of work needed (mechanical, cosmetic, detailing, etc.) |
| **Fixing Permit Reason** | Specific reason why the repair is needed |
| **Photos** | Minimum required photos showing the issue (enforced count) |

### Submission Rules
- Minimum number of photos must be attached (enforced)
- Maximum photo count to prevent excessive uploads
- Photos uploaded with progress tracking and retry logic
- GPS location and timestamp recorded with submission

### Validation Outcomes

| Outcome | Condition | What the User Sees |
|---------|-----------|-------------------|
| **Success** | Car is Syarah-owned and registration is valid | "Your request is now in queue! We'll notify you once it's ready." |
| **Waiver Required** | Car is not owned by Syarah | Attention screen prompting to request a waiver for permission |
| **Registration Required** | Vehicle sequence number is missing | Notice that the responsible department will be contacted |

---

## Repair Jobs List

Staff can view all repair jobs they've created and track their status:

| Status | Description |
|--------|-------------|
| **Queued** | Submitted, waiting for workshop team to pick up |
| **In Progress** | Workshop is actively working on the car |
| **Completed** | Repair work finished |

Each job card shows the Fixing Permit number, repair type, and submission time.

---

## Photo Upload Tracking

Workshop photo uploads have dedicated tracking:
1. Photos queued for upload immediately upon capture
2. Upload progress displayed per image
3. Failed uploads trigger retry with error messaging
4. All photos tagged with the repair job ID
5. Upload status monitored even when user navigates to other screens

---

## Connection to ERPNext Workshop

The repair job created in Syarah Ops enters the full ERPNext workshop lifecycle:

```mermaid
graph LR
    A["📱 Repair job<br/>created in<br/>Syarah Ops"] --> B["Fixing Permit<br/>in ERPNext"]
    B --> C["Work order<br/>created"]
    C --> D["Spare parts<br/>allocated"]
    D --> E["Repair work<br/>executed"]
    E --> F["Quality check"]
    F --> G["Car returns to<br/>preparation pipeline"]
```

The mobile app handles the **initiation** — creating the repair request with evidence. ERPNext handles the **execution** — work orders, parts allocation, and completion tracking.

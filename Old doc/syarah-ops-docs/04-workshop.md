# 04 — Workshop Operations

> The workshop module enables on-site operations staff to create repair job requests for cars that need maintenance, refurbishment, or preparation before listing.

## Overview

When a car enters Syarah's pipeline — whether from fleet sourcing, individual purchase, or a return — it may need physical work before it can be sold. The Workshop module in Syarah Ops allows staff to quickly create repair requests with photo evidence, directly from the warehouse or preparation center.

---

## Create Repair Job

The primary workshop action in the app. Staff create a **Fixing Permit** request in ERPNext to authorize repair work.

### Workflow

```mermaid
flowchart LR
    A["Select Car"] --> B["Choose Repair Type"]
    B --> C["Select Reason"]
    C --> D["Capture Photos<br/>(evidence)"]
    D --> E["Submit Request"]
    E --> F{Validation}
    F -->|"Syarah-owned car"| G["Repair Job Queued"]
    F -->|"Not Syarah-owned"| H["Waiver Required"]
    F -->|"Missing registration"| I["Registration Required"]
```

### Required Fields
1. **Repair Type** — Category of repair needed (mechanical, cosmetic, detail, etc.)
2. **Fixing Permit Reason** — Specific reason for the repair request
3. **Photos** — Minimum required photos showing the issue (configurable)

### Submission Rules
- Minimum number of photos must be attached (enforced)
- Maximum photo count limit exists to prevent excessive uploads
- Photos are uploaded with progress tracking and retry logic
- GPS location and timestamp are recorded with the submission

### Validation Outcomes

| Outcome | Description | User Sees |
|---------|-------------|-----------|
| **Success** | Car is Syarah-owned, registration valid | "Your request is now in queue! We'll notify you once it's ready." |
| **Waiver Required** | Car is not owned by Syarah | "This car is not owned by Syarah, please request a waiver to get the permission." — an attention screen with the waiver notice |
| **Car Registration Required** | Vehicle sequence number is missing | "This vehicle sequence number is missing, we will notify the responsible department to advise." |

### After Submission
- The repair job appears in the **Fixing Permit Jobs** list
- Staff can track status: Queued → In Progress → Completed
- Each job shows the Fixing Permit number, repair type, and submission time

---

## Repair Jobs List

Staff can view all repair jobs they've created:

| State | Description |
|-------|-------------|
| **Queued** | Submitted, waiting for workshop to pick up |
| **In Progress** | Workshop is actively working on the car |
| **Completed** | Repair work finished |

### Empty State
When no repair jobs exist, the app shows:
- "No repair jobs yet"
- "Create your first repair job" prompt
- Direct "Create Repair Job" button

---

## Photo Upload Tracking

Workshop photo uploads have dedicated tracking:
1. Photos are queued for upload immediately upon capture
2. Upload progress is displayed per image
3. Failed uploads trigger retry with error messaging
4. All photos are tagged with the repair job ID
5. Upload status is monitored even when the user navigates away

---

## Multi-Language Support

The entire workshop module supports dynamic translations:
- All UI labels, buttons, and messages come from ERPNext via `ErpSiteData`
- Arabic and English are fully supported
- Error messages, validation prompts, and success screens are all translatable
- Fallback English text is used when translations are unavailable

---

## ERPNext Integration Points

| Feature | ERPNext Doctype/API | Direction |
|---------|---------------------|-----------|
| Create repair job | `Fixing Permit` (via `mobile_api`) | App → ERPNext |
| Repair jobs list | Query `Fixing Permit` records | ERPNext → App |
| Car ownership check | `Item` ownership field | ERPNext → App |
| Registration validation | `Item` vehicle sequence number | ERPNext → App |
| UI translations | `ErpSiteData.getTranslation()` | ERPNext → App |

> **Cross-reference**: See [ERPNext Docs — Syarah Workshop](../erpnext-docs/04-workshop/syarah-workshop.md) for the full workshop workflow, work orders, and fixing permit lifecycle.

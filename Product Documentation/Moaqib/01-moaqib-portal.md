# Moaqib — Vehicle Registration Transfer Portal

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — AuthController, MoaqibOrderController 20 actions, InfoBipHelper, TaqeebClaimsService, moaqib_api.py webhook)  
> **Team**: LO Team (Logistics & Operations)

---

## What Is Moaqib?

Moaqib (المعقب) is a **standalone web portal** used by authorized government follow-up agents — called Mo'aqibs — who handle the official transfer of vehicle registrations when Syarah buys or sells a car.

In Saudi Arabia, transferring vehicle registration requires in-person visits to traffic departments (إدارة المرور). This cannot be done digitally. Moaqib gives these external agents a dedicated, self-service workspace to receive transfer orders from Syarah, manage the required documents, track their financial claims, and communicate with the operations team — all without needing access to Ta7akum or ERPNext.

The portal runs as a **separate PHP (Yii2) application** within the Syarah monolith, with its own authentication system, its own session management, and its own dedicated database tables — while simultaneously integrating bidirectionally with ERPNext's Ownership Transfer Request workflow.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Vehicle registration transfer is a manual, government-dependent process that cannot be automated. Moaqib digitalizes the tracking, document management, and expense reconciliation for these transfers |
| **Who uses it?** | External agents (معقبين) contracted by Syarah to visit traffic departments and process vehicle ownership transfers |
| **What problem does it solve?** | Before Moaqib, the operations team tracked transfers through spreadsheets and phone calls. Orders were lost, documents were misplaced, and expense claims had no audit trail. Moaqib provides end-to-end tracking from assignment to payment |
| **How many agents?** | The system supports multiple Moaqib users, each identified by phone number with OTP-based authentication. Agents can be individually activated, deactivated, or blocked |
| **How does it connect to orders?** | Each Moaqib order is linked to either a **Cash Order** or a **Finance Order** from the main Syarah platform. The `model_type` field distinguishes between them (1 = Cash, 2 = Finance) |

---

## Who Uses Moaqib?

### User Roles

| Role | Where They Work | What They Do |
|------|----------------|-------------|
| **Moaqib Agent** (المعقب) | Moaqib Portal (moaqib.syarah.com) | Receives transfer orders, visits traffic departments, uploads completed documents, submits work for review, tracks expense claims |
| **Syarah Staff** (الموظف) | Ta7akum Dashboard | Creates transfer orders, assigns them to agents, reviews submitted work, approves or rejects documents, manages financial claims, closes orders |
| **Sub-Moaqib User** | Moaqib Portal | A secondary user under a Moaqib — sees a restricted view based on portal settings |

### Agent User Management

Agents are managed through the `moaqib_users` table. Each agent has:

| Field | Purpose |
|-------|---------|
| **Phone Number** | Primary identifier — used for login via OTP |
| **Moaqib ID** | Links the user to their parent `moaqib` record (the contracting entity) |
| **Active Status** | Only active users can log in |
| **Blocked Status** | Users are automatically blocked after repeated failed OTP attempts |
| **Blocked Date** | Timestamp when the block occurred — for audit and potential unblocking |

---

## Authentication & Security

### Login Flow

Moaqib uses **phone number + OTP** authentication — there are no passwords. The flow is:

1. **Agent enters phone number** on the login screen
2. **System checks** whether the phone number belongs to an active, unblocked `MoaqibUser`
3. If valid → **OTP is sent** via SMS using the centralized OTP Helper (4-digit code, channel 2 = Moaqib)
4. Agent is redirected to the **verification screen**
5. **Agent enters the OTP code**
6. System validates the OTP → if correct, a session is created (24-hour duration)
7. **Session log entry** is created in `moaqib_session_logs` tracking login time, username, and moaqib_id

### Security Features

| Feature | How It Works |
|---------|-------------|
| **OTP rate limiting** | Agents must wait at least 60 seconds between OTP resend requests |
| **Auto-blocking** | After multiple failed OTP attempts, the user is automatically blocked (`blocked = 1`), preventing further login until an admin unblocks them |
| **Session duration** | Login sessions last 24 hours. After that, the agent must re-authenticate |
| **Session logging** | Both login and logout events (`MoaqibSessionLog::logLogin`, `MoaqibSessionLog::logLogout`) are recorded for audit purposes |
| **No remembered sessions** | There is no "remember me" option — each session is time-limited |
| **OTP delivery** | OTPs are sent via the centralized [Notifications Service](../Microservices/03-notifications-service.md) SMS channel |

### Error Handling (Arabic UI)

| Situation | Message Shown |
|-----------|--------------|
| Phone not registered or deactivated | "رقم الجوال غير مسجل أو غير مفعل او تم حظره" |
| Wrong OTP | Specific error from OTP validation |
| OTP resend too fast (< 60 seconds) | "الرجاء الانتظار دقيقة قبل إعادة الإرسال" |
| Successful resend | "تم إرسال رمز التحقق مرة أخرى" |

---

## The Moaqib Order Lifecycle

### How an Order Gets Created

Orders are **not created by Moaqib agents** — they are created by operations staff working in **Ta7akum** (the admin dashboard) or automatically through ERPNext when an Ownership Transfer Request reaches the "Requested" state. The creation process:

1. A car sale reaches the ownership transfer stage
2. In ERPNext, the **Requests List** doctype triggers `handle_ownership_transfer_request()` which creates an **Ownership Transfer Request** (OTR)
3. The OTR calls `moaqib_create_order()` via the Moaqib API, sending: car details, customer info, order type (Cash/Finance), agent assignment, and required documents
4. The Moaqib API creates the order and returns a `moaqib_order_id`
5. This ID is stored on the ERPNext OTR document, linking the two systems

### Order Status Lifecycle

```mermaid
stateDiagram-v2
    [*] --> ASSIGNED : Order created & assigned to agent

    ASSIGNED --> PENDING_APPROVAL : Agent submits completed work
    ASSIGNED --> REJECTED_BY_AGENT : Agent rejects the order
    ASSIGNED --> CANCELED : Order canceled by staff
    ASSIGNED --> MANUALLY_CLOSED : Staff closes manually

    REJECTED_BY_AGENT --> REASSIGNED_TO_MOAQIB : Staff reassigns

    PENDING_APPROVAL --> COMPLETED : Staff approves all documents
    PENDING_APPROVAL --> REJECTED_BY_MOAQIB : Staff rejects (missing docs, errors)

    REJECTED_BY_MOAQIB --> REASSIGNED_TO_MOAQIB : Staff sends back to agent
    REASSIGNED_TO_MOAQIB --> PENDING_APPROVAL : Agent resubmits

    COMPLETED --> [*] : Archived
```

### Status Reference

| Status | Arabic Label | Meaning | Who Triggers It |
|--------|-------------|---------|-----------------|
| **ASSIGNED** | طلب جديد | Order assigned to an agent, awaiting their action | Operations staff (via Ta7akum) |
| **PENDING_APPROVAL** | قيد الموافقة | Agent submitted documents, awaiting Syarah review | Moaqib agent |
| **REJECTED_BY_MOAQIB** | مرفوض | Syarah staff rejected the Agent's submission (missing docs, errors) | Operations staff |
| **REASSIGNED_TO_MOAQIB** | أعيد اسناده | Order sent back to the agent for corrections or reassigned to a different agent | Operations staff |
| **REJECTED_BY_AGENT** | مرفوض | Agent declined the order (can't process, wrong info, etc.) | Moaqib agent |
| **COMPLETED** | مكتمل (تلقائي) | Transfer successfully completed and approved | Operations staff |
| **CANCELED** | ملغي | Order canceled entirely | Operations staff |
| **MANUALLY_CLOSED** | مكتمل (يدوي) | Closed manually by staff for administrative reasons | Operations staff |

### Status Colors in Portal UI

| Status | Color | Badge Style |
|--------|-------|------------|
| ASSIGNED (طلب جديد) | Light blue | `background-color: #D0DFF5` |
| REASSIGNED_TO_MOAQIB (أعيد اسناده) | Light orange | `background-color: #FFE0D6` |
| PENDING_APPROVAL (قيد الموافقة) | Yellow warning | `bg-warning text-dark` |
| REJECTED_BY_AGENT (مرفوض) | Red | `btn-danger text-white` |
| REJECTED_BY_MOAQIB (مرفوض) | Blue | `bg-primary text-white` |
| COMPLETED (تلقائي) | Green | `bg-success text-white` |
| MANUALLY_CLOSED (يدوي) | Dark | `bg-dark text-white` |

---

## Portal Features — Agent Side

### Dashboard & Order Lists

The Moaqib portal organizes orders into **four tabs**, each with distinct status filters:

| Tab | What It Shows | Statuses Included |
|-----|---------------|-------------------|
| **Active Orders** (الطلبات النشطة) | Orders the agent needs to work on | ASSIGNED, REASSIGNED_TO_MOAQIB, REJECTED_BY_AGENT |
| **Pending Review** (بانتظار الموافقة) | Orders submitted and awaiting Syarah staff approval | PENDING_APPROVAL |
| **Blocked Orders** (الطلبات المرفوضة) | Orders rejected by staff, needing re-work | REJECTED_BY_MOAQIB |
| **Completed Orders** (الطلبات المكتملة) | Finished orders for reference | COMPLETED, MANUALLY_CLOSED |

Each order card shows: order ID, order type (Cash كاش / Finance تمويل), customer name, status badge, creation date, and car details.

### Order Detail View

The order detail page (30.3KB view file — the largest in the portal) provides:

| Section | What's Shown |
|---------|-------------|
| **Order header** | Order ID, type, status badge, assigned agent name |
| **Customer information** | Customer name, phone number, ID number |
| **Car information** | Make, model, year, VIN number, plate details |
| **Required documents list** | Checklist of all documents needed for the transfer (configurable per order) |
| **Document upload area** | Upload interface for registration papers, ID copies, and other required docs |
| **Status actions** | Submit for review (moves to PENDING_APPROVAL) or Reject order (moves to REJECTED_BY_AGENT) |
| **Notes section** | Two-way communication with Syarah staff |
| **Status history** | Complete audit trail of all status transitions |

### Document Management

| Feature | Description |
|---------|-------------|
| **Single document upload** | Upload one document at a time with file type validation |
| **Bulk document upload** | Upload multiple documents simultaneously (via `UploadMultipleDocsForm`) |
| **Delete documents** | Remove incorrectly uploaded files (via `DeleteDocForm` with order ID and document reference) |
| **Download individual files** | Download any uploaded document |
| **Download all as PDF** | Bulk download all order documents as a combined PDF — useful for final verification |
| **Document review** | After submission, documents are individually approved or rejected by Syarah staff with reasons |

### Communication System

Moaqib has **two distinct note types**, each with its own view layer:

| Note Type | Visibility | Purpose |
|-----------|-----------|---------|
| **Agent Notes** (ملاحظات الموظف) | Only visible to the assigned agent | Private notes between the agent and Syarah staff — typically used for specific instructions or corrections |
| **Moaqib Notes** (ملاحظات المعقب) | Shared between the agent and all staff | General communication about the order — status updates, questions, additional requirements |

Both note types support:
- **Create** new notes with timestamp and author tracking
- **Delete** existing notes
- **Full audit trail** — all notes are logged with creation time and creator identity
- **Real-time loading** via AJAX — notes are loaded dynamically without page refresh

### Advanced Search

Agents can search for any order across all status tabs by **order ID**. The search uses AJAX to asynchronously find and redirect to the matching order regardless of its current status.

---

## Taqeeb Claims — Financial Tracking

### What Are Taqeeb Claims?

When a Moaqib agent visits a traffic department to process a transfer, they incur expenses — registration fees, processing fees (Taqeeb fees), form renewal fees, and potential fines. The **Taqeeb Claims** module allows agents to track these expenses and submit them for reimbursement.

### Claim Lifecycle

```mermaid
stateDiagram-v2
    [*] --> NOT_SENT : Claim created when order completes

    NOT_SENT --> IN_PROCESS : Agent sends batch to accounting
    IN_PROCESS --> PAID : Accounting confirms payment

    NOT_SENT --> [*] : Can view & filter
    IN_PROCESS --> [*] : Can view & filter
    PAID --> [*] : Can view & filter
```

### Claim Statuses

| Status | Arabic Label | Meaning |
|--------|-------------|---------|
| **NOT_SENT** (غير مرسل) | Default | Claim exists but hasn't been submitted to accounting |
| **IN_PROCESS** (قيد المعالجة) | Submitted | Claim has been sent to accounting for review and payment |
| **PAID** (مدفوع) | Complete | Accounting has confirmed payment to the agent |

### Expense Line Items

Each Taqeeb Claim contains the following fee breakdowns:

| Fee Type | Arabic | Description |
|----------|--------|-------------|
| **Registration Fees** (رسوم التسجيل) | رسوم التسجيل | Government fees for the registration transfer |
| **Taqeeb Fees** (رسوم التعقيب) | رسوم التعقيب | Agent's processing/service fees |
| **Form Renewal Fee** (رسوم تجديد الاستمارة) | رسوم تجديد الاستمارة | Fee for renewing the vehicle registration form (if expired) |
| **Fines** (الغرامات) | الغرامات | Any outstanding traffic fines that must be cleared |
| **Total** (الإجمالي) | الاجمالي | Sum of all fees |

### Claim Eligibility

Claims are only available for orders in **COMPLETED** or **MANUALLY_CLOSED** status. The system enforces this by querying the `moaqib_orders` table with a status filter.

### Send to Accounting — Batch Processing

When an agent submits claims for reimbursement, the system performs a sophisticated **batch grouping**:

1. **Validation**: All selected claims must belong to the **same Moaqib** (agent). If claims from different agents are selected, it is rejected with: "جميع الطلبات يجب أن تكون لنفس المعقب"
2. **Sales agent grouping**: Claims are automatically grouped by the **sales agent** who handled the original order (Cash sales user or Finance sales agent)
3. **Batch creation**: For each group, a `TaqeebBatchPaymentRequest` record is created linking the Moaqib and the sales agent
4. **Status update**: All selected claims are updated with the batch ID, `requested_by_moaqib = true`, and a timestamp
5. **Async notification**: A background job (`SendUnsentOrdersJob`) is queued to notify the accounting team
6. **Email notification**: An email is sent to accounting with batch details including: batch ID, link to Ta7akum, request date, sales agent name, Moaqib name, phone, IBAN, bank name, order count, and total amount

### Excel Export

Agents can export their claims data as an Excel (.xlsx) file for reconciliation. The export includes:

| Column | Content |
|--------|---------|
| Order number | The original order ID |
| Order type | كاش (Cash) or تمويل (Finance) |
| Date | When the claim was created |
| Customer name | From the Cash or Finance order |
| Sales agent name | The sales representative who handled the order |
| Registration fees | Amount in SAR |
| Taqeeb fees | Amount in SAR |
| Form renewal fee | Amount in SAR |
| Fines | Amount in SAR |
| Total | Sum in SAR |

### Fees Paid Tracking

Agents can mark whether registration fees have been paid for an order via the `actionUpdateFeesPaid` endpoint, which toggles the fees-paid status on the order record.

---

## Notifications — WhatsApp via InfoBip

### When Are Notifications Sent?

The Moaqib system sends **automated WhatsApp messages** to agents at key lifecycle moments. All messages are in **Arabic** and include a deep link back to the order in the Moaqib portal.

| Trigger | Template Used | What's Sent |
|---------|--------------|-------------|
| **New order assigned** (ASSIGNED) | `order_moaqib_assignment_notification` | Order ID, order type (كاش/تمويل), link to order details |
| **Order reassigned** (REASSIGNED_TO_MOAQIB) | `order_moaqib_reassignment_notification` | Order ID, order type, link to order details |
| **Document rejected** (REJECTED_BY_AGENT) | `moaqib_document_rejection_notification` | Order ID, order type, rejected document names, rejection reasons, link to order details |

### Notification Architecture

Notifications flow through **two paths**, depending on the source:

1. **Webhook-based** (New flow): When ERPNext triggers a status change via webhook, the notification data comes from the webhook payload (reference ID, reference type, phone number, document names, rejection reasons)
2. **Model-based** (Legacy flow): When the status change happens within the monolith, the notification data comes directly from the `MoaqibOrder` model

Both paths converge on the same output: a WhatsApp template message sent via the centralized `NotificationService::sendWhatsapp()` method, which routes through InfoBip.

### Order Type Labels in Notifications

| Internal Type | Arabic Label in Message |
|---------------|------------------------|
| CASH | كاش |
| FINANCE | تمويل |

### Message Logging

Every notification attempt is logged in the `infobip_message_moaqib_log` table, recording: message ID, phone number, template used, status, and the full response from InfoBip.

---

## ERPNext Integration — Bidirectional Sync

### Overview

Moaqib and ERPNext maintain **bidirectional communication** through two integration channels:

| Direction | Mechanism | What It Does |
|-----------|-----------|-------------|
| **ERPNext → Moaqib** | REST API calls (via `moaqib_api.py`) | Creates orders, reassigns orders, approves/rejects documents, sends notes, fetches status |
| **Moaqib → ERPNext** | Webhook (`update_ownership_transfer_status_webhook`) | Pushes status changes back to the Ownership Transfer Request in ERPNext |

### ERPNext → Moaqib API Operations

All API calls use **client ID / client secret authentication** (configured in ERPNext's Syarah Config singleton), and every call is logged in ERPNext's `API Calls Log` for audit.

| Operation | API Endpoint | When It's Called |
|-----------|-------------|-----------------|
| **Create Order** | `POST /orders` | When an Ownership Transfer Request is first created in ERPNext and transitions to "Requested" state |
| **Get Order** | `GET /orders/{id}` | To sync current status and document information |
| **Get Order Status** | `GET /orders/{id}/current-status` | Called on each OTR page load to check if status has changed in Moaqib |
| **Get Pending Documents** | `GET /orders/{id}/documents/pending` | To refresh the requested documents table in ERPNext with latest from Moaqib |
| **Approve Document** | `POST /documents/{id}/approve` | When ERPNext staff approves a document via the OTR interface |
| **Reject Document** | `POST /documents/{id}/reject` | When ERPNext staff rejects a document with a reason |
| **Send Note** | `POST /orders/{id}/notes` | When ERPNext staff sends a note to the Moaqib agent from within ERPNext |
| **Reassign Order** | `POST /orders/{id}/reassign` | When staff reassigns the order to a different agent or sends it back |

### Moaqib → ERPNext Webhook

When the order status changes within the Moaqib portal (e.g., agent submits work), the portal calls ERPNext's webhook endpoint to synchronize the status:

**Endpoint**: `update_ownership_transfer_status_webhook` (whitelisted for guest access)

**Authentication**: The webhook authenticates using a dedicated user `moaqbin@syarah.com`. Any other user is rejected with HTTP 401.

**Webhook Payload**:
- `reference_id` — The Ownership Transfer Request name or moaqib_order_id
- `status` — The new status (ASSIGNED, PENDING_APPROVAL, COMPLETED, etc.)

**Status Mapping** (Moaqib → ERPNext):

| Moaqib Status | ERPNext Workflow State |
|---------------|----------------------|
| ASSIGNED | Requested |
| PENDING_APPROVAL | Pending Approval |
| REJECTED_BY_MOAQIB | Rejected By Moaqib |
| REASSIGNED_TO_MOAQIB | Reassigned To Moaqib |
| REJECTED_BY_AGENT | Rejected By Agent |
| COMPLETED | Completed |
| CANCELED | Canceled |
| MANUALLY_CLOSED | Manually Closed |

**Error Handling**:
- If the OTR document is not found → HTTP 404
- If the status is already the same → HTTP 400 ("No update needed")
- If the document is being modified concurrently → Retries 3 times with 2-second delays before returning HTTP 409
- All errors are logged to both `API Calls Log` and Frappe's error log

### ERPNext Doctypes for Moaqib

| Doctype | Purpose |
|---------|---------|
| **Ownership Transfer Request** | The master record linking a car sale to a Moaqib order. Contains `moaqib_id`, `moaqib_order_id`, workflow state, and requested documents table |
| **Moaqbin** | Registry of Moaqib agents — maps `moaqib_name` to `moaqib_id` for API authentication |
| **Individual Cars Process Setting** | Configuration per car processing flow — includes a `moaqib_id` field for default agent assignment |
| **Requests List** | The cross-platform request hub that triggers OTR creation automatically when an order reaches the ownership transfer stage |

### Integration Flow — End to End

```mermaid
sequenceDiagram
    participant RL as Requests List (ERPNext)
    participant OTR as Ownership Transfer Request
    participant API as Moaqib API
    participant Portal as Moaqib Portal
    participant Agent as Moaqib Agent
    participant WH as Webhook
    
    RL->>OTR: Create OTR (auto)
    OTR->>API: moaqib_create_order()
    API->>Portal: Order appears in portal
    Portal->>Agent: WhatsApp notification (ASSIGNED)
    
    Agent->>Portal: Upload documents
    Agent->>Portal: Submit for review
    Portal->>WH: Status = PENDING_APPROVAL
    WH->>OTR: Update workflow state
    
    Note over OTR: Staff reviews in ERPNext
    OTR->>API: Approve/Reject documents
    
    alt Documents Approved
        OTR->>API: Approve all documents
        Portal->>WH: Status = COMPLETED
        WH->>OTR: Update workflow state → Completed
    else Documents Rejected
        OTR->>API: Reject with reason
        Portal->>Agent: WhatsApp notification (REJECTED)
        Portal->>WH: Status = REJECTED_BY_MOAQIB
        WH->>OTR: Update workflow state
    end
```

---

## Ta7akum Dashboard — Staff Management Side

While agents use the Moaqib portal, the **operations staff** manage orders from within the **Ta7akum Dashboard**. The dashboard provides:

| Feature | What It Does |
|---------|-------------|
| **Order creation** | Staff creates Moaqib orders and assigns them to specific agents |
| **Order assignment** | Select which Moaqib agent handles a transfer — can reassign at any time |
| **Document review** | View uploaded documents, approve or reject each one individually with reasons |
| **Pending documents modal** | A modal popup shows all pending documents for quick review with approve/reject buttons |
| **Activity log** | Full timeline view of all status changes, document uploads, approvals, and rejections |
| **Notes** | Two-way communication with the Moaqib agent |
| **Status management** | Update order status: complete, reject, cancel, or manually close |
| **Taqeeb batch payments** | View batched payment requests, link to accounting workflows |

### Moaqib Portal Settings

The portal behavior is controlled through `MoaqibPortalSetting` (managed via a dedicated controller in Ta7akum):

| Setting | Purpose |
|---------|---------|
| **Sub-Moaqib user mode** | Determines if the logged-in user is a sub-agent with restricted visibility |
| **Configuration logging** | All changes to portal settings are tracked in `moaqib_portal_setting_logs` |

---

## Technical Architecture — How It's Built

### Application Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Yii2 (PHP) — part of the Syarah monolith |
| **Authentication** | Phone + OTP (via centralized OTPHelper) |
| **Notifications** | WhatsApp via InfoBip (through centralized NotificationService) |
| **Database** | Shared MySQL database (same as Ta7akum/Dashboard) |
| **Deployment** | Containerized (Dockerfile), deployed alongside the monolith |
| **Real-time** | Ably push for document review listeners |
| **ERPNext integration** | REST API (client ID/secret auth) + inbound webhook |

### Database Models

| Model | Table | Purpose |
|-------|-------|---------|
| `MoaqibUser` | moaqib_users | Agent user accounts (phone, active status, blocked status) |
| `MoaqibOrder` | moaqib_orders | Transfer orders with status, assignment, car/customer details |
| `MoaqibOrderNote` | moaqib_order_notes | Communication notes linked to orders and users |
| `MoaqibSessionLog` | moaqib_session_logs | Login/logout audit trail |
| `InfoBipMessageMoaqibLog` | infobip_message_moaqib_log | Notification delivery records |
| `TaqeebRequest` | taqeeb_requests | Individual expense claims per order |
| `TaqeebBatchPaymentRequest` | taqeeb_batch_payment_requests | Grouped payment batches by sales agent |
| `MoaqibPortalSetting` | configurations | Portal-wide settings (singleton) |

### Portal Controller Actions (20 endpoints)

| Category | Actions |
|----------|---------|
| **Order listing** | `index`, `pendingReviewOrders`, `blockedOrders`, `completedOrders` |
| **Order management** | `details`, `updateOrderStatus`, `advancedSearchOrder` |
| **Document handling** | `uploadDoc`, `uploadMultipleDocs`, `deleteDoc`, `downloadFile`, `downloadAllFilesPdf` |
| **Notes** | `loadAgentMoaqibNotes`, `loadMoaqibNotes`, `moaqibNotesCreate`, `moaqibNotesDelete` |
| **Financial claims** | `taqeebClaims`, `sendToAccounting`, `exportExcel`, `updateFeesPaid` |

---

## Key Business Rules

### Order Assignment Rules

1. **One agent per order**: Each order can only be assigned to one Moaqib at a time
2. **Reassignment**: Staff can reassign an order to a different agent at any time — the previous agent loses access
3. **Agent rejection**: If an agent rejects an order, staff must reassign it before it can proceed
4. **All-same-Moaqib rule**: When batching claims for accounting, all selected claims must belong to the same Moaqib entity

### Document Management Rules

1. **Required documents list**: Each order specifies exactly which documents are needed — this is configured at order creation
2. **Individual review**: Each document is approved or rejected individually — staff can approve some and reject others
3. **Rejection requires reason**: When rejecting a document, staff must provide a reason that is communicated to the agent via WhatsApp
4. **Resubmission**: After rejection, the agent can upload corrected documents and resubmit

### Financial Processing Rules

1. **Claims only on completion**: Taqeeb claims are only available for orders in COMPLETED or MANUALLY_CLOSED status
2. **Send to accounting groups by sales agent**: The system automatically groups claims by the sales agent who handled the original order, creating separate batch requests
3. **Email notification to accounting**: Includes: batch link to Ta7akum, Moaqib's name/phone/IBAN/bank, total amount, and order count
4. **Audit trail**: All claim status changes are tracked with timestamps

### Integration Rules

1. **Status sync is bidirectional**: Changes in Moaqib push to ERPNext via webhook; changes in ERPNext push to Moaqib via API
2. **Concurrent modification protection**: The webhook implements 3 retries with 2-second delays if it detects a `TimestampMismatchError` (document being edited simultaneously)
3. **Dedicated webhook user**: Only requests from `moaqbin@syarah.com` are accepted
4. **1-second delay on lookup**: The webhook waits 1 second before fetching the document to handle race conditions where Moaqib updates the order immediately after creation

---

## Reports & Audit

| Report | Location | What It Shows |
|--------|----------|--------------|
| **Session audit** | `moaqib_session_logs` | All login/logout events with timestamps and user IDs |
| **Notification log** | `infobip_message_moaqib_log` | Every WhatsApp notification sent to agents with delivery status |
| **API calls log** | ERPNext `API Calls Log` | Every Moaqib API call made from ERPNext (request, response, status) |
| **Order activity log** | Ta7akum Dashboard | Full timeline of status changes, document reviews, and notes per order |
| **Payment batches** | `taqeeb_batch_payment_requests` | Grouped payment requests with totals and sales agent attribution |
| **Portal settings log** | `moaqib_portal_setting_logs` | Configuration change audit trail |

---

## Integration Summary

| System | Integration Type | What Flows |
|--------|-----------------|-----------|
| **ERPNext** | Bidirectional REST + Webhook | Order creation, status sync, document review, notes |
| **Ta7akum Dashboard** | Direct database (same monolith) | Order management, agent assignment, settings |
| **InfoBip** | Outbound WhatsApp via Notification Service | Assignment, reassignment, and rejection notifications |
| **Notifications Service** | OTP delivery (SMS) | Login authentication codes |
| **Requests List** | Auto-trigger | OTR auto-creation when order reaches transfer stage |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [ERPNext — Shipping & Logistics](../ERPNext/07-shipping-and-logistics.md) | Ownership Transfer Orders (Tanazul) lifecycle and IBAN validation |
| [ERPNext — Platform Integrations](../ERPNext/09-platform-integrations.md) | Moaqib API configuration in Syarah Config, API Calls Log |
| [Ta7akum — Order Management](../Ta7akum/04-order-management.md) | How the dashboard manages Moaqib orders from the staff side |
| [Microservices — Notifications Service](../Microservices/03-notifications-service.md) | OTP delivery and WhatsApp message routing |

# ERPNext Documentation — Conflicts, Gaps & Issues (Code-Verified)

> **Purpose**: Document all conflicts, inconsistencies, and gaps found during documentation revision — **now verified against the actual codebase via Syarah MCP**
> **Date**: March 27, 2026
> **Verification Status**: ✅ Verified against `syarahconnector` (280+ doctypes) and `syarah-sales` (22 doctypes)

---

## Conflicts — Status After Code Verification

### 1. ✅ RESOLVED — E-Workshop vs. ERPNext Workshop

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Unclear whether E-Workshop is legacy or active | **E-Workshop is actively used alongside ERPNext** — NOT legacy |

**What the code shows**: E-Workshop is an external workshop management system that **bidirectionally syncs** with ERPNext via API:
- `open_work_order()` — creates a Car Work Order in ERPNext when E-Workshop opens a job
- `close_work_order()` — closes the ERPNext work order when E-Workshop closes a job
- Each Car Work Order stores an `eworkshop_id` linking back to E-Workshop
- Authentication uses a dedicated Settings doctype with token management
- E-Workshop handles detailed workshop logistics (technician scheduling, bay allocation)
- ERPNext handles business logic (approvals, costing, spare parts, SLAs)

**Recommended Doc Update**: ✅ Done — updated Workshop doc to clarify the relationship.

---

### 2. ⚠️ PARTIALLY RESOLVED — Dual CRM Architecture

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Three CRM systems with unclear ownership | `syarah-sales` has a dedicated sales pipeline; `syarah_sourcing` has a sourcing CRM |

**What the code shows**:
- **Syarah Sales** (22 doctypes) includes: Sales Order, Purchase Request, Warranty, Car Documents, Payments, VAS Items, and Shipping Config
- **Syarah Sourcing** is a separate Frappe repo for car procurement leads and deals
- Standard ERPNext CRM is also installed but likely superseded by the custom apps

**Still unknown**: Which CRM holds the authoritative contact record when conflicts exist between the three systems.

---

### 3. ✅ RESOLVED — Warranty Claims

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Two warranty paths: standard vs. custom | **Custom `Syarah Warranty` in `syarah-sales` is the active system** |

**What the code shows**: The `syarah-sales` app has dedicated `syarah_warranty` and `syarah_warranty_configuration` doctypes. The standard ERPNext "Warranty Claim" exists but the custom system has configuration settings and is actively developed.

---

### 4. ✅ RESOLVED — Manufacturing Module

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Manufacturing module active but Syarah doesn't manufacture | **Repurposed for spare parts and workshop work orders** |

**What the code shows**: The `car_work_order` doctype (with 500+ lines of logic) replaces standard Manufacturing Work Orders. It manages:
- Fixing permits (authorization)
- Spare parts request → consumption → cost tracking
- Pre-sale refurbishment and post-sale warranty repairs
- Integration with E-Workshop (via `eworkshop_id`)

---

### 5. 🟡 STILL OPEN — Inconsistent Item Counts

Likely QA vs. production data. Low priority.

---

## Gaps — Status After Code Verification

### 1. ✅ DOCUMENTED — Blueprint Workflow Engine

**What the code shows**: Blueprint is a **custom workflow automation engine** that extends ERPNext's standard workflow system.

| Component | Purpose |
|-----------|---------|
| **Blueprint** | Defines a workflow rule: which doctype, which field changes trigger it, and what events to fire |
| **Blueprint Conditional Event** | Events that fire only when specific conditions are met (field = value) |
| **Blueprint Direct Event** | Events that fire immediately on the trigger |
| **Blueprint Resolution Event** | Events that fire after a delay (timer in minutes) — used for escalations |
| **Blueprint Scheduled Job** | Queued jobs that run after a timer (created by resolution events) |
| **Blueprint Logs** | Audit trail of every Blueprint execution |
| **Workflow Event** | Defines what happens (email, WhatsApp, API call, field update, etc.) |
| **Workflow Event Log** | Execution log for individual events |

**How it works**:
1. A document field changes (e.g., sales order status changes to "Agreement In Progress")
2. Blueprint checks if any active rules match the document type + field change
3. Conditions evaluated (e.g., `field = value` with operators: =, !=, in, not in, <, >, between, is set/not set)
4. Matching events fire — either immediately (direct) or after a delay (resolution)
5. Events can send WhatsApp messages, emails, update fields, or trigger API calls

**Business Impact**: This is what powers automated notifications and escalations across the platform. The scheduled job executor runs **every minute** via cron.

---

### 2. ✅ DOCUMENTED — Ertah Integration

**What the code shows**: Ertah is an **external consignment/workshop management platform** integrated via API.

| Setting | Purpose |
|---------|---------|
| **Base Endpoint** | Ertah API URL |
| **App ID / App Key** | API authentication credentials |
| **Source Name** | Identifies Syarah within Ertah |
| **Individual Consignment Leader Role** | ERP user role for individual car consignment |
| **Dealer Consignment Leader Role** | ERP user role for fleet/dealer consignment |
| **Mobile Number** | Contact number for Ertah integration |

- Each **Service Center** has an `ertah_workshop_id` linking it to an Ertah workshop location
- Used for cars that go to external workshops (not Syarah's own facilities)
- Supports both individual seller consignments and dealer consignments

---

### 3. ✅ DOCUMENTED — AI Document Processing

**What the code shows**: AI Documents system for automated document extraction.

| Field | Purpose |
|-------|---------|
| **Upload** | Attached document (PDF, image) |
| **Output** | JSON extraction result |
| **Reviewed** | Whether a human has verified the extraction |
| **Success** | Success score (float) |
| **Confidence Score** | AI confidence in the extraction |
| **Extra Metadata** | Additional JSON metadata |

Used with `AI Document Upload` (uploads trigger extraction) and `AI Extraction Retry` (retry failed extractions). Likely processes ownership documents, national IDs, and vehicle registrations.

---

### 4. ✅ DOCUMENTED — QR Code Batch System

**What the code shows**: QR codes are for **physical car tracking** in warehouses.

| Field | Purpose |
|-------|---------|
| **Batch Size** | Number of QR codes in the batch |
| **Naming Series** | `QR-BATCH-YYYY-` format |
| **Generation Done** | QR image generation completed |
| **Print Generation In Progress** | Print sheets being created |
| **Print Generation Done** | Ready for physical printing |

- Linked to `Tracking QR Code` doctype — individual codes linked to specific cars
- Submittable document (controlled workflow)
- Used to identify cars by scanning QR stickers in warehouses

---

### 5. ✅ DOCUMENTED — Cars Reservation System

**What the code shows**: Configurable reservation system with workflow state management.

| Setting | Purpose |
|---------|---------|
| **Sales Doctype** | Which document type triggers reservation (e.g., Sales Order) |
| **Reservation State** | The workflow state that means "reserved" |
| **Unlimited Reservation** | Whether the reservation has no expiry |
| **Reservation Period** | Duration in days before auto-expiry |
| **Sold State** | The workflow state that means "sold" |
| **Release Reservation State** | The state to set when reservation is released |

**How it works**: When a Sales Order enters the "reservation state", the car is marked as reserved. A daily cron job cancels overdue reservations — if the order hasn't progressed to "sold state" within the reservation period, the car is released back to available inventory.

---

### 6. ✅ DOCUMENTED — WhatsApp Integration

**What the code shows**: WhatsApp is a core messaging channel integrated at two levels.

**Level 1 — Direct API Gateway**:
- Gateway URL with configurable message/receiver parameters
- Static parameters table (API keys, auth tokens)
- Access key expiration date (with rotation)
- Logging: number requested, number sent, response status, curl details

**Level 2 — Blueprint Workflow Integration**:
- WhatsApp messages triggered by Blueprint workflow events (e.g., status changes)
- Cron job sends appointment confirmation messages
- `send_whatsapp_on_workflow_event()` handles retries, templates, and logging

---

### 7. 🔴 NEW — ZATCA E-Invoicing (Previously Undocumented)

**What the code shows**: ZATCA (Saudi tax authority e-invoicing) is a **major compliance system** that was barely mentioned.

| Component | Purpose |
|-----------|---------|
| **ZATCA Config** | Configuration settings doctype |
| **zatca_status** field on Sales Invoices | Status tracking: Pending → Cleared / Failed |
| **zatca_qr_details** | QR code data for invoice validation |
| **zatca_counter** | Sequential counter for invoice ordering |
| **Cron job** | `create_zatc_invoice.py` — processes pending invoices, handles retries |
| **API helper** | `zatca_api.py` — `applicablity_of_zatca_and_validate()`, `checking_e_invoice_integration()` |
| **Report** | Sales Invoice Clearance Status — shows clearance pipeline |
| **Return Order integration** | Checks ZATCA status before processing credit notes |

**Business Impact**: Every sales invoice must be ZATCA-cleared. The cron job processes pending invoices ordered by `zatca_counter`. Failed clearances block credit notes/returns.

---

### 8. 🔴 NEW — Value-Added Services (VAS) System (Previously Undocumented)

**What the code shows**: The `syarah-sales` app has a complete VAS (Value-Added Services) system:

| Doctype | Purpose |
|---------|---------|
| `vas_items` | Catalog of available add-on services |
| `vas_items_settings` | Configuration for VAS options |
| `vas_items_table` | VAS items linked to sales orders |

This enables upselling services (e.g., extended warranty, paint protection, window tinting) at point of sale. **Not documented in any finalized module**.

---

### 9. 🔴 NEW — Ownership Transfer Orders (Previously Undocumented)

**What the code shows**: Ownership transfers are automated from multiple sources:

- **Return Orders** create ownership transfer orders when car returns are approved
- **Individual Purchase Requests** create ownership transfers when buying from individuals
- Fields tracked: original owner, supplier vehicle registration ID, purchase date, purchase order, task owner, expiry date
- `ownership_transfer_completed()` callback in Requests List confirms completion

**Business Impact**: Legal transfer of vehicle registration — critical for both buying and returning cars.

---

### 10. 🟢 DOCUMENTED — MongoDB/GCP (Low Priority)

MongoDB likely used by analytics/logging microservices (confirmed by MCP's `mongo_microservices_databases` tool showing: `notificationservice`, `erp_leads_service`, `insurance`, `esignature_service_db`, `shortnerservice`, `servicesdashboard`).

GCP Config likely manages cloud storage for images/documents.

---

### 11. 🟢 Link Shortener Service

Confirmed — a full `shortner-service` repo exists (Yii-based). Used to generate short URLs for sharing car listings and tracking links.

---

## Summary

| Category | Previously | Now |
|----------|:----------:|:---:|
| **Conflicts** | 5 open | 3 resolved, 1 partial, 1 low priority |
| **Original Gaps** | 8 open | 7 now documented, 1 low priority |
| **New Discoveries** | 0 | 3 (ZATCA, VAS, Ownership Transfer) |
| **Total Issues** | 13 | 5 remaining (1 CRM, 1 item counts, 3 newly documented) |

### Remaining Action Items

| Priority | Action | Status |
|----------|--------|--------|
| 🟡 Medium | Clarify CRM data ownership across 3 systems | Still open |
| 🟡 Medium | Add VAS items documentation to Sales module | Needs separate doc |
| 🟢 Low | Reconcile item count discrepancy | QA data — low impact |

# Appointments List

> **What it is**: The **master view of all inspection appointments** — every request for a car inspection (from Mojaz, individuals, or Ta3awonya) is tracked here with its full lifecycle: assignment, inspection, photography, approval, and ERP sync.

> **Who uses it**: Content team (Marwa — ERP Coordination), Sourcing team
> **Platform**: Ta7akum → Content → Appointments List

---

## Purpose

The Appointments List provides operational visibility into:

- All scheduled and completed inspection appointments
- Inspector assignments and status tracking
- Call logs between inspectors and sellers (via Ziwo)
- The lifecycle of each appointment from creation to ERP completion

---

## Appointment Statuses

| Status | Code | Meaning | ERP Mapping |
|--------|------|---------|-------------|
| **Pending** | 1 | Appointment created, inspector assigned — waiting for inspection | Assigned |
| **Canceled** | 2 | Appointment canceled by admin (with reason) | Canceled |
| **Inspected** | 3 | Inspector completed the car inspection | Inspected |
| **Photographed** | 4 | Photographer completed the photography session | Inspected |
| **Approved** | 5 | Mojaz report approved (applicable to Mojaz-type only) | Approved |
| **Rejected** | 6 | Appointment rejected by admin (with reason) | Canceled |
| **Webhook Canceled** | 7 | Canceled automatically via external webhook | Canceled |

---

## Appointment Fields

| Field | Required | Description |
|-------|----------|-------------|
| **Request ID** | ✅ | Unique request identifier from the source system |
| **Appointment ID** | ✅ | Unique appointment identifier (unique per creation) |
| **Appointment Date** | ✅ | Scheduled date and time of inspection |
| **Type (Source)** | ✅ | Where the request came from (Mojaz, Afrad, Ta3awonya) |
| **Seller Name** | ✅ | Name of the car seller |
| **Seller Mobile** | ✅ | Seller's phone number (Saudi format: 05XXXXXXXX or +9665XXXXXXXX) |
| **Make / Model / Year** | ✅ (create) | Vehicle identification |
| **VIN** | Optional | Vehicle Identification Number |
| **City** | Optional | Inspection city |
| **Area / Street / Location** | Optional | Detailed location for inspector navigation |
| **Assigned Inspector** | Conditional | Inspector assigned to this appointment |
| **Branch** | Conditional | Inspection branch — either inspector OR branch is required |
| **Dealer** | Optional | Dealer associated with the inspection |
| **Status** | Auto | Current lifecycle status |
| **Inspection Type** | Optional | Type of inspection to perform |
| **Is Paid** | Optional | Whether the inspection is a paid service |
| **Suggested Cost** | Optional | Inspector's suggested purchase price (1 to 9,999,999,999) |
| **Linked with Valid Post** | Auto | Whether the appointment is linked to a valid car listing |
| **Comments** | Optional | Internal notes |

---

## The Appointment Lifecycle

```
Appointment Created (status = Pending)
    │
    ├── Inspector assigned (or Branch assigned for auto-routing)
    ├── Inspector synced to Firebase (Syarah Ops app)
    │
    ▼
Inspector contacts seller via Ziwo (masked number)
    │
    ▼
Inspector arrives at location
    ├── Arrival coordinates + time recorded
    ├── Inspection begins
    │
    ▼
Inspection Completed (status = Inspected)
    ├── Plate number, VIN, odometer sent to ERP
    ├── NAAA score recorded
    ├── Recommendation: Recommended / Not Recommended / Recommended With Issues
    ├── Inspection report generated (PDF for Mojaz type)
    │
    ▼
Photography Completed (status = Photographed)
    ├── Photography start/end times sent to ERP
    ├── Post moves to Pending Inventory for content review
    │
    ▼ (Mojaz type only)
Mojaz Report Approved (status = Approved)
    ├── Approval date sent to ERP
    └── Report finalized
```

---

## Ziwo Call Integration

When viewing an appointment's detail page, the system shows **Ziwo call logs**:

| Field | Description |
|-------|-------------|
| Call Logs | Complete call history between inspector and seller |
| Call Status | Connected, Missed, Busy, etc. |
| Call Duration | How long the call lasted |

> **How it works**: The system calls `callsService->getCallLogs(appointmentId)` which queries the Ziwo API to retrieve all call records associated with this appointment ID.

> **Number masking**: When an inspector calls the seller through the Syarah Ops app, Ziwo masks both phone numbers — neither party sees the other's real number.

---

## ERP Integration

Every status change triggers an **automatic ERP update**:

| Ta7akum Event | ERP Action | Data Sent |
|--------------|-----------|----------|
| **Inspection Complete** | Updates Inspection Appointment record | Workflow state, inspection date, NAAA score, plate/VIN, odometer, recommendation, inspector info, arrival time |
| **Photography Complete** | Updates appointment with photo timestamps | Photography start/completion times |
| **Canceled** | Notifies ERP of cancellation | Request ID, appointment ID, cancel reason, cancel date, user who canceled |
| **Rejected** | Notifies ERP of rejection | Same as cancel, with reject reason |
| **Mojaz Report Approved** | Updates appointment as approved | Workflow state, approval date |
| **Plate/VIN captured** | Sends plate/VIN to ERP request | Plate number (3 text parts + number), VIN |

> All ERP requests are queued via async jobs (`MojazInspectionRequestJob`) and logged in `ErpNextLog`.

---

## Inspector Assignment Rules

| Rule | Description |
|------|-------------|
| **Inspector OR Branch** | Either an inspector or a branch must be assigned (not necessarily both) |
| **Firebase Sync** | When an inspector is assigned or changed, the system pushes a sync job to Firebase so the mobile app reflects the assignment |
| **Call Room** | When an appointment is canceled, rejected, or webhook-canceled, the call room is disabled via `UpdateCallRoomStatusJob` |

---

## List View Filters

| Filter | Description |
|--------|-------------|
| Appointment ID | Unique appointment identifier |
| Appointment Type | Source type (Mojaz, Afrad, Ta3awonya) |
| Appointment Date (From/To) | Date range filter |
| Status | Pending / Canceled / Inspected / Photographed / Approved / Rejected |
| Seller Name / Mobile | Seller identification |
| Inspector | Assigned inspector name |
| City | Inspection city |
| Make / Model / Year | Vehicle specs |

---

## Notifications

| Event | Notification Type | Channel |
|-------|------------------|---------|
| Inspector assigned | `assign` | FCM push to inspector's device |
| Appointment deleted | `delete` | FCM push to inspector's device |
| Photography complete (Mojaz type) | `review` | FCM notification for review |
| Call initiated | `call` | Ziwo call routing |

---

## Business Rules

1. **Seller mobile format** is validated: must match Saudi format (`05XXXXXXXX` or `+9665XXXXXXXX`)
2. **Appointment ID is unique** — duplicates are rejected on creation
3. **Either Inspector or Branch must be provided** — the system validates that at least one is assigned
4. **New appointments default to Pending** status — set automatically on creation
5. **Mojaz-type appointments** have an additional approval step (report approval) not required for other types
6. **ERP sync is asynchronous** — updates are queued and processed in the background to avoid blocking the UI
7. **Call room is automatically disabled** when appointment status changes to Canceled, Rejected, or Webhook Canceled
8. **Suggested cost** must be between 1 and 9,999,999,999 if provided

---

> **Parent**: [← Content](../README.md)

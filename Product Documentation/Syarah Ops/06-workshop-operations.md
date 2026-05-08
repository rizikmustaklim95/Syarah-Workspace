# Doc 06 — Workshop & Repair Operations

> **Audience**: Workshop Technicians, Workshop Supervisors, Operations Managers  
> **Last verified against**: `syarahops` codebase — `workshop/` (4 sub-packages: home, createrepairjob, jobslist, searchresults), `core/data/network/ApiErp.kt` (4 workshop endpoints)

---

## What This Document Covers

This document explains the workshop module in Syarah Ops — how technicians create repair jobs, track work progress, and close out completed repairs. All workshop operations sync with **ERPNext** via the `syarahconnector` API. The workshop module interacts with ERPNext's **Fixing Permit** system, which manages work orders, parts allocation, and labor tracking.

---

## 1. The Workshop Home Screen (14 KB Screen, 6 KB ViewModel)

The **Workshop Home Screen** is the workshop's operational dashboard, showing the current state of all repair work.

### What You See

- **Active repair jobs**: Cards showing all in-progress repair jobs at this workshop.
- **Job counts**: Summary metrics — total open jobs, pending parts, waiting for approval, etc.
- **Quick action buttons**: Shortcuts to Create Repair Job and Search capabilities.
- **Job status distribution**: Visual breakdown of jobs by status (open, in-progress, completed, blocked).

### Access Path

Workshop is accessed from the **More** tab (since warehouse/workshop users typically have the "Common" tab profile: Insight + More). The More tab contains links to Car Stock, Workshop, and other operational modules.

---

## 2. Creating a Repair Job (29 KB Screen, 26 KB ViewModel)

The **Create Repair Job** flow is the primary action in the workshop module. It creates a **Fixing Permit** in ERPNext — the ERP system's equivalent of a work order.

### Step-by-Step Process

**Step 1: Car Identification**

Select the car that needs repair:
- **QR scan**: Scan the car's QR code for instant lookup.
- **VIN scan**: Use VIN scanner if QR is unavailable.
- **Manual search**: Search by reference number or plate number.

Once identified, the system loads the car's information via `GET_CAR_FIXING_PERMIT_INFO_V2`, returning:
- Car details (make, model, year, VIN, plate).
- Current location in the warehouse.
- Any existing repair jobs on this car.
- Whether the car has pending prerequisites.

**Step 2: Repair Details**

Enter the specifics of the repair needed:

| Field | Description |
|-------|------------|
| **Repair type** | Category of repair (mechanical, electrical, body, paint, etc.) |
| **Description** | Detailed description of what needs to be done |
| **Inspection findings** | If this repair was triggered by an inspection, the damage points and notes carry over |
| **Priority** | Urgency level of the repair |
| **Estimated timeline** | Expected completion timeframe |

**Step 3: Photo Evidence**

Capture photos documenting the condition before repair:
- Photos of the damage area(s).
- Overhead or context shots.
- Image compression is applied automatically (`ImageCompression.kt`) to keep uploads manageable.

**Step 4: Submission**

The repair job is submitted to ERPNext via `CREATE_FIXING_PERMIT_JOB_V2`. The response determines what happens next — and this is where the **success type routing** comes in.

### Three Possible Outcomes

When ERPNext processes the repair job creation, it returns one of **three possible outcomes** (`CreateRepairJobSuccessType`), each leading to a different next step:

#### Outcome 1: Success ✅

The most common result. The fixing permit is created in ERPNext.

**What happens**:
- The repair job appears in the Jobs List.
- A work order is created in ERPNext.
- Parts and labor can be allocated against this work order.
- The success screen confirms creation with job reference details.

#### Outcome 2: Waiver Required ⚠️

ERPNext detects that the repair requires a **waiver** before proceeding. Waivers are needed when:
- The repair cost exceeds a certain threshold.
- The repair type requires management approval.
- The car's category or ownership status has special rules.

**What happens**:
- The success screen shows a "Waiver Required" message.
- The job is created but in a **blocked/pending** state.
- A waiver request is generated in ERPNext for management to approve.
- The technician cannot start work until the waiver is approved.
- Approval happens in ERPNext (`erp.ta7akum.com`) — not in the app.

#### Outcome 3: Car Registration Required ⚠️

ERPNext determines that the car must be **registered** in the system before a repair job can proceed.

**What happens**:
- The success screen shows a "Car Registration Required" message.
- The job creation may be partially completed or deferred.
- The car needs to go through a registration process (in ERPNext or via the warehouse module).
- Once registered, the repair job can be completed.

### Success Routing Logic

The app determines the outcome by parsing ERPNext's response:
1. If the response contains "Waiver Required" → Route to Waiver Required flow.
2. If the response contains "Car Registration Required" → Route to Registration Required flow.
3. Otherwise → Route to standard Success confirmation.

This is a **server-driven** decision — the app doesn't decide whether a waiver is needed. ERPNext evaluates business rules and tells the app what's required.

---

## 3. Jobs List — Tracking Repair Work (16 KB Screen, 4 KB ViewModel)

The **Jobs List Screen** shows all repair jobs, filterable by status. Jobs are loaded from ERPNext.

### Job Card Display (4 KB)

Each job appears as a **Compact Fixing Permit Job Card** showing:

| Field | Description |
|-------|------------|
| **Job reference** | ERPNext fixing permit ID |
| **Car details** | Make, model, year — which car this job is for |
| **Job type** | Type of repair (from creation) |
| **Status** | Current workflow state |
| **Created date** | When the job was created |

### Job Statuses

Jobs follow the ERPNext fixing permit workflow:

| Status | Meaning |
|--------|---------|
| **Open** | Job created, not yet started |
| **Pending Waiver** | Waiting for management waiver approval |
| **Pending Registration** | Car needs registration before work can begin |
| **In Progress** | Technician actively working on this repair |
| **Parts Pending** | Work paused, waiting for parts procurement |
| **Completed** | Repair finished |
| **Cancelled** | Job was cancelled before completion |

### Viewing Job Details

Tapping a job card loads detailed information via `GET_FIXING_PERMIT_JOB_DETAILS_V2`:

- Full repair description and notes.
- All photos attached to this job.
- Parts allocated and their status.
- Work timeline — when created, started, and estimated completion.
- Status history — every state change with timestamps.
- Option to **finish the job** if work is complete.

---

## 4. Finishing a Repair Job

When a technician completes a repair, they "finish" the job via `FINISH_FIXING_PERMIT_JOB_V2`.

### Completion Process

1. **Navigate to the job** in the Jobs List.
2. **Open job details** via `GET_FIXING_PERMIT_JOB_DETAILS_V2`.
3. **Tap "Finish Job"**.
4. **Capture completion evidence**: Photos showing the repaired area in its finished state.
5. **Add completion notes**: What was done, any remaining observations.
6. **Submit**: Sends the finish signal to ERPNext. The fixing permit is marked as complete.

### What Happens in ERPNext

When a job is finished in the app:
- The fixing permit status changes to "Completed."
- Labor time is logged (if tracked).
- Parts consumed are recorded.
- The car's overall status may update (e.g., from "Needs Repair" to "Repaired").
- The car becomes available for the next step in its lifecycle (re-inspection, photography, delivery).

---

## 5. Workshop Search (9 KB Screen, 10 KB ViewModel)

The **Workshop Search** provides focused search within the workshop context:

### What You Can Search

| Search Field | Description |
|-------------|------------|
| **Job reference** | Find a specific fixing permit by ID |
| **VIN** | Find all jobs for a specific car |
| **Car details** | Search by make/model |

### Search Results

Each result shows the car and its associated repair jobs. Tapping navigates to the full job detail or repair creation flow.

The ViewModel (10 KB) uses debounced search with query caching for responsive results.

---

## 6. ERPNext API Endpoints — Workshop Module

All workshop operations communicate with ERPNext via these `syarahconnector` endpoints:

| Endpoint | API Method | Purpose |
|----------|-----------|---------|
| `GET_CAR_FIXING_PERMIT_INFO_V2` | `get_car_fixing_permit_info_v2` | Load car's repair eligibility and existing permits |
| `CREATE_FIXING_PERMIT_JOB_V2` | `create_fixing_permit_job_v2` | Create a new repair job / fixing permit |
| `GET_FIXING_PERMIT_JOB_DETAILS_V2` | `get_fixing_permit_job_details_v2` | Load full details of an existing job |
| `FINISH_FIXING_PERMIT_JOB_V2` | `finish_fixing_permit_job_v2` | Mark a repair job as completed |

All routed through `erp.ta7akum.com` (production) via `syarahconnector.api_helper.mobile_api.*`.

---

## 7. Workshop Flow Map

```
Workshop Home (14KB)
  │
  ├─→ Create Repair Job (29KB Screen, 26KB ViewModel)
  │     ├─→ Step 1: Car ID (QR scan / VIN scan / manual search)
  │     │     └─→ GET_CAR_FIXING_PERMIT_INFO_V2
  │     │
  │     ├─→ Step 2: Repair Details (type, description, priority)
  │     │
  │     ├─→ Step 3: Photo Evidence (auto-compressed)
  │     │
  │     └─→ Step 4: Submit → CREATE_FIXING_PERMIT_JOB_V2
  │           │
  │           ├─→ ✅ SUCCESS → Job created → Appears in Jobs List
  │           ├─→ ⚠️ WAIVER REQUIRED → Job blocked → Requires manager approval in ERPNext
  │           └─→ ⚠️ CAR REGISTRATION REQUIRED → Car must be registered first
  │
  ├─→ Jobs List (16KB)
  │     ├─→ Filter by status (Open, In Progress, Completed, etc.)
  │     └─→ Job Card (4KB) → Job Details
  │           ├─→ GET_FIXING_PERMIT_JOB_DETAILS_V2
  │           ├─→ View repair details, photos, parts, timeline
  │           └─→ Finish Job → FINISH_FIXING_PERMIT_JOB_V2
  │                 ├─→ Completion photos
  │                 ├─→ Completion notes
  │                 └─→ Job marked "Completed" in ERPNext
  │
  └─→ Search (9KB Screen, 10KB ViewModel)
        └─→ Find by job ID, VIN, or car details
```

---

## 8. Key Business Rules

| Rule | Detail |
|------|--------|
| **ERPNext work orders** | Every repair job in the app creates a **Fixing Permit** in ERPNext. The app is a mobile front-end for ERPNext's workshop management. |
| **Three outcomes** | Job creation can result in Success, Waiver Required, or Car Registration Required — determined by ERPNext business rules, not the app. |
| **Waiver approval is external** | The app shows the waiver requirement but cannot approve waivers. Approval happens in ERPNext (`erp.ta7akum.com`) by authorized managers. |
| **Image compression** | Photos are automatically compressed before upload via `ImageCompression.kt` to reduce bandwidth. |
| **Job lifecycle tracking** | Every status change on a fixing permit is timestamped in ERPNext, creating a full repair audit trail. |
| **Inspection → Workshop bridge** | Damage points flagged as "Needs Repair" during inspections (Doc 02, Doc 03) can trigger repair job creation in the workshop module. |
| **Debounced search** | The workshop search ViewModel (10 KB) debounces search input to prevent excessive API calls. |
| **Car availability** | Completed repair jobs can change a car's availability status in ERPNext, enabling re-inspection, photography, or customer delivery. |
| **Completion evidence** | Photos taken at job completion create a "before vs. after" record when combined with damage photos from the original inspection. |

---

*Verified against: `syarahops` repository feature packages — `workshop/home/` (HomeScreen.kt 14KB, HomeViewModel.kt 6KB), `workshop/createrepairjob/` (CreateRepairJobScreen.kt 29KB, CreateRepairJobViewModel.kt 26KB, CreateRepairJobSuccessType.kt [WAIVER_REQUIRED, CAR_REGISTRATION_REQUIRED, SUCCESS], ImageCompression.kt, success/), `workshop/jobslist/` (JobsListScreen.kt 16KB, JobsListViewModel.kt 4KB, CompactFixingPermitJobCard.kt 4KB), `workshop/searchresults/` (SearchResultsScreen.kt 9KB, WorkshopSearchResultsViewModel.kt 10KB), `core/data/network/ApiErp.kt` (GET_CAR_FIXING_PERMIT_INFO_V2, CREATE_FIXING_PERMIT_JOB_V2, GET_FIXING_PERMIT_JOB_DETAILS_V2, FINISH_FIXING_PERMIT_JOB_V2).*

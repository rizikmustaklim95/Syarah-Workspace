# Inspections List

## What This Page Does

The **Inspections List** is the master registry of all car inspections performed by Syarah's field inspection team. Every time an inspector examines a vehicle — whether it's a dealer check-in, an auction car, or a returned-order re-inspection — a record appears here. Content & Syarah Ops staff use this page to monitor inspection progress, track scores, manage re-inspection requests, and deactivate stale inspections.

> **Two Interfaces**: There are two inspections list pages in Ta7akum. The **legacy list** under `Cars Admin → Inspections List` reads directly from the Ta7akum database. The **newer list** under `Content & Syarah Ops → Inspection List` fetches data from the **Inspections microservice** and includes additional columns like Template Type and Template Version. Both are documented below.

---

## Where to Find It

| Interface | Path | Controller |
|-----------|------|------------|
| **Legacy** | Ta7akum → Cars Admin → Inspections List | `InspectionController → actionCarsInspectionList` |
| **New (Recommended)** | Ta7akum → Content & Syarah Ops → Inspection List | `InspectionListController → actionIndex` |

---

## Who Can Access

| Role | View List | Inactivate Inspection | Request Re-Inspection |
|------|-----------|----------------------|----------------------|
| All Logged-in Users | ✅ | ❌ | ❌ |
| Inspection Manager | ✅ | ✅ | ✅ |

---

## Search & Filter Bar

### New Inspection List Filters

| Filter | Description |
|--------|-------------|
| **Syarah Inspection ID** | The inspection record ID in Ta7akum's database |
| **Post ID** | The online car listing ID linked to this inspection |
| **Inspection Status** | Current inspection status (see status table below), plus "Completed Updated" |
| **Last Status Change Date** | Date range when the inspection status was last changed |
| **Inspector Name** | The field inspector who performed the inspection (from `inspection_users`) |
| **Publish Date** | Date range when the inspection was published |
| **VIN Number** | The 17-character chassis number of the inspected vehicle |
| **Template Type** | Inspection template type — assigned automatically by the system based on the business workflow (e.g., Owned Post Refurbishment, Dealer Pre Purchase). See [Template Types](../content-dashboard/inspection/inspection-template-types.md) |
| **Dealer** | The dealer associated with the inspected car |
| **Plate Number** | Saudi license plate (3 Arabic letter dropdowns + numeric digits) |

### Legacy Inspection List Filters

| Filter | Description |
|--------|-------------|
| **ID** | Inspection record ID |
| **Post ID** | The online car listing ID |
| **Status** | Inspection status dropdown |
| **Inspector Name** | Assigned inspector |
| **Publish Date** | Date range filter |
| **Plate Number** | Saudi plate (3 text inputs + number) |
| **Chassis Number** | VIN text input |
| **Inspector Car** | Yes/No — whether the car was inspected by the inspector car team |
| **Dealer** | Dealer dropdown |
| **Inspection Type** | Type of inspection (see types table) |

---

## List Columns

### New Inspection List Columns

| Column | Description |
|--------|-------------|
| **Syarah Inspection ID** | Inspection record ID — clickable link to detail view when status is "Completed" |
| **Post ID** | The linked online car listing (clickable link to post detail) |
| **Plate & VIN** | Combined display: Saudi plate + VIN below. Each has a 🔍 quick-filter icon |
| **Template Type** | The inspection template type name (e.g., "Owned Post Refurbishment", "Dealer Pre Purchase") — assigned automatically by the system based on ownership and workflow stage |
| **Template Version** | The version number of the inspection template that was used |
| **Car Name** | Vehicle title (Make Model Year) |
| **Dealer Name** | Dealer company name |
| **Created Date** | When the inspection record was created |
| **Completion Date** | When the inspection was completed (sortable only when status filter = "completed") |
| **Inspector Name** | Inspector's name, user type (e.g., "Inspector"), and user ID |
| **Inspection Status** | Color-coded badge (see statuses below) |
| **City** | City where the inspection was performed |
| **Has Damages** | Yes/No — whether the inspection has any point or field damages |
| **Has Active Post** | Yes/No — whether the linked post is Active AND has an Approved review |
| **Actions** | Available operations (see actions section) |

### Legacy Inspection List Columns

| Column | Description |
|--------|-------------|
| **Inspection ID** | Clickable link to detail view (for Complete/Updated status only) |
| **Inspection Service ID** | The ID from the Inspections microservice (clickable, opens v2 view in new tab) |
| **Type** | Inspection type label |
| **Online Car ID** | Post ID — clickable link |
| **Inspector Car** | Yes/No |
| **Car Name** | Vehicle title |
| **Dealer Name** | Dealer company name |
| **Created Date** | Record creation timestamp |
| **Published Date** | When the inspection was published |
| **Inspector Name** | Inspector's full name and ID |
| **Inspection Status** | Status label; shows "Complete - updated" for completed + updated inspections |
| **City** | Inspection city |
| **Score** | NAAA score (x.xx / 5.0) — *currently not actively used* |
| **Has Damages** | Yes/No |
| **Has Active Post** | Yes/No |
| **Actions** | Re-inspection / Inactivate (Inspection Manager only) |

---

## Inspection Statuses

| Value | Label (EN) | Label (AR) | Badge Color | Meaning |
|-------|-----------|------------|-------------|---------|
| 0 | Inactive | غير فعال | Secondary | Deactivated record — no longer visible or assignable |
| 1 | Pending | قيد الانتظار | Warning (yellow) | Assigned to inspector but not yet completed |
| 2 | Complete | مكتمل | Success (green) | Inspector has submitted all inspection data |
| 3 | Updated | محدث | Success (green) | Completed inspection that was edited/updated (shows as "completed - updated" or "updated_tfw") |
| 4 | Deleted/Rejected | مرفوض | Danger (red) | Inspection was rejected or removed |
| **5** | **Drafted** | **مسودة** | **Info (blue)** | **Inspection started but not yet submitted — inspector saved a draft in the mobile app** |

> **Note**: The "Drafted" status was introduced with the Inspections microservice. It represents an inspection that the inspector has begun filling out but has not yet submitted. Drafted inspections can be inactivated by an Inspection Manager.

---

## Inspection Types

| Type | Label (AR) | Use Case |
|------|-----------|----------|
| Dealer Check-in (تشييك معارض) | Double-check inspection | Inspector visits a dealer to verify car condition |
| Auction (فحص مملوك) | Owned car inspection | Syarah-owned car that needs condition assessment |
| Returned Cars (تشييك مرتجع) | Returned order inspection | A car returned by a buyer that needs re-inspection |

---

## What a User Can Do on One Inspection

### View Inspection Detail

**Available for**: Complete (2) and Updated (3) inspections

When clicking on an inspection ID (or the Service ID link), the user opens a **detail page** showing:

| Section | Content |
|---------|---------|
| **Inspection Details** | Post ID, Inspection Service ID, Type, Make, Model, Year, Condition (new/used), Option, Origin, Mileage, Shape, Plate Number, Chassis Number, Fuel Type, Cylinders |
| **Inspector Info** | Inspected By (name + ID), Updated By (name + source), Updated At |
| **Recommendation Result** | Pass / Not Recommended / Recommended With Issues — clickable modal showing reasons, submitted by, and date |
| **Car Grading Score** | NAAA score breakdown by category with color-coded tiles — *currently not actively used in production; future inspections will use a different grading system* |
| **Inspection Damages** | Collapsible panel showing scored damages with severity ratings |
| **Inspection Specified Fields** | Collapsible panel showing the scored field checklist |
| **Quick Questions** | Engine maintained? Gear maintained? Body painted? Cold effect? (Yes/No for each) |
| **Inspection Score** | Overall score percentage, creation date, and link to previous inspection if exists |
| **Specified Fields Grid** | Category-by-category breakdown with sub-category scores, color-coded ratings, and "Edit" buttons for inspections with images |
| **Body Check** | Interactive SVG body diagram showing damage point markers on Right/Left/Front/Back/Top views |
| **Notes** | Arabic and English free-text notes with Edit capability |

### Actions on Detail Page

| Action | Permission | Description |
|--------|-----------|-------------|
| **Export PDF** | All users | Export the inspection report as PDF |
| **Mojaz Report** | All users | View/Download the Mojaz report (AR/EN) — only for inspections with a Mojaz appointment |
| **Inspection Report** | All users | View/Download the Syarah inspection report (AR/EN) — only for Complete inspections |
| **Resend Mojaz PDF** | `Resend Mojaz report` permission | Re-send the Mojaz PDF to the seller — only for Complete inspections with Mojaz appointment |
| **Calculate NAAA Score** | All users | Trigger the NAAA score calculation for this inspection |
| **Show Previous Inspection** | All users | Link to the previous inspection for comparison (if this is a re-inspection) |

### Request Re-Inspection

**Who can do it:** Inspection Manager only

**When it's available:** Only for inspections in "Complete" (2) or "Deleted" (4) status

**What happens:**
1. The system creates a brand-new inspection record linked to the same car
2. The old inspection's `previous_inspection_id` is linked for history
3. The new inspection appears in the list with "Pending" status
4. The assigned inspector receives the task in the Syarah Ops mobile app
5. If the car's post was in "Deleted" status, the system evaluates whether to revert it to "Inactive" or "New"

### Inactivate Inspection

**Who can do it:** Inspection Manager only

**When it's available:**
- **New list**: For inspections in "Pending" status (only if a Complete/Updated inspection already exists for the same post) **OR** for inspections in "Drafted" status
- **Legacy list**: For "Pending" inspections where a Complete/Updated inspection already exists for the same post

**What happens:**
1. The system calls the Inspections microservice to deactivate the pending or drafted inspection
2. If the microservice confirms success, the local status changes to "Inactive" (0)
3. A success message appears: *"Inspection is updated successfully!"*
4. If the microservice returns an error, the local record is **not** changed and the error message is displayed

---

## Template Type & Template Version

Inspection records from the Inspections microservice carry metadata about the template configuration used:

| Field | Source | Description |
|-------|--------|-------------|
| **Template Type** | Content Dashboard → Inspection Template Types | The category of inspection performed (e.g., "Owned Post Refurbishment", "Dealer Pre Purchase"). Template types are assigned automatically by the system based on `DealerSourceType` and the business workflow. See [Template Types](../content-dashboard/inspection/inspection-template-types.md) for the full list |
| **Template Version** | Content Dashboard → Templates | The version number of the template that was active when the inspection was performed. Template versions are managed through the Content Dashboard and synced to the mobile app via Firebase |

> Template Type is also a **filter** on the new inspection list, allowing managers to filter inspections by the type of template used.

---

## How Inspection Scoring Works

When an inspector submits an inspection via the Syarah Ops app:

1. **Field-Level Scoring** — Each inspection point (engine, transmission, body, etc.) is rated with a color-coded severity:
   - **Green** (جيد / Good) — No issues
   - **Yellow** (ملاحظة / Note) — Minor observation
   - **Red** (عطل / Defect) — Significant issue

2. **Overall Score** — Sum of all weighted sub-category scores as a percentage

3. **NAAA Score** — A 5-point standardised condition score calculated asynchronously.

> ⚠️ **Current Status**: The NAAA grading system is **not actively used** in production. A new grading system is planned for the future inspection platform. The score column and calculation button remain in the UI but are informational only.

---

## Connected Systems

| System | Integration |
|--------|-------------|
| **Syarah Ops Mobile App** | Inspectors use the mobile app to complete inspections, capture photos, and record damages. Drafted inspections are saved locally and synced when submitted |
| **Inspections Microservice** | The new inspection list fetches data from this microservice. It manages advanced workflows, deactivation, filter data, template types, and versioning |
| **ERP (ERPNext)** | When inspection completes for an appointment, car info is sent to ERP via background job (30-second delay) |
| **Post Online (c_post_online)** | Inspection completion triggers post status changes — the car moves from "Inactive" to the review queue |
| **Content Dashboard** | Manages inspection templates, types, versions, groups, and points that are used by the mobile app |
| **Firebase** | Offline inspection data sync for mobile app — templates, branches, and user data are cached for offline access |
| **MongoDB (mongolog)** | Every status change is logged with user name, source (ta7akum/inspection/photographer), old status, and new status |

---

## Audit Trail

Every inspection status change is recorded in MongoDB (`mongolog`) with:
- **Who** changed it (admin name or inspector name)
- **From** which status
- **To** which status
- **Source** (ta7akum, inspection app, or photographer app)
- **Timestamp**

---

## Business Rules

1. **VIN Validation** — Chassis number must be exactly 17 characters
2. **Source Tracking** — Inspections created from Ta7akum are tagged as `SRC_TA7AKUM (8)`, from the inspection app as `SRC_INSPECTION (44)`, from photographer app as `SRC_PHOTOGRAPHER_APP (10)`
3. **Automatic Counter** — When an inspection enters "Pending" status and its linked post is "Inactive", the global pending-cars counter increases. When it leaves "Pending", the counter decreases
4. **Post Activation Logic** — When inspection completes:
   - If the post was "Deleted", the system checks history to decide whether to set it back to "Inactive" or "New"
   - If the car has a failed recommendation, the post status is **not** changed
   - If the car is a returned order, mileage is reset to 0 and the return status advances to "Ready for Photographer" (or "Ready for Publish" if owned by Syarah)
5. **Cache Invalidation** — Inspection cache for the linked post is cleared on every save (both Arabic and English versions)
6. **Duplicate Deactivation** — When one inspection completes for a post, all other "Pending" inspections for the same post are automatically deactivated
7. **Drafted Inspections** — Can be deactivated by an Inspection Manager without requiring an existing Complete/Updated inspection for the same post
8. **Quick Plate/VIN Filter** — The new inspection list provides 🔍 quick-filter icons next to plate numbers and VINs, allowing one-click filtering by a specific vehicle

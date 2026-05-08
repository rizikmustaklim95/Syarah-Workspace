# Inspection Templates

## What This Page Does

**Inspection Templates** are the master checklists that define what an inspector evaluates during a car inspection. Each template is a complete inspection workflow that contains groups of inspection points. Templates are **assigned automatically by the system** based on the business workflow — inspectors do not select templates themselves.

---

## Key Concepts

- **Template** = A complete inspection workflow (e.g., "Post-Refurbishment Inspection," "Pre-Purchase Inspection")
- **Template Type** = The category that determines which template is used (see [Template Types](./inspection-template-types.md))
- **Dealer Source Type** = The ownership classification of the car (`owned`, `dealer`, `individual`) — this drives which variant of the template type is selected
- Templates contain **Groups** → Groups contain **Points**

---

## Template Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic template name |
| **Name (EN)** | English template name |
| **Template Type** | Category this template belongs to |
| **Groups** | Linked inspection groups included in this template |
| **Status** | Active / Inactive |
| **Order** | Display order in the mobile app |

---

## How Templates Are Assigned

> **Important**: Templates are **never manually selected** by inspectors. The system deterministically assigns the correct template type based on the business event that triggers the inspection.

### Source of Truth

The canonical list of template types is defined in `InspectionTemplateTypeEnum`. Every template type follows the pattern `{SOURCE}_{WORKFLOW_STAGE}`:

| Template Type Key | When It Is Used |
|---|---|
| `ONLINE_POST` | Standard online car listing — post created with `have_inspection = true` |
| `OWNED_PRE_REFURBISHMENT` | Owned car arrives for first assessment — triggered by ERP via Inspection Request API |
| `OWNED_POST_REFURBISHMENT` | Owned car finished workshop polish — triggered by ERP status update ("Polish Done") |
| `OWNED_RETURNED` | Owned car returned by customer — triggered by returned-order workflow |
| `OWNED_PDI` | Owned car final pre-delivery check — triggered when "double-check" inspection is completed |
| `OWNED_PRE_PURCHASE` | _(reserved — not actively triggered)_ |
| `DEALER_PRE_PURCHASE` | Dealer car ready for first inspection — triggered on inspection start when dealer source = dealer |
| `DEALER_POST_REFURBISHMENT` | _(reserved — follows same pattern as owned)_ |
| `DEALER_RETURNED` | Dealer car returned by customer |
| `DEALER_PDI` | _(reserved — follows same pattern as owned)_ |
| `INDIVIDUAL_PRE_PURCHASE` | Individual car ready for first inspection — triggered on inspection start when dealer source = individual |
| `INDIVIDUAL_POST_REFURBISHMENT` | _(reserved — follows same pattern as owned)_ |
| `INDIVIDUAL_RETURNED` | Individual car returned by customer |
| `INDIVIDUAL_PDI` | _(reserved — follows same pattern as owned)_ |

---

## Workflow Triggers — How Inspections Are Created

### 1. Online Post Creation (ONLINE_POST)

**Trigger**: A post is created/updated in Ta7akum with `have_inspection = true`

**Flow**:
1. Admin creates or updates a `CPostOnline` record with `have_inspection` checked
2. `CPostOnlineEventAfterSave` fires → calls `handleInspection()`
3. System creates a new `InspectionCar` record in **Pending** status
4. Inspection is registered in the Inspections Service with template type **`ONLINE_POST`**
5. Task appears in inspector's Syarah Ops queue

### 2. Pre-Refurbishment — ERP Request (OWNED_PRE_REFURBISHMENT)

**Trigger**: ERP creates an inspection request via API when a newly purchased car arrives at the workshop

**Flow**:
1. ERP sends a webhook to the `InspectionRequestController` with car data (VIN, dealer, location, etc.)
2. `InspectionRequestService::create()` is called with scenario `owned_pre_refurbishment`
3. System finds or creates a `CPostOnline` record based on the chassis number
4. A new `InspectionCar` is created
5. Inspection is registered with template type **`OWNED_PRE_REFURBISHMENT`**
6. Task appears in inspector's Syarah Ops queue (no photography task is created for this scenario)

### 3. Post-Refurbishment — ERP Status Update (OWNED_POST_REFURBISHMENT)

**Trigger**: ERP updates the car's workshop status to "Polish Done" (post-refurbishment complete)

**Flow**:
1. ERP sends a status update to `ErpNextController`
2. The controller calls `InspectionService::addOwnedInspection()`
3. System creates the inspection in the Inspections Service with template type **`OWNED_POST_REFURBISHMENT`**
4. Task appears in inspector's Syarah Ops queue

### 4. Re-Inspection After Delete (DEALER/INDIVIDUAL/OWNED based on source)

**Trigger**: An inspector deletes a completed inspection → system auto-creates a replacement

**Flow**:
1. Inspector deletes an inspection via `InspectionService::deleteInspection()`
2. If both the local inspection and service-side inspection are in `DELETED` status:
3. System creates a new `InspectionCar` in **Pending** status
4. The template type is **resolved by `dealer_source_type`**:
   - `owned` → `OWNED_POST_REFURBISHMENT`
   - `dealer` → `DEALER_PRE_PURCHASE`
   - `individual` → `INDIVIDUAL_PRE_PURCHASE`
5. New task appears in inspector's queue

### 5. Returned Car Inspection (OWNED_RETURNED / DEALER_RETURNED / INDIVIDUAL_RETURNED)

**Trigger**: A customer-returned car enters the returned-order workflow

**Flow**:
1. The returned order changes to a status that requires re-inspection
2. `InspectionCar::createReturnedInspectionInService()` is called
3. Template type is set to the appropriate `{SOURCE}_RETURNED` variant based on ownership
4. After the returned inspection is completed, if the car is owned, the returned order status transitions to "Ready for Publish"; otherwise it transitions to "Ready for Photographer"

### 6. PDI — Pre-Delivery Inspection (OWNED_PDI / DEALER_PDI / INDIVIDUAL_PDI)

**Trigger**: A "double-check" type inspection is submitted/completed

**Flow**:
1. Inspector submits a completed inspection via `InspectionService::submit()`
2. If the inspection `type == INSPECTION_DOUBLE_CHECK_INSPECTION`:
3. `inspection->triggerPdiCompleted()` is called
4. System creates a PDI inspection task in the Inspections Service with the appropriate `{SOURCE}_PDI` template type

---

## Lifecycle Summary

```
ERP Request ──────────────────→ PRE_REFURBISHMENT inspection created
                                    ↓ (inspector completes)
                                    ↓ (ERP: "Polish Done")
ERP Status Update ────────────→ POST_REFURBISHMENT inspection created
                                    ↓ (inspector completes)
                                    ↓ (if double-check type)
Inspection Completion ────────→ PDI inspection created
                                    ↓ (inspector completes)
                                    ↓ (car goes live)

Post Created (Ta7akum) ───────→ ONLINE_POST inspection created
                                    ↓ (inspector completes)

Returned Order ───────────────→ RETURNED inspection created
                                    ↓ (inspector completes)
                                    ↓ (back to photographer or publish)
```

---

## Admin Responsibilities (Content Dashboard)

Admins in the Content Dashboard manage the **template definitions** — not the assignment logic:

1. **Create/edit templates** — define which groups and points are part of each template
2. **Assign template types** — link a template to a template type so the system knows which checklist to use
3. **Configure template type behavior** — set flags that control the mobile app experience (see [Template Configurations](./template-configurations.md))
4. **Manage groups & points** — add, reorder, or deactivate inspection checklist items
5. **Firebase sync** — template changes are immediately synced to mobile devices for offline access

---

## Template Versioning

Every change to a template creates a **`TemplateVersion`** snapshot. This enables:

- **Audit trail** — see who changed what and when
- **Version history** — view all previous versions of a template
- **Historical reconstruction** — reconstruct the exact state of a template (including its groups, points, severities, and damages) at any point in time

Versioning is cascaded: when a template version is created, it also snapshots the current versions of all associated groups, points, damages, and severities.

| Action | Version Created? |
|--------|-----------------|
| Create template | ✅ Initial version |
| Edit template name/description | ✅ |
| Add/remove group | ✅ |
| Link/unlink point | ✅ |
| Edit a point within the template | ✅ (point version + template snapshot) |

---

## Template Structure Editing

The Content Dashboard provides granular APIs for editing template structure:

| Action | Description |
|--------|-------------|
| **Add Group** | Assign an existing group to this template |
| **Remove Group** | Unlink a group from this template (group itself is not deleted) |
| **Link Point** | Add a point to a specific group within the template |
| **Unlink Point** | Remove a point from a group within the template |
| **Update Structure** | Batch update the entire template structure (groups + point ordering) |

---

## Template Import (Bulk)

Admins can create a complete template from **Excel spreadsheets**:

1. Download sample templates for groups and points from the Content Dashboard
2. Fill in the spreadsheets with group names, point names, severities, damages, etc.
3. Upload both files — the system imports groups first, then points, and creates the template

The import process is **transactional** — if either file has validation errors, everything is rolled back. After a successful import:
- All newly created entities get version records
- Firestore sync is automatically triggered

---

## Template Export

Templates can be exported in two formats:

| Format | Description |
|--------|-------------|
| **Hierarchical Export** | Template → Groups → Points (nested JSON) |
| **Flat Export** | All points listed in a flat table with group references |

---

## Template Tree View

The Content Dashboard has a **tree view** that visualizes the full template hierarchy:

```
Template Name
  ├── Group 1
  │     ├── Point 1.1
  │     ├── Point 1.2
  │     └── Point 1.3
  ├── Group 2
  │     ├── Point 2.1
  │     └── Point 2.2
  └── Group 3
        └── Point 3.1
```

This view helps admins understand the full structure at a glance without navigating between separate pages.

---

## Business Rules

1. **Automated Assignment** — The system determines the template type based on the business workflow; inspectors cannot override this
2. **One Template Per Inspection** — Each inspection task uses exactly one template
3. **Firebase Sync** — Template changes are immediately synced to the Syarah Ops mobile app
4. **Groups Define Structure** — The template's groups determine the flow and sections of the inspection
5. **Template Type on User Profile** — Inspectors are assigned specific template types in their user profile, controlling which inspection tasks they can see in their queue
6. **ERP Integration** — When a pre-refurbishment inspection is completed, results are sent back to ERP via `ErpInspectionUpdateJob`
7. **Version Tracking** — Every template edit creates a version snapshot for audit trail
8. **Transactional Import** — Bulk imports are all-or-nothing; validation errors roll back everything

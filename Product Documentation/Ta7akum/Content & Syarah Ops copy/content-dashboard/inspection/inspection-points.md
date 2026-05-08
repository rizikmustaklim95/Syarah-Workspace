# Inspection Points

## What This Page Does

**Inspection Points** are the individual checkpoints within an inspection group. Each point represents one specific thing the inspector must evaluate (e.g., "Engine oil level," "Front bumper condition," "Tire tread depth"). Points can be scored, have photos attached, and trigger damage findings.

---

## Point Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic point name (translatable) |
| **Name (EN)** | English point name (translatable) |
| **Description (AR/EN)** | Guidance notes for the inspector on how to evaluate this point |
| **Group** | Parent inspection group(s) this point belongs to (many-to-many via `group_point_assign`) |
| **Input Type** | Type of data the inspector provides (pass/fail, score, text, photo, etc.) |
| **Is Required** | Whether the inspector must complete this point |
| **Can Add Damage** | Whether this point allows damage finding attachment |
| **Default Finding Type** | Pre-selected finding type for this point (linked via `default_finding_type_id`) |
| **Order** | Display order within the group (stored on the `group_point_assign` pivot) |
| **Status** | Active / Inactive (soft-deleted) |

---

## Input Types

| Type | Description |
|------|-------------|
| **Pass/Fail** | Simple binary evaluation |
| **Score** | Numeric rating (e.g., 1-10) |
| **Text** | Free-text observation notes |
| **Photo** | Requires one or more photos as evidence |
| **Multiple Choice** | Select from predefined options |
| **Measurement** | Numeric measurement (e.g., tire tread mm) |

---

## Relationships

Points have several many-to-many relationships managed through the Content Dashboard:

### Point ↔ Groups
- A point can belong to **multiple groups** via the `group_point_assign` pivot table
- The pivot stores the display `order` within each group
- The "Affected Templates" feature shows which templates will be impacted before editing a point

### Point ↔ Damages
- Each point is linked to specific **damage types** it can have via the `damage_point_assign` pivot table
- Only linked damages appear in the mobile app's damage picker for that point

### Point ↔ Severities
- Each point is linked to specific **severity levels** via the `point_finding_severity_assign` pivot table
- Only linked severities appear as options when the inspector records a finding for that point

---

## Versioning

Every edit to a point creates a **`PointVersion`** snapshot. This means:

- The system tracks **who changed what and when** for every point
- Admins can view version history to audit changes
- Versions are used during template versioning to reconstruct the exact state of a template at any point in time

---

## Key Features in the Content Dashboard

| Feature | Description |
|---------|-------------|
| **Create/Edit** | Full CRUD with bilingual name and description |
| **Link to Group** | Add a point to a group with a specific order position |
| **Unlink from Group** | Remove a point from a group without deleting the point itself |
| **Affected Templates** | View which templates use this point before making changes |
| **Reactivate** | Restore a previously deactivated (soft-deleted) point |
| **Simple Listing** | Dropdown-friendly list for template structure editing |

---

## Business Rules

1. **Must Belong to a Group** — Every point is associated with at least one inspection group
2. **Required Points Block Completion** — If a point is marked as required, the inspector cannot submit the group without completing it
3. **Damage Linkage** — Points with `Can Add Damage = Yes` allow the inspector to attach a damage finding with severity and damage type
4. **Severity Linkage** — Only severities explicitly assigned to a point appear as options on the mobile app
5. **Firebase Sync** — Point changes sync to mobile for offline access
6. **Order Determines Flow** — The order field controls the sequence in which points appear to the inspector
7. **Version Tracking** — Every point edit creates a version snapshot for audit trail

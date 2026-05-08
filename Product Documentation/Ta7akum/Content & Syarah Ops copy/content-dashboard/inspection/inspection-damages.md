# Inspection Damages

## What This Page Does

**Inspection Damages** defines the master catalogue of damage types that inspectors can report during an inspection. When an inspector identifies a problem (e.g., a scratch, dent, crack, or mechanical issue), they select from this predefined list to standardize damage reporting across all inspections.

---

## Damage Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic damage type name (translatable) |
| **Name (EN)** | English damage type name (translatable) |
| **Description (AR/EN)** | Optional description of the damage type |
| **Category** | Damage category (e.g., Body, Paint, Mechanical, Electrical) |
| **Status** | Active / Inactive (soft-deleted) |
| **Order** | Display order in the damage picker |

---

## Damage Sides

Each damage finding can specify which **side of the car** it was found on. The system uses the `DamageSide` enum:

| Side Value | English | Arabic |
|-----------|---------|--------|
| `left` | Left Side | الجهة اليسرى |
| `right` | Right Side | الجهة اليمنى |
| `front` | Front Side | الجهة الأمامية |
| `back` | Rear Side | الجهة الخلفية |
| `top` | Upper Side | الجهة العلوية |

The Content Dashboard provides a `/sides` API endpoint that serves this list to the frontend. Sides work together with the group's `show_canvas` flag to enable coordinate-based damage marking on a car diagram.

---

## Point Assignment

Damages are linked to **inspection points** via a many-to-many relationship (`damage_point_assign` pivot table):

- Each damage type can be assigned to multiple points
- Each point can have multiple applicable damage types
- Only **assigned** damage types appear in the mobile app's damage picker for a given point
- The "Affected Points" feature shows which points use a damage type before editing or deleting it

---

## How Damages Are Used

1. Inspector evaluates an inspection point
2. If the point has `Can Add Damage = Yes` and an issue is found:
   - Inspector selects a **damage type** from the assigned list
   - Inspector selects a **damage side** (Left, Right, Front, Back, Top)
   - Inspector selects a **severity level** (see [Severities](./inspection-severities.md))
   - Inspector takes a **photo** of the damage
   - Inspector optionally marks **coordinates** on the car diagram canvas
   - Inspector adds optional **notes**
3. The damage record (Finding) is attached to the inspection point and appears in the final report

---

## Versioning

Every edit to a damage type creates a **`DamageVersion`** snapshot. The version tracks:
- Name, description, and structural changes
- Who made the change and when
- Used during template versioning to ensure accurate historical reconstruction

---

## Key Features in the Content Dashboard

| Feature | Description |
|---------|-------------|
| **Create/Edit** | Full CRUD with bilingual names |
| **Affected Points** | View which points use this damage before making changes |
| **Reactivate** | Restore a previously deactivated damage type |
| **Side Reference** | `/sides` endpoint provides the car side options |

---

## Business Rules

1. **Standardized List** — Inspectors select from predefined damage types; they cannot create custom damage types on the fly
2. **Point Assignment** — Only damage types explicitly assigned to a point appear in the mobile picker
3. **Side Required** — Damage findings include which side of the car the damage is on
4. **Firebase Sync** — Damage types sync to mobile for offline access
5. **Category Grouping** — Damages are grouped by category for easier selection on the mobile app
6. **Severity Required** — Every damage record must have an associated severity level
7. **Version Tracking** — Every damage type edit creates a version snapshot for audit trail

# Inspection Groups

## What This Page Does

**Inspection Groups** are logical sections within an inspection template. They organize inspection points into meaningful categories that guide the inspector through a structured evaluation flow. For example, a full car inspection template might have groups for "Engine Bay," "Exterior Body," "Interior," "Electrical Systems," and "Test Drive."

---

## Group Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic group name (translatable) |
| **Name (EN)** | English group name (translatable) |
| **Description (AR/EN)** | Optional description of what this group covers |
| **Parent Group** | Parent group ID — groups can be nested in a hierarchy |
| **Sides** | Array of applicable car sides: `Left`, `Right`, `Front`, `Back`, `Top` (from `DamageSide` enum) |
| **Show Canvas** | Boolean — enables the damage coordinate canvas on the mobile app for this group |
| **Points** | Number of inspection points in this group |
| **Order** | Display order within the template |
| **Status** | Active / Inactive (soft-deleted) |
| **Icon** | Visual icon displayed on the mobile app |

---

## Hierarchical Groups

Groups support **parent-child relationships** using a recursive tree structure (powered by `HasRecursiveRelationships`):

```
Exterior
  ├── Exterior - Front
  ├── Exterior - Rear
  ├── Exterior - Left
  └── Exterior - Right
```

This means:
- A **parent group** acts as a section header with no points of its own
- **Child groups** (leaf groups) contain the actual inspection points
- The Content Dashboard provides a "Parents" listing and a "Leafs" listing to differentiate between container groups and point-holding groups

---

## Sides & Canvas

Each group can specify which **car sides** it applies to using the `DamageSide` enum:

| Side | English | Arabic |
|------|---------|--------|
| `left` | Left Side | الجهة اليسرى |
| `right` | Right Side | الجهة اليمنى |
| `front` | Front Side | الجهة الأمامية |
| `back` | Rear Side | الجهة الخلفية |
| `top` | Upper Side | الجهة العلوية |

When **`show_canvas`** is enabled for a group, the mobile app displays a car diagram canvas where inspectors can mark the exact coordinates of damages on the applicable sides.

---

## Typical Groups (Post-Refurbishment Template)

| Group | Example Points |
|-------|----------------|
| **Engine Bay** | Oil level, coolant, belts, hoses, battery |
| **Exterior - Front** | Bumper, headlights, hood, windshield |
| **Exterior - Rear** | Tail lights, bumper, trunk, exhaust |
| **Exterior - Left/Right** | Doors, mirrors, fenders, wheels |
| **Interior** | Seats, dashboard, steering, climate, infotainment |
| **Under Vehicle** | Suspension, brakes, leaks, frame condition |
| **Road Test** | Engine performance, transmission, steering, braking |
| **Documentation** | Registration, insurance, accident history |

---

## Versioning

Every edit to a group creates a **`GroupVersion`** snapshot. The version tracks:
- Name, description, and structural changes
- Who made the change and when
- Used during template versioning to reconstruct the exact state of a template

---

## Cascade Delete

When a parent group is deleted, the system uses `deleteWithDescendants()` to:
1. Recursively find all descendant groups
2. Mark each with the `deleted_by` user ID
3. Soft-delete all descendants and the parent group itself

This prevents orphaned child groups from remaining in the system.

---

## Key Features in the Content Dashboard

| Feature | Description |
|---------|-------------|
| **Create/Edit** | Full CRUD with bilingual names, parent assignment, and sides configuration |
| **Parents Listing** | View only top-level container groups |
| **Leafs Listing** | View only leaf groups that hold points |
| **Groups with Points** | View groups together with their assigned points |
| **Group Sides** | View/manage which car sides apply to a group |
| **Affected Templates** | View which templates use this group before making changes |
| **Reactivate** | Restore a previously deactivated group |
| **Deletable IDs** | Check which groups can be safely deleted |

---

## Business Rules

1. **Template Association** — Each group belongs to one or more templates
2. **Hierarchy Supported** — Groups can be nested (parent → child) for structured section headers
3. **Order Determines Flow** — Groups appear to the inspector in the order specified
4. **Must Have Points** — A leaf group without any active inspection points serves no purpose in the mobile app
5. **Firebase Sync** — Group configuration syncs to mobile for offline access
6. **Progress Tracking** — The mobile app tracks completion percentage per group to show the inspector their progress
7. **Canvas for Damage Marking** — Groups with `show_canvas = true` display a car diagram for coordinate-based damage marking
8. **Version Tracking** — Every group edit creates a version snapshot for audit trail

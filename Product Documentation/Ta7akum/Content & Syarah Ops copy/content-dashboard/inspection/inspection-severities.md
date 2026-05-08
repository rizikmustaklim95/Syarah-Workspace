# Inspection Severities

## What This Page Does

**Inspection Severities** (model: `FindingSeverity`) defines the severity scale used to rate the impact of damages found during inspections. Each severity level has a name, colour code, and scoring weight that affects the car's overall condition grade.

---

## Severity Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic severity label (translatable) |
| **Name (EN)** | English severity label (translatable) |
| **Description (AR/EN)** | Optional description of the severity level |
| **Color Code** | Visual colour for display (e.g., green for minor, red for severe) |
| **Weight/Score** | Numeric weight used in condition scoring |
| **Status** | Active / Inactive (soft-deleted) |
| **Order** | Display order |

---

## Common Severity Levels

| Severity | Colour | Impact |
|----------|--------|--------|
| **None / Clear** | 🟢 Green | No damage — pass |
| **Minor** | 🟡 Yellow | Cosmetic / negligible damage |
| **Moderate** | 🟠 Orange | Noticeable damage requiring attention |
| **Severe** | 🔴 Red | Significant damage affecting value or safety |
| **Critical** | ⚫ Black | Structural or safety-critical damage |

---

## Point Assignment

Severities are linked to **inspection points** via a many-to-many relationship (`point_finding_severity_assign` pivot table):

- Each severity can be assigned to multiple points
- Each point can have multiple applicable severities
- Only **assigned** severities appear as options on the mobile app when the inspector records a finding for that point
- This allows different points to have different severity scales (e.g., a cosmetic point might only offer Minor/Moderate, while a safety point offers the full range)

---

## How Severities Are Used

1. Inspector identifies a damage
2. Inspector selects the appropriate severity level from the assigned options
3. The severity weight is used to calculate:
   - Individual point score
   - Group condition score
   - Overall car condition grade (when `has_car_rating` is enabled — see [Template Configurations](./template-configurations.md))
4. The severity colour appears on the inspection report for visual clarity

---

## Versioning

Every edit to a severity creates a **`SeverityVersion`** snapshot. The version tracks:
- Name, description, weight, and colour changes
- Who made the change and when
- Used during template versioning to accurately reconstruct historical inspection states

---

## Key Features in the Content Dashboard

| Feature | Description |
|---------|-------------|
| **Create/Edit** | Full CRUD with bilingual names, weight, and colour |
| **Severity per Point** | View which severities are assigned to a specific point |
| **Affected Points** | View which points use this severity before making changes |
| **Reactivate** | Restore a previously deactivated severity |

---

## Business Rules

1. **Weight Affects Scoring** — Higher severity weights reduce the car's overall condition score
2. **Colour Coding** — Each severity has a specific colour for consistent visual reporting
3. **Required for Damages** — Every damage record must have a severity; inspectors cannot skip this
4. **Point Assignment** — Only severities explicitly assigned to a point appear on the mobile app
5. **Firebase Sync** — Severity definitions sync to mobile for offline access
6. **Version Tracking** — Every severity edit creates a version snapshot for audit trail

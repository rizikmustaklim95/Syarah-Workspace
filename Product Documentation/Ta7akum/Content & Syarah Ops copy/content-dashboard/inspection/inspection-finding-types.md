# Inspection Finding Types

## What This Page Does

**Inspection Finding Types** define the categories of findings an inspector can record during their evaluation. While damages describe what's wrong (scratch, dent), finding types describe the nature of the observation (e.g., "Repainted," "Replaced," "Worn," "Modified"). Finding types add context to damage records and inspection point evaluations.

> **Note**: Finding Types are **read-only** in the Content Dashboard. The list is system-managed and cannot be created, edited, or deleted by admins. The Content Dashboard only displays them for reference.

---

## Finding Type Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic finding type name |
| **Name (EN)** | English finding type name |
| **Status** | Active / Inactive |
| **Order** | Display order |

---

## Common Finding Types

| Finding Type | Description |
|-------------|-------------|
| **Original** | Part is in original factory condition |
| **Repainted** | Part has been repainted (not original paint) |
| **Replaced** | Part has been replaced with aftermarket or new part |
| **Worn** | Part shows normal wear and tear |
| **Modified** | Part has been modified from factory spec |
| **Missing** | Part is missing entirely |
| **Damaged** | Part is visibly damaged |
| **Repaired** | Part has been repaired (welded, bonded, etc.) |

---

## How Finding Types Are Used

1. Inspector evaluates an inspection point
2. Inspector selects the finding type that best describes the condition
3. Finding type is stored alongside the inspection point result
4. The finding type appears on the inspection report, giving the reader context about the car's condition history

### Default Finding Type

Each inspection point can have a **`default_finding_type_id`** pre-configured (see [Inspection Points](./inspection-points.md)). When set, the mobile app pre-selects this finding type, which the inspector can override if needed.

---

## Content Dashboard Access

The Content Dashboard provides a **list-only** API endpoint:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/content-dashboard/finding-types` | `GET` | List all finding types (read-only) |

There are **no create, update, or delete** endpoints. To add or modify finding types, a database migration or backend code change is required.

---

## Business Rules

1. **Context, Not Score** — Finding types provide context but may not directly affect the numerical score (unlike severity)
2. **System-Managed List** — Finding types are managed at the system level; Content Dashboard admins cannot modify them
3. **Firebase Sync** — Finding type definitions sync to mobile for offline access
4. **Optional on Some Points** — Not all inspection points require a finding type selection
5. **Default Pre-Selection** — Points can have a default finding type that is pre-selected on the mobile app

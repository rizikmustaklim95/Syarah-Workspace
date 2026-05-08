# Content Dashboard — Overview

## What This Module Does

The **Content Dashboard** is a standalone web application used by the Content & Syarah Ops team to manage all inspection-related configuration. It is a separate application from Ta7akum but is accessed through the Ta7akum side panel. When a user clicks "Content Dashboard" in Ta7akum, they are authenticated via JWT token and redirected to the Content Dashboard application.

---

## Where to Find It

**Ta7akum → Content Dashboard** (redirects to external Content Dashboard app)

---

## Who Can Access

| Role | Access |
|------|--------|
| New Inspections role | ✅ |
| Admin / New Admin | ✅ |
| Other Roles | ❌ |

---

## Authentication Flow

1. User clicks "Content Dashboard" in Ta7akum
2. Ta7akum generates a JWT token containing:
   - User ID and name
   - Email
   - Permissions (`can_create`, `can_update`, `can_delete`)
   - Roles (`inspection_manager`, `admin`)
3. User is redirected to the Content Dashboard URL with the JWT token
4. Content Dashboard validates the token and grants access

---

## Modules Inside the Content Dashboard

The Content Dashboard manages the following inspection configuration modules:

### Inspection Configuration

| Module | Description |
|--------|-------------|
| [Templates](./inspection/templates.md) | Master inspection templates that define the full inspection checklist |
| [Inspection Points](./inspection/inspection-points.md) | Individual inspection checkpoints within a group |
| [Inspection Groups](./inspection/inspection-groups.md) | Logical groupings of inspection points (e.g., Engine, Exterior, Interior) |
| [Inspection Damages](./inspection/inspection-damages.md) | Damage type definitions |
| [Inspection Severities](./inspection/inspection-severities.md) | Severity levels for damage findings |
| [Inspection Finding Types](./inspection/inspection-finding-types.md) | Types of findings an inspector can record |
| [Inspection Template Types](./inspection/inspection-template-types.md) | Workflow-based template categories (e.g., Pre-Refurbishment, Post-Refurbishment, PDI) — assigned automatically by the system |
| [Template Configurations](./inspection/template-configurations.md) | Template type-level flags (categorization, recommendation step, car rating, customer report, etc.) |
| [Workshop Categories](./inspection/workshop-categories.md) | Workshop/repair categories for damage follow-up |

### VIN Lookup Configuration

| Module | Description |
|--------|-------------|
| [VIN Decoder](./vin-lookup/decoder.md) | VIN decoding configuration and mapping |
| [Decoder Search](./vin-lookup/search.md) | Search the decoder pattern library by Make, Model, Trim, Year — audit VIN decoding coverage |
| [VIN Statistics](./vin-lookup/statistics.md) | VIN lookup usage statistics |
| [Validated VINs](./vin-lookup/validated-vins.md) | VINs that have been validated and cached |
| [Rejected VINs](./vin-lookup/rejected-vins.md) | Audit trail of VINs that failed validation or decoding |
| [Validation Rules](./vin-lookup/validation-rules.md) | Rules and constraints applied to VIN inputs |
| [Import / Export](./vin-lookup/import-export.md) | Bulk management of decoder patterns and VIN queries |

---

## Key Concepts

### Firebase Sync
All inspection configuration data is synced to Firebase for offline mobile access. When an inspection template, point, or group is created/updated in the Content Dashboard, the changes are pushed to Firebase so inspectors can access the latest configuration on their mobile devices even without internet.

### Template Hierarchy
```
Template Type
  └── Template
       └── Group
            └── Point
                 └── Finding (with Severity + Damage Type)
```

---

## Backend Architecture

### Current System — `inspections-service` (Microservice)

The Content Dashboard's backend is powered by **`inspections-service`**, a standalone Laravel microservice. It exposes two sets of REST APIs:

| API Group | Base Path | Consumer | Purpose |
|-----------|-----------|----------|---------|
| **Content Dashboard API** | `/api/content-dashboard/` | Content Dashboard web app | CRUD for templates, points, groups, damages, severities, template types, plus import/export and Firestore sync |
| **Syarah API** | `/api/syarah/` | Ta7akum, Syarah Ops mobile app, monolith | Inspection CRUD, submission, ratings, customer reports, comparison |

### Legacy System — Monolith `inspection_v3`

Before the `inspections-service` microservice existed, inspections were managed entirely within the **Syarah monolith** (`syarah/rest/versions/inspection_v3/`), using the `InspectionCar` model (`syarah/common/models/InspectionCar.php`).

**Both systems currently run in parallel.** The `inspections-service` has explicit sync jobs to keep data consistent:

| Sync Direction | Job | Purpose |
|---------------|-----|---------|
| New → Old | `MapFindingsNew2OldJob` | Syncs inspection findings from `inspections-service` DB to the legacy `InspectionCar` table |
| Old → New | `MapFindingsOld2NewJob` | Syncs inspection findings from the legacy system to `inspections-service` DB |

> **Important**: Until the legacy system is fully decommissioned, any structural changes to inspection data must account for both systems. The sync is triggered via the `/api/syarah/sync/new2old` and `/api/syarah/sync/old2new` endpoints.

### Data Flow

```
Content Dashboard (Web App)
        │
        ▼ JWT-authenticated REST API
inspections-service (Laravel)
        │
        ├──► MySQL DB (inspections-service)
        ├──► Firebase / Firestore (mobile offline sync)
        └──► Legacy Sync ◄──► Monolith MySQL (InspectionCar table)
```

---

## Business Rules

1. **Separate Application** — The Content Dashboard is a standalone web app, not part of the Ta7akum Yii2 codebase
2. **JWT Authentication** — Access is granted through JWT tokens generated by Ta7akum
3. **Role Required** — Only users with the "New Inspections" role can access the Content Dashboard
4. **Firebase Real-Time Sync** — All changes propagate to the mobile app via Firebase
5. **Configuration Affects Mobile** — Any change in templates, groups, or points immediately affects what inspectors see on their Syarah Ops mobile app
6. **Dual-System Sync** — Inspection data is synced between `inspections-service` and the legacy monolith `InspectionCar` table until the old system is decommissioned

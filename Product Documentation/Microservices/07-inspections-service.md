# Inspections Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — InspectionController.php, DamagesController.php, FindingController.php, TemplatesController.php, SeverityController.php, SyncController.php, TaskController.php, TemplateTypesController.php, ContentDashboard controllers)  
> **Team**: CP Team

---

## What It Does

The Inspections Service is the **largest microservice** in the Syarah ecosystem and the engine behind every car evaluation. It manages the complete inspection data layer — templates (what to inspect), findings (what was found), severity ratings (how bad it is), damage records (specific defects), and overall ratings (buy/don't-buy recommendation). Every car that Syarah evaluates for resale goes through this service.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Separates inspection logic from the monolith, enabling faster iteration on inspection templates and evaluation criteria without affecting other business systems |
| **Who uses it?** | SyarahOps/KMP (inspectors submitting findings), ERPNext (scheduling and linking inspections), Content Dashboard (quality review), Syarah.com (customer-facing inspection reports) |
| **What problem does it solve?** | Ensures every car is evaluated consistently using standardized templates with structured findings and severity ratings. Without it, inspection quality would vary wildly between inspectors |

> [!NOTE]
> **Important distinction**: ERPNext handles **appointment scheduling** (when/where inspections happen). The Inspections Service handles **what inspectors evaluate** (templates, points, findings, ratings).

---

## Architecture

```mermaid
graph LR
    ERP["📋 ERPNext<br/>(Appointments)"] --> OPS["🔧 SyarahOps / KMP<br/>(Mobile App)"]
    OPS --> IS["🔍 Inspections Service<br/>(Templates, Findings, Ratings)"]
    IS --> CD["📊 Content Dashboard<br/>(Quality Review)"]
    IS --> FE["🌐 Syarah.com<br/>(Customer Report)"]
    IS --> AI["🤖 Multimedia AI<br/>(Photo Analysis)"]
```

---

## Core Concepts

### Templates — What to Inspect

Templates define the **structure** of an inspection. They are hierarchical:

```mermaid
flowchart TD
    TT[Template Type<br/>e.g. Pre-purchase] --> T[Template<br/>e.g. Standard Inspection v3]
    T --> G1[Group: Exterior]
    T --> G2[Group: Engine]
    T --> G3[Group: Interior]
    T --> G4[Group: Undercarriage]
    G1 --> P1[Point: Front bumper condition]
    G1 --> P2[Point: Hood condition]
    G1 --> P3[Point: Roof condition]
    G2 --> P4[Point: Engine noise]
    G2 --> P5[Point: Oil level]
```

| Concept | Description |
|---------|-------------|
| **Template Type** | Category of inspection (e.g., "Pre-purchase", "Re-inspection", "Quality Audit") with recommendation reasons |
| **Template** | A specific blueprint for an inspection type. Cars are inspected using the template assigned to their type |
| **Group** | Sections within a template (e.g., "Exterior", "Engine", "Interior", "Undercarriage"). Groups are organized as a tree with leaf groups |
| **Point** | An individual thing to check within a group (e.g., "Front bumper condition", "Engine noise", "Tire tread depth") |

### Findings — What Was Found

When an inspector evaluates each point, they record **findings**:

| Concept | Description |
|---------|-------------|
| **Finding** | A specific observation at an inspection point — what the inspector saw |
| **Finding Type** | Category of finding (e.g., "Damage", "Wear", "Modification", "Missing Part") |
| **Finding Severity** | How serious the finding is (e.g., "Minor", "Major", "Critical") |
| **Damage** | A specific damage record with details (scratch, dent, crack, etc.) |
| **Media** | Photos/videos attached to findings as evidence |

### Ratings — Should We Buy This Car?

| Concept | Description |
|---------|-------------|
| **Inspection Rating** | An overall calculated score for the completed inspection based on findings and severities |
| **Recommendation** | A buy/don't-buy recommendation derived from the cumulative findings |
| **Recalculation** | Ratings can be recalculated if findings are edited post-inspection |

---

## Inspection Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Created: Inspector starts inspection
    Created --> InProgress: Inspector begins evaluating
    InProgress --> Saved: Inspector saves draft progress
    Saved --> InProgress: Inspector continues
    InProgress --> Submitted: Inspector submits final
    Submitted --> [*]: Completed
    
    InProgress --> Deactivated: Inspection cancelled
    Created --> Deactivated: Inspection cancelled

    note right of Submitted: Cannot be re-submitted (HTTP 409 Conflict if attempted)
```

---

## API Endpoints

### Inspection CRUD

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **POST** | `/inspections/create` | Create a new inspection for a car post |
| **POST** | `/inspections/create-updated` | Create with updated template format |
| **POST** | `/inspections/save` | Save draft (partial inspection) |
| **POST** | `/inspections/submit` | Submit final inspection (locks it) |
| **DELETE** | `/inspections/delete` | Delete an inspection |
| **POST** | `/inspections/deactivate` | Deactivate inspections by ID list |
| **POST** | `/inspections/deactivate-by-post` | Deactivate all pending inspections for a car post |
| **POST** | `/inspections/archive` | Archive inspections |

### Inspection Viewing

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **GET** | `/inspections/details` | Get inspection details by ID |
| **GET** | `/inspections/full-details` | Full details with findings, damages, media, template |
| **GET** | `/inspections/optimized-view` | Performance-optimized full view (includes soft-deleted items) |
| **GET** | `/inspections/findings` | Get findings for an inspection |
| **GET** | `/inspections/previous-findings` | Get previous inspection's findings (for comparison) |
| **GET** | `/inspections/post-previous-findings` | Get previous findings for the same car post |

### Listing & Filtering

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **GET** | `/inspections/list` | List inspections with sorting |
| **GET** | `/inspections/listing` | Paginated listing (20/page) |
| **GET** | `/inspections/listing-per-status` | Group listing IDs by status |
| **GET** | `/inspections/count` | Count inspections by filter |
| **POST** | `/inspections/filter` | Filter inspection IDs by criteria |
| **GET** | `/inspections/filter-data` | Get available filter options |

### Reports & Ratings

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **GET** | `/inspections/rating` | Get inspection rating |
| **POST** | `/inspections/recalculate-rating` | Recalculate rating after edits |
| **GET** | `/inspections/customer-report` | Customer-facing inspection report |
| **GET** | `/inspections/customer-report-per-post` | Customer report by car post ID |
| **GET** | `/inspections/purchase-report-data` | PDF-ready report data with language support (ar/en) |
| **GET** | `/inspections/latest-customer-report` | Latest customer-facing report per post |

### Advanced Operations

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **POST** | `/inspections/re-inspection` | Create a re-inspection linked to previous |
| **POST** | `/inspections/create-drafted` | Create a drafted inspection from existing |
| **POST** | `/inspections/edit-findings` | Edit findings (with inspection manager flag) |
| **POST** | `/inspections/update-status` | Update inspection status |
| **POST** | `/inspections/metadata` | Store additional metadata |
| **GET** | `/inspections/latest` | Get latest inspection by syarah_id |
| **POST** | `/inspections/compare` | Compare two inspections side-by-side |

---

## Content Dashboard

A full web admin interface for managing inspection templates and quality review:

### Template Management

| Controller | API Routes | Purpose |
|-----------|-----------|---------|
| **TemplatesController** (4.6KB) | CRUD for templates | Create, update, delete inspection templates |
| **TemplateTypeController** (2.1KB) | CRUD for template types | Manage template categories |
| **PointsController** (2.8KB) | CRUD for inspection points | Add/remove/edit what inspectors check |
| **PointsGroupsController** (5.4KB) | CRUD for groups | Organize points into sections |
| **SeveritiesController** (3.3KB) | CRUD for severities | Define severity levels |
| **DamagesController** (2.7KB) | CRUD for damages | Manage damage type catalog |

### Data Management

| Controller | Purpose |
|-----------|---------|
| **ImportController** (5.4KB) | Bulk import inspection data |
| **FirestoreSyncController** (1.9KB) | Sync data to/from Firebase Firestore |
| **TreeController** (1.4KB) | Manage hierarchical group trees |
| **SideController** | Manage inspection sides (left/right/front/back) |

---

## Data Model (18 Entities)

| Entity | Purpose | Size |
|--------|---------|------|
| **Inspection** | Core inspection record | 4.3KB model |
| **InspectionMetadata** | Additional context data for inspection |  |
| **Template** | Inspection template blueprint |  |
| **TemplateType** | Template categorization with recommendation reasons |  |
| **Group** | Sections within a template (tree structure with leaf groups) |  |
| **Point** | Individual inspection checkpoints (soft-deletable) |  |
| **Finding** | Inspector observations at each point |  |
| **FindingType** | Finding categorization |  |
| **FindingSeverity** | Severity levels (soft-deletable) |  |
| **Damage** | Specific damage records (soft-deletable) |  |
| **Media** | Photos/videos attached to findings |  |
| **InspectionRating** | Overall rating calculations |  |
| **Side** | Physical sides of the car (for damage location mapping) |  |
| **Task** | Tasks linked to inspections |  |

> [!NOTE]
> The service supports **soft deletion** for many entities (damages, points, severities, template types), ensuring historical inspections retain their full context even when items are removed from active templates.

---

## Inspection Comparison

The `compare` endpoint (`InspectionComparisonService`) enables **side-by-side inspection comparison** — useful for re-inspection scenarios where a car needs to be evaluated again and the team wants to see what changed between inspections.

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **SyarahOps / KMP** | Bidirectional | Create inspections, submit findings, retrieve templates |
| **ERPNext** | Inbound | Creates inspections linked to appointment IDs |
| **Content Dashboard** | Bidirectional | Template management + quality review |
| **Syarah.com Frontend** | Outbound | Customer-facing inspection reports |
| **Multimedia Extractor AI** | Related | AI-analyzed photos feed into inspection findings |
| **Firebase Firestore** | Outbound | Data sync for mobile offline support |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Largest microservice** | 20.7KB main controller — the most complex service in the ecosystem |
| **Template-driven** | Consistent inspection quality across all inspectors and car types |
| **Re-inspection support** | Cars can be re-inspected with previous findings carried over for comparison |
| **Inspection manager role** | Special permission flag for editing findings — not all editors are equal |
| **Soft deletion** | Historical integrity — soft-deleted items remain visible in past inspections |
| **Bilingual reports** | Customer reports support Arabic and English (`language` parameter) |
| **Draft saving** | Inspectors can save progress and resume later — critical for complex inspections |
| **Duplicate prevention** | Submitted inspections cannot be re-submitted (HTTP 409 Conflict) |
| **PDF generation** | `purchaseReportData` provides structured data optimized for PDF rendering |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [SyarahOps — Car Inspections](../Syarah%20Ops/02-car-inspections-inspector-flow.md) | Inspector mobile workflow |
| [Multimedia Extractor AI](10-multimedia-extractor-ai.md) | AI photo analysis for inspections |
| [Image Resizer Service](08-image-resizer-service.md) | Thumbnails for inspection photos |
| [ERPNext — Inspections](../ERPNext/06-inspections-and-quality.md) | Appointment scheduling |
| [Ta7akum — Inspections](../Ta7akum/05-inspections.md) | Inspection management views |

---

*Verified against: `inspections-service` repository — `app/Http/Controllers/Syarah/InspectionController.php` (560 lines, 20.7KB: 25+ endpoints covering create, createUpdated, save, submit with conflict guard, delete, listing/pagination, details/fullDetailsView/optimizedView, findings/previousFindings, rating/recalculateRating, customerReport/purchaseReportData, reInspection, createDrafted, deactivate/deactivateByPost, archiveInspections, filterInspections, compare, updateStatus, metadata), `app/Http/Controllers/ContentDashboard/` (11 controllers: TemplatesController 4.6KB, PointsGroupsController 5.4KB, ImportController 5.4KB, SeveritiesController 3.3KB, PointsController 2.8KB, DamagesController 2.7KB, TemplateTypeController 2.1KB, FirestoreSyncController 1.9KB, TreeController 1.4KB, SideController, InspectionFindingTypeController).*

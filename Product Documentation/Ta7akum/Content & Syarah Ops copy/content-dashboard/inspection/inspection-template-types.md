# Inspection Template Types

## What This Page Does

**Inspection Template Types** categorize inspection templates by their purpose in the car lifecycle. Each type represents a distinct workflow stage and determines:
1. **Which checklist** the inspector sees on the Syarah Ops app
2. **Which inspectors** can see the task (users are assigned specific template types in their profile — see [Users](../../inspection-module/users.md))
3. **Which business trigger** created the inspection (the system uses the template type to assign the correct template automatically)

> **Important**: Template types are assigned **automatically by the system** based on business events (ERP requests, post status changes, etc.). Inspectors do not select or change the template type. For the full workflow documentation, see [Templates](./templates.md).

---

## Template Type Fields

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic type name |
| **Name (EN)** | English type name |
| **Status** | Active / Inactive |
| **Order** | Display order |

---

## Template Types (from `InspectionTemplateTypeEnum`)

The canonical list of template types is defined in `InspectionTemplateTypeEnum`. Each type follows the naming pattern `{SOURCE}_{WORKFLOW_STAGE}`:

| Template Type Key | Source | Workflow Stage | Business Trigger |
|---|---|---|---|
| `ONLINE_POST` | Online | Post listing | Post created with `have_inspection = true` |
| `OWNED_PRE_REFURBISHMENT` | Owned | Before workshop | ERP sends car for initial assessment |
| `OWNED_POST_REFURBISHMENT` | Owned | After workshop | ERP status update → "Polish Done" |
| `OWNED_RETURNED` | Owned | Customer return | Returned-order workflow |
| `OWNED_PDI` | Owned | Pre-delivery | Double-check inspection completed |
| `OWNED_PRE_PURCHASE` | Owned | Pre-purchase | _(reserved)_ |
| `DEALER_PRE_PURCHASE` | Dealer | Pre-purchase | Inspection start (dealer source = dealer) |
| `DEALER_POST_REFURBISHMENT` | Dealer | After workshop | _(reserved)_ |
| `DEALER_RETURNED` | Dealer | Customer return | Returned-order workflow |
| `DEALER_PDI` | Dealer | Pre-delivery | _(reserved)_ |
| `INDIVIDUAL_PRE_PURCHASE` | Individual | Pre-purchase | Inspection start (dealer source = individual) |
| `INDIVIDUAL_POST_REFURBISHMENT` | Individual | After workshop | _(reserved)_ |
| `INDIVIDUAL_RETURNED` | Individual | Customer return | Returned-order workflow |
| `INDIVIDUAL_PDI` | Individual | Pre-delivery | _(reserved)_ |

---

## How Template Types Control Assignment

### Inspector-Level Filtering
- Each inspector user is assigned specific template types in their profile
- The `InspectionUsersTemplateTypes` junction table links users → template types
- Only inspection tasks matching the user's assigned types appear in their Syarah Ops queue

### System-Level Assignment
- When a business event creates an inspection, the system determines the template type based on `DealerSourceType` and workflow stage
- The template type determines which template checklist is loaded for the inspector
- The template type also controls which inspectors can see the task (based on their profile assignment)

---

## Business Rules

1. **Automated Selection** — The system assigns the template type; inspectors cannot override it
2. **Access Control** — Template types control which inspection tasks an inspector can see
3. **One Type Per Template** — Each template belongs to exactly one template type
4. **Firebase Sync** — Template type definitions sync to mobile for offline access
5. **User-Type Linkage** — Changing an inspector's template type assignments immediately changes their available tasks

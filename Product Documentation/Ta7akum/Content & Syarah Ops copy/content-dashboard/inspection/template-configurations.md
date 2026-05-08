# Template Type Configurations

## What This Page Covers

This page documents all **configuration flags** that exist on a **Template Type**. These flags are set by Content Dashboard admins and directly control the behavior of the inspection experience in the **Syarah Ops** mobile app. They determine what the inspector sees, what the system calculates, and what outputs are generated after inspection completion.

> **Key distinction**: These configs live on the **Template Type** (e.g., `OWNED_POST_REFURBISHMENT`), not on the Template itself. A Template defines *what* inspection points to evaluate; the Template Type defines *how* the inspection behaves.

---

## Template Type-Level Flags

These are all boolean flags on the `TemplateType` model. Every flag is **required** when creating or updating a template type via the Content Dashboard API.

---

### 1. `accept_categorization`

| Attribute | Value |
|-----------|-------|
| **Type** | Boolean (required) |
| **Default** | `false` |
| **Where configured** | Content Dashboard → Template Types → Edit |

**What it does**: When enabled, inspection points within this template type are **grouped by category** in the Syarah Ops mobile app. The inspector sees inspection points organized under meaningful category headers rather than a flat list.

**When `true`**: Inspection points are displayed under their assigned group/category hierarchy. The final inspection output includes category-level aggregation and scores.

**When `false`**: Inspection points are displayed as a flat list without category grouping. No category-level aggregation is applied.

**Business use case**: Typically enabled for comprehensive inspections (e.g., `OWNED_POST_REFURBISHMENT`, `DEALER_PRE_PURCHASE`) where the inspection has enough points that categorization improves the inspector's workflow. Disabled for simpler inspections with fewer points.

---

### 2. `has_recommendation_step`

| Attribute | Value |
|-----------|-------|
| **Type** | Boolean (required) |
| **Default** | `false` |
| **Where configured** | Content Dashboard → Template Types → Edit |

**What it does**: When enabled, the inspector must provide a **final recommendation** after completing all inspection points. This adds a mandatory step at the end of the inspection flow.

**When `true`**: After the inspector fills in all inspection points, an additional "Recommendation" screen appears. The inspector must select one of the configured recommendation options (e.g., Pass, Fail, Pass with Issues) before submitting the inspection.

**When `false`**: The inspection is submitted immediately after completing all inspection points. No recommendation step is shown.

**Related config**: When `has_recommendation_step = true`, the `recommendation_options` field defines what choices are available (see [Recommendation Options](#recommendation-options) below).

**Business use case**: Enabled for inspections where a final verdict is operationally important — e.g., pre-purchase inspections where the recommendation determines whether to proceed with the acquisition.

---

### 3. `has_car_rating`

| Attribute | Value |
|-----------|-------|
| **Type** | Boolean (required) |
| **Default** | `false` |
| **Where configured** | Content Dashboard → Template Types → Edit |

**What it does**: When enabled, the system calculates and displays an **overall car rating score** based on the weighted scores of all inspection points and groups.

**When `true`**: After inspection completion, the system computes a numerical car rating (out of 10) based on the weighted average of all inspection point ratings across all groups. This score is stored with the inspection result and can be displayed on the car listing.

**When `false`**: No overall car rating is calculated. Inspection results contain only point-level and group-level data without a consolidated score.

**Business use case**: Enabled for customer-facing inspections (e.g., `OWNED_POST_REFURBISHMENT`) where the rating score is shown to buyers on the Syarah website/app as a trust signal.

---

### 4. `has_customer_report`

| Attribute | Value |
|-----------|-------|
| **Type** | Boolean (required) |
| **Default** | `false` |
| **Where configured** | Content Dashboard → Template Types → Edit |

**What it does**: When enabled, the system generates a **customer-facing inspection report** from the completed inspection data. This report is accessible via the public API and displayed on the car listing page.

**When `true`**: The `CustomerReportService` includes this inspection when fetching the report for a post. The report renders a structured tree of groups → points → findings with ratings, damage details, severity levels, and media (photos/videos). Only inspections with `has_customer_report = true` on their template type are eligible for customer report generation.

**When `false`**: The inspection data is stored internally but no customer report is generated. The inspection is used for internal operational purposes only.

**Business use case**: Enabled for inspections whose results are displayed to end customers (e.g., `OWNED_POST_REFURBISHMENT`). Disabled for internal-only inspections (e.g., `OWNED_PRE_REFURBISHMENT`) that are used for workshop decision-making but not shown to buyers.

---

### 5. `show_previous_inspection`

| Attribute | Value |
|-----------|-------|
| **Type** | Boolean (required) |
| **Default** | `false` |
| **Where configured** | Content Dashboard → Template Types → Edit |

**What it does**: When enabled, the Syarah Ops mobile app shows the inspector the **results of the previous inspection** for the same car, side by side with the current inspection form.

**When `true`**: The inspector can see findings, ratings, and media from the car's prior inspection while filling in the current one. This is useful for comparing the car's condition before and after a process (e.g., before vs. after refurbishment).

**When `false`**: The inspector fills in the current inspection without visibility into prior results.

**Business use case**: Typically enabled for `POST_REFURBISHMENT` inspections so inspectors can verify that issues flagged during the `PRE_REFURBISHMENT` inspection have been resolved. Also useful for `RETURNED` inspections to compare the car's original condition against its returned state.

---

## Template Type Non-Boolean Configs

---

### 6. `recommendation_options`

| Attribute | Value |
|-----------|-------|
| **Type** | JSON array (nullable) |
| **Where configured** | Content Dashboard → Template Types → Edit (as `recommendation_config`) |

**What it does**: Defines the **available recommendation choices** that appear in the recommendation step. Only relevant when `has_recommendation_step = true`.

**Structure**: A key-value map where each key is a recommendation option identifier and each value contains bilingual labels:

```json
{
  "pass": { "en": "Pass", "ar": "نجح" },
  "fail": { "en": "Fail", "ar": "فشل" },
  "pass_with_issues": { "en": "Pass with Issues", "ar": "نجح مع ملاحظات" }
}
```

**Available option keys**:
- `pass` — The car passed the inspection
- `fail` — The car failed the inspection
- `pass_with_issues` — The car passed but with noted issues

**When set via API**: The Content Dashboard sends a `recommendation_config` array where each item specifies:
- `key` — The option identifier (`pass`, `fail`, `pass_with_issues`)
- `enabled` — Whether this option is shown to the inspector
- `label_en` / `label_ar` — Custom display labels
- `can_have_reasons` — Whether the inspector can attach predefined reasons to this choice
- `reason_ids` — The specific pre-configured reasons available for this option

**When `null`**: No recommendation options are available (used when `has_recommendation_step = false`).

---

### 7. `status`

| Attribute | Value |
|-----------|-------|
| **Type** | Enum: `active` \| `inactive` |
| **Where configured** | Content Dashboard → Template Types → Edit |

**What it does**: Controls whether the template type is available for use in the system.

**When `active`**: The template type can be assigned to new inspections and appears in inspector task queues.

**When `inactive`**: The template type is hidden from the system. No new inspections can be created with this type. Existing inspections are unaffected.

---

## Template-Level Configs

These configs live on the **Template** model (not the Template Type) and affect how the template itself behaves:

---

### 8. `is_appointment`

| Attribute | Value |
|-----------|-------|
| **Type** | Boolean |
| **Default** | `false` |
| **Where configured** | Content Dashboard → Templates → Create/Edit |

**What it does**: Marks the template as requiring an **appointment** for the inspection to take place. This flag is surfaced to the Syarah Ops mobile app.

**When `true`**: The inspection task is treated as appointment-based. The inspector may need to schedule or confirm an appointment with the vehicle owner before the inspection can proceed.

**When `false`**: The inspection is a standard, non-appointment-based task (e.g., for cars already at the workshop).

**Business use case**: Enabled for inspections that occur at the customer's location (e.g., individual seller inspections) where the inspector must travel to the car rather than inspecting it in-house.

---

### 9. `comparable_version_id`

| Attribute | Value |
|-----------|-------|
| **Type** | Integer (nullable) |
| **Where configured** | Content Dashboard → Templates → Create/Edit |

**What it does**: Enables **side-by-side comparison** between two inspections that were performed using different versions of a template. Only inspections with the same `comparable_version_id` can be compared.

**When set (integer)**: Two inspections can be compared if and only if both of their templates share the same `comparable_version_id`. This ensures structural compatibility — the two templates have equivalent groups and points, even if they are technically different template records.

**When `null`**: The template's inspections cannot be compared with any other inspections.

**Business use case**: Used when a template undergoes a revision (e.g., adding/removing points) but the Content team still wants to enable before/after comparison for the same car across the old and new template versions.

---

## How Configs Flow to the Mobile App

```
Content Dashboard (Admin)
    │
    ├──→ Configures Template Type flags
    │       (accept_categorization, has_recommendation_step, etc.)
    │
    ├──→ Configures Template settings
    │       (is_appointment, comparable_version_id)
    │
    └──→ Saves to Inspections Service DB
            │
            ├──→ Firebase Sync ──→ Syarah Ops App (offline-ready)
            │
            └──→ API Response ──→ Syarah Ops App (on-demand)
```

The mobile app reads these flags to dynamically render the inspection UI:
- **Categorization** → Show/hide category headers
- **Recommendation step** → Show/hide final recommendation screen
- **Car rating** → Calculate and display overall score
- **Previous inspection** → Load and show prior inspection data
- **Is appointment** → Tag the task as appointment-based

---

## Relationship Summary

| Config | Lives On | Controls |
|--------|----------|----------|
| `accept_categorization` | Template Type | Mobile app UI grouping |
| `has_recommendation_step` | Template Type | Final recommendation screen in mobile app |
| `recommendation_options` | Template Type | Choices available in recommendation step |
| `has_car_rating` | Template Type | Overall car score calculation |
| `has_customer_report` | Template Type | Customer-facing report generation |
| `show_previous_inspection` | Template Type | Prior inspection data shown to inspector |
| `status` | Template Type | Whether the type is available for new inspections |
| `is_appointment` | Template | Appointment-based task flag |
| `comparable_version_id` | Template | Cross-version inspection comparison |

---

## Related Pages

- [Templates](./templates.md) — Template structure and assignment workflow
- [Template Types](./inspection-template-types.md) — Full list of template types and their business triggers
- [Inspection Groups](./groups.md) — How inspection points are organized
- [Inspection Points](./points.md) — Individual inspection checklist items

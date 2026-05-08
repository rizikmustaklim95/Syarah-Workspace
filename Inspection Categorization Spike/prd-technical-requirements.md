# PRD — Inspection Category & Estimated Maintenance Cost (Technical Requirements)

> **Pairs with**: [`prd-business-requirements.md`](./prd-business-requirements.md)
> **Author**: Rizik Mustaklim
> **Date**: May 8, 2026
> **Owners**: CP Team (Syarah Ops + inspections-service), ERP 1 Squad (ERPNext)

---

## 1. Architecture overview

```
┌──────────────────┐    ┌─────────────────────────┐    ┌────────────────────────┐
│   Syarah Ops     │    │   inspections-service   │    │       ERPNext          │
│   (KMP mobile)   │───▶│      (Laravel API)      │◀──▶│   (syarahconnector)    │
│                  │    │                         │    │                        │
│ PreSubmission    │    │ inspections             │    │ Cars Inspection        │
│ Form adds:       │    │   + category_id         │    │   .category_id  ◀─────┐│
│ - grade picker   │    │   + estimated_cost      │    │   .estimated_costs ◀─┐││
│ - cost field     │    │ template_types          │    │   .available_      ◀┐│││
│                  │    │   + has_reco_category   │    │      categories     ││││
│ Submit:          │    │   + has_est_maint_cost  │    │                     ││││
│ - blocks save    │    │ recommendation_         │    │ Car Inspection Type ││││
│   until valid    │    │   categories (NEW)      │    │   (already config-  ││││
└──────────────────┘    └─────────────────────────┘    │   capable)          ││││
                                  ▲                    └─────────────────────┘│││
                                  │   ┌─────────────────────────────────────┐ │││
                                  └──▶│ Ta7akum dashboard (Yii / syarah/    │ │││
                                      │ dashboard) → Template Configurations│─┘││
                                      │  + 2 new toggles                    │  ││
                                      └─────────────────────────────────────┘  ││
                                                                               ││
                                  Bidirectional sync via syarah_id ────────────┘│
                                  (existing — see ERP squad doc) ───────────────┘
```

**Three repos touched, one repo gets only configuration & data sync:**

| Repo | Type | Owner | Change scope |
| :--- | :--- | :--- | :--- |
| `inspections-service` | Laravel | CP Team | Schema, API, validation, recommendation categories master |
| `syarahops` | KMP mobile | CP Team | Pre-submission UI for inspector flow, request DTOs |
| `syarah` (the `dashboard` app) | Yii (Ta7akum) | LO Team | Template Configurations form: 2 new checkboxes |
| `syarahconnector` | Frappe / ERPNext | ERP 1 Squad | Sync handler mapping (covered in [`erp-squad-changes.md`](./erp-squad-changes.md)) |

---

## 2. Data model changes — `inspections-service`

### 2.1 `template_types` table

Two new boolean columns. Both default `false` so existing template types are unaffected.

```php
// database/migrations/2026_05_xx_add_recommendation_category_columns_to_template_types_table.php
Schema::table('template_types', function (Blueprint $table) {
    $table->boolean('has_recommendation_category')->default(false)->after('recommendation_options');
    $table->boolean('has_estimated_maintenance_cost')->default(false)->after('has_recommendation_category');
});
```

### 2.2 New `recommendation_categories` table

The 0–5 grade master, mirrors ERPNext's `Inspection Recommendation Category` + the per-grade visual config from ERPNext's `Available Categories` child table. Single global list at launch — no per-template-type override (matches the user's "template-level toggle" decision).

```php
// database/migrations/2026_05_xx_create_recommendation_categories_table.php
Schema::create('recommendation_categories', function (Blueprint $table) {
    $table->id();
    $table->string('key')->unique();                        // "EXCELLENT", "GOOD", ... mirrors ERP "id"
    $table->json('name');                                   // {"en": "...", "ar": "..."}
    $table->tinyInteger('grade')->index();                  // 0..5
    $table->string('color', 9);                             // "#1f9b56"
    $table->string('icon', 64)->nullable();                 // emoji or asset key
    $table->boolean('is_active')->default(true);
    $table->boolean('hides_cost')->default(false);          // true for grade=0 ("Did Not Inspect")
    $table->timestamps();
});
```

Seed 6 rows from ERP. Until ERP DB access is granted to engineering, seed values come from a one-shot manual export by ERP Squad — see [`erp-squad-changes.md`](./erp-squad-changes.md) §3.

### 2.3 `inspections` table

Two new nullable columns. Nullable because old rows do not have them and many template types never will.

```php
// database/migrations/2026_05_xx_add_category_and_estimated_cost_to_inspections_table.php
Schema::table('inspections', function (Blueprint $table) {
    $table->unsignedBigInteger('recommendation_category_id')->nullable()->after('naaa_score');
    $table->decimal('estimated_maintenance_cost', 12, 2)->nullable()->after('recommendation_category_id');

    $table->foreign('recommendation_category_id')
        ->references('id')->on('recommendation_categories')
        ->onDelete('restrict');
});
```

**Why decimal(12,2):** SAR amounts up to ~10B with halalat precision; consistent with how ERPNext stores Currency.

### 2.4 Seed update for `INDIVIDUAL_PRE_PURCHASE`

Update `database/seeders/template-data/template_types.json` row id 3:

```json
{
  "id": 3,
  "key": "INDIVIDUAL_PRE_PURCHASE",
  "has_recommendation_step": false,
  "accept_categorization": false,
  "has_recommendation_category": true,
  "has_estimated_maintenance_cost": true,
  ...
}
```

All other rows: leave the two new flags off.

---

## 3. API changes — `inspections-service`

### 3.1 Template Type list endpoint

Already returns `has_recommendation_step`, `accept_categorization`, `recommendation_options`. Extend the resource to add:

```json
{
  "key": "INDIVIDUAL_PRE_PURCHASE",
  "has_recommendation_category": true,
  "has_estimated_maintenance_cost": true,
  "recommendation_categories": [
    { "key": "EXCELLENT",     "grade": 5, "name": {"en": "Excellent",     "ar": "ممتاز"},     "color": "#1f9b56", "icon": "⭐",  "hides_cost": false },
    { "key": "VERY_GOOD",     "grade": 4, "name": {"en": "Very Good",     "ar": "جيد جداً"},  "color": "#5fb37a", "icon": "✓✓", "hides_cost": false },
    { "key": "GOOD",          "grade": 3, "name": {"en": "Good",          "ar": "جيد"},       "color": "#d99c00", "icon": "✓",  "hides_cost": false },
    { "key": "FAIR",          "grade": 2, "name": {"en": "Fair",          "ar": "مقبول"},     "color": "#e07a3a", "icon": "○",  "hides_cost": false },
    { "key": "POOR",          "grade": 1, "name": {"en": "Poor",          "ar": "ضعيف"},      "color": "#d83a52", "icon": "△",  "hides_cost": false },
    { "key": "DID_NOT_INSPECT","grade": 0, "name": {"en": "Did Not Inspect","ar": "لم يُفحص"},"color": "#6b7385", "icon": "—",  "hides_cost": true  }
  ]
}
```

The `recommendation_categories` array only appears when `has_recommendation_category=true` for that template type. Mobile clients ≥ this app version use the array; older clients ignore unknown fields safely (KMP `kotlinx.serialization` is configured `ignoreUnknownKeys=true` already).

### 3.2 Submit / Update Inspection endpoints

**Existing payload (`InspectionReportRequest` / `InspectionUpdateRequest`):**
```kotlin
{
  recommendationResult: String?,
  recommendationNote: String?,
  recommendationReasons: List<Long>,
  ...
}
```

**Add:**
```kotlin
{
  ...
  recommendationCategoryKey: String?,         // e.g. "GOOD"
  estimatedMaintenanceCost: BigDecimal?       // nullable for backwards compat & for grade=0
}
```

JSON serialization on the wire:
- `recommendation_category_key`: snake-case
- `estimated_maintenance_cost`: snake-case, decimal as JSON number with up to 2 decimals

### 3.3 Server-side validation

In the `SubmitInspection` and `UpdateInspection` form-request validators, when the inspection's `template_type.has_recommendation_category=true`:

```php
'recommendation_category_key' => ['required', Rule::exists('recommendation_categories', 'key')],
'estimated_maintenance_cost'  => [
    Rule::requiredIf(fn () => /* category is not hides_cost AND template has_estimated_maintenance_cost */ ),
    'nullable', 'numeric', 'min:0', 'max:99999999.99',
],
```

Resolve category, persist `recommendation_category_id` (FK) plus the cost. If the resolved category has `hides_cost=true`, force `estimated_maintenance_cost = null` server-side regardless of what the client sent.

### 3.4 Response contract

The inspection detail endpoint adds:
```json
{
  "recommendation_category": {
    "key": "GOOD",
    "grade": 3,
    "name": {"en": "Good", "ar": "جيد"},
    "color": "#d99c00"
  },
  "estimated_maintenance_cost": 4500.00
}
```

---

## 4. Mobile changes — `syarahops`

### 4.1 New domain model

`core/domain/src/commonMain/kotlin/app/syarah/ops/domain/models/recommendation/`

```kotlin
data class RecommendationCategory(
    val key: String,
    val grade: Int,
    val nameEn: String,
    val nameAr: String,
    val color: String,
    val icon: String?,
    val hidesCost: Boolean,
)
```

### 4.2 ViewModel state additions

`composeApp/.../inspectionflow/inspector/InspectionFlowViewModel.kt` — extend `UiState`:

```kotlin
data class UiState(
    ...
    val hasRecommendationCategory: Boolean = false,           // from template_types
    val hasEstimatedMaintenanceCost: Boolean = false,         // from template_types
    val availableRecommendationCategories: ImmutableList<RecommendationCategory> = persistentListOf(),
    val selectedRecommendationCategoryKey: String? = null,
    val estimatedMaintenanceCostInput: String = "",           // raw text from input
    val isCategoryError: Boolean = false,
    val isCostError: Boolean = false,
)
```

New `Intent`s:
- `SelectRecommendationCategory(val key: String)`
- `UpdateEstimatedMaintenanceCost(val raw: String)`

### 4.3 New UI section in `PreSubmissionFormScreen.kt`

Insert two new `item { }` blocks **above** the existing `recommendation_form_section` and `car_categorization_form_section` blocks:

1. `recommendation_category_form_section` — visible when `uiState.hasRecommendationCategory` is true. Visual: same pattern as `inspectionflow/erp/endinspection/EndInspectionScreen.kt`'s `AvailableCategoryText` (color + icon + name + grade chip). Each grade renders as a card; tapping selects.

2. `estimated_maintenance_cost_section` — visible when `uiState.hasEstimatedMaintenanceCost` is true AND the selected category has `hidesCost=false`. Single `AppOutlinedTextField` with `KeyboardType.Number`, label "Estimated Maintenance Cost", placeholder "0.00", suffix "SAR (incl. VAT)".

### 4.4 Submit-button gate

Update `isSubmitButtonEnabled` in `PreSubmissionFormScreen.kt`:

```kotlin
val isCategoryStepValid = !uiState.hasRecommendationCategory
    || uiState.selectedRecommendationCategoryKey != null

val isCostStepValid = !uiState.hasEstimatedMaintenanceCost
    || selectedCategoryHidesCost
    || uiState.estimatedMaintenanceCostInput.toBigDecimalOrNull()?.let { it >= BigDecimal.ZERO } == true

val isSubmitEnabled = ...AND isCategoryStepValid AND isCostStepValid
```

### 4.5 DTO updates

`core/data/src/commonMain/kotlin/app/syarah/ops/data/network/model/request/SubmitInspectionRequestDto.kt` (or whichever DTO `postSubmitInspectionReport` uses today):

```kotlin
@Serializable
data class SubmitInspectionRequestDto(
    ...
    @SerialName("recommendation_category_key") val recommendationCategoryKey: String? = null,
    @SerialName("estimated_maintenance_cost")  val estimatedMaintenanceCost: Double? = null,
)
```

`core/data/.../mapper/InspectionReportRequestMapper.kt`: pass through the new domain fields.

### 4.6 Offline queue

The optimistic offline queue stores requests as JSON via `InspectionReportRequest.toString()`. Add the two new fields to the `properties.add(...)` block — same pattern as `recommendationResult`.

### 4.7 Templates / strings

Add resource keys to `composeApp/src/commonMain/composeResources/values/strings.xml` (and ar):
- `trns_key_select_vehicle_grade` / "Select Vehicle Grade" / "اختر تقييم السيارة"
- `trns_key_estimated_maintenance_cost` / "Estimated Maintenance Cost" / "تكلفة الصيانة المقدرة"
- `trns_key_estimated_maintenance_cost_hint` / "Cost to bring this vehicle to "Excellent" condition (SAR, incl. VAT)" / Arabic equivalent
- `trns_key_grade_required_error` / "Select a vehicle grade" / "يرجى اختيار تقييم السيارة"
- `trns_key_cost_required_error` / "Enter the estimated maintenance cost" / "يرجى إدخال تكلفة الصيانة المقدرة"

---

## 5. Ta7akum dashboard changes — `syarah/dashboard`

The Template Configurations edit form (Yii) gets two new checkboxes:

| Field name | Label EN | Label AR | Default |
| :--- | :--- | :--- | :--- |
| `has_recommendation_category` | Has Recommendation Category | لديه فئة توصية | unchecked |
| `has_estimated_maintenance_cost` | Has Estimated Maintenance Cost | لديه تكلفة صيانة مقدرة | unchecked |

These wire to a Ta7akum endpoint that calls inspections-service `PUT /content-dashboard/template-types/{key}`. The corresponding form-request validator on inspections-service must accept the two new booleans (extend `UpdateTemplateTypeRequest` and the matching test in `tests/Feature/ContentDashboard/TemplateTypes/UpdateTemplateTypeTest.php`).

For Individual-Pre-Purchase only, also seed an `Inspection Recommendation Categories` admin list page in Ta7akum (read-only at launch — values come from inspections-service via the new master).

---

## 6. ERPNext sync — handled by ERP Squad

Detail in [`erp-squad-changes.md`](./erp-squad-changes.md). High-level:

| inspections-service | ERPNext |
| :--- | :--- |
| `inspections.recommendation_category_id` (FK → `recommendation_categories.key`) | `Cars Inspection.category_id` (Link → `Inspection Recommendation Category`) — same key string |
| `inspections.estimated_maintenance_cost` | `Cars Inspection.estimated_costs` |
| `template_types.has_recommendation_category=true` ⇒ require ERPNext `Car Inspection Type.requires_recommendation=1` | One-time config in ERP per type |
| `template_types.has_estimated_maintenance_cost=true` ⇒ require ERPNext `Car Inspection Type.requires_cost_estimation=1` | One-time config in ERP per type |

Sync direction: **inspections-service → ERPNext** is the source of truth at submission time. ERP-side edits to these two fields after submission should not loop back (the auction flow today is one-way from ERP → inspections-service via the auction flow; here it is the opposite, originating in mobile).

---

## 7. Validation matrix

| `template_types` flags | Mobile shows category? | Mobile shows cost? | Cost required? |
| :--- | :---: | :---: | :---: |
| both off | No | No | n/a |
| `has_recommendation_category=true`, cost off | Yes | No | n/a |
| both on, selected grade `hides_cost=false` | Yes | Yes | Yes |
| both on, selected grade `hides_cost=true` | Yes | No | n/a |
| `has_estimated_maintenance_cost=true` only (invalid combo) | n/a | n/a | **Reject in admin save**: cost requires category |

Add an inspections-service form-request rule on `UpdateTemplateTypeRequest`: `has_estimated_maintenance_cost` cannot be true unless `has_recommendation_category` is also true.

---

## 8. Test plan (functional)

1. **Backend unit tests** (`inspections-service`)
   - `RecommendationCategoryFactory` + `RecommendationCategoriesSeeder` produce 6 rows with grade 0..5.
   - `UpdateTemplateTypeRequest` accepts the two new booleans; rejects cost without category.
   - `SubmitInspectionAction` validates category + cost when flags are on.
   - `SubmitInspectionAction` ignores submitted cost when selected category has `hides_cost=true`.

2. **Mobile UI tests** (`syarahops`)
   - `PreSubmissionFormScreenTest` — sections render only when flags are on.
   - Submit disabled until grade selected.
   - Selecting `DID_NOT_INSPECT` hides cost field and re-enables submit.
   - Cost field rejects negative numbers and non-numeric strings.

3. **Integration / E2E**
   - Bugfender scenario: inspector starts INDIVIDUAL_PRE_PURCHASE, completes inspection, fills new fields, submits, verify ERP `Cars Inspection` row has matching values within 60s.
   - Offline-then-online: airplane mode → submit → reconnect → verify both new fields land in ERP.

4. **Regression**
   - All other template types must show **no** new UI and submit **without** the new fields.

---

## 9. Effort & sequencing (rough)

| Workstream | Eng days |
| :--- | :--- |
| inspections-service: schema + seed + API + tests | 4 |
| syarahops: state + UI + DTO + offline queue + tests | 6 |
| syarah/dashboard (Ta7akum admin): form fields + wiring | 2 |
| ERP squad: sync mapping + Car Inspection Type config | 2 |
| QA: integration + E2E + regression | 4 |
| Design QA + ar/en copy + grade label & color confirmation | 1 |
| **Total (sequential)** | **~19 eng-days** |

Parallelizable across teams → ~2 calendar weeks end-to-end if started together.

## 10. Risks

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| Grade labels / colors drift between ERP and inspections-service master | Inspector sees a different label than Pricing | Source of truth = ERP. Manual export at launch + a follow-up admin sync screen post-v1 |
| Inspector enters cost in 1000s instead of SAR (hallal/ones confusion) | Bad pricing input | Field hint + analytics event for outliers; consider bounded input post-v1 |
| Sync fails silently | Pricing sees stale inspection | Existing retry job covers it; add Datadog alert for inspection submitted > 5 min without ERP `category_id` populated |
| Template type config misconfigured (cost on, category off) | Validation race | Reject at admin save (§7) and on API |
| Ops needs to ship for Dealer-Pre-Purchase right after | Scope creep | Already supported — flip the two toggles in Ta7akum, no code change |

## 11. Glossary

- **Vehicle Grade** — the 0–5 categorization synced from ERP `Inspection Recommendation Category`.
- **Estimated Maintenance Cost** — inspector's estimate, in SAR including VAT, of what it would cost to bring the car to "Excellent" condition.
- **`Inspection Recommendation Category`** — Frappe DocType in `syarahconnector` storing the canonical en/ar labels per grade key.
- **`Available Categories`** — child table on `Cars Inspection` and `Car Inspection Type` storing grade + color + icon for each available category. We replicate the visual fields into `recommendation_categories` in inspections-service.
- **`Cars Inspection`** — top-level Frappe DocType for an inspection record in ERPNext.
- **Pricing Evaluator** — ERPNext role that owns the offer-to-customer flow.
- **Pre-submission form** — the screen shown after the inspector taps "Submit" but before the request is dispatched.

---

*Continued in [`erp-squad-changes.md`](./erp-squad-changes.md) for the ERP-side change list.*

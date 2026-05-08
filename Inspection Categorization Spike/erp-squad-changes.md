# ERP Squad — Change Request: Individual Pre-Purchase Category & Maintenance Cost

> **From**: Rizik Mustaklim (Product) — CP Team feature
> **To**: ERP 1 Squad
> **Date**: May 8, 2026
> **Pairs with**: [`prd-business-requirements.md`](./prd-business-requirements.md), [`prd-technical-requirements.md`](./prd-technical-requirements.md)

---

## 1. TL;DR

CP Team is adding **Vehicle Grade (0–5)** and **Estimated Maintenance Cost** to the **Individual-Pre-Purchase** inspection flow in Syarah Ops + inspections-service. The fields you already maintain on the **auction** flow (`Cars Inspection.category_id`, `Cars Inspection.estimated_costs`) are the destination — we want to populate the **same** columns from this new origin.

**Net ask from ERP 1 Squad** is small but non-trivial:

1. Configure the existing `Car Inspection Type` doctype for the inspection types we use in Individual-Pre-Purchase appointments (most notably the "Auction Inspection" / Individual equivalent).
2. Confirm or add the canonical 6 rows in `Inspection Recommendation Category` and the matching 6 rows in `Available Categories` for Individual-Pre-Purchase.
3. Update the inspection sync handler in `syarahconnector` so `Cars Inspection.category_id` and `Cars Inspection.estimated_costs` populate from the inspections-service payload (today the auction flow goes ERP → service; we need service → ERP for this flow).
4. Decide whether the new `estimated_costs` should feed `Purchase Opportunity.added_costs` for Individual cars (default proposal: **no**, see §5).
5. Provide a one-time export of the canonical category list so we can seed inspections-service.

No new doctypes are needed. The data model on your side is already in place.

---

## 2. Context — what already exists on your side

You shipped this for auctions in May 2025. The doctypes that matter to us:

| DocType | Field | Purpose |
| :--- | :--- | :--- |
| `Cars Inspection` | `inspection_type` (Link → Car Inspection Type) | Routes which categorization rules apply |
| `Cars Inspection` | `requires_recommendation`, `requires_cost_estimation` | Copied from Car Inspection Type at insert |
| `Cars Inspection` | `category_id` (Link → Inspection Recommendation Category) | The 0–5 grade |
| `Cars Inspection` | `category` (Data, fetched from `category_id.recommendation_en`) | Cached label |
| `Cars Inspection` | `estimated_costs` (Currency) | The maintenance cost |
| `Cars Inspection` | `available_categories` (child Table, options = "Available Categories") | Per-inspection allowed grades |
| `Car Inspection Type` | `requires_recommendation`, `requires_cost_estimation`, `available_categories` | Type-level config |
| `Available Categories` | `category_id`, `grade`, `reason_required`, `color`, `icon`, `requires_cost_estimation`, `default_cost` | Visual + behavioural per grade |
| `Inspection Recommendation Category` | `id`, `recommendation_en`, `recommendation_ar` | Master list of label IDs |

Verified by reading `syarahconnector/syarahconnector/syarahconnector/doctype/cars_inspection/cars_inspection.json` + `cars_inspection.py`.

---

## 3. Asks

### 3.1 Confirm and (if needed) populate `Inspection Recommendation Category`

We need the **6 canonical rows** that map to grades 0–5 used today on the auction flow. Please confirm via a screenshot or export from production (or list the rows here):

```
Expected rows (6 total) — please confirm the actual id, recommendation_en, recommendation_ar:
  grade 5 → id?  recommendation_en="Excellent"        recommendation_ar="ممتاز"
  grade 4 → id?  recommendation_en="Very Good"        recommendation_ar="جيد جداً"
  grade 3 → id?  recommendation_en="Good"             recommendation_ar="جيد"
  grade 2 → id?  recommendation_en="Fair"             recommendation_ar="مقبول"
  grade 1 → id?  recommendation_en="Poor"             recommendation_ar="ضعيف"
  grade 0 → id?  recommendation_en="Did Not Inspect"  recommendation_ar="لم يُفحص"
```

If production currently has fewer or more than 6 rows, tell us — that changes the grade scale on mobile.

### 3.2 Configure `Car Inspection Type` for the Individual-Pre-Purchase appointment type(s)

Today `Cars Inspection.inspection_type` already routes to "Auction Inspection" with the right config. For the equivalent type used in Individual-Pre-Purchase appointments, confirm or create the row with:

| Field | Value |
| :--- | :--- |
| `inspection_type` (autoname) | The exact name your team uses today, e.g. `Individual Pre Purchase` (please specify the canonical string we should use in `Cars Inspection.inspection_type`) |
| `requires_recommendation` | **1 (true)** |
| `requires_cost_estimation` | **1 (true)** |
| `available_categories` | Six rows, each pointing at the corresponding `Inspection Recommendation Category`, with `grade=0..5`, the same `color`/`icon` you use on the auction type, `reason_required` per your existing convention, `requires_cost_estimation=1` for grades 1–5 and `0` for grade 0, `default_cost=null` (we want inspector to enter explicitly) |

We are happy to do the data entry ourselves once you confirm the canonical strings and we have access — but ideally this is a 5-min config change you do directly.

### 3.3 Update the inspection sync handler

The existing two-way sync between `inspections_service.inspections` and `syarah_db.inspection_car` (and onward to `Cars Inspection`) already covers most fields via `syarah_id`. We need it to also map:

| inspections-service column | ERP Cars Inspection field |
| :--- | :--- |
| `inspections.recommendation_category_id` (FK to local `recommendation_categories.key`) | `Cars Inspection.category_id` (Link to `Inspection Recommendation Category`) — **identical key string on both sides** |
| `inspections.estimated_maintenance_cost` (decimal 12,2) | `Cars Inspection.estimated_costs` (Currency) |

**Direction**: For Individual-Pre-Purchase inspections, the values **originate in mobile** and flow **service → ERP**. This is the **opposite** direction of the auction flow (where these values originate in ERP and flow ERP → service). Please ensure your sync handler does not stomp on values arriving from the service when an Individual-Pre-Purchase inspection lands.

A safe heuristic: if `inspection_type == "Individual Pre Purchase"` (or whatever canonical string is settled in §3.2), treat the service as the writer for `category_id` and `estimated_costs`.

We can coordinate the exact integration point — the existing `Cars Inspection` save handler or a dedicated webhook/queue consumer.

### 3.4 Decision needed: feed `Purchase Opportunity.added_costs`?

`cars_inspection.py` → `change_purchase_opportunity_info` currently does:

> When `Cars Inspection.reference_name == "Purchase Opportunity"` and the workflow state is "In Inspection" or "Price Estimation", `Purchase Opportunity.added_costs = float(estimated_costs) + sum(fleet_settings.added_costs)`.

This logic was written for the **auction / fleet** flow. For Individual-Pre-Purchase, the inspector's estimated maintenance cost would similarly be a candidate input to the purchase price the Pricing Evaluator offers the seller.

**Default proposal for v1: do NOT trigger this for Individual-Pre-Purchase.** Reasons:

1. The Pricing Evaluator on the Individual flow already has their own Estimated Price Logs workflow (per `vehicle-lifecycle.md` Type 5/6). They may not want this number auto-flowing into a different field.
2. We would be coupling an inspector input directly to a customer-facing offer without a Pricing Evaluator review step.
3. We can flip it on later with a config toggle once Pricing signs off.

**Action for ERP Squad**: confirm v1 behaviour is "do not auto-flow into added_costs for Individual-Pre-Purchase." If you agree, gate `change_purchase_opportunity_info` behind something like:

```python
if self.inspection_type in get_types_eligible_for_purchase_opportunity_added_costs():
    # existing logic
```

…and seed that allow-list with only the auction/fleet types, not Individual-Pre-Purchase.

### 3.5 (Optional) Surface for Pricing Evaluator

The Pricing Evaluator already opens the Cars Inspection record. They will see `category_id` (label) and `estimated_costs` populated automatically — no UI work needed on your side. Worth confirming the report/list views for Individual cars include both columns; if not, please add them so Pricing can scan inspections at a glance.

---

## 4. Non-asks (we are not changing these)

| Thing | Status |
| :--- | :--- |
| `Inspection Recommendation Category` doctype schema | No change |
| `Car Inspection Type` doctype schema | No change |
| `Available Categories` child doctype schema | No change |
| `Cars Inspection` doctype schema | No change |
| Auction inspection flow behaviour | No change |
| Mazad integration | No change |
| Existing `change_purchase_opportunity_info` logic for fleet/auction | No change |

---

## 5. Risks & gotchas

| Risk | Notes |
| :--- | :--- |
| **Sync direction collision** | If your handler and ours both try to write the same field, one will lose. Recommend gating by `inspection_type` per §3.3. |
| **Frappe key drift** | If `Inspection Recommendation Category.id` (the autoname / primary key) ever changes for an existing row, our seeded `recommendation_categories.key` will silently desync. Please flag if a rename is ever planned. |
| **Currency rounding** | `Cars Inspection.estimated_costs` is `Currency` (2 decimals). Our column is `decimal(12,2)`. Aligned, but please confirm no precision loss in your sync mapper (avoid `int(...)` casts). |
| **Grade 0 ("Did Not Inspect") cost** | We hide the cost field on mobile for grade 0 and persist `null`. Please ensure the ERP side accepts a null `estimated_costs` for grade 0 without erroring (it should, since the field is not required at the doctype level). |
| **VAT** | Cost is **including VAT**. If any downstream calculation strips or re-applies VAT, please flag — we should agree on a single convention end-to-end. |

---

## 6. Suggested sequence

1. **(ERP, day 0)**: Confirm or export the 6 `Inspection Recommendation Category` rows. Reply on this doc or in #cp-erp-sync.
2. **(ERP, day 0)**: Confirm canonical string for `Car Inspection Type` used for Individual-Pre-Purchase, and ensure the row has `requires_recommendation=1` + `requires_cost_estimation=1` + 6 `available_categories`.
3. **(CP Team, days 1–4)**: Build inspections-service schema + seed using the values from step 1.
4. **(CP Team, days 5–10)**: Mobile + Ta7akum changes.
5. **(ERP, days 8–10)**: Update sync handler per §3.3 + answer §3.4 decision. Coordinate timing with our QA cycle.
6. **(All, days 11–14)**: Integration testing — submit an Individual-Pre-Purchase inspection from a UAT build, verify `Cars Inspection.category_id` and `Cars Inspection.estimated_costs` both populate within 60 seconds.
7. **(All, day 15+)**: Phased rollout per the business PRD §10.

---

## 7. Open questions back to ERP Squad

1. What is the **exact `inspection_type` string** used today on `Cars Inspection.inspection_type` for Individual-Pre-Purchase appointments?
2. Are there **multiple** `Car Inspection Type` rows that an Individual-Pre-Purchase inspection could land on (e.g. one per warehouse, one per region)? If so, do we configure `requires_recommendation` / `requires_cost_estimation` on all of them?
3. The `Cars Inspection` doctype has a `recommendation` Select field (`Recommended` / `Recommended with issues` / `Not Recommended` / `Did Not Inspect`) that is currently `hidden=1`. Do you want us to also populate this from the chosen grade (e.g. grade 5/4 → "Recommended", 3 → "Recommended with issues", 2/1 → "Not Recommended", 0 → "Did Not Inspect")? Or leave it null since it's hidden?
4. For §3.4 — are you OK with the default of "do not auto-flow into Purchase Opportunity.added_costs for Individual-Pre-Purchase"?
5. Do you have an existing webhook or message queue we should publish to on submission, or should we make a synchronous call to `frappe.client.set_value` via the existing connector?

---

## 8. Contact & owners

| Role | Owner |
| :--- | :--- |
| Product DRI | Rizik Mustaklim |
| CP Team Lead | TBD |
| ERP 1 Squad Lead | TBD (please add) |
| Pricing Lead (for §3.4 decision) | TBD |
| Sync engineer | TBD |

Reply on this doc, in #cp-erp-sync, or schedule a 30-min sync — whichever you prefer.

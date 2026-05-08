# Inspection Categorization Spike — Index

Add **Vehicle Grade (0–5)** and **Estimated Maintenance Cost** to the Individual-Pre-Purchase inspection flow in Syarah Ops, surfacing into ERPNext via the existing Cars Inspection fields.

| Artifact | Purpose |
| :--- | :--- |
| [`prototype.html`](./prototype.html) | Visual mock of the affected screens — Ta7akum admin (Template Configurations) + Syarah Ops mobile (Pre-submission form, before / after) |
| [`prd-business-requirements.md`](./prd-business-requirements.md) | Problem, segments, value props, success metrics, business rules, rollout |
| [`prd-technical-requirements.md`](./prd-technical-requirements.md) | Schema, API, mobile state, validation matrix, test plan, effort estimate |
| [`erp-squad-changes.md`](./erp-squad-changes.md) | What ERP 1 Squad needs to do — config, sync mapping, decisions |

## At a glance

- **Approach**: Option B from the spike — configuration-driven, two new template-level toggles on `template_types`: `has_recommendation_category` and `has_estimated_maintenance_cost`. For launch only `INDIVIDUAL_PRE_PURCHASE` has both on. Other template types are unaffected.
- **Both fields are mandatory**, except cost is hidden when grade = 0 ("Did Not Inspect").
- **Cost is in SAR including VAT.**
- **No backfill** — applies going forward.
- **Source of truth for the grade list** = ERPNext `Inspection Recommendation Category`. We replicate (not own) the master in inspections-service.

## Open decisions (need answers before we can lock the PRDs)

1. Canonical 6 grade labels (en/ar) and their `id` strings — ERP Squad export needed (see ERP doc §3.1).
2. Should `estimated_maintenance_cost` auto-flow into `Purchase Opportunity.added_costs` for Individual-Pre-Purchase? — Pricing sign-off needed (ERP doc §3.4). Default proposal: **no**.
3. Should the existing hidden `Cars Inspection.recommendation` field be auto-populated from the selected grade? — ERP Squad input (ERP doc §7 Q3).
4. Final Arabic copy for grade labels and field labels.

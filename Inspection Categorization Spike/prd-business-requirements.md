# PRD — Inspection Category & Estimated Maintenance Cost (Business Requirements)

> **Feature**: Add Vehicle Grade (0–5) and Estimated Maintenance Cost to the Individual-Pre-Purchase inspection flow
> **Author**: Rizik Mustaklim
> **Date**: May 8, 2026
> **Status**: Draft for review
> **Related docs**: [`prd-technical-requirements.md`](./prd-technical-requirements.md), [`erp-squad-changes.md`](./erp-squad-changes.md), [`prototype.html`](./prototype.html)

---

## 1. Problem

When a customer asks Syarah to buy their car (the "Sell My Car" flow), a field inspector visits the seller and inspects the vehicle. Today, the inspector submits a recommendation through the Syarah Ops mobile app — but the submission is missing two pieces of information that the Pricing Evaluator needs to make a confident purchase offer:

1. **A standardized vehicle grade** describing overall condition.
2. **An estimated maintenance cost** to bring the vehicle to "Excellent" condition.

The Pricing Evaluator either calls the inspector to ask for these numbers verbally, infers them from the damage list (slow and inconsistent), or proceeds without them and accepts pricing risk. We already capture both fields on the **auction** inspection flow inside ERPNext — the data model is mature, the UX is proven, and our internal teams already speak the language of "grade" and "estimated cost." We just have not extended that capability to the Individual Pre-Purchase appointment flow used in Syarah Ops.

This PRD closes that gap.

## 2. Why now

- **Pricing accuracy is a top OKR for the Used Cars team.** Inspector-supplied cost and grade are direct inputs to the offer the Pricing Evaluator sends the seller. Better inputs → fewer renegotiations, fewer customer drop-offs after offer, less margin erosion on cars Syarah does buy.
- **Auction flow already has it.** The same Pricing Evaluator role uses grade + cost on auction cars and is asking why the Individual flow does not behave the same way. Parity removes friction in their daily workflow.
- **Configuration cost is low.** Almost everything we need exists somewhere in our stack (ERPNext for the categorization model, the Syarah Ops auction screen for UI, `template_types` in inspections-service for the toggle plumbing). This is a wiring job, not a green-field build.

## 3. Objectives & success metrics

### Objectives

1. Capture a **mandatory** vehicle grade and a **mandatory** estimated maintenance cost on every Individual Pre-Purchase inspection submitted from Syarah Ops.
2. Surface those values to the Pricing Evaluator inside ERPNext using the same fields that already exist on auction inspections.
3. Make the feature configuration-driven, so other template types (Dealer-Pre-Purchase being the most likely next candidate) can adopt it without code changes.

### Success metrics

| Metric | Target | Measurement window |
| :--- | :--- | :--- |
| % of Individual-Pre-Purchase inspections submitted with grade + cost | 100% | Once feature ships |
| Median time from inspection-submitted to Pricing Evaluator offer-sent | Reduce by ≥ 15% vs. baseline | First 60 days post-launch |
| % of customer offers accepted on first attempt | Increase by ≥ 5pp vs. baseline | First 90 days post-launch |
| Mobile crash-free rate on the new pre-submission screen | ≥ 99.8% | Continuous |

Baselines for offer time and acceptance to be pulled from ERPNext + Estimated Price Logs in the two weeks before launch.

## 4. Customer segments

| Segment | Role | What they get |
| :--- | :--- | :--- |
| **Field Inspector** | Performs the on-site inspection of the seller's car | A single, structured form on submission asking for grade + cost — replaces ad-hoc phone calls |
| **Pricing Evaluator** | Sends the purchase offer to the seller | Two new fields on the ERPNext inspection record they already open today; faster decision |
| **Operations / Content Manager** | Owns Ta7akum settings | A new pair of toggles on Template Configurations; can extend feature to other types |
| **Engineering — CP Team** | Owns Syarah Ops + inspections-service | Reuses existing UI patterns from the auction flow; clean schema additions |
| **Engineering — ERP Squad** | Owns ERPNext data model + sync | Mapping update only; the destination fields (`category_id`, `estimated_costs`) already exist |

Out of scope for this version: customers (the seller does not see the grade or cost), the public car listing on syarah.com, the Mazad auction platform.

## 5. Value propositions

- **Inspectors** get faster submissions and fewer follow-up phone calls from Pricing.
- **Pricing Evaluators** get every input they need on the inspection record itself, in the same shape as the auction flow they already use, so cognitive switching cost drops.
- **Operations** gets configuration control through Ta7akum without filing engineering tickets to extend the feature.
- **The business** gets sharper purchase pricing on individual-seller cars — a category where every percentage point of margin matters because volumes are smaller than fleet/auction.

## 6. Solution summary (non-technical)

1. **Two new toggles** appear on Ta7akum → Template Configurations, beside the five that exist today: **"Has Recommendation Category"** and **"Has Estimated Maintenance Cost"**. Both are off by default for every existing template type, and on for Individual-Pre-Purchase from launch.
2. **When an inspector finishes an Individual-Pre-Purchase inspection and taps Submit**, two new sections appear on the pre-submission screen of the Syarah Ops app:
   - A **Vehicle Grade picker** showing the six grades 0–5 (matching ERPNext's `Inspection Recommendation Category` master list — Arabic + English label, color, icon).
   - An **Estimated Maintenance Cost** numeric field (SAR, including VAT).
3. Both fields are **required** to submit. Submit stays disabled until both are filled. The single exception: selecting **Grade 0 — "Did Not Inspect"** bypasses the cost field entirely, mirroring the existing "Did Not Inspect" behavior.
4. **The submission is sent to inspections-service** (which now stores both values), and **synced back to ERPNext** to populate the existing `category_id` and `estimated_costs` fields on the Cars Inspection record. The Pricing Evaluator opens that record exactly as they do today — but the values are pre-filled.

## 7. Business rules

| # | Rule |
| :--- | :--- |
| BR-1 | The grade list and label content **must match** what is configured in production ERPNext `Inspection Recommendation Category`. We do not maintain a parallel taxonomy. |
| BR-2 | Both grade and cost are **mandatory** on Individual Pre-Purchase. No "skip" or "submit anyway" override on mobile. |
| BR-3 | Cost is **in SAR including VAT**. The field label must say so. |
| BR-4 | Selecting Grade 0 ("Did Not Inspect") **must** hide the cost field and **must not** require a cost value. |
| BR-5 | The feature applies **only to Individual-Pre-Purchase** at launch. No backfill of historical inspections — feature applies to inspections submitted after release. |
| BR-6 | Configuration changes in Ta7akum **must take effect on the next inspection started in Syarah Ops** (no app restart required). This matches today's behaviour for the existing five toggles. |
| BR-7 | The cost value the inspector enters **may** be used downstream by the Pricing Evaluator to pre-fill the Purchase Opportunity's `added_costs`. The Pricing team owns whether to flip that link on; it is **off** at launch (see ERP doc). |
| BR-8 | If the inspector is offline at submission, the grade + cost are queued with the rest of the report and uploaded when connectivity returns. Today's offline behaviour is preserved. |

## 8. Edge cases & error handling

| Case | Behaviour |
| :--- | :--- |
| Inspector tries to submit without selecting a grade | Submit button stays disabled; inline error "Select a vehicle grade." |
| Inspector tries to submit without entering a cost (and grade ≠ 0) | Submit button stays disabled; inline error "Enter the estimated maintenance cost." |
| Inspector enters a non-numeric or negative cost | Field shows red border; inline error "Enter a valid amount in SAR." |
| Inspector enters an unrealistic cost (e.g. > 1,000,000 SAR) | Allow it but log analytics event for ops review. We do not invent a cap. |
| Template type has `has_recommendation_category=false` | Sections do not render. Pre-submission screen is unchanged. |
| Ta7akum admin disables the toggle mid-day | Inspections **already started** keep their behaviour; new ones loaded after the toggle save use the new behaviour. |
| ERP sync fails after submission | Inspection still persists in inspections-service; sync retries via existing background job. The inspector is not blocked. |

## 9. Out of scope for v1

- Letting inspectors enter a **price recommendation** to the seller (Type 5 / 6 flow described in `vehicle-lifecycle.md`). That is a separate, larger workstream.
- Per-category default cost or per-category cost-required override (ERPNext supports this on the Available Categories child table; the user has explicitly chosen a single template-level toggle for v1).
- Showing the grade or cost on the customer-facing inspection report.
- Backfilling grade or cost on past inspections.
- Letting Pricing edit the cost back into the inspection record. Pricing edits the offer, not the cost estimate.
- Mazad / auction integration changes — that flow already has the feature.

## 10. Rollout plan

| Phase | Audience | Gate |
| :--- | :--- | :--- |
| **0. Internal preview** | 2–3 inspectors on a UAT build | Ops sign-off on copy, grade labels, color match against ERP |
| **1. Limited release** | 10 inspectors in 1 city for 1 week | < 2 sev-2 issues, no sev-1 |
| **2. Full rollout** | All Individual-Pre-Purchase inspectors | Limited release exit metrics green |
| **3. Adoption review** | All stakeholders | 30 days after Phase 2 — review success metrics, decide if Dealer-Pre-Purchase is next |

Feature flag: server-side toggle on `template_types.has_recommendation_category` + `has_estimated_maintenance_cost` for INDIVIDUAL_PRE_PURCHASE — flip via Ta7akum, no app release needed to back out.

## 11. Decisions confirmed (from spike)

| Decision | Answer |
| :--- | :--- |
| Grade scale | **Match ERPNext's `Inspection Recommendation Category`** (the canonical labels live there) |
| Does cost feed Purchase Opportunity `added_costs`? | **No, not at launch** (see ERP doc for how to revisit) |
| Currency convention | **SAR including VAT** |
| Mandatory or optional? | **Mandatory**, except cost is hidden when grade = 0 |
| Backfill historical inspections? | **No** — apply going forward only |
| Toggle granularity | **Template-level**, single boolean for category + single boolean for cost (mirroring "Has Recommendation Step") |

## 12. Open questions

1. **Should Pricing Evaluator be able to override the grade or cost** if the inspector clearly got it wrong? Default proposal: no, follow the same read-only-from-inspection-side model that the auction flow uses today, and let Pricing add a note instead.
2. **How do we handle Did-Not-Inspect with an existing recommendation note?** Today's flow has a separate "Did Not Inspect Reason" link on Cars Inspection. We should keep using that and have grade=0 just route the inspector to that existing reason picker.
3. **Translations for grade labels** — Arabic copy is owned by the content team. The mock uses placeholders. Lock the canonical Arabic before ship.
4. **Analytics events** — we should log grade selection, cost entry, and submission with both. Datadog dashboards owner: TBD.

## 13. Stakeholders & reviewers

| Role | Name | Responsibility |
| :--- | :--- | :--- |
| Product (DRI) | Rizik Mustaklim | PRD, decisions, prioritization |
| Engineering — CP Team Lead | TBD | Syarah Ops + inspections-service estimate & build |
| Engineering — ERP 1 Squad Lead | TBD | ERP sync mapping + Cars Inspection config |
| Pricing Lead | TBD | Sign-off on cost feeding Purchase Opportunity (BR-7) |
| Operations Lead | TBD | Sign-off on inspector workflow + grade labels |
| Design | TBD | Final UI for grade picker + cost field |
| QA | TBD | Test plan for offline, validation, sync |

---

*Continued in [`prd-technical-requirements.md`](./prd-technical-requirements.md) for schema, API, and engineering detail.*

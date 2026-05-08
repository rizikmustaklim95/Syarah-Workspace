# Sell Your Car 2.0: Implementation Plan

> **Replaces**: Previous "Trade-In Phase 1: Implementation Plan"  
> **Scope**: Merged initiative — Funnel Fix (1A) + Trade-In Integration (1B)

---

## Phase 1A: Funnel Fix (Sprint 1-2)

### Proposed Changes

#### Component 1: Web Wizard Consolidation (syarah_react)

##### [MODIFY] `src/pages/sell-my-car/screens/` — New consolidated screens

**CarDetailsScreen** (NEW) — Replaces CarBrandScreen, CarModelScreen, CarTrimScreen, CarYearScreen

- Single-page form with 4 cascading dropdown selectors: Make → Model → Trim → Year
- Reuses the existing cascading logic from `SellCarDataContext` (`selectMake`, `selectModel`, etc.)
- Layout: vertical stack on mobile, 2x2 grid on desktop
- The `FinalCTASection` on the landing page already implements a similar multi-field selector — this validates the pattern
- Progress bar shows Step 1 of 7 (not 1 of 9)

**CarConditionScreen** (NEW) — Replaces CarOdometerScreen, CarOwnerShipScreen

- Single-page form with odometer range selector + ownership details
- Both are simple selection fields that fit naturally on one page
- Progress bar shows Step 2 of 7

##### [MODIFY] `src/pages/sell-my-car/constants/screens.ts`

Update `SELL_CAR_SCREENS` enum:
- Remove: `CAR_MAKE`, `CAR_MODEL`, `CAR_EXTENSION`, `CAR_YEAR` (replaced by `CAR_DETAILS`)
- Remove: `CAR_ODOMETER`, `CAR_OWNERSHIP` (replaced by `CAR_CONDITION`)
- Add: `CAR_DETAILS`, `CAR_CONDITION`
- Update `SCREEN_METADATA_CONFIG` with new step numbers (totalSteps: 7 pre-lead, 10 total)

##### [MODIFY] `src/pages/sell-my-car/SellMyCarRoot.tsx`

Update the `SellCarFlowContent` Switch/Case to use new screen constants. Old cases removed, new cases added.

##### [MODIFY] `src/common/Contexts/SellCarDataContext.tsx`

No logic changes needed — the data context already supports `selectMake()`, `selectModel()`, etc. independently of which screen calls them. The new `CarDetailsScreen` calls the same actions.

---

#### Component 2: KMP Wizard Consolidation (syarah-kmp)

Mirror the web changes in the native wizard:

##### [MODIFY] `features/sellyourcar/presentation/` — Consolidated screens

- `CarDetailsScreen.kt` — Single Composable with 4 cascading selectors
- `CarConditionScreen.kt` — Odometer + Ownership combined
- Update `SellYourCarViewModel` step progression (6 steps → 5 steps pre-trade-in)

---

### Phase 1A Jira Tickets

---

#### Ticket 1: Consolidate car selection into a single wizard step

> **TITLE**: Combine car make, model, trim, and year selection into one step

**Description**
> As a customer selling my car, I want to enter my car's make, model, trim, and year on a single page, so that the process feels faster and I don't lose momentum clicking through 4 separate screens.

**JTBD Outcome Linkage**

| Outcome | Description | Step |
|---|---|---|
| SC-1 | Minimize the time it takes to submit my car for sale | Step 1 — Identification |
| SC-2 | Minimize the number of steps I need to complete | Step 1 — Identification |

**Current vs Proposed**

| Aspect | Current | Proposed |
|---|---|---|
| Car identification | 4 separate full-page screens (Make → Model → Trim → Year), each with its own progress bar step | 1 single page with 4 cascading dropdown selectors, shown as Step 1 of 7 |
| Progress bar | Steps 1-4 of 9 | Step 1 of 7 |
| Navigation | 4 page transitions with URL updates (`?step=car-make`, `?step=car-model`, etc.) | 1 page with `?step=car-details` |

**Already Done Work**
- `FinalCTASection` on the landing page already has a multi-field selector (make + trim + year) in a single component — validates the cascading-on-one-page pattern
- `SellCarDataContext` manages all selection state independently of screens — no data layer changes needed
- `useBrandsData` hook provides make/model/trim data — fully reusable

**User Acceptance Criteria**
- [ ] I see make, model, trim, and year fields on a single step labeled "Step 1"
- [ ] Selecting a make populates the model dropdown. Selecting a model populates the trim dropdown. Selecting a year is independent.
- [ ] Changing make clears model and trim selections
- [ ] All 4 fields are required before I can proceed
- [ ] The progress bar shows "Step 1 of 7"
- [ ] Browser back from Step 2 returns to this combined step
- [ ] Works on both desktop and mobile responsive layouts
- [ ] Works in Arabic and English

**Edge Cases**
- [ ] Customer changes make after selecting model + trim → model and trim reset, but year stays
- [ ] A make_id from the landing page URL pre-populates the make field and auto-focuses model
- [ ] Customer on slow connection → model/trim loading states display correctly within the same page

**UX/UI**
- **Mobile**: Vertical stack — Make → Model → Year → Trim (each full-width dropdown)
- **Desktop**: 2×2 grid layout
- **Loading**: Each dependent field shows a subtle spinner when its parent changes
- **Validation**: "Continue" button disabled until all 4 fields filled

**Product Outcome**
> Reduces early-funnel friction by eliminating 3 unnecessary page transitions, expected to lift Step 1→2 conversion.

**Analytics**

| Event | Change | Details |
|---|---|---|
| `sell_car_details_submit` | Modified | Now fires once with all 4 fields instead of implicit per-step tracking |

**Cross-Platform Impact**
- Web (syarah_react): New `CarDetailsScreen` component
- KMP (syarah-kmp): New `CarDetailsScreen` Composable

**Rollout**
- **%**: 50/50 A/B test initially, then 100%
- **Feature flag**: `FF_SELL_CAR_V3_CONSOLIDATED`

**Out of Scope**
- No changes to the selector data source (makes, models, trims APIs)
- No changes to post-contact-info flow

---

#### Ticket 2: Combine odometer and ownership into a single wizard step

> **TITLE**: Merge odometer range and car ownership into one step

**Description**
> As a customer selling my car, I want to provide my car's mileage and ownership details on a single page, so that I can move through the form faster.

**JTBD Outcome Linkage**

| Outcome | Description | Step |
|---|---|---|
| SC-1 | Minimize the time it takes to submit my car for sale | Step 2 — Condition |

**Current vs Proposed**

| Aspect | Current | Proposed |
|---|---|---|
| Car condition entry | 2 separate screens (Odometer → Ownership) | 1 page with both fields, shown as Step 2 of 7 |
| Progress bar | Steps 5-6 of 9 | Step 2 of 7 |

**Already Done Work**
- Both screens are simple selection fields (odometer ranges, ownership radio buttons) — no complex interaction patterns to merge

**User Acceptance Criteria**
- [ ] Odometer range selector and ownership fields appear on one page
- [ ] Both fields required before I can proceed
- [ ] Progress bar shows "Step 2 of 7"
- [ ] Layout is clean and not cramped on mobile

**Edge Cases**
- [ ] Browser back from Step 3 returns to this combined step with previous selections retained

**Product Outcome**
> Further reduces funnel steps, keeping the user's momentum from the consolidated car details step.

**Rollout**
- **%**: Ships together with Ticket 1
- **Feature flag**: `FF_SELL_CAR_V3_CONSOLIDATED` (same flag)

**Out of Scope**
- No changes to odometer range values or ownership options

---

#### Ticket 3: Update wizard step numbering and progress indicators

> **TITLE**: Update sell wizard step numbers, progress bar, and URL sync for consolidated flow

**Description**
> As a customer, I want the progress bar and step indicators to accurately reflect the reduced number of steps, so that I feel confident the process is short.

**JTBD Outcome Linkage**

| Outcome | Description | Step |
|---|---|---|
| SC-2 | Minimize the number of steps I need to complete | All steps — Perception |

**Current vs Proposed**

| Aspect | Current | Proposed |
|---|---|---|
| Pre-lead steps | 7 steps (Steps 1-7) | 4 steps (Car Details → Condition → Contact → Price) |
| Total steps shown | "Step X of 9" (pre-lead), "Step X of 12" (post-lead) | "Step X of 7" (pre-lead), "Step X of 10" (post-lead) |
| URL step params | `?step=car-make`, `car-model`, `car-extension`, `car-year`, `car-odometer`, `car-ownership` | `?step=car-details`, `car-condition` |

**User Acceptance Criteria**
- [ ] Progress bar shows correct total steps throughout the wizard
- [ ] URL syncs with new step names
- [ ] Browser back/forward navigation works correctly with new step names
- [ ] API step mapping (`API_STEP_TO_SCREEN`) updated for resume flow

**Rollout**
- **%**: Ships together with Tickets 1 & 2
- **Feature flag**: `FF_SELL_CAR_V3_CONSOLIDATED`

**Out of Scope**
- No visual redesign of the progress bar component itself

---

## Phase 1B: Trade-In Integration (Sprint 3-4)

### Proposed Changes

#### Component 1: Trade-In Intent Screen (Web + KMP)

New wizard step after `EstimatedPriceScreen`. See Section 6.3 of the analysis doc for full UI wireframe.

#### Component 2: Landing Page Dual-Intent Messaging

CMS content updates to `SellTradeLanding.tsx` — the hero section adapts based on `intent` URL parameter. Uses the existing CMS-driven architecture (`getComponentByType`).

#### Component 3: Car Detail Page Trade-In CTA

New component placed on car detail pages (`/autos/:seo_url`) — "Have a car to trade in?" banner linking to `/sell-trade?intent=trade-in&target_car_id={car_id}`.

#### Component 4: `/trade-in` Route Alias

Add `/trade-in` to the existing route path array in `routes.ts`.

#### Component 5: ERPNext Fields

4 new fields on `Requests List` + API extension.

---

### Phase 1B Jira Tickets

---

#### Ticket 4: Add trade-in buying intent capture to the sell wizard

> **TITLE**: Add trade-in intent and preferences step to the Sell Your Car flow

**Description**
> As a customer selling my car, I want to indicate that I'm also interested in buying a new car from Syarah, so that Syarah can proactively reach out with matching cars and a trade-in deal.

**JTBD Outcome Linkage**

| Outcome | Description | Step |
|---|---|---|
| TI-1 | Minimize the number of separate transactions I must manage | Execution — Swap |
| TI-2 | Minimize confusion about out-of-pocket cost difference | Assessment — Value |

**Current vs Proposed**

| Aspect | Current | Proposed |
|---|---|---|
| Trade-in intent capture | None — no mechanism to identify sell+buy customers | Yes/No toggle after Estimated Price + 3 preference fields |
| Wizard steps | No trade-in step | New Step 5: "Planning to buy from Syarah?" |
| Target car context | None | If `target_car_id` in URL → show target car preview with estimated out-of-pocket |

**Already Done Work**
- Estimated Price screen provides the anchor value
- Car makes grid component reusable for preferred make selection
- `SellCarDataContext` extensible for trade-in state

**User Acceptance Criteria**
- [ ] After seeing my estimated price, I see a new screen asking about buying intent
- [ ] If I select "Yes", 3 preference fields appear: condition (new/used/both), budget range, preferred make
- [ ] If I select "No", I proceed directly to inspection scheduling
- [ ] If I entered from a car detail page ("Trade-in for this car"), the step shows the target car's image, name, and price with an estimated out-of-pocket calculation
- [ ] The "Yes" preferences are optional — I can proceed with "Yes" selected and no preferences filled
- [ ] This step displays correctly in Arabic and English
- [ ] Works on web and KMP native app

**Edge Cases**
- [ ] Customer goes back from this step then rejects the estimated price → trade-in data cleared
- [ ] Customer selects "Yes" but fills no preferences → still tagged as trade-in intent in ERPNext
- [ ] `target_car_id` references a car that's been sold/removed → show generic trade-in screen without car preview

**UX/UI**
- **Default**: "No" pre-selected, preferences hidden
- **"Yes" tapped**: Smooth expand animation reveals preference fields
- **With target car**: Car card at top with thumbnail, name, price, and estimated delta

**Product Outcome**
> Identifies trade-in demand from existing sell flow traffic, enabling purchasing team to cross-sell and increasing per-customer revenue.

**Analytics**

| Event | When | Parameters | GTM | Adjust |
|---|---|---|:---:|:---:|
| `trade_in_intent_shown` | Step displayed | `platform`, `estimated_price`, `has_target_car` | ✅ | ❌ |
| `trade_in_intent_selected` | "Yes" tapped | `platform`, `estimated_price`, `has_target_car` | ✅ | ✅ |
| `trade_in_intent_skipped` | "No" tapped | `platform`, `estimated_price` | ✅ | ❌ |
| `trade_in_preferences_submitted` | Preferences submitted | `condition`, `budget_range`, `preferred_make`, `target_car_id` | ✅ | ✅ |

**Modified events**:

| Event | Change | Details |
|---|---|---|
| `sell_car_contact_submitted` | Add parameter | `trade_in_intent: true/false` |

**Cross-Platform Impact**
- Web (syarah_react): New wizard step component
- KMP (syarah-kmp): New Composable screen

**Rollout**
- **%**: 100% (behind feature flag)
- **Feature flag**: `FF_TRADE_IN_INTENT`

**Out of Scope**
- No car browsing inside the wizard
- No automated car matching
- No real-time financial calculation engine

---

#### Ticket 5: Add "Trade-in for this car" CTA on car detail pages

> **TITLE**: Add trade-in entry point on car detail pages

**Description**
> As a customer browsing a specific car, I want to see an option to trade in my current car, so that I can understand how much I'd need to pay on top of my trade-in value.

**JTBD Outcome Linkage**

| Outcome | Description | Step |
|---|---|---|
| TI-3 | Minimize effort to find a replacement car that fits my budget | Browse — Discovery |
| TI-2 | Minimize confusion about out-of-pocket cost difference | Assessment — Value |

**Current vs Proposed**

| Aspect | Current | Proposed |
|---|---|---|
| Trade-in on car detail page | None — no CTA or mention of trade-in | New banner/card: "Have a car to trade in? Get an estimated value and see what you'd pay for this car." |
| Link behavior | N/A | → `/sell-trade?intent=trade-in&target_car_id={car_id}` |

**User Acceptance Criteria**
- [ ] On every car detail page, I see a trade-in CTA below the price section
- [ ] Tapping it takes me to the sell/trade landing page with the target car context
- [ ] The landing page shows the specific car's image, name, and price in the hero section
- [ ] The CTA is visible on both desktop and mobile layouts
- [ ] Displays in both Arabic and English

**Edge Cases**
- [ ] Car is "Coming Soon" or reserved → CTA still shows (trade-in process takes time, car may become available)
- [ ] Car is "Sold" → CTA hidden (no point linking to a sold car)

**UX/UI**
- Styled as a subtle card/banner, not a primary CTA (the main page CTA is still "Buy this car")
- Icon: two-car swap illustration
- Position: below price section, above specifications

**Product Outcome**
> Creates a new inbound funnel from car browsing to sell/trade-in — connects the two journeys that are currently siloed.

**Analytics**

| Event | When | Parameters | GTM | Adjust |
|---|---|---|:---:|:---:|
| `trade_in_cdp_cta_click` | CTA clicked on car detail page | `car_id`, `car_price`, `car_make`, `car_model` | ✅ | ✅ |

**Cross-Platform Impact**
- Web only for Phase 1B — KMP car detail page CTA can follow in later sprint

**Rollout**
- **%**: 100%
- **Feature flag**: `FF_TRADE_IN_INTENT` (same flag)

**Out of Scope**
- No trade-in price calculation on the car detail page itself
- No KMP native CTA in first release

---

#### Ticket 6: Store trade-in data in ERPNext and create operational dashboard filter

> **TITLE**: Store and display trade-in intent data on Requests List in ERPNext

**Description**
> As a purchasing agent, I need to see which sell requests have trade-in intent and what car they're interested in, so that I can prioritize outreach and recommend matching inventory.

**JTBD Outcome Linkage**

| Outcome | Description | Step |
|---|---|---|
| TI-1 | Minimize the number of separate transactions I must manage | Execution — Swap |

**Current vs Proposed**

| Aspect | Current | Proposed |
|---|---|---|
| Requests List fields | Car + seller data only | + `trade_in_intent`, `trade_in_preferences`, `trade_in_target_car_id`, `trade_in_status` |
| Dashboard filtering | No trade-in visibility | Filterable by "Trade-In Intent = Yes" |
| Status tracking | N/A | Pending → Contacted → Converted / Declined |

**User Acceptance Criteria**
- [ ] Trade-in intent and preferences are visible on the Requests List record
- [ ] I can filter all requests by "Trade-In Intent = Yes"
- [ ] If a `target_car_id` exists, I can see which car the customer is interested in
- [ ] I can update the `trade_in_status` dropdown as I contact the customer
- [ ] Existing sell requests without trade-in data are unaffected

**Edge Cases**
- [ ] Customer submits form without reaching trade-in step → `trade_in_intent` defaults to null
- [ ] API receives trade-in data but save fails → should not block main request creation

**Product Outcome**
> Purchasing team gains visibility into trade-in pipeline, enabling proactive cross-sell outreach.

**Rollout**
- **%**: 100%
- **Feature flag**: N/A

**Out of Scope**
- No automated car matching or recommendation engine
- No automated WhatsApp templates

---

#### Ticket 7: Update landing page and create /trade-in URL for dual-intent messaging

> **TITLE**: Update sell/trade landing page for dual-intent and create /trade-in marketing URL

**Description**
> As a customer visiting the Sell Your Car page, I want to know that Syarah also offers trade-in, so I understand I can sell my car and buy a new one through the same service. As a marketer, I need a dedicated `/trade-in` URL for campaigns.

**JTBD Outcome Linkage**

| Outcome | Description | Step |
|---|---|---|
| TI-3 | Minimize effort to find a replacement car | Discovery — Awareness |

**Current vs Proposed**

| Aspect | Current | Proposed |
|---|---|---|
| Hero headline | "We buy your car. No ads. No waiting." | Default: "Your car has value. Sell it or trade it in." / Trade-in variant: "Upgrade your ride. Trade in your current car." |
| Hero CTA | Single "Sell it now" button | Default: Two CTAs (Sell / Trade-In) / Trade-in: "Start Trade-In" |
| Trade-in URL | Does not exist | `/trade-in` → same page with `?intent=trade-in` |
| How It Works | "Sell your car in 4 steps" only | Adapts: Step 4 says "Get paid" (sell) or "Drive your new car" (trade-in) |
| FAQ | Sell-only questions | + 2-3 trade-in FAQs |
| With target car | N/A | Hero shows target car name, image, price |

**User Acceptance Criteria**
- [ ] `/sell-trade` shows dual-intent landing page with both Sell and Trade-In messaging
- [ ] `/trade-in` resolves to the same page with trade-in-first copy
- [ ] `/sell-trade?intent=trade-in&target_car_id=123` shows the specific car in the hero
- [ ] Both work in Arabic and English
- [ ] FAQ section includes trade-in questions
- [ ] SEO: `/trade-in` has proper title, description, and canonical URL

**Edge Cases**
- [ ] `target_car_id` references invalid or removed car → fallback to generic trade-in hero
- [ ] Customer bookmarks `/trade-in` and returns later → still works

**Product Outcome**
> Increases trade-in awareness among existing sell-flow visitors and gives marketing a dedicated URL for trade-in campaigns.

**Analytics**

| Event | When | Parameters | GTM | Adjust |
|---|---|---|:---:|:---:|
| `trade_in_landing_view` | `/trade-in` page loaded | `referrer`, `has_target_car` | ✅ | ❌ |

**Modified events**:

| Event | Change | Details |
|---|---|---|
| `sell_car_form_landing` | Add parameter | `entry_point: "sell-trade" / "trade-in" / "cdp-trade-in"` |
| `enhanced_sell_trade_landing_view` | Add parameter | `intent_variant: "sell" / "trade-in"`, `has_target_car` |

**Cross-Platform Impact**
- Web only (KMP landing page can be updated via remote config separately)

**Rollout**
- **%**: 100%
- **Feature flag**: N/A (CMS content + route addition)

**Out of Scope**
- No separate landing page component — CMS content changes only
- No dedicated app deep link for `/trade-in`

---

## Verification Plan

### Phase 1A
1. **A/B test**: Feature flag `FF_SELL_CAR_V3_CONSOLIDATED` at 50/50 split
2. **Primary metric**: Wizard completion rate (start → lead submission)
3. **Secondary metric**: Time-to-complete, step drop-off rates
4. **Guard rails**: If completion rate drops >2%, auto-disable flag and investigate
5. **Duration**: 2 weeks minimum for statistical significance

### Phase 1B
1. **Functional QA**: Walk full sell + trade-in flow on web (desktop + mobile) and KMP
2. **ERPNext verification**: Submit test request with trade-in intent → visible in filtered dashboard
3. **URL verification**: `/trade-in`, `/en/trade-in`, `/ar/trade-in` all resolve correctly
4. **Analytics verification**: All 6 new events fire in Mixpanel staging
5. **Car Detail Page**: Trade-in CTA renders on standard, reserved, and coming-soon cars; hidden on sold

---

## Timeline

| Sprint | Deliverables | Phase |
|---|---|---|
| **Sprint 1** | Tickets 1-3: CarDetailsScreen + CarConditionScreen + Step numbering | 1A |
| **Sprint 2** | KMP mirror of Sprint 1 + A/B test launch + monitoring | 1A |
| **Sprint 3** | Tickets 4-5: TradeInIntentScreen + Car Detail Page CTA | 1B |
| **Sprint 4** | Tickets 6-7: ERPNext fields + Landing page + `/trade-in` route + Analytics + QA | 1B |
| **Sprint 5** | KMP trade-in step + Full release + monitoring | 1B |

# Sell Your Car 2.0: Funnel Fix + Trade-In (Merged Initiative)

> **Replaces**: The original "Trade-In Wizard of Oz MVP" proposal and the separate "Trade-In Intent Capture" plan.  
> **This is the single source of truth** for the combined initiative.

---

## 1. Why One Initiative, Not Two

You have two related problems:

| Problem | Symptom |
|---|---|
| **Sell funnel conversion is poor** | Customers drop off during the 9-step wizard — too many individual screens for what's essentially 6 questions |
| **Trade-in demand is invisible** | Customers who sell their car AND then buy from Syarah are doing both journeys separately with no connection |

These problems share the same surface: **the Sell Your Car experience** (landing page + wizard + post-submission). Fixing them separately means touching the same code twice, confusing users with changing UX twice, and launching two separate feature flags. 

**The merged initiative**: Rebuild the sell experience once, fixing conversion friction AND adding trade-in intent capture in the same release.

---

## 2. The Current State (What We're Working With)

### 2.1 Current Landing Page (`/sell-trade`)

Based on the live site (captured April 2026):

````carousel
![Hero Section — "We buy your car. No ads. No waiting." with Sell it now CTA](/Users/mac/.gemini/antigravity/brain/79c61449-b262-4f07-9ed1-d222152310d0/hero_section_1775689940146.png)
<!-- slide -->
![Car make selector + "Sell your car in 4 simple steps" section](/Users/mac/.gemini/antigravity/brain/79c61449-b262-4f07-9ed1-d222152310d0/how_it_works_section_1775689952755.png)
<!-- slide -->
![Syarah vs Traditional comparison table + FAQ section](/Users/mac/.gemini/antigravity/brain/79c61449-b262-4f07-9ed1-d222152310d0/faq_comparison_section_1775689995929.png)
````

**Landing page layout** (CMS-driven via Strapi):
1. Hero — "We buy your car. No ads. No waiting." + "Sell it now" CTA  
2. Car Makes grid — Quick-select brand to jump into wizard  
3. "How It Works" — 4-step visual overview  
4. Social proof — "800+ cars purchased", "4.8 rating"  
5. Comparison table — Syarah vs Traditional Selling  
6. FAQ accordion  
7. Final CTA — Brand selector + "Start your application"

> [!WARNING]
> **The current page is entirely sell-focused.** There is zero mention of trade-in, upgrading, or buying. A customer who wants to trade-in sees no signal that Syarah offers this.

### 2.2 Current Wizard Flow (`/site/sell-my-car`)

The web wizard has **12+ individual screen components** for what amounts to 6 data inputs + 1 lead submission:

```
Current Flow (12+ screens):
━━━━━━━━━━━━━━━━━━━━━━━━━

Step 1:  CarBrandScreen        → Select make
Step 2:  CarModelScreen        → Select model
Step 3:  CarTrimScreen         → Select trim
Step 4:  CarYearScreen         → Select year
Step 5:  CarOdometerScreen     → Enter mileage
Step 6:  CarOwnerShipScreen    → First owner? Financed?
Step 7:  ContactInfoScreen     → Name, phone, city (AUTH GATE 🔒)
Step 8:  EstimatedPriceScreen  → See valuation
────── POST-LEAD (request_id assigned) ──────
Step 9:  CarLocationPickedScreen  → Inspection location
Step 10: CarBookingDateTime       → Inspection date/time
Step 11: CarPaymentScreen         → Inspection fee payment
Step 12: CarBookingSuccessScreen  → Confirmation
```

**Conversion issue**: Steps 1-4 are each a **full-page navigation** for what's essentially a 4-field cascading selector. That's 4 separate page loads, 4 progress bar increments, and 4 opportunities to drop off — for information a user could provide in a single, well-designed form section.

### 2.3 Current Entry Points (All Platforms)

| Entry Point | Location | Current Copy | Link |
|---|---|---|---|
| **NavBar** | Main site navigation | "بيعنا سيارتك" (Sell us your car) | `/sell-trade` |
| **Mobile sidebar** | Hamburger menu | Same | `/sell-trade` |
| **Homepage card** | 4-category grid on homepage | "بيعنا سيارتك — نشتريها بأفضل سعر" (We buy for best price) | `/sell-trade` |
| **KMP Bottom nav** | Tab 4 in mobile app | "Sell/Trade" | Native landing screen |
| **KMP Home banner** | Home screen promotional | Sell your car banner | Native wizard |
| **Deep links** | Push notifications, SMS | Various | `/sell-trade` or `/site/sell-my-car` |

> [!NOTE]
> **No entry point from car detail pages.** A customer browsing a specific car has no way to say "I want this car, and I want to trade in my current one to get it." This is the biggest missed opportunity for trade-in.

---

## 3. The Merged Concept: "Sell Your Car 2.0"

### 3.1 Core Idea

**Sell Your Car becomes the home for both intents.** It's not "Sell Your Car" or "Trade-In" — it's a unified experience that starts the same way and branches based on the customer's intent.

```
"What do you want to do with your car?"

                 ┌──────────────────────────┐
                 │     Sell Your Car 2.0     │
                 │  (Single Landing Page)    │
                 └────────┬─────────────────┘
                          │
               ┌──────────┴──────────┐
               │                      │
        "Sell my car"          "Trade-In / Upgrade"
               │                      │
               │         ┌────────────┘
               │         │
        ┌──────▼─────────▼──────┐
        │  Same Car Details      │
        │  Wizard (Improved)     │
        │  Make→Model→Year→Trim  │
        │  Odometer→Ownership    │
        │  Contact Info          │
        └──────────┬─────────────┘
                   │
            ┌──────▼───────┐
            │ Estimated    │
            │ Price Screen │
            └──────┬───────┘
                   │
        ┌──────────┴──────────┐
        │                      │
   Pure Sell                Trade-In
        │                      │
   Schedule               "Tell us about
   Inspection              your next car"
        │                  (3 quick Qs)
   Complete                     │
                           Schedule
                           Inspection
                                │
                           Complete
                        (+ Purchasing
                         team notified)
```

### 3.2 What Changes (Not Changes)

| Keep | Change |
|---|---|
| ✅ The wizard framework (`ScreenNavigationProvider`, `SellCarDataContext`) | 🔄 Consolidate Steps 1-4 into a single multi-field screen |
| ✅ The landing page structure (hero, steps, social proof, FAQ, CTA) | 🔄 Update landing page copy to address both intents |
| ✅ The entire post-lead flow (location → booking → payment → success) | 🔄 Add one screen after Estimated Price for trade-in preferences |
| ✅ All ERP backend (Requests List, inspection pipeline) | 🔄 Add 3 new fields to Requests List for trade-in |
| ✅ KMP native wizard (add equivalent changes) | 🔄 New entry point on car detail pages ("Trade-in for this car") |
| ✅ All analytics events (keep existing, add new) | 🔄 URL alias `/trade-in` for marketing |

---

## 4. Entry Points (Expanded for Trade-In)

### 4.1 Existing Entry Points (Updated Copy)

| Entry Point | Current | Proposed |
|---|---|---|
| **NavBar** | "بيعنا سيارتك" (Sell us your car) | **"بيع أو استبدل سيارتك"** (Sell or Trade-In your car) |
| **Homepage card** | "بيعنا سيارتك" + "نشتريها بأفضل سعر" | **"بيع أو استبدل"** + **"بيع سيارتك أو استبدلها بسيارة جديدة"** |
| **KMP Bottom nav** | "Sell/Trade" | Keep (already uses "Sell/Trade") |

### 4.2 New Entry Points

| Entry Point | Where | Behavior |
|---|---|---|
| **Car Detail Page — Trade-In CTA** | Below the price section on every car detail page (`/autos/:seo_url`) | New component: "Have a car to trade in? Get an estimated value." → Links to `/sell-trade?intent=trade-in&target_car_id={car_id}` |
| **Car Detail Page — Finance Calculator** | Inside the finance/BNPL section | "Your monthly payment could be lower with a trade-in." → same link |
| **Post-Purchase Success Page** | After a customer completes a purchase | "Have another car? Sell it to us" (pure sell CTA — late but relevant) |
| **`/trade-in` URL** | Marketing-owned alias | Redirects to `/sell-trade?intent=trade-in` — same landing page with trade-in-first copy variant |

> [!TIP]
> **The Car Detail Page CTA is the highest-value new entry point.** A customer who is already looking at a specific car and sees "Trade-in your current car" is at peak buying intent. This is the entry point that connects the two journeys.

### 4.3 Entry Point UX by Intent

| Scenario | URL | Landing Page Variant | Wizard Behavior |
|---|---|---|---|
| Customer clicks "Sell Your Car" in navbar | `/sell-trade` | Standard (sell-focused hero) | Normal wizard flow |
| Customer clicks "Trade-In" on car detail page | `/sell-trade?intent=trade-in&target_car_id=123` | Trade-in hero variant + target car preview | Wizard pre-flags trade-in; after estimated price shows "Your estimated trade-in value for [Target Car Name]" |
| Marketing sends trade-in campaign link | `/trade-in` | Trade-in hero variant | Same as above but no target car |
| Customer on homepage clicks sell card | `/sell-trade` | Standard | Normal wizard flow |

---

## 5. Landing Page Redesign

The landing page stays as a single page (`SellTradeLanding.tsx`) but adapts based on the `intent` parameter.

### 5.1 Hero Section

**Default** (`/sell-trade` — no intent param):

```
┌────────────────────────────────────────────────┐
│                                                │
│  "Your car has value.                          │
│   Sell it or trade it in."                     │
│                                                │
│  "We buy your car directly — or apply its      │
│   value toward your next one."                 │
│                                                │
│  [ Sell my car ]    [ Trade-In & Upgrade ]      │
│                                                │
│                      🚗→🚗 (car swap visual)   │
└────────────────────────────────────────────────┘
```

**Trade-In variant** (`/sell-trade?intent=trade-in` or `/trade-in`):

```
┌────────────────────────────────────────────────┐
│                                                │
│  "Upgrade your ride.                           │
│   Trade in your current car."                  │
│                                                │
│  "We'll value your car and apply it toward     │
│   the car you want."                           │
│                                                │
│  [ Start Trade-In ]                            │
│                                                │
│  🚗 ➜ ✨🚗  (old to new car visual)           │
└────────────────────────────────────────────────┘
```

**Trade-In with target car** (`/sell-trade?intent=trade-in&target_car_id=123`):

```
┌────────────────────────────────────────────────┐
│                                                │
│  "Trade in for the                             │
│   2025 Toyota Camry SE"                        │
│  ┌─────────┐                                   │
│  │ [car img]│ SAR 98,500                       │
│  └─────────┘                                   │
│                                                │
│  "Tell us about your current car and we'll     │
│   calculate your trade-in value."              │
│                                                │
│  [ Start Trade-In ]                            │
└────────────────────────────────────────────────┘
```

### 5.2 "How It Works" Section

Update from "4 steps to sell" to "How Syarah Works":

| Step | Sell | Trade-In |
|---|---|---|
| 1 | Enter your car details | Enter your car details |
| 2 | Get an estimated price | Get an estimated trade-in value |
| 3 | Schedule an inspection | Schedule an inspection |
| 4 | **Get paid** | **Drive your new car** |

The visual cards adapt based on the `intent` context — same component, different CMS copy.

### 5.3 Social Proof & Comparison

Keep the existing comparison table (Syarah vs Traditional) but add a trade-in-specific data point:
- **NEW row**: "Also apply value toward your next car" → ✅ Syarah | ❌ Traditional

### 5.4 FAQ Section

Add 2-3 trade-in specific FAQs:
- "How does trade-in work?" — Explanation of the unified process
- "Can I trade in my car for any car on Syarah?" — Yes, new or used
- "What if my car is worth more/less than the new one?" — We pay/you pay the difference

### 5.5 Final CTA Section

Keep the brand selector + "Start your application" CTA, but add a contextual subtitle based on intent.

---

## 6. Wizard Flow Optimization

**This is where the funnel fix and trade-in merge.**

### 6.1 Current → Proposed Wizard Steps

```diff
  CURRENT (12+ screens)              PROPOSED (8-9 screens)
  ━━━━━━━━━━━━━━━━━━━━              ━━━━━━━━━━━━━━━━━━━━━━

- Step 1: CarBrandScreen
- Step 2: CarModelScreen           + Step 1: CarDetailsScreen
- Step 3: CarTrimScreen               (Make, Model, Year, Trim
- Step 4: CarYearScreen                ALL on a single page
                                       with cascading dropdowns)

  Step 5: CarOdometerScreen        → Step 2: CarConditionScreen
  Step 6: CarOwnerShipScreen          (Odometer + Ownership
                                       combined on one page)

  Step 7: ContactInfoScreen        → Step 3: ContactInfoScreen
          (AUTH GATE 🔒)                     (AUTH GATE 🔒 — same)

  Step 8: EstimatedPriceScreen     → Step 4: EstimatedPriceScreen
                                       (same, with trade-in context)

                                   + Step 5: TradeInIntentScreen (NEW)
                                       "Also looking to buy from Syarah?"
                                       Yes → 3 quick preference fields
                                       No → skip to Step 6

  Step 9:  CarLocationPicked       → Step 6: InspectionLocationScreen
  Step 10: CarBookingDateTime      → Step 7: InspectionDateTimeScreen
  Step 11: CarPaymentScreen        → Step 8: InspectionPaymentScreen
  Step 12: CarBookingSuccess       → Step 9: SuccessScreen
                                       (with trade-in messaging if applicable)
```

### 6.2 Funnel Impact Analysis

| Change | Expected Conversion Impact | Reasoning |
|---|---|---|
| **Merge Steps 1-4 → 1 screen** | 🟢 +15-25% fewer drop-offs in early funnel | 4 full-page navigations compressed to 1 interactive form. Cascading dropdowns already work this way on the landing page's FinalCTASection. |
| **Merge Steps 5-6 → 1 screen** | 🟢 +5-10% fewer drop-offs | Odometer and ownership are simple fields that belong together |
| **Add Trade-In step after Estimated Price** | 🟡 Neutral (0-2% drop) | It's a Yes/No toggle — customers who don't care just tap "No" and continue. The step is after the auth gate and estimated price, so committed users only. |
| **Trade-In entry from Car Detail Page** | 🟢 NEW traffic source | Opens an entirely new inbound funnel that doesn't exist today |

### 6.3 The Trade-In Intent Screen (Step 5 Detail)

**When it appears**: After the customer sees their Estimated Price (Step 4). This is the natural "anchor moment" — they see their car is worth SAR X, and their brain naturally goes to "What can I get with that?"

**UI Layout**:

```
┌──────────────────────────────────────────┐
│  ● ● ● ● ● ○ ○ ○ ○  Step 5 of 9        │
│                                          │
│  🚗 Your car's estimated value:          │
│     SAR 45,000 - 55,000                  │
│                                          │
│  ── ── ── ── ── ── ── ── ── ── ──       │
│                                          │
│  Planning to buy your next car           │
│  from Syarah?                            │
│                                          │
│  ┌─────────────┐  ┌─────────────┐       │
│  │  ✅ Yes      │  │  ⬜ No       │       │
│  └─────────────┘  └─────────────┘       │
│                                          │
│  ↓ (slides down if Yes selected)         │
│                                          │
│  What are you looking for?               │
│                                          │
│  Condition:  ○ New  ○ Used  ○ Both       │
│                                          │
│  Budget:  |━━━━━━━●━━━| SAR 80K - 120K  │
│                                          │
│  Preferred make: [Toyota        ▼]       │
│                                          │
│  [ Continue ]                            │
└──────────────────────────────────────────┘
```

**If customer came from a car detail page** (`target_car_id` present):

```
┌──────────────────────────────────────────┐
│  ● ● ● ● ● ○ ○ ○ ○  Step 5 of 9        │
│                                          │
│  🚗 Your car's estimated value:          │
│     SAR 45,000 - 55,000                  │
│                                          │
│  ── ── ── ── ── ── ── ── ── ── ──       │
│                                          │
│  You're interested in:                   │
│  ┌─────────────────────────────────┐     │
│  │ 🚗 2025 Toyota Camry SE        │     │
│  │    SAR 98,500                   │     │
│  │    ─ Your car value: ~50,000    │     │
│  │    ────────────────────────     │     │
│  │    💰 Est. out of pocket:       │     │
│  │       ~SAR 48,500               │     │
│  └─────────────────────────────────┘     │
│                                          │
│  [ Continue with Trade-In ]              │
└──────────────────────────────────────────┘
```

> [!IMPORTANT]
> The out-of-pocket calculation is an **estimate only** (estimated car value minus target car price). The real number comes after inspection. This is clearly labeled as "estimated."

---

## 7. Backend Changes (ERPNext)

### 7.1 New Fields on `Requests List`

| Field | Type | Purpose |
|---|---|---|
| `trade_in_intent` | Check | Whether customer indicated buy interest |
| `trade_in_preferences` | JSON | `{ condition: "new/used/both", budget_range: "80K-120K", preferred_make: "Toyota" }` |
| `trade_in_target_car_id` | Data | If initiated from car detail page — the car they're eyeing |
| `trade_in_status` | Select | Pending / Contacted / Converted / Declined |

### 7.2 Sell Trade API Extension

Extend the submit endpoint to accept the 4 new fields alongside existing car data. **No new API** — this is an extension of the existing `sell_trade` API module.

### 7.3 Operational Workflow

When `trade_in_intent = true`:
1. Request is tagged in ERPNext → visible in filtered view: "Trade-In Requests"
2. After inspection + price offer, the purchasing agent:
   - Views the customer's preferences
   - If `target_car_id` exists → checks that specific car's availability
   - Reaches out via WhatsApp with the final valuation + 2-3 car recommendations + out-of-pocket math
3. Agent updates `trade_in_status` as the conversation progresses
4. If customer converts → agent creates a standard Syarah Sales Order linking both transactions

> [!NOTE]
> The concierge step is intentional for Phase 1. We are **not** automating the car-matching or the financial calculation on the backend. The purchasing team does this manually. Phase 2 (Connected Journey) automates this with a trade-in banner.

---

## 8. Analytics Plan

### 8.1 New Events

| Event | When | Parameters | GTM | Adjust |
|---|---|---|:---:|:---:|
| `trade_in_intent_shown` | Trade-in intent step displayed | `platform`, `estimated_price`, `has_target_car` | ✅ | ❌ |
| `trade_in_intent_selected` | Customer selects "Yes" | `platform`, `estimated_price`, `has_target_car` | ✅ | ✅ |
| `trade_in_intent_skipped` | Customer selects "No" | `platform`, `estimated_price` | ✅ | ❌ |
| `trade_in_preferences_submitted` | Preferences filled and continued | `condition`, `budget_range`, `preferred_make`, `target_car_id` | ✅ | ✅ |
| `trade_in_landing_view` | `/trade-in` URL loaded | `referrer`, `has_target_car` | ✅ | ❌ |
| `trade_in_cdp_cta_click` | "Trade-in" CTA on car detail page clicked | `car_id`, `car_price`, `car_make`, `car_model` | ✅ | ✅ |

### 8.2 Modified Events

| Event | Change |
|---|---|
| `sell_car_form_landing` | Add: `entry_point` ("sell-trade" / "trade-in" / "cdp-trade-in"), `target_car_id` |
| `sell_car_contact_submitted` | Add: `trade_in_intent` (true/false) |
| `enhanced_sell_trade_landing_view` | Add: `intent_variant` ("sell" / "trade-in"), `has_target_car` |

### 8.3 Key Metrics to Track

| Metric | Definition | Baseline Source |
|---|---|---|
| **Sell Funnel Completion Rate** | % started wizard → completed submission | Current rate (measure before launch) |
| **Step Drop-Off Rate** | Drop-off at each wizard step | Current per-step rates |
| **Trade-In Intent Rate** | % of submissions with `trade_in_intent = true` | New metric — target: >25% |
| **Trade-In → Purchase Conversion** | % of trade-in intent customers who buy within 30 days | New metric — target: >10% |
| **Car Detail Page Trade-In CTR** | % of CDP visitors who click trade-in CTA | New metric |

---

## 9. Rollout Strategy

### Phase 1A: Funnel Fix (Sprint 1-2)

**Goal**: Ship the wizard consolidation (Steps 1-4 → 1, Steps 5-6 → 1) with **zero trade-in changes**. This is a pure conversion optimization.

| Deliverable | Effort |
|---|---|
| `CarDetailsScreen` — single page with Make, Model, Year, Trim cascading selects | 3-4 days |
| `CarConditionScreen` — single page with Odometer + Ownership | 1-2 days |
| Update `SELL_CAR_SCREENS` constants and `SCREEN_METADATA_CONFIG` | 1 day |
| QA and regression testing | 2-3 days |
| KMP equivalent changes | 3-4 days |

**Feature flag**: `FF_SELL_CAR_V3_CONSOLIDATED` — allows A/B testing old vs new wizard

**Success criteria**: ≤ 2% drop in completion rate (should improve, but need a safety net)

---

### Phase 1B: Trade-In Integration (Sprint 3-4)

**Goal**: Add trade-in intent capture, landing page updates, new entry points, and analytics. Ships on top of Phase 1A.

| Deliverable | Effort |
|---|---|
| `TradeInIntentScreen` — new wizard step | 2-3 days |
| Landing page CMS updates (hero, how it works, FAQ) — Arabic + English | 2-3 days |
| `/trade-in` route alias | 0.5 day |
| Car Detail Page trade-in CTA component | 2-3 days |
| ERPNext: 4 new fields on Requests List + API extension | 2-3 days |
| Analytics: 6 new events + 3 modified events | 2 days |
| KMP equivalent (native trade-in step + landing page) | 3-4 days |
| QA | 3 days |

**Feature flag**: `FF_TRADE_IN_INTENT` — independent toggle

---

### Phase 2: Connected Journey (Future — Post Validation)

Only after Phase 1 data proves demand (>25% trade-in intent rate, >10% conversion):
- Trade-in price overlay on car browsing
- Post-submission car browsing redirect
- ERP sell-buy order linkage
- Automated WhatsApp templates for trade-in offers

---

## 10. Summary: What Gets Built

| Component | Phase 1A (Funnel Fix) | Phase 1B (Trade-In) |
|---|---|---|
| **Wizard Steps 1-4** | Merge → 1 screen (CarDetailsScreen) | — |
| **Wizard Steps 5-6** | Merge → 1 screen (CarConditionScreen) | — |
| **TradeInIntentScreen** | — | New step after Estimated Price |
| **Landing page copy** | — | Dual-intent messaging (CMS) |
| **`/trade-in` route** | — | Marketing alias |
| **Car Detail Page CTA** | — | "Trade-in for this car" |
| **ERPNext fields** | — | 4 new fields on Requests List |
| **Analytics** | Monitor existing funnel | 6 new + 3 modified events |
| **KMP** | Mirror wizard consolidation | Mirror trade-in step |
| **Feature flags** | `FF_SELL_CAR_V3_CONSOLIDATED` | `FF_TRADE_IN_INTENT` |

**Total effort**: ~4-5 sprints (Phase 1A: 2 sprints, Phase 1B: 2-3 sprints)

**What gets deleted**: Nothing. The old wizard screens are feature-flagged, not removed — allows rollback.

# Shopping Team — Metric Tree

> **Focus Metric**: Monthly Total Orders
> **Guardrails**: Qualified Lead Rate · Online Contact Rate
> **Owner**: Shopping PM
> **Platforms**: Syarah.com (React) · KMP Mobile App
> **Ladder**: More orders → More potential retained 5★ → North Star

---

## How This Team Feeds the North Star

```
Monthly Retained 5★ Orders = Total Orders × Retention Rate × 5★ Rating Rate
                              ^^^^^^^^^^^
                              Shopping owns this
```

The Shopping Team owns the **customer-facing funnel** — from landing on the site to a submitted order. Every retained 5-star order starts as a Shopping Team order. The job is to maximize **volume of quality orders** entering the pipeline.

Revenue, GP, and downstream fulfillment are **other teams' domains**. Shopping delivers the numerator.

---

## Master Formula

```
Monthly Total Orders = Qualified Sessions × Session→View CR × View→Checkout CR × Checkout→Order CR

Where:
  Qualified Sessions  = Organic + Paid + Direct + Referral   (received from Marketing/SEO)
  Session→View CR     = % sessions reaching at least one car_view   (Discovery effectiveness)
  View→Checkout CR    = % car views reaching any checkout entry      (Evaluation effectiveness)
  Checkout→Order CR   = % checkout intents becoming submitted orders (Conversion effectiveness)

Expanded by payment method:
  Total Orders = Cash Orders + Finance Orders + Tamara Orders + Amwal Orders
```

---

## Metric Tree Diagram

```mermaid
graph BT
    subgraph L3_DISCOVERY["L3 — Discovery Signals"]
        SEARCH_REL["Search Relevance\n(product_click / search_impression)"]
        ZERO_RESULT["Zero-Result Rate\n(search where results_count=0)"]
        BROWSE_CTR["Browse→View CTR\n(browse_cars→car_view)"]
        FILTER_ENG["Filter Engagement\n(filter_search: 5.9M)"]
        REC_CTR["Recommendation CTR\n(34.8K / 57K = 61%)"]
        SAVE_SEARCH["Save Search Usage\n(save_search_click: 585/mo)"]
    end

    subgraph L3_EVALUATION["L3 — Evaluation Signals"]
        BOOK_RATE["Book Car Rate\n(book_car / car_view)\n148K / 5.8M = 2.6%"]
        INSP_RATE["Inspection View Rate\n(inspection_view / car_view)\n856K / 5.8M = 14.8%"]
        MEDIA_ENG["Media Engagement\n(image_view + 360_view + view_video)"]
        FIN_CALC["Finance Calc Open Rate\n(finance_calculator_open / car_view)\n76K / 5.8M = 1.3%"]
        FAV_RATE["Favorite Rate\n(add_favorite / car_view)\n126K / 5.8M = 2.2%"]
        COMPARE["Comparison Usage\n(compare_car_select: 4.2K/mo)"]
        THEME_CLICK["Marketing Theme Click\n(marketing_theme_click)"]
    end

    subgraph L3_CASH["L3 — Cash Sub-Funnel"]
        CASH_FORM["Cash Form CR\n(cash_form_submit / checkout[cash])\n5.4K"]
        CASH_PAY["Cash Payment Success\n(cash_order_submit / cash_form)\n1.4K / 5.4K = 26%"]
    end

    subgraph L3_FINANCE["L3 — Finance Sub-Funnel"]
        FIN_FORM["Finance Form CR\n(finance_form_submit / checkout[fin])\n40K"]
        FIN_ORDER["Finance Order Rate\n(finance_order_submit / fin_form)\n10K / 40K = 25%"]
        ELIG["Eligibility Pass Rate\n(eligibility_check_complete)"]
        ARIB["Arib OTP Success\n(arib_response / arib_check)"]
    end

    subgraph L3_BNPL["L3 — BNPL Sub-Funnel"]
        TAM_FORM["Tamara Widget→Form\n(tam_form / tam_widget)\n30K / 154K = 19%"]
        TAM_ORDER["Tamara Approval\n(tam_order / tam_form)\n2.2K / 30K = 7%"]
        AMW_FORM["Amwal Widget→Form\n(amw_form / amw_widget)\n8.7K / 95K = 9%"]
        AMW_ORDER["Amwal Approval\n(amw_order / amw_form)\n1.2K / 8.7K = 14%"]
    end

    subgraph L3_PLATFORM["L3 — Platform Health"]
        CWV["Core Web Vitals\n(LCP, CLS, FID)"]
        MOB_GAP["Mobile vs Desktop CR Gap"]
        AUTH_WALL["Login/Signup Friction\n(element_click auth drop-off)"]
        PAY_FAIL["Payment Failure Rate\n(payment_status=Fail)"]
        VAL_ERR["Validation Errors\n(validation_error: 1K/mo)"]
    end

    subgraph L2["L2 — Stage Conversion Rates"]
        SV_CR["Session→View CR\n(% sessions → car_view)"]
        VC_CR["View→Checkout CR\n(checkout / car_view)\n193K / 5.8M = 3.3%"]
        CO_CR["Checkout→Order CR\n(orders / checkout)\n14.8K / 193K = 7.7%"]
    end

    subgraph L1["L1 — Input Metrics"]
        SESSIONS["Qualified Sessions\n(received from Mktg/SEO)"]
        FUNNEL_CR["Session→Order CR\n(end-to-end)"]
        MIX["Order Mix Health\n(Cash 9% / Fin 68% / Tam 15% / Amw 8%)"]
    end

    subgraph NSM["Focus Metric"]
        ORDERS["Monthly Total Orders\n~14.8K/mo"]
    end

    %% L3 Discovery → L2
    SEARCH_REL --> SV_CR
    ZERO_RESULT --> SV_CR
    BROWSE_CTR --> SV_CR
    FILTER_ENG --> SV_CR
    REC_CTR --> SV_CR
    SAVE_SEARCH --> SV_CR

    %% L3 Evaluation → L2
    BOOK_RATE --> VC_CR
    INSP_RATE --> VC_CR
    MEDIA_ENG --> VC_CR
    FIN_CALC --> VC_CR
    FAV_RATE --> VC_CR
    COMPARE --> VC_CR
    THEME_CLICK --> VC_CR

    %% L3 Sub-Funnels → L2
    CASH_FORM --> CO_CR
    CASH_PAY --> CO_CR
    FIN_FORM --> CO_CR
    FIN_ORDER --> CO_CR
    ELIG --> CO_CR
    ARIB --> CO_CR
    TAM_FORM --> CO_CR
    TAM_ORDER --> CO_CR
    AMW_FORM --> CO_CR
    AMW_ORDER --> CO_CR

    %% L3 Platform → all L2s
    CWV --> SV_CR
    CWV --> VC_CR
    MOB_GAP --> VC_CR
    AUTH_WALL --> CO_CR
    PAY_FAIL --> CO_CR
    VAL_ERR --> CO_CR

    %% L2 → L1
    SV_CR --> FUNNEL_CR
    VC_CR --> FUNNEL_CR
    CO_CR --> FUNNEL_CR

    %% L1 → Focus
    SESSIONS --> ORDERS
    FUNNEL_CR --> ORDERS
    MIX --> ORDERS
```

---

## L1 — Input Metrics

| L1 Metric | Definition | Current | Shopping Owns? |
|-----------|-----------|---------|:--------------:|
| **Qualified Sessions** | Sessions from genuine users with browse intent (Organic + Paid + Direct + Referral) | -- | ❌ Received from Marketing/SEO |
| **Session→Order CR** | End-to-end conversion: Session → View → Checkout → Order | -- | ✅ Fully owned |
| **Order Mix Health** | Distribution across payment types | Cash 9%, Finance 68%, Tamara 15%, Amwal 8% | ✅ Influenced by UX |

**Why these three?** `Monthly Total Orders = Sessions × Session→Order CR`. The mix matters because each payment type has wildly different sub-funnel physics (7% Tamara vs 25% Finance completion). Shifting mix without understanding this leads to worse outcomes.

---

## L2 — Stage Conversion Rates

| L2 Metric | Formula | Current | Mixpanel Events | Priority |
|-----------|---------|---------|----------------|:--------:|
| **Session→View CR** | `car_view` sessions / total sessions | -- | `$session_start` → `car_view` | 🔴 |
| **View→Checkout CR** | `checkout` / `car_view` | **3.3%** | `car_view` (5.8M) → `checkout` (193K) | 🔴 CRITICAL |
| **Checkout→Order CR** | all `*_order_submit` / `checkout` | **7.7%** | `checkout` (193K) → sum of orders (14.8K) | 🔴 |

> **The critical bottleneck is View→Checkout CR at 3.3%.** Of 5.8M car views, only 193K reach any checkout. A 0.5pp improvement → +29K checkouts → ~2,200 additional orders/mo.

---

## L3 — Signals & Levers (by Stage)

### L3-A: Discovery Signals → Session→View CR

These metrics tell you whether users can **find a car worth clicking on**.

| Metric | Definition | Current | Mixpanel Event | Priority |
|--------|-----------|---------|---------------|:--------:|
| **Search Relevance Score** | Unbxd CTR: clicks on results / impressions | -- | `product_click` / `search_impression` | 🔴 |
| **Zero-Result Rate** | % searches returning 0 results | -- | `search` where `results_count` = 0 | 🔴 |
| **Browse→View CTR** | % browse_cars events leading to car_view | -- | `browse_cars` (4.5M) → `car_view` | 🟡 |
| **Filter Engagement Rate** | % sessions using at least one filter | -- | `filter_search` (5.9M) | 🟡 |
| **Recommendation CTR** | Rec clicks / rec appearances | **61%** | `recommendation_car_clicked` (34.8K) / `recommendation_section_appeared` (57K) | 🟢 |
| **Save Search Usage** | Saved searches per month (intent persistence) | **585/mo** | `save_search_click` | 🟡 |

### L3-B: Evaluation Signals → View→Checkout CR

These metrics tell you whether the car detail page **builds enough confidence to buy**.

| Metric | Definition | Current | Mixpanel Event | Priority |
|--------|-----------|---------|---------------|:--------:|
| **Book Car Rate** | % car views clicking "Book It Now" (intent signal) | **2.6%** | `book_car` (148K) / `car_view` (5.8M) | 🔴 |
| **Inspection View Rate** | % car views where user checks inspection | **14.8%** | `inspection_view` (856K) / `car_view` (5.8M) | 🔴 |
| **Finance Calculator Open Rate** | % car views opening finance calculator | **1.3%** | `finance_calculator_open` (76K) / `car_view` (5.8M) | 🔴 |
| **Media Engagement** | % car views with gallery/360°/video interaction | -- | `image_view` + `360_view` + `view_video` | 🟡 |
| **Favorite Rate** | % car views saved to favorites | **2.2%** | `add_favorite` (126K) / `car_view` (5.8M) | 🟡 |
| **Comparison Usage** | Comparisons started per month | **4.2K/mo** | `compare_car_select` / `comparison_start` | 🟡 |
| **Marketing Theme Click Rate** | Engagement with promo badges/banners | -- | `marketing_theme_click` | 🟡 |
| **USP View Rate** | USP section views | -- | `usp_view` (32.7K) | 🟡 |

### L3-C: Cash Sub-Funnel → Checkout→Order CR (Cash portion)

| Metric | Definition | Current | Mixpanel Events | Priority |
|--------|-----------|---------|----------------|:--------:|
| **Cash Form Completion Rate** | % cash checkouts submitting form | -- | `checkout` (booking_type:cash) → `cash_form_submit` (5.4K) | 🔴 |
| **Cash Payment Success Rate** | % forms with successful payment | **26%** | `cash_order_submit` (1.4K) / `cash_form_submit` (5.4K) | 🔴 |
| **Payment Failure Rate** | % with payment_status = Fail | -- | `cash_order_submit` where `payment_status` = Fail | 🟡 |

### L3-D: Finance Sub-Funnel → Checkout→Order CR (Finance portion)

| Metric | Definition | Current | Mixpanel Events | Priority |
|--------|-----------|---------|----------------|:--------:|
| **Finance Initial Form Submit** | 1st form completion | -- | `finance_initial_form_submit` | 🟡 |
| **Finance Form Completion Rate** | 2nd form (full application) | -- | `finance_form_submit` (40K) / `checkout` (booking_type:finance) | 🔴 |
| **Finance Order Submit Rate** | % forms becoming orders | **25%** | `finance_order_submit` (10K) / `finance_form_submit` (40K) | 🔴 |
| **Eligibility Pass Rate** | % eligibility checks passing | -- | `eligibility_check_complete` where `is_eligible` = true | 🟡 |
| **Arib OTP Success Rate** | % OTP verifications succeeding | -- | `arib_response` [success] / `arib_check` | 🟡 |

### L3-E: BNPL Sub-Funnel → Checkout→Order CR (Tamara + Amwal)

| Metric | Definition | Current | Mixpanel Events | Priority |
|--------|-----------|---------|----------------|:--------:|
| **Tamara Widget→Form Rate** | % widget clicks submitting form | **19%** | `tamara_form_submit` (30K) / `tamara_widget_click` (154K) | 🔴 |
| **Tamara Approval Rate** | % forms resulting in approved order | **7%** | `tamara_order_submit` (2.2K) / `tamara_form_submit` (30K) | 🔴 |
| **Amwal Widget→Form Rate** | % widget clicks submitting form | **9%** | `amwal_form_submit` (8.7K) / `amwal_widget_click` (95K) | 🟡 |
| **Amwal Approval Rate** | % forms resulting in approved order | **14%** | `amwal_order_submit` (1.2K) / `amwal_form_submit` (8.7K) | 🟡 |

### L3-F: Platform Health → All CRs

| Metric | Definition | Current | Source | Priority |
|--------|-----------|---------|--------|:--------:|
| **Core Web Vitals** | LCP, CLS, FID scores | -- | Google Search Console / Lighthouse | 🟡 |
| **Mobile vs Desktop CR Gap** | Ratio of mobile to desktop conversion | -- | Mixpanel by `platform` property | 🔴 |
| **Login/Signup Friction** | Drop-off at auth wall before checkout | -- | `element_click` (auth required) → `user_login`/`user_signup` | 🟡 |
| **Payment Failure Rate** | Failed payments across all methods | -- | `*_order_submit` where `payment_status` ≠ success | 🔴 |
| **Validation Error Rate** | Errors during forms | **1K/mo** | `validation_error` | 🟡 |

---

## Funnel Volume Snapshot (Monthly)

```
QUALIFIED SESSIONS (all sources)
    │
    ▼   Session→View CR: --
DISCOVERY
    browse_cars:           4.5M
    search:                2.7M
    filter_search:         5.9M
    │
    ▼
CAR DETAIL (Evaluation)
    car_view:              5.8M
    inspection_view:       856K   (14.8% of views)
    add_favorite:          126K   (2.2% of views)
    book_car:              148K   (2.6% of views)
    finance_calculator:    76K    (1.3% of views)
    │
    ▼   View→Checkout CR: 3.3%  ← BIGGEST DROP
CHECKOUT INTENT
    checkout:              193K
    │
    ├── CASH ──────────────────────────────────────
    │   cash_form_submit:      5.4K
    │   cash_order_submit:     1.4K   (26% of forms)
    │
    ├── FINANCE ───────────────────────────────────
    │   finance_calc_open:     76K
    │   finance_form_submit:   40K
    │   finance_order_submit:  10K    (25% of forms)
    │
    ├── TAMARA ────────────────────────────────────
    │   tamara_widget_click:   154K
    │   tamara_form_submit:    30K    (19% of clicks)
    │   tamara_order_submit:   2.2K   (7% of forms)
    │
    └── AMWAL ─────────────────────────────────────
        amwal_widget_click:    95K
        amwal_form_submit:     8.7K   (9% of clicks)
        amwal_order_submit:    1.2K   (14% of forms)
    │
    ▼   Checkout→Order CR: 7.7%
TOTAL ORDERS: ~14.8K/mo
    Cash:    1.4K  (9%)
    Finance: 10K   (68%)
    Tamara:  2.2K  (15%)
    Amwal:   1.2K  (8%)
```

---

## Opportunity Analysis — Where to Focus

### 🔴 P0: View→Checkout CR = 3.3% (massive drop)

5.8M car views → 193K checkouts. Even a **0.5pp improvement** (3.3% → 3.8%) = +29K checkouts → **~2,200 additional orders/mo**.

**Top levers:**
- Finance calculator visibility (only 1.3% open it — if monthly payment is the main purchase driver, this must be more visible)
- Inspection report rate (14.8% view it — show a summary inline for used cars as a trust signal)
- Price clarity on car detail (price shock is the #1 documented drop-off cause)

### 🔴 P1: Tamara Form→Order = 7% (lowest BNPL completion)

30K forms submitted, only 2.2K approved. The 93% drop is partially external (Tamara-side), but the Shopping Team can:
- Set better upfront eligibility expectations
- Reduce form friction
- Show estimated approval probability before form submission

### 🔴 P2: Cash Payment Success = 26% (74% failure/abandonment)

5.4K forms → 1.4K successful orders. Investigate:
- Payment gateway error rates by provider (Moyasar, SADDAD, Checkout.com)
- Card decline patterns
- Abandonment vs. actual failure (user changed mind vs. system error)

### 🟡 P3: Amwal Widget→Form = 9% (91% drop at transition)

95K clicks → 8.7K forms. Something about the widget → form transition loses 91% of users. Possible causes:
- UX friction in the form handoff
- Unexpected requirements revealed after clicking
- Loading time or redirect confusion

### 🟡 P4: Finance Calculator Underuse = 1.3% open rate

76K opens vs. 5.8M car views. If monthly installment is the primary way Saudi consumers evaluate affordability, this tool is buried. Consider:
- Showing monthly payment inline on the car detail page
- Auto-expanding the calculator for finance-eligible cars

---

## Guardrails

| Guardrail | Definition | Current | Threshold |
|-----------|-----------|---------|-----------|
| **Qualified Lead Rate** | % orders from genuine purchase-intent sessions (not junk/bot) | -- | If drops while orders rise → investigate traffic quality |
| **Online Contact Rate** | `online_contact` (23.5K/mo) / sessions | -- | Rising = users confused; stable/falling = self-serve working |

---

## Loyalty & Repeat Signals (Leading Indicators)

| Metric | Definition | Mixpanel Source | Why It Matters |
|--------|-----------|----------------|----------------|
| **Repeat Purchase Rate** | % orders from returning customers | `*_order_submit` where user has prior orders | North Star flywheel validation |
| **Referral-Driven Orders** | Orders with referral discount codes | `*_form_submit` with `discount_code` = referral | Zero-CAC orders |
| **Save Search Rate** | Saved searches per session | `save_search_click` (585/mo) | Intent persistence |
| **Notification Opt-in Rate** | % popups accepted | `notification_popup_response` (10.2K) / `notification_popup_shown` (17.1K) = **60%** | Re-engagement permission |

---

## What Shopping Owns vs. Receives

```
RECEIVES (inputs from other teams):
├── Sessions            ← Marketing (paid), SEO (organic)
├── Inventory volume    ← Purchasing (sourcing) + Content (listing)
├── Listing quality     ← Content (photos, specs, inspection)
├── Finance terms       ← Financing (rates, eligibility rules)
└── BNPL availability   ← Tamara/Amwal/Tabby partner configs

OWNS (Shopping Team controls):
├── Session→View CR     (search/browse/discovery UX)
├── View→Checkout CR    (car detail page, evaluation tools UX)
├── Checkout→Order CR   (checkout flow, payment UX)
├── Order mix balance   (how payment options are presented)
└── Platform health     (speed, mobile parity, error handling)

DELIVERS (outputs to other teams):
├── Submitted orders    → Sales (processing)
├── Contact requests    → Customer Service (online_contact)
└── Sell/trade leads    → Content/Purchasing (C2B pipeline)
```

---

## Platform-Specific Notes

| Feature | Web (React) | KMP (Mobile) |
|---------|------------|-------------|
| **Payment methods** | Cash, Finance, Tamara, Amwal | Cash, Finance, Tamara, Tabby |
| **Search engine** | Unbxd | Same API, different UI |
| **Finance calculator** | Inline on detail page | Separate screen |
| **Working hours check** | Handled server-side | `CheckWorkingTimeUseCase` gate before checkout |
| **360° view** | `camera360New` component | Native gallery |
| **Recommendations** | Always shown | Controlled by Firebase Remote Config flag |

---

## KPI Dashboard Summary

| KPI | Level | Current | Priority |
|-----|:-----:|---------|:--------:|
| **Monthly Total Orders** | Focus | ~14.8K | 🔴 |
| **Qualified Lead Rate** | Guardrail | -- | 🔴 |
| **Session→View CR** | L2 | -- | 🔴 |
| **View→Checkout CR** | L2 | **3.3%** | 🔴 CRITICAL |
| **Checkout→Order CR** | L2 | **7.7%** | 🔴 |
| **Cash Payment Success Rate** | L3 | **26%** | 🔴 |
| **Finance Order Submit Rate** | L3 | **25%** | 🔴 |
| **Tamara Approval Rate** | L3 | **7%** | 🔴 |
| **Amwal Widget→Form Rate** | L3 | **9%** | 🟡 |
| **Finance Calculator Open Rate** | L3 | **1.3%** | 🔴 |
| **Inspection View Rate** | L3 | **14.8%** | 🟡 |
| **Mobile vs Desktop CR Gap** | L3 | -- | 🔴 |
| **Payment Failure Rate** | L3 | -- | 🔴 |

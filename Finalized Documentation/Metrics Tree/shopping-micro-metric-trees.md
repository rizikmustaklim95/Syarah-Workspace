# Shopping Funnel — Micro Metric Trees

> **Concept**: Every conversion rate in the funnel is its own micro metric tree. The CR is the **focus metric**, and the L1/L2 inputs are the specific UX features, content, and signals on Syarah.com and the KMP app that drive that CR up or down.

---

## All CRs in the Shopping Funnel

```
SESSION → CAR VIEW ──→ CR₁
CAR VIEW → BOOK CAR ──→ CR₂
BOOK CAR → CHECKOUT ──→ CR₃
CHECKOUT → FORM SUBMIT ──→ CR₄ (splits by payment type)
  ├── Cash Form Submit ──→ CR₄ₐ
  ├── Finance Form Submit ──→ CR₄ᵦ
  ├── Tamara Form Submit ──→ CR₄꜀
  └── Amwal Form Submit ──→ CR₄ᵈ
FORM SUBMIT → ORDER SUBMIT ──→ CR₅ (splits by payment type)
  ├── Cash Payment Success ──→ CR₅ₐ
  ├── Finance Order Submit ──→ CR₅ᵦ
  ├── Tamara Approval ──→ CR₅꜀
  └── Amwal Approval ──→ CR₅ᵈ
```

**Side CRs (not sequential, but influential):**
```
WIDGET CLICK → FORM SUBMIT ──→ CR₆ (Tamara: 19%, Amwal: 9%)
FINANCE CALC OPEN → CHECKOUT ──→ CR₇
ELIGIBILITY CHECK → PASS ──→ CR₈
ARIB CHECK → OTP SUCCESS ──→ CR₉
```

---

## CR₁ — Session → Car View

> **Focus**: What % of sessions reach at least one car detail page?
> **Mixpanel**: `$session_start` → `car_view`
> **Current**: Unknown (need to measure)

### Why It Matters
If a session never reaches a car detail page, the user found nothing interesting. This CR measures **discovery effectiveness** — can the platform surface a car that matches what the user is looking for?

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₁ |
|--------|-----------|-------------------|
| **Search Quality** | Relevance of results for text queries | Irrelevant results = user bounces without clicking any car |
| **Browse Path Quality** | Effectiveness of structured entry points (homepage sections, category links) | Good paths guide users to car views without searching |
| **Inventory Match** | Whether the user's desired car exists in inventory | If the car doesn't exist, no amount of UX fixes this |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₁ | Mixpanel Event |
|----------|--------------------|--------------------|---------------|
| **Unbxd Search Relevance** | Text search bar (homepage + SERP) | Better ranking → higher click-through on search results | `product_click` / `search_impression` |
| **Zero-Result Rate** | Search returning 0 results | Dead-end. User has no cars to click. | `search` where `results_count` = 0 |
| **Auto-Suggest Quality** | KMP: `AutoSuggestionFlow` / Web: Unbxd autocomplete | Good suggestions shortcut to relevant cars faster | -- |
| **Filter Usability** | 20+ filter types (price, make, body, color, etc.) | If filters are confusing or slow, user gives up before finding a car | `filter_search` |
| **Homepage → SERP CTR** | Hero banners, category cards, make grid, deal carousels, installment sections | Each section is an entry point to SERP. Better CTR → more car views. | `browse_cars` with `referral_location` |
| **Recommendation CTR** | Personalized recs on homepage + empty search states | Recs surface relevant cars users didn't search for | `recommendation_car_clicked` / `recommendation_section_appeared` = 61% |
| **Recently Viewed Engagement** | Carousel of previously viewed cars (homepage) | Re-engagement brings user back to car views | -- |
| **Search Result Card Quality** | Photo, price, monthly payment, specs, badges on SERP card | Better cards → higher click-through to car detail | `product_click` with `product_position` |
| **Sort Options** | Price low→high, newest, relevance | Wrong default sort buries relevant cars | -- |
| **Page Load Speed** | SERP load time, pagination speed | Slow SERP = bounce before clicking any car | Core Web Vitals |
| **Infinite Scroll vs Pagination** | Search pagination UX | Friction in loading more pages = fewer cars seen = fewer clicks | `search_impression` with `page_number` |

### L3 — System/Infra Inputs

| L3 Input | Affects Which L2 | Shopping Team Controls? |
|----------|------------------|:----------------------:|
| Unbxd index freshness | Search Relevance | ❌ Partially (Content/Purchasing feed data) |
| Inventory volume by category | Zero-Result Rate, Inventory Match | ❌ Purchasing team |
| SEO landing page quality | Homepage → SERP CTR | ❌ SEO team |
| Homepage admin config (hero banners, deals) | Homepage → SERP CTR | ❌ Marketing configures, Shopping builds UI |
| Firebase Remote Config (recommendation flag) | Recommendation CTR | ✅ Feature flag |

---

## CR₂ — Car View → Book Car

> **Focus**: What % of car detail page views result in "Book It Now" click?
> **Mixpanel**: `car_view` → `book_car`
> **Current**: 148K / 5.8M = **2.6%**

### Why It Matters
This is the **conviction gap**. The user has found a car and is evaluating it. The car detail page must build enough confidence about price, condition, and trustworthiness to trigger a booking click. This is where 97.4% of potential buyers drop off.

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₂ |
|--------|-----------|-------------------|
| **Price Confidence** | Does the user feel the price is fair and affordable? | Price shock = #1 documented drop-off reason on car detail |
| **Vehicle Confidence** | Does the user trust the car's condition, specs, and quality? | Uncertainty about condition kills conviction |
| **Process Confidence** | Does the user understand what happens after booking? | Fear of the unknown ("will I be locked in?") prevents clicking |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₂ | Mixpanel Event |
|----------|--------------------|--------------------|---------------|
| **Price Display Clarity** | Cash price + strikethrough + monthly installment in `CarMoneyInfoBox` | User must instantly understand total cost AND monthly option | -- |
| **Finance Calculator Visibility** | "احسب التمويل" button on car detail | If monthly payment is the main affordability signal, burying this at 1.3% open rate = massive price shock | `finance_calculator_open` = 76K/5.8M = **1.3%** |
| **Inspection Report Section** | NAAA grade + damage diagram on car detail page | For used cars, this is THE trust signal. Only 14.8% view it — is it visible enough? | `inspection_view` = 856K/5.8M = **14.8%** |
| **Image Gallery Quality** | Photo slider + 360° spinner + video | Rich media → visual confidence → higher conviction | `image_view`, `360_view`, `view_video` |
| **USP Section** | "150+ Inspection · 10-Day Returns · Free Delivery · Warranty" | Process guarantees reduce booking anxiety | `usp_view` = 32.7K |
| **Similar Cars Section** | Carousel of alternatives below the car detail | Paradox: may REDUCE CR₂ for this car (user clicks away) but may increase overall funnel by offering better matches | -- |
| **Car Color Variations** | Swatch circles linking to same model in other colors | Keeps user in evaluation for this model rather than bouncing | -- |
| **Limited Availability Notice** | "Only X left!" urgency message | Scarcity pressure → urgency → faster decision | -- |
| **Campaign Banner** | Marketing theme banner on detail page | Promotional incentive (discount, cashback) tips price confidence | `marketing_theme_click` |
| **Mojaz Report** | Government vehicle history (accidents, ownership count) | Independent trust signal for used cars | -- |
| **Warranty Display** | Dhamen warranty + dealer warranty details | Extended protection offer reduces post-purchase anxiety | -- |
| **"How to Buy" Story** | Visual step-by-step guide on car detail | Demystifies the process → process confidence | -- |
| **Add to Favorite** | Heart icon to save car for later | Users who favorite are more deliberate shoppers. Favoriting = consideration depth signal, often precedes booking. | `add_favorite` = 126K/5.8M = **2.2%** |
| **Car Share** | Share icons (WhatsApp, copy link) | Users who share are seeking social validation — this often precedes a booking decision | `car_share` = 43.8K |
| **Car Comparison** | Side-by-side comparison tool | Users who compare are choosing between finalists — comparison often precedes booking | `compare_car_select` = 4.2K, `comparison_book_car` |
| **Online Contact CTAs** | WhatsApp/Call buttons on car detail | Users with questions who can't get answers leave. Contact CTAs prevent that but measure pre-sale friction | `online_contact` with `contact_location` |

### L3 — System/Content Inputs

| L3 Input | Affects Which L2 | Shopping Team Controls? |
|----------|------------------|:----------------------:|
| Photo quality/count | Image Gallery Quality | ❌ Content team |
| Inspection thoroughness | Inspection Report | ❌ Content team |
| Pricing competitiveness | Price Display | ❌ Purchasing team |
| Finance terms (monthly rates) | Finance Calculator | ❌ Financing team |
| Campaign configuration | Campaign Banner | ❌ Marketing configs, Shopping builds surfaces |
| USP text/icons | USP Section | ✅ Admin-configurable |

---

## CR₃ — Book Car → Checkout

> **Focus**: What % of "Book It Now" clicks reach the checkout screen?
> **Mixpanel**: `book_car` → `checkout`
> **Current**: 193K checkouts / 148K book_cars = **~130%** (note: checkout can be reached via other paths like finance calc, Tamara widget)

### Important Note
`checkout` > `book_car` means many users reach checkout *without* clicking "Book It Now." They enter via:
- Finance calculator → "Apply" CTA
- Tamara/Amwal widget → form
- Direct checkout links

So CR₃ measures the `book_car`-specific path conversion. The real question is: **what stops a user who clicked "Book" from reaching the checkout screen?**

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₃ |
|--------|-----------|-------------------|
| **Auth Friction** | Must the user login/signup to proceed? | Auth wall between book_car and checkout loses impulse buyers |
| **Payment Method Clarity** | Pre-checkout screen shows available payment methods | Confusion about how to pay = exit |
| **Working Hours Gate** | KMP: `CheckWorkingTimeUseCase` gates checkout outside business hours | Outside hours → user is redirected to callback form instead of checkout |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₃ | Mixpanel Event |
|----------|--------------------|--------------------|---------------|
| **Login Wall** | Auth gate before checkout (6 login triggers documented) | User who clicked "Book" must now login/signup. Friction kills momentum. | `user_login` / `user_signup` with `referral_location` |
| **Login Success Rate** | OTP delivery + SMS reliability | If OTP fails, user can't proceed regardless of intent | `user_login` where `user_login_status` |
| **Pre-Checkout Screen** | `PreCheckoutScreenContent` (31KB on KMP) — payment method selection | If this screen is overwhelming or unclear, user drops off | `checkout` with `booking_type` |
| **Payment Method Count** | Number of visible options (Cash, Finance, Tamara, Amwal, Tabby on KMP) | Too many = choice paralysis. Too few = missing user's preferred method. | -- |
| **Working Hours Gate** | Outside working hours → redirect to callback form | User intent is high (they clicked Book) but the system blocks them. They may not return. | -- |
| **Page Load Speed** | Transition from car detail → checkout screen | Any loading delay between high-intent click and checkout = drop-off | -- |
| **Session Timeout** | If user takes too long between book and checkout | Losing progress forces restart | -- |

---

## CR₄ₐ — Checkout → Cash Form Submit

> **Focus**: What % of cash checkout intents complete the information form?
> **Mixpanel**: `checkout` (booking_type:cash) → `cash_form_submit`
> **Current**: 5.4K form submits (volume, but CR% vs cash checkouts unknown)

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₄ₐ |
|--------|-----------|-------------------|
| **Form Length** | Number of fields required | More fields = more friction = lower completion |
| **Data Availability** | How much is pre-filled from user profile | Pre-filled = faster = higher completion |
| **Trust at Form** | Does the user still feel safe giving personal info? | First time seeing NationalID field can scare users |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₄ₐ |
|----------|--------------------|--------------------|
| **Full Name Field** | Text input (pre-filled if logged in) | Pre-fill reduces friction by 1 step |
| **Phone Field + OTP** | Phone with OTP verification | If OTP fails or delays, user drops off at form step |
| **National ID Field** | Government ID input | Sensitive data — requires trust. Users may hesitate here |
| **City Selector** | Delivery city dropdown | If user's city isn't listed (city not served), they abandon |
| **Terms & Conditions** | Must-accept checkbox | Lengthy T&C can cause pause. Clear, short = better |
| **Order Summary** | Car photo + price breakdown shown during form | Reinforces what they're buying. Missing = uncertainty. |
| **Promo Code Field** | Discount code input | Positive: can incentivize completion. Negative: user leaves to search for codes |
| **Delivery vs Pickup** | Selection option on form | If delivery cost is unclear or high, user hesitates |
| **Phone Edit Warning** | `WarningEditNumberBottomSheet` (KMP) | Friction to edit phone — can block users with wrong number |

---

## CR₅ₐ — Cash Form → Payment Success

> **Focus**: What % of submitted cash forms result in successful payment?
> **Mixpanel**: `cash_form_submit` → `cash_order_submit` (payment_status = success)
> **Current**: 1.4K / 5.4K = **26%**

### Why 74% Fail Here
This is the most alarming CR in the funnel. Three out of four users who completed the form fail at payment.

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₅ₐ |
|--------|-----------|-------------------|
| **Payment Method Availability** | Can the user pay with their preferred method? | If only card is available and they want SADDAD → abandon |
| **Payment Gateway Reliability** | Do payment providers (Moyasar, Checkout.com) process successfully? | Technical failures = lost orders |
| **Price Confirmation** | Is the final amount what the user expected? | Hidden fees or VAT surprise at payment = exit |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₅ₐ |
|----------|--------------------|--------------------|
| **Moyasar (Card)** | Visa/Mastercard/Mada tokenization + 3DS | 3DS popup confusion or card decline = failure |
| **SADDAD** | Bill number generation → pay via banking app/ATM | Bill expiry (X hours) means delayed payers lose. Requires leaving Syarah to pay in another app. |
| **Google Pay** | One-tap mobile payment (feature-flagged) | Simplest payment UX but limited availability |
| **Deposit Amount** | Typically 500 SAR (admin configurable) | Higher deposits = more hesitation. If deposit feels too high, user drops. |
| **3DS Verification** | Bank security popup during card payment | Pop-up blockers, unfamiliar bank pages, OTP delays = failure |
| **Error Handling UX** | Card declined → retry with different method | Clear error messages + easy retry = recovery. Vague errors = exit. |
| **Payment Timeout** | Session or payment window expires | Slow network + timeout = forced restart |
| **Price vs Expectation** | Final total including VAT, shipping | Any difference between car detail price and checkout price = trust break |

---

## CR₄ᵦ — Checkout → Finance Form Submit

> **Focus**: What % of finance checkout intents submit the full finance application?
> **Mixpanel**: `checkout` (booking_type:finance) → `finance_form_submit`
> **Current**: 40K form submits

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₄ᵦ |
|--------|-----------|-------------------|
| **Form Complexity** | Finance applications have 3 steps (personal, job, documents) | Multi-step forms have natural drop-off at each step |
| **Eligibility Confidence** | Does the user believe they'll be approved before investing effort? | Uncertainty about approval → "why bother filling this out?" |
| **Monthly Payment Clarity** | Does the user know their expected monthly payment? | If they haven't used the calculator, the monthly amount is unknown → hesitation |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₄ᵦ |
|----------|--------------------|--------------------|
| **Step 1: Personal Info** | Name, National ID, DOB, phone, email, city, salary | Many fields. Salary field is sensitive — users may not want to disclose |
| **Step 2: Job Info** | Employment status, employer, sector, title, duration | Additional friction. Self-employed users may be uncertain what to enter |
| **Step 3: Document Upload** | National ID photos, salary certificate | Document upload = major friction. Users need to photograph documents. | `order_document_upload` |
| **Progress Indicator** | Step indicator showing "1 of 3" | Users need to see how much effort remains |
| **Auto-Fill for Logged-In** | Pre-populate name, phone, city from profile | Reduces perceived effort |
| **Email Mandatory vs Optional** | Configurable per `isEmailMandatory` | Making it mandatory adds friction for users without email ready |
| **Finance Eligibility Pre-Check** | `eligibility_check_opened` → `eligibility_check_complete` | Users who pre-check and pass are far more likely to complete the form |
| **Finance Calculator Prior Use** | `finance_calculator_open` → checkout | Users who used the calculator know their monthly payment → higher confidence → higher form completion |
| **Bank Selection** | Choosing which bank to apply with | If unclear which bank is best, user hesitates |
| **Required Documents List** | `FinanceKnowMoreAboutRequiredDocumentsSection` (15KB) | Showing required docs upfront = sets expectations. Surprising users mid-form = drop-off |
| **Finance Initial Form** | `finance_initial_form_submit` (1st form) → `finance_form_submit` (2nd form) | Two-stage submission: initial screening then full application. Drop between these two is a micro-CR itself. |

---

## CR₅ᵦ — Finance Form → Order Submit

> **Focus**: What % of completed finance applications become submitted orders?
> **Mixpanel**: `finance_form_submit` → `finance_order_submit`
> **Current**: 10K / 40K = **25%**

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₅ᵦ |
|--------|-----------|-------------------|
| **Bank Approval Rate** | Does the bank approve the application? | External dependency — Shopping can't control this |
| **Arib OTP Success** | Identity verification step | OTP failure = blocked from proceeding |
| **Payment Step** | Deposit/down payment submission | Same payment friction as cash but partially offset by financing commitment |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₅ᵦ |
|----------|--------------------|--------------------|
| **Arib Verification** | Send OTP → enter OTP → redirect | OTP delivery failure, wrong number, session timeout | `arib_check` → `arib_response` |
| **Document Upload Success** | Photo quality, file size limits, upload reliability | Upload failures block submission | `order_document_upload` with `status` |
| **Payment Method at Finance** | Down payment options (card, SADDAD) | Same friction as CR₅ₐ applies here | `finance_payment_submit` |
| **Bank Response Time** | Some banks respond instantly, others take hours/days | Delayed responses lose users between sessions |
| **Rejection Handling** | Customer-friendly rejection messages + alternatives | Good rejection UX → user tries another bank or switches to cash |
| **Auto-Try Next Bank** | If first bank rejects, auto-suggest another | Seamless fallback retention vs. user giving up |

---

## CR₄꜀ — Tamara Widget Click → Form Submit

> **Focus**: What % of Tamara widget clicks result in form submission?
> **Mixpanel**: `tamara_widget_click` → `tamara_form_submit`
> **Current**: 30K / 154K = **19%** (81% drop)

### Why 81% Leave After Clicking
The widget click is super low-effort (just a click on the BNPL badge on car detail or checkout). But transitioning from a casual "what's this?" click to filling out a form is a huge intent gap.

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₄꜀ |
|--------|-----------|-------------------|
| **Expectation Match** | Did the widget show what the user expected? | If widget promised "split into 3 payments" but form asks for personal info → disconnect |
| **Eligibility Transparency** | Does the user know upfront if they qualify? | If they suspect they won't qualify, they won't bother with the form |
| **Form Transition UX** | Smoothness of going from widget → form | Redirect to external Tamara page, loading delays, context loss |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₄꜀ |
|----------|--------------------|--------------------|
| **Widget Information Quality** | Installment amount shown on widget badge | If the widget clearly shows "3 × X SAR/month" with Tamara branding, expectation is set |
| **Widget Location** | Car Detail Page or Pre-Checkout Page | `referral_location` tells us where the click happened. Pre-checkout clicks have higher intent. |
| **Inline vs Redirect** | Does clicking widget open inline form or redirect? | Redirecting to Tamara's hosted page = context loss = drop-off |
| **Personal Info Form Fields** | Name, phone, city, National ID on `tamara_form_submit` | Every extra field reduces completion |
| **Price Eligibility** | Tamara price limits (not all cars qualify) | If car is too expensive for Tamara, user discovers this mid-flow → frustration |
| **Mobile vs Web** | `platform` property on event | Widget behavior may differ between web and KMP |

---

## CR₅꜀ — Tamara Form → Order Submit

> **Focus**: What % of Tamara forms result in approved orders?
> **Mixpanel**: `tamara_form_submit` → `tamara_order_submit` (tamara_status = approved)
> **Current**: 2.2K / 30K = **7%** (93% rejection/abandonment)

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₅꜀ |
|--------|-----------|-------------------|
| **Tamara Credit Decision** | Does Tamara approve the user? | Largely external — Tamara's credit scoring algorithm |
| **Hosted Checkout Completion** | Does the user complete Tamara's hosted checkout? | External UX on Tamara's site/app |
| **Redirect Success** | Does the user successfully return to Syarah after Tamara? | Redirect failures = lost orders even if approved |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₅꜀ |
|----------|--------------------|--------------------|
| **Tamara Hosted Checkout UX** | External — Tamara's own pages | ❌ Not controllable by Shopping |
| **Pre-Qualification Messaging** | Tell user likelihood of approval before form | Reduces junk applications and frustration |
| **Redirect Handling** | Success/decline redirect pages on Syarah | `tamara_order_submit` with `tamara_status` captures result. Good decline page → user tries another method. |
| **Error Recovery** | What happens on decline? | "Try Amwal instead" or "Try cash" vs. dead-end page |
| **Experiment Variant** | `experiment_variant` property on both events | A/B testing different Tamara flows |

---

## CR₄ᵈ — Amwal Widget Click → Form Submit

> **Focus**: What % of Amwal widget clicks result in form submission?
> **Mixpanel**: `amwal_widget_click` → `amwal_form_submit`
> **Current**: 8.7K / 95K = **9%** (91% drop — WORST widget CR)

### Why 91% Leave
Even worse than Tamara's 81% drop. Same widget→form gap analysis applies, but Amwal's drop is worse.

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₄ᵈ |
|--------|-----------|-------------------|
| **Amwal Brand Familiarity** | Is Amwal well-known enough that users trust it? | Lower brand awareness than Tamara → lower willingness to fill forms |
| **Form Transition UX** | Widget → form experience | Loading, redirect, context loss |
| **Price/Eligibility Mismatch** | Does the user realize mid-flow they don't qualify? | Price limits or requirements discovered after clicking |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₄ᵈ |
|----------|--------------------|--------------------|
| **Widget Info Clarity** | Installment amount, Amwal branding on widget | If less informative than Tamara widget → more exploratory (low-intent) clicks |
| **Widget Location** | `referral_location` — Car Detail vs Pre-Checkout | Pre-checkout clicks = higher intent |
| **Form Field Count** | Personal info + city + car details form | Amwal form may require `total_amount` (not just price) — extra fields |
| **Inline vs External** | Hosted checkout redirect behavior | Any redirect = context break |
| **Total Amount Disclosure** | `amwal_form_submit` includes `total_amount` | If total amount (including fees) is a surprise → exit |

---

## CR₅ᵈ — Amwal Form → Order Submit

> **Focus**: What % of Amwal forms result in approved orders?
> **Mixpanel**: `amwal_form_submit` → `amwal_order_submit`
> **Current**: 1.2K / 8.7K = **14%** (best BNPL approval rate)

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₅ᵈ |
|----------|--------------------|--------------------|
| **Amwal Credit Decision** | Amwal's own approval algorithm | ❌ External |
| **Failure Reason Handling** | `amwal_order_submit` includes `failure_reason` | Mining failure reasons can inform UX improvements |
| **Redirect Success** | Return from Amwal hosted checkout | `amwal_status` + redirect URL reliability |
| **Decline Recovery** | "Try Tamara" or "Try Cash" on decline page | Good recovery → saves the order in another payment method |

---

## CR₇ — Finance Calculator Open → Checkout

> **Focus**: What % of users who open the finance calculator proceed to checkout?
> **Mixpanel**: `finance_calculator_open` → `checkout`
> **Current**: 76K opens, 193K checkouts (but overlap unknown)

### Why This Matters
The finance calculator converts the price from a lump sum to a monthly payment — the most powerful reframing for affordability. Users who use the calculator should have dramatically higher checkout CR than those who don't.

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₇ |
|--------|-----------|-------------------|
| **Monthly Payment Acceptability** | Is the calculated monthly payment affordable? | If even 60-month tenure gives a payment > 3,000 SAR → exit |
| **Bank Option Clarity** | Can the user easily see and compare bank offers? | Confusion about which bank to choose → indecision |
| **"Apply" CTA Placement** | Is the path from calculator to checkout obvious? | If "Apply Now" is buried in the calculator, user may close it instead |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₇ |
|----------|--------------------|--------------------|
| **Down Payment Slider** | Adjustable deposit amount (min ~20%) | Users who can't meet minimum down payment exit immediately |
| **Tenure Options** | 12, 24, 36, 48, 60 months | Longer tenure = lower monthly = more affordable perception |
| **Bank Comparison Table** | Side-by-side bank offers | Clear comparison → faster decision |
| **Eligibility Hints** | "Min salary: X SAR" per bank | Upfront eligibility signal reduces wasted effort |
| **"Apply Now" CTA Per Bank** | Direct path from the bank row to checkout | Reduces friction vs. closing calculator and then clicking Book |
| **Calculator Interaction Depth** | `finance_calculator_interact` with `field_interaction` | More interaction = more engaged = more likely to proceed |
| **Webview Quality (KMP)** | Calculator runs as webview in the app | Slow webview load or rendering issues = lost mobile users |

---

## CR₈ — Eligibility Check → Pass

> **Focus**: What % of eligibility pre-checks pass?
> **Mixpanel**: `eligibility_check_opened` → `eligibility_check_complete` where `is_eligible` = true
> **Current**: Unknown

### L1 — Direct Drivers

| Driver | Definition | Why It Drives CR₈ |
|--------|-----------|-------------------|
| **User Self-Selection** | Do only likely-eligible users attempt the check? | Better messaging about requirements → better self-selection → higher pass rate |
| **Eligibility Criteria Strictness** | Bank minimum salary, credit score thresholds | ❌ External — bank policies |

### L2 — Feature-Level Levers

| L2 Lever | Feature on Site/App | How It Affects CR₈ |
|----------|--------------------|--------------------|
| **Prerequisites Messaging** | "Minimum requirements" shown before starting check | `finance_requirements_open` event — users who read this first self-qualify |
| **Form Abandonment** | `eligibility_check_cancel` during the flow | Track at which `question_id` users cancel → find the scaring question |
| **Salary Input** | Monthly salary field | If most cancellations happen at salary → users realize they don't meet minimum |
| **SIMAH Consent** | Credit bureau check consent | Users uncomfortable with credit check → cancel |

---

## CR₉ — Arib Check → OTP Success

> **Focus**: What % of Arib OTP requests succeed?
> **Mixpanel**: `arib_check` → `arib_response`
> **Current**: Unknown

### L2 — Feature-Level Levers

| L2 Lever | Feature | How It Affects CR₉ |
|----------|---------|-------------------|
| **OTP Delivery Speed** | SMS delivery to user's phone | Delays → user gives up |
| **OTP Entry UX** | Field for entering the code | Auto-read, paste support, clear timer |
| **Retry Mechanism** | "Resend OTP" functionality | Failed first attempt shouldn't be a dead-end |
| **Phone Number Accuracy** | User's registered phone matches current phone | Wrong number = OTP never arrives |
| **Session Timeout** | Arib verification window | If verification takes too long, session may expire |

---

## Cross-CR Correlation Hypotheses

> These are **hypotheses** about how actions in one stage amplify conversion in downstream stages. Testable via Mixpanel cohort analysis.

| Hypothesis | Upstream Action | Downstream CR It Boosts | Logic |
|-----------|----------------|:----------------------:|-------|
| **H1** | `add_favorite` | CR₂ (View→Book) ↑ | Users who favorite a car are mentally bookmarking it for purchase. They've committed partial intent. |
| **H2** | `inspection_view` | CR₂ (View→Book) ↑ | Viewing inspection = building trust = higher booking confidence |
| **H3** | `finance_calculator_open` | CR₂ (View→Book) ↑↑ | Users who discover they can afford the monthly payment convert at much higher rates |
| **H4** | `finance_calculator_interact` | CR₄ᵦ (Checkout→Finance Form) ↑ | Users who deeply engaged with calculator enter checkout with clearer expectations |
| **H5** | `compare_car_select` | CR₂ (View→Book) ↑ | Users who compare are in the decision-making phase. Comparison resolves "which one?" → booking |
| **H6** | `eligibility_check_complete` (eligible) | CR₅ᵦ (Finance Form→Order) ↑↑ | Pre-qualified users know they'll be approved → higher completion confidence |
| **H7** | `save_search_click` | CR₁ (Session→View) ↑ | Saved search = return visit = another session with immediate car views |
| **H8** | `notification_popup_response` (yes) | CR₁ (Session→View) ↑ | Opted-in users receive car alerts → higher return visit rate → more car views |
| **H9** | `car_share` | CR₂ (View→Book) ↑ | Sharing = seeking social validation = closer to decision |
| **H10** | `marketing_theme_click` | CR₂ (View→Book) ↑ | Users who engage with promotions have a price incentive that tips the conviction balance |
| **H11** | `recommendation_car_clicked` | CR₂ (View→Book) ↑ | Recommendations surface well-matched cars → higher relevance → higher conviction |
| **H12** | `usp_view` | CR₂ (View→Book) ↑ | USPs address return/warranty anxiety → process confidence → booking |

---

## Summary: What Shopping Team Can Directly Move

| CR | Current | Top 3 Levers Shopping Owns |
|----|---------|---------------------------|
| **CR₁** Session→View | -- | Search relevance UX · Zero-result fallbacks · Homepage entry point CTR |
| **CR₂** View→Book | **2.6%** | Finance calc visibility · Inspection inline summary · Price/monthly display |
| **CR₃** Book→Checkout | ~100% | Login friction · Pre-checkout clarity · Working hours handling |
| **CR₄ₐ** Cash Form | -- | Form field count · Pre-fill · City availability |
| **CR₅ₐ** Cash Payment | **26%** | Payment method variety · Error recovery UX · Deposit transparency |
| **CR₄ᵦ** Finance Form | -- | Step progress UX · Document requirements upfront · Calculator-to-checkout path |
| **CR₅ᵦ** Finance Order | **25%** | Arib OTP UX · Rejection recovery · Auto-try next bank |
| **CR₄꜀** Tamara Widget→Form | **19%** | Widget info quality · Pre-qualification messaging · Inline form |
| **CR₅꜀** Tamara Approval | **7%** | Pre-qualification filter · Decline recovery · ❌ Mostly external |
| **CR₄ᵈ** Amwal Widget→Form | **9%** | Widget clarity · Brand trust signals · Total amount transparency |
| **CR₅ᵈ** Amwal Approval | **14%** | Decline recovery · ❌ Mostly external |

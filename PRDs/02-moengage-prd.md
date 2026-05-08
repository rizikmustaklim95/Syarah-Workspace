# Cross-Channel Retention & Retargeting — Product Requirements Document

> **Date**: April 2, 2026
> **Status**: Draft — Code-Verified ✅
> **Owner**: Marketing & Product
> **Related**: [Referral Program PRD](./01-referral-program-prd.md) · [Trackier Affiliate PRD](../Trackier%20Affiliate%20Program/01-affiliate-program-prd.md)
> **Source**: [MoEngage Event Framework Sheet](https://docs.google.com/spreadsheets/d/1yL9yiLzGVZMksDf1F4i1kwumZwaOdyJ07Vvf0jOzbT8/edit?gid=631394559#gid=631394559)

---

## 1. Problem Statement & Personas

### 1.1 Problem

Syarah has **no automated, behavior-based re-engagement system**. Every month, millions of users browse cars, start checkouts, save favorites, and then leave — with no personalized follow-up.

| Funnel Stage | Volume (Monthly) | Drop-off |
|---|---:|---|
| Car detail views | 5.76M | — |
| Checkout starts | 193K | **96.7% drop** from car views |
| Orders placed (all types) | ~15K | **92% drop** from checkouts |
| Sell-car starts | 134K | — |
| Sell-car appointments booked | 2.2K | **98.4% drop** from starts |

When a user views a Toyota Camry, starts a checkout but doesn't finish, or saves a car and never returns — Syarah sends **nothing**. No "Still interested?" push. No abandoned checkout SMS. No price-drop alert. No personalized WhatsApp.

**MoEngage is already installed** on mobile and tracks **37 events** (code-verified). The website has **zero** MoEngage integration (confirmed: `syarah_react` has zero MoEngage references). Marketing depends entirely on engineering for every campaign. The goal is to close these gaps so marketing can independently build behavior-based cross-channel campaigns.

### 1.2 Personas

#### Marketing Performance Manager (Reham)
- **Who**: Marketing team member responsible for campaign ROI
- **Goal**: Build and launch personalized re-engagement campaigns without engineering support
- **Jobs to be done**:
  1. Create user segments based on behavior (abandoned checkout, saved car, repeat browser)
  2. Build automated journey flows (trigger → wait → message → check conversion)
  3. Personalize message content (car name, price, image, payment method)
  4. Run A/B tests on message timing, channel, and content
  5. Measure campaign performance: open rates, click-through, conversions, revenue recovered

#### Marketing Director (Ayman)
- **Who**: Head of marketing
- **Goal**: Reduce customer acquisition cost and increase LTV through retention
- **Jobs to be done**:
  1. See ROI of retention vs. acquisition spend
  2. Approve campaign strategies and budgets
  3. Monitor key retention metrics: DAU/MAU, repeat visit rate, re-engagement conversion rate

#### Customer (Car Buyer / Seller)
- **Who**: Any Syarah user
- **Goal**: Buy or sell a car with a great experience
- **Jobs to be done**:
  1. Receive relevant, timely notifications about cars they were interested in
  2. Get reminded about incomplete actions (abandoned checkout, unfinished finance application)
  3. Be notified about price drops on saved or viewed cars
  4. Not be spammed with irrelevant messages

#### Shopping Funnel Tech Lead (Ahmad Marzouq)
- **Who**: Tech lead responsible for frontend and mobile analytics
- **Goal**: Implement tracking changes with minimal risk to existing analytics
- **Jobs to be done**:
  1. Add missing events and attributes to MoEngage without breaking Mixpanel/GA4/Firebase
  2. Integrate MoEngage Web SDK on syarah.com
  3. Implement server-side event forwarding from backend

### 1.3 Business Rules

| Rule | Detail |
|------|--------|
| **Channel priority** | Push notification → In-app → WhatsApp → SMS (cheapest first) |
| **Frequency cap** | Maximum 2 push notifications per day, 1 WhatsApp per week per user |
| **Quiet hours** | No messages between 10 PM – 8 AM (AST) |
| **Opt-out** | Users must be able to opt-out per channel; WhatsApp requires explicit opt-in |
| **Personalization minimum** | Every message must include at least one personalized element (car name, price, or user name) |
| **PDPL compliance** | User behavior data must align with Syarah's PDPL consent framework (already implemented) |

---

## 2. Current Platform Capabilities

### 2.1 MoEngage — Mobile App (KMP)

MoEngage is integrated via `MoEngageAnalyticAdapter` on both iOS and Android through the KMP shared analytics layer. Events flow through `AnalyticsEventDispatcher` to multiple adapters simultaneously (Mixpanel, Firebase, MoEngage, Adjust).

| Feature | Current State | Details |
|---------|--------------|---------|
| SDK Integration | ✅ Live (iOS + Android) | `MoEngageAnalyticAdapter.kt` on both platforms |
| Event Tracking | ✅ **37 events** (code-verified) | NOT same as Mixpanel — several events are missing (see Section 3.1) |
| User Identity | ⚠️ Partial | Sets: `uuid`, `user_id`, `ui_language`, `environment`, `app_agent`. **Missing**: `phone_number`, `country`, `platform` |
| Push Notifications | ✅ Available | Token registered, campaigns can be sent from MoEngage dashboard |
| In-App Messaging | ✅ Available | Can target by user segment and behavior |
| WhatsApp Opt-in | ✅ Active | `ShouldShowWhatsappNotificationUseCase` with smart display logic |
| Event Mappers | ✅ Active | Dedicated mappers in `platform/moengage/mapper/` per event |

### 2.2 MoEngage — Website (syarah.com)

| Feature | Current State |
|---------|--------------|
| SDK Integration | ❌ **Not integrated** — zero MoEngage code in `syarah_react` repo |
| Event Tracking | ❌ None |
| Web Push Notifications | ❌ None |
| User Identity | ❌ Website users are invisible to MoEngage |

### 2.3 Notifications Service (Existing Backend Infrastructure)

| Feature | Current State |
|---------|--------------|
| SMS Delivery | ✅ Active — multi-vendor with failover, rate limiting, queue |
| WhatsApp Delivery | ✅ Active — via Infobip (OTP and promotional messages) |
| Push Notifications | ✅ Active — via MoEngage SDK (mobile only) |
| Email | ❌ Not available |
| Template Management | ✅ Active — WhatsApp templates managed via Infobip portal |

### 2.4 MoEngage ↔ Infobip Connector

MoEngage can connect to Infobip to deliver WhatsApp and SMS campaigns:

```
MoEngage Dashboard
    ├── Segment users by behavior
    ├── Design journey workflows
    └── Trigger cross-channel messages
         ├── Push Notification → MoEngage SDK (direct, free)
         ├── In-App Message → MoEngage SDK (direct, free)
         ├── WhatsApp → MoEngage → Infobip API → User (~0.25 SAR/msg)
         └── SMS → MoEngage → Infobip API → User (~0.15 SAR/msg)
```

> [!IMPORTANT]
> The MoEngage ↔ Infobip connector is a **dashboard-level integration** (API key exchange) — no engineering work needed. MoEngage documentation: [Infobip Integration](https://docs.moengage.com/docs/infobip-integration).

---

## 3. What Is Currently Implemented

### 3.1 Event Tracking — What MoEngage Has vs. What It's Missing

The marketing team submitted ~25 events via the [MoEngage Event Framework Sheet](https://docs.google.com/spreadsheets/d/1yL9yiLzGVZMksDf1F4i1kwumZwaOdyJ07Vvf0jOzbT8/edit?gid=631394559#gid=631394559). Most events already exist in the codebase — just not all are routed to MoEngage.

#### Events Already in MoEngage (37 events — Code-Verified ✅)

These are confirmed in `MoEngageAnalyticAdapter.kt` on both iOS and Android:

| Marketing Sheet Name | Our Event Name | In MoEngage? |
|---|---|:---:|
| `view_car` | `car_view` | ✅ |
| `search_car` | `search` | ✅ |
| `filter_applied` | `filter_search` | ✅ |
| `login` | `user_login` | ✅ |
| `signup_completed` | `user_signup` | ✅ |
| `start_checkout` | `checkout` | ✅ |
| `order_created` (cash) | `cash_order_submit` | ✅ |
| `order_created` (bank finance) | `finance_order_submit` | ✅ |
| `financing_started` | `finance_form_submit` | ✅ |
| `financing_doc_uploaded` | `order_document_upload` | ✅ |
| `book_car` | `book_car` | ✅ |
| `add_favorite` | `add_favorite` | ✅ |
| `sell_car_started` | `sell_car_started` | ✅ |
| `sell_car_appointment_book` | `sell_car_appointment_book` | ✅ |
| — | `screen_view`, `car_share`, `cash_form_submit`, `inspection_view`, `online_contact`, `marketing_theme_click`, `recommendation_car_clicked`, `recommendation_listing_page_viewed`, `usp_view`, `notification_popup_response/shown`, `notification_whatsapp_open/unsubscribe`, sell-car flow events (8 events), finance pre-checkout events, `InAppWebViewEvent` | ✅ |

> [!NOTE]
> Two events are **intentionally disabled** (commented out): `inspection_image_view` and `recommendation_section_appeared`.

#### Events Missing from MoEngage (Exist in Mixpanel/Firebase)

| Event | Where It Exists Already | Priority |
|---|---|---|
| `DynamicFinanceOrderSubmit` (Tamara, Amwal, Tabby orders) | Mixpanel ✅, Firebase ✅, Adjust ✅, **MoEngage ❌** | 🔴 Critical |
| `DynamicFinanceFormSubmit` (BNPL form submissions) | Mixpanel ✅, Firebase ✅, **MoEngage ❌** | 🟡 High |
| `DynamicFinanceWidgetClick` | Mixpanel ✅, **MoEngage ❌** | 🟢 Low |
| `browse_cars`, `user_logout`, `validation_error` | Mixpanel ✅, **MoEngage ❌** | 🟢 Low |
| `360_view`, `inspection_share` | Mixpanel ✅, **MoEngage ❌** | 🟢 Low |

> [!WARNING]
> **Critical gap**: `DynamicFinanceOrderSubmit` handles **ALL BNPL orders** — `tamara_order_submit`, `amwal_order_submit`, `tabby_order_submit`, and any future finance partner. The `eventName` field is dynamic, resolving to the correct partner name. Without this, MoEngage misses **~3,400+ orders/month** (Tamara 2.2K + Amwal 1.2K) and can't measure campaign conversion for BNPL orders.

#### Events That Don't Exist Anywhere (Need New Code)

| Event | Description | Priority |
|---|---|---|
| `checkout_abandoned` | User starts checkout but doesn't complete | 🔴 Critical |
| `cart_abandoned` | User books car but doesn't proceed to checkout | 🔴 Critical |
| `payment_abandoned` | User submits form but doesn't complete payment | 🟡 High |
| `lead_abandoned` | User starts finance but doesn't complete | 🟡 High |

#### Backend Events (Server-Side Only)

| Event | When It Happens | Current State |
|---|---|---|
| `financing_approved` | Bank approves via ARIB | ❌ Not tracked in MoEngage |
| `financing_rejected` | Bank rejects via ARIB | ❌ Not tracked |
| `delivery_scheduled` | Status → `DELIVER_CAR` (8) | ❌ Not tracked |
| `delivery_completed` | Status → `RECEIVING_CAR` (15) | ❌ Not tracked |
| `sale_completed` | Status → `COMPLETED` (9) | ❌ Not tracked |
| `order_cancelled` | Status → `CANCELLED` (10) or `RETURN_DEPOSIT` (12) | ❌ Not tracked |

### 3.2 User Profile Attributes — What's Set vs. What's Missing

`AppSuperProprieties` (the shared data class) provides these fields to ALL analytics adapters: `uuid`, `uniqueId`, `userId`, `mobileNumber`, `language`, `country`, `environment`, `platform`, `appAgent`.

**What MoEngage's `setSuperProperties` actually sets** (code-verified):
`uuid`, `user_id`, `ui_language`, `environment`, `app_agent` — and identifies by `uniqueId`

**What Mixpanel's `setSuperProperties` sets** (for comparison):
`uuid`, `unique_id`, `ui_language`, **`country`**, `app_agent`, `environment`, **`platform`**, `mp_lib`

| Attribute | In MoEngage? | Available in Code? | Gap |
|---|:---:|:---:|---|
| `user_id`, `uuid`, `ui_language`, `environment`, `app_agent` | ✅ | ✅ | None |
| `mobileNumber` (phone) | ❌ | ✅ `appPref.getPhoneNumber()` | **1-line fix** |
| `country` (user_city) | ❌ | ✅ `appPref.getCountry()` | **1-line fix** |
| `platform` | ❌ | ✅ `getPlatform().platformName.name` | **1-line fix** (Mixpanel already sets it) |
| `whatsapp_optin` | ❌ | ⚠️ Order-level field only (on `CashFormSubmitRemoteData`, `DynamicFinanceFormRequestDto`) — not a user profile attribute | Needs mapping logic |
| `last_viewed_car_id` | ❌ | N/A | Needs new code in `CarViewEvent` handler |

> [!TIP]
> **Quick win**: `mobileNumber`, `country`, and `platform` require only **3 lines of code** — literally copy the pattern from Mixpanel's adapter.

### 3.3 Technical Summary

| Component | Detail |
|-----------|--------|
| Mobile analytics layer | `AnalyticsEventDispatcher` → fans out to Mixpanel, Firebase, MoEngage, Adjust adapters |
| MoEngage adapter (iOS) | `core/analytics/src/iosMain/kotlin/.../MoEngageAnalyticAdapter.kt` |
| MoEngage adapter (Android) | `core/analytics/src/androidMain/kotlin/.../MoEngageAnalyticAdapter.kt` |
| Super properties | `AppSuperProprieties` in `AnalyticEventSuperProperties.kt` (lines 37-48) |
| Website frontend | React (`syarah_react` repo) — zero MoEngage integration |
| Backend order model | `OrderCarOnline.php` — status changes trigger hooks at `beforeSave` (line 1191) |
| Backend S2S pattern | Trackier postback at `OrderCarOnline.php` lines 1691-1708, config at `params.php` line 575 |
| Backend S2S logging | `MongoTrackierLog` class → `mongo_trackier_log` MongoDB collection |
| Order status constants | `Constants.php` lines 2930-2947 (16 statuses) |
| WhatsApp infrastructure | Infobip integration in Notifications Service (template management, conversations API) |

---

## 4. Solutions for New Requirements

### Requirement 1: Add Missing BNPL Order Events to MoEngage (Mobile)

**Problem**: `DynamicFinanceOrderSubmit` — which handles ALL Tamara, Amwal, and Tabby orders — goes to Mixpanel, Firebase, and Adjust but is **completely absent** from MoEngage. This means MoEngage can't track ~3,400+ BNPL orders/month or measure campaign conversion for BNPL.

> [!NOTE]
> `add_favorite` was initially thought to be missing. **Code verification confirmed it IS already tracked** (iOS line 122, Android line 63). No work needed.

#### Solution

Add 3 event handlers to `MoEngageAnalyticAdapter.kt` on both iOS and Android:

```kotlin
// In trackEvent(event: EventBased) when() block:
is DynamicFinanceOrderSubmit -> {
    trackEvent(event.eventName, event.toMap())
}
is DynamicFinanceFormSubmit -> {
    trackEvent(event.eventName, event.toMap())
}
is DynamicFinanceWidgetClick -> {
    trackEvent(event.eventName, event.toMap())
}
```

**Files**:
- `core/analytics/src/iosMain/kotlin/com/app/syarah/analytic/events/platform/MoEngageAnalyticAdapter.kt`
- `core/analytics/src/androidMain/kotlin/com/app/syarah/analytic/events/MoEngageAnalyticAdapter.kt`
- Imports needed: `DynamicFinanceOrderSubmit`, `DynamicFinanceFormSubmit`, `DynamicFinanceWidgetClick`
- Reference: Mixpanel adapter already handles all three (iOS lines 202-211)

**Properties on `DynamicFinanceOrderSubmit`**: `postId`, `orderId`, `userId`, `type`, `status`, `rejectionReason`, `userCity`, `totalAmount`, `platform`, `eventName`

**UAT**:
1. Log in to the mobile app
2. Complete a Tamara checkout flow
3. Open MoEngage dashboard → User Activity
4. ✅ Verify `tamara_order_submit` event appears with correct `orderId`, `postId`, `totalAmount`
5. ✅ Repeat with Amwal → verify `amwal_order_submit`
6. ✅ Test on both iOS and Android
7. ✅ Verify existing Mixpanel/Firebase/Adjust tracking is unaffected

---

### Requirement 2: Add User Profile Attributes to MoEngage (Mobile)

**Problem**: `phone_number`, `country`, and `platform` exist in Mixpanel but NOT in MoEngage. Without `phone_number`, MoEngage can't send WhatsApp/SMS campaigns via Infobip. Without `country`, no location-based segmentation.

#### Solution

In `setSuperProperties` of both MoEngage adapters, add these lines:

```kotlin
// Quick fix: add after existing setUserAttribute calls
moe.setUserAttribute("phone_number", appSuperProprieties.mobileNumber)
moe.setUserAttribute("country", appSuperProprieties.country)
moe.setUserAttribute("platform", appSuperProprieties.platform)
```

**Files**:
- iOS adapter: `setSuperProperties` (around line 312)
- Android adapter: `setSuperProperties` (around line 278)
- Reference: Mixpanel iOS adapter line 349 (`"platform" to getPlatform().platformName.name`)

**UAT**:
1. Log in with a test account
2. Open MoEngage → User Profile
3. ✅ `phone_number` shows correct phone
4. ✅ `country` shows correct country
5. ✅ `platform` shows `ios` or `android`
6. Log out → ✅ Verify `reset()` clears user (calls `moe.resetUser()`)
7. ✅ Test on both platforms

---

### Requirement 3: Set `last_viewed_car_id` on Car View

**Problem**: Marketing wants personalized push notifications featuring the last car the user viewed. MoEngage doesn't know which car a user last viewed.

#### Solution

In the MoEngage adapter, when `CarViewEvent` is tracked, also update the user attribute `last_viewed_car_id` with the car's `post_id`.

**Files**: Same MoEngage adapters on both platforms — inside the `CarViewEvent` handling block.

**UAT**:
1. View Car A → check MoEngage → ✅ `last_viewed_car_id` = Car A's ID
2. View Car B → ✅ updated to Car B's ID
3. ✅ Old value replaced, not appended

---

### Requirement 4: Implement Abandoned Funnel Events

**Problem**: Syarah tracks when users **complete** actions, never when they **start and leave**. Without abandoned events, MoEngage can't trigger recovery campaigns.

#### Solution

Implement abandoned funnel events. These are already specified in the [Abandoned Funnel Events Ticket](../../Old%20doc/syarah-frontend-docs/11-analytics-events/jira-tickets/abandoned-funnel-events.md).

| Event | Trigger Logic | Key Params |
|---|---|---|
| `checkout_abandoned` | `checkout` → no `*_order_submit` within session/page exit | `post_id`, car details, `booking_type` |
| `cart_abandoned` | `book_car` → no `checkout` within session | `post_id`, car details |
| `payment_abandoned` | `cash_form_submit` → no `cash_order_submit` within session | `order_id`, `total_amount` |
| `lead_abandoned` | Finance started → not completed | `post_id`, `booking_type`, `last_completed_step` |

> [!IMPORTANT]
> **Implementation approach decision needed**:
> 1. **Client-side timers** — fire "abandoned" event if user doesn't progress within X minutes (simpler, less reliable)
> 2. **Server-side batch job** — scheduled job compares events to find incomplete funnels (more reliable, slight delay)
>
> Recommendation: **Server-side** for reliability. MoEngage campaign triggers typically have delays anyway (e.g., "2 hours after checkout").

---

### Requirement 5: MoEngage Web SDK Integration

**Problem**: MoEngage is absent from the website. 70%+ of Syarah's traffic is web. Without web integration, marketing can't retarget the majority of users.

#### Solution

Integrate the MoEngage Web SDK into syarah.com (React — `syarah_react` repo):

| Step | What | Priority |
|------|------|----------|
| 1 | SDK installation + initialization (script tag or npm) | 🔴 Critical |
| 2 | User identity — on login, call `moengage.add_unique_user_id(user_id)` to link web ↔ mobile | 🔴 Critical |
| 3 | Route priority events to MoEngage: `car_view`, `checkout`, `book_car`, `add_favorite`, `search`, all `*_order_submit` | 🔴 Critical |
| 4 | Web push notification setup (service worker + opt-in prompt) | 🟡 High |
| 5 | Remaining event forwarding | 🟢 Medium |

> [!WARNING]
> **Cross-device identity**: When a user logs in on both mobile and web, MoEngage must merge their profiles. Use the **same `user_id`** on both platforms. Different identifiers = duplicate profiles = duplicate messages.

---

### Requirement 6: Backend Server-Side Events to MoEngage

**Problem**: Events like `financing_approved`, `delivery_completed` happen in the backend. They never pass through the user's device. Without these, marketing can't trigger lifecycle campaigns.

#### Solution

Send events from the Syarah backend directly to the MoEngage Server API, using the **exact same architecture as the Trackier postback**.

```
Order Status Change (MySQL)
    ↓
OrderCarOnline->beforeSave (line 1191: $this->isChanged('status'))
    ↓
MoEngageService->sendEvent()
    ↓
HTTP POST → https://api-04.moengage.com/v1/event/{app_id}
    ↓
Log to MongoDB (MongoMoEngageLog — same pattern as MongoTrackierLog)
```

**Order Status → MoEngage Event Mapping** (Constants.php, code-verified ✅):

| Status ID | Constant | Arabic | MoEngage Event |
|:---:|---|---|---|
| 3 | `ORDER_CAR_ONLINE_STATUS_DOWN_PAYMEN` | دفع العربون | `order_deposit_paid` |
| 4 | `ORDER_CAR_ONLINE_STATUS_RESERVE_CAR` | حجز السيارة | `car_reserved` |
| 8 | `ORDER_CAR_ONLINE_STATUS_DELIVER_CAR` | شحن السيارة | `delivery_scheduled` |
| 9 | `ORDER_CAR_ONLINE_STATUS_COMPLETED` | مكتمل | `sale_completed` |
| 10 | `ORDER_CAR_ONLINE_STATUS_CANCELLED` | ملغى | `order_cancelled` |
| 12 | `ORDER_CAR_ONLINE_STATUS_RETURN_DEPOSIT` | ارجاع عربون | `order_cancelled` |
| 13 | `ORDER_CAR_ONLINE_STATUS_READY_FOR_DELIVER` | جاهزة للتسليم | `delivery_ready` |
| 15 | `ORDER_CAR_ONLINE_STATUS_RECEIVING_CAR` | استلام السيارة | `delivery_completed` |
| — | ARIB callback (finance) | — | `financing_approved` / `financing_rejected` |

**Implementation**:

| Layer | Change | Reference |
|-------|--------|----------|
| **Backend** | Create `MoEngageService` class wrapping MoEngage Server API | Pattern: `OrderCarOnline.php` lines 1691-1708 |
| **Backend** | Hook into `beforeSave` status change detection | `OrderCarOnline.php` line 1191 |
| **Config** | Add MoEngage API key + app ID to `common/config/params.php` | Pattern: `AffiliateTrackier` config at line 575 |
| **Logging** | Log to MongoDB | Pattern: `MongoTrackierLog` → `mongo_trackier_log` |

---

### Requirement 7: MoEngage ↔ Infobip WhatsApp Configuration

**Problem**: MoEngage needs to send WhatsApp messages through Infobip. This is a dashboard configuration — **no engineering work**.

#### Solution (Marketing Task — No Code)

1. In MoEngage Dashboard → Settings → Channels → WhatsApp → configure Infobip as delivery partner
2. Create pre-approved WhatsApp message templates in Infobip:

| Template | Content | Variables |
|---|---|---|
| `abandoned_checkout` | "مرحباً {name}! لا تزال {car_make} {car_model} بانتظارك. أكمل طلبك: {link}" | name, car_make, car_model, link |
| `delivery_reminder` | "تهانينا! تم تحديد تاريخ تسليم سيارتك {car_make} {car_model}: {date}" | car_make, car_model, date |
| `price_drop` | "🔔 انخفض سعر {car_make} {car_model} من {old_price} إلى {new_price} ريال" | car_make, car_model, old_price, new_price |
| `appointment_reminder` | "تذكير: موعد فحص سيارتك غداً {date} الساعة {time}. الموقع: {location}" | date, time, location |

> [!IMPORTANT]
> WhatsApp Business templates require **Meta/WhatsApp approval** (1–2 weeks). Submit templates through Infobip early. Templates must be in Arabic and English.

---

## 5. Campaign Use Cases (What Marketing Will Build)

### 5.1 Abandoned Checkout Recovery

```mermaid
graph LR
    A["User starts checkout"] --> B["No order within 2hrs"]
    B --> C["Push: 'Still interested in this\n2024 Toyota Camry?'"]
    C --> D{Opened?}
    D -->|No| E["WhatsApp after 24hrs"]
    D -->|Yes| F["Check conversion"]
    E --> F
```

| Element | Detail |
|---------|--------|
| **Trigger** | `checkout` event fired, no `*_order_submit` within 2 hours |
| **Channels** | Push (2hr) → WhatsApp (24hr if push not opened) |
| **Personalization** | Car make, model, year, price, image |
| **Expected impact** | 3–5% recovery → ~290–480 additional orders/month |

### 5.2 Sell-Car Appointment Reminder

| Element | Detail |
|---------|--------|
| **Trigger** | `sell_car_appointment_book` + appointment datetime |
| **Channels** | SMS (24hr before) + Push (1hr before) |
| **Personalization** | Date, time, location, map link |
| **Expected impact** | Reduce 88% cancellation rate by 10–15% |

### 5.3 Finance Application Follow-Up

| Element | Detail |
|---------|--------|
| **Trigger** | `finance_form_submit` but no `finance_order_submit` within 24 hours |
| **Channels** | Push → WhatsApp (escalation) |
| **Personalization** | Car name, estimated monthly payment |
| **Expected impact** | 5–8% recovery from 40K monthly starts |

### 5.4 Post-Delivery Re-engagement

```mermaid
graph LR
    A["Car delivered"] --> B["Day 3: NPS survey"]
    B --> C["Day 7: Referral invitation"]
    C --> D["Day 30: Check-in"]
    D --> E["Day 90: Service reminder"]
```

| Element | Detail |
|---------|--------|
| **Trigger** | `delivery_completed` backend event (status → `RECEIVING_CAR`) |
| **Channels** | Push + WhatsApp sequence |
| **Dependency** | Backend S2S event (Requirement 6) |

### 5.5 Inactive User Win-Back

| Element | Detail |
|---------|--------|
| **Trigger** | User was active (3+ sessions) but no app open in 14 days |
| **Channels** | Push + SMS (if push fails) |
| **Personalization** | Last viewed car, new matching inventory |
| **Expected impact** | 8–12% reactivation rate |
| **Dependency** | MoEngage inactivity segment (built-in feature — no code) |

### 5.6 Wishlist Price Drop Alert

| Element | Detail |
|---------|--------|
| **Trigger** | Car price drops + user has it in favorites |
| **Channels** | Push + In-app |
| **Personalization** | Car name, old price, new price, savings amount |
| **Dependency** | Backend event: `price_drop` with `post_id` (server-side) |

### Campaign Priority Matrix

| Campaign | Priority | Revenue Impact | Effort | Dependencies |
|----------|----------|:---:|---|---|
| Abandoned Checkout Recovery | 🔴 Critical | 💰💰💰 | Medium | Abandoned events |
| Sell-Car Appointment Reminder | 🔴 Critical | 💰💰 | Small | Appointment data |
| Finance Follow-Up | 🟡 High | 💰💰 | Medium | Timer-based segments |
| Post-Delivery Re-engagement | 🟡 High | 💰💰 | Medium | Backend events |
| Inactive User Win-Back | 🟢 Medium | 💰 | Small | MoEngage built-in |
| Wishlist Price Drop | 🟢 Medium | 💰💰 | Medium | Backend event |

---

## 6. Integration Architecture

### 6.1 Current State (Mobile Only)

```
                     Mobile App (KMP)
                           │
              AnalyticsEventDispatcher
                    ┌──────┼──────┐
                    │      │      │
               Mixpanel  Firebase  MoEngage
                                     │
                              Push + In-App
```

### 6.2 Target State (Full Cross-Channel)

```
            Mobile App (KMP)          syarah.com (Web)
                  │                         │
     AnalyticsEventDispatcher       MoEngage Web SDK
          ┌───────┼──────┐                  │
          │       │      │                  │
     Mixpanel  Firebase  MoEngage ─────────┘
                           │
                    ┌──────┼──────┐
                    │      │      │
              Push (SDK) In-App  Journeys
                         (SDK)     │
                            ┌──────┼──────┐
                            │      │      │
                         WhatsApp  SMS   Web Push
                            │      │
                        Infobip  Infobip

     Syarah Backend (PHP)
          │
     Order Status Changes ──→ MoEngage Server API
```

### 6.3 What MoEngage Does NOT Replace

| Platform | Role | Stays? |
|----------|------|:------:|
| **Mixpanel** | Primary analytics — funnels, user tracking, session replay | ✅ |
| **GA4/GTM** | Google Ads conversion tracking, audience building | ✅ |
| **Firebase** | Mobile app analytics, crash reporting | ✅ |
| **Adjust** | Mobile attribution — which ads drive installs | ✅ |

MoEngage **adds**: behavior-triggered push, abandoned checkout campaigns, personalized in-app messages, user segmentation, cross-channel journey orchestration, and self-service campaign builder for marketing.

---

## 7. Tickets That Depend on Discussions

### Discussion 1: Event Naming Alignment

**Who**: PM + Marketing (Reham) + Tech Lead (Ahmad)

**Decision needed**: Marketing's sheet uses different event names than our code (`view_car` vs `car_view`, `car_make` vs `post_make`). Can marketing use our existing names? Renaming would break historical data across Mixpanel, GA4, Firebase.

### Discussion 2: Backend Events Approach

**Who**: PM + Leads & Orders Tech Lead (Lina) + Tech Lead (Ahmad)

**Decision needed**: For `financing_approved`, `delivery_completed`, etc.:
- **Option A** (Frontend): Fire event when user visits tracking page and sees new status. Simpler, only fires if user opens app.
- **Option B** (Backend S2S): Send from backend to MoEngage Server API. More reliable — fires regardless of user activity.

**Recommendation**: **Option B** (server-side). These events are the foundation of critical campaigns. They MUST fire reliably.

### Discussion 3: MoEngage Web Priority

**Who**: PM + Marketing Director (Ayman) + Tech Lead (Ahmad)

**Decision needed**: Is web MoEngage integration priority for this quarter? Over 70% of traffic is web.

### Discussion 4: Missing Properties Priority

**Who**: PM + Marketing (Reham)

**Decision needed**: Which are critical for launch campaigns?
- `car_category` (SUV/Sedan) — not on `car_view` or orders
- `coupon_used` — not tracked
- `finance_partner` (bank name) — not tracked

### Discussion 5: WhatsApp Opt-in Mapping

**Who**: PM + Tech Lead (Ahmad)

**Decision needed**: `whatsapp_optin` only exists as an order-level field (captured at checkout). How to map it to a user profile attribute?
- **Option A**: Set user attribute when first order has `whatsapp_optin = 1`
- **Option B**: Add explicit WhatsApp opt-in prompt in app settings

---

## 8. Summary & Prioritization

| # | Requirement | Priority | Effort | Team |
|---|------------|----------|--------|------|
| 1 | Add BNPL order events to MoEngage adapter (mobile) | 🔴 Critical | Small | Mobile |
| 2 | Add user profile attributes to MoEngage (mobile) | 🔴 Critical | Small | Mobile |
| 3 | Set `last_viewed_car_id` on car view | 🟡 High | Small | Mobile |
| 4 | Abandoned funnel events | 🔴 Critical | Large | Mobile + Frontend |
| 5 | MoEngage Web SDK integration | 🟡 High | Large | Frontend |
| 6 | Backend server-side events to MoEngage | 🟡 High | Medium | Backend |
| 7 | MoEngage ↔ Infobip WhatsApp config | 🔴 Critical | Small | Marketing (no code) |

### Recommended Sequence

1. **First** (Weeks 1–3): Fix mobile gaps → Requirements #1, #2, #3 + Marketing configures Infobip (#7)
2. **Second** (Weeks 4–6): Launch first campaigns on mobile + Implement abandoned events (#4)
3. **Third** (Weeks 7–12): Web SDK (#5) + Backend S2S events (#6) + lifecycle campaigns
4. **Fourth** (Weeks 13+): Advanced campaigns (price drop, new inventory, A/B optimization)

---

## 9. Open Decisions

| # | Decision | Options | Recommendation |
|---|----------|---------|---------------|
| 1 | **Event naming** | Use existing names (`car_view`, `post_make`) vs rename to marketing's names | Use existing — renaming breaks 3+ platforms |
| 2 | **Backend events approach** | Frontend (Option A) vs Server-side S2S (Option B) | Option B — more reliable for lifecycle campaigns |
| 3 | **MoEngage Web priority** | This quarter vs next quarter | This quarter — 70%+ traffic is web |
| 4 | **Abandoned event triggering** | Client-side timers vs server-side batch job | Server-side — more reliable |
| 5 | **User identity key** | Phone number vs Syarah internal user ID | Same `user_id`/`uuid` already used on mobile |
| 6 | **WhatsApp campaign language** | Arabic only vs auto by `ui_language` | Auto by `ui_language` — MoEngage supports conditional content |
| 7 | **Missing properties** | `car_category`, `coupon_used`, `finance_partner` | Marketing to prioritize for Q2 |
| 8 | **WhatsApp opt-in mapping** | Order-level field → user attribute, or new app-level opt-in prompt | Decision needed (see Discussion 5) |

---

## 10. Success Metrics

| Metric | Current | Phase 1 Target | Phase 3 Target |
|--------|:---:|:---:|:---:|
| Checkout → Order conversion | 3.3% | 4.0% | 5.0% |
| Abandoned checkout recovery rate | 0% | 3% | 5% |
| Push notification opt-in rate | Unknown | 40% | 60% |
| Monthly campaigns launched without eng | 0 | 4 | 12+ |
| Sell-car appointment no-show rate | ~88% | 75% | 65% |
| Revenue from MoEngage campaigns (monthly) | 0 SAR | Baseline | +10% |
| Dormant user re-engagement rate | 0% | 8% | 12% |

---

## 11. Dependencies & Blockers

| # | Dependency | Status | Blocks |
|---|-----------|--------|--------|
| 1 | MoEngage workspace credentials | ✅ Available (mobile already integrated) | Nothing |
| 2 | MoEngage Server API key | ⏳ Generate in MoEngage dashboard | Requirement 6 |
| 3 | Infobip API credentials for MoEngage | ⏳ Marketing to configure | Requirement 7 |
| 4 | WhatsApp template approval (Meta) | ⏳ Submit 1–2 weeks before launch | All WhatsApp campaigns |
| 5 | MoEngage Web SDK workspace config | ⏳ MoEngage support to enable | Requirement 5 |
| 6 | Backend team capacity (Lina's team) | ⏳ Sprint planning needed | Requirement 6 |
| 7 | Discussions 1–5 resolution | ⏳ Meetings to schedule | Section 7 dependent tickets |

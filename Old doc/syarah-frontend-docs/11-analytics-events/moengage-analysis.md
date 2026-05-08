# MoEngage Integration — PRD & Action Plan

> **Owner**: Rizik (Shopping Funnel PM)
> **Stakeholders**: Reham (Marketing Performance), Ayman (Marketing Director), Ahmad Marzouq (Tech Lead)
> **Date**: March 25, 2026 (Updated)
> **Source**: [MoEngage Event Framework Sheet](https://docs.google.com/spreadsheets/d/1yL9yiLzGVZMksDf1F4i1kwumZwaOdyJ07Vvf0jOzbT8/edit?gid=631394559#gid=631394559)

---

## 1. Business Objectives

### Why Are We Doing This?

Syarah currently has **no automated, behavior-based re-engagement**. When a user browses cars, starts a checkout, or saves a favorite — and then leaves — we have no way to bring them back with a personalized message. MoEngage is already installed on the mobile app but underutilized. Closing these gaps enables marketing to run campaigns that directly impact revenue.

### Business Goals

| # | Objective | How MoEngage Helps | Metric to Track |
|---|---|---|---|
| 1 | **Recover lost revenue from drop-offs** | Our detail→checkout conversion is 3.3% (193K checkouts from 5.8M car views). Even a small improvement through personalized push notifications ("Still interested in this Toyota Camry?") drives significant revenue | Checkout conversion rate improvement |
| 2 | **Reduce customer acquisition cost (CAC)** | Re-engaging existing users who already showed intent is far cheaper than acquiring new users through paid ads | CAC reduction via re-engagement vs. paid channels |
| 3 | **Increase customer lifetime value (LTV)** | Segmenting users by behavior (buyers vs. browsers, preferred car type, preferred payment method) enables targeted campaigns that drive repeat visits and referrals | Repeat purchase rate, app retention |
| 4 | **Improve Sell Your Car conversion** | The sell-car funnel has an 88% cancellation rate after booking. Automated reminders and follow-ups before the appointment can reduce no-shows | Sell-car completion rate improvement |
| 5 | **Enable cross-channel engagement** | MoEngage connects to Infobip for WhatsApp/SMS, allowing marketing to reach users across push, in-app, WhatsApp, and SMS based on real behavior triggers | Engagement rate across channels |
| 6 | **Give marketing self-service campaign tools** | Today, marketing depends on engineering for every new campaign trigger. With proper MoEngage data, marketing can create and launch campaigns independently | Time-to-launch for new campaigns |

### What Does Success Look Like?

- Marketing can build and launch behavior-based campaigns **without engineering involvement**
- Push notifications are personalized (car name, price, image) instead of generic
- Users who drop off at checkout receive a follow-up within hours
- Sell-car appointment reminders reduce the 88% cancellation rate
- All campaigns are measurable — marketing can see which messages drive actual orders

---

## 2. Background

Marketing wants to use MoEngage for personalized customer engagement — push notifications, in-app messages, SMS/WhatsApp campaigns triggered by user behavior. They submitted an event framework sheet requesting ~25 events and user profile attributes.

After verifying against the codebases, most of what marketing requested **already exists** — the events fire and the data is tracked, just under different names than what the sheet uses.

### Current State

| Platform | MoEngage Status | Events Tracked |
|---|---|---|
| Mobile App (iOS + Android) | ✅ Live | ~40 events, user identity, push notifications |
| Website | ❌ Not integrated | Zero |

---

## 3. Discussions & Questions for Marketing

These must be resolved BEFORE work begins. Schedule a meeting with the listed people.

---

### Discussion 1: Event Naming Alignment

**Who**: Rizik + Reham + Ahmad Marzouq

**Context**: Marketing's sheet uses different event names than what's in our code. Most events already exist — they just have different names:

| Marketing Sheet Name | Our Existing Event Name | Already in MoEngage? |
|---|---|---|
| `view_car` | `car_view` | ✅ Yes |
| `search_car` | `search` | ✅ Yes |
| `filter_applied` | `filter_search` | ✅ Yes |
| `login` | `user_login` | ✅ Yes |
| `signup_completed` | `user_signup` | ✅ Yes |
| `start_checkout` | `checkout` | ✅ Yes |
| `add_to_favorites` | `add_favorite` | ⚠️ In Mixpanel/Firebase but NOT in MoEngage |
| `select_payment_method` | `booking_type` param on `checkout` | ✅ Already a parameter |
| `order_created` | `cash_order_submit` / `finance_order_submit` / `tamara_order_submit` | ✅ Yes |
| `financing_started` | `finance_form_submit` | ✅ Yes |
| `financing_application_submitted` | `finance_order_submit` | ✅ Yes |
| `financing_doc_uploaded` | `order_document_upload` | ✅ Yes |
| `survey_started` | `survey_start` (web) + Survicate SDK (mobile) | ⚠️ Not in MoEngage |
| `survey_completed` | `survey_submit` (web) + Survicate (mobile) | ⚠️ Not in MoEngage |

**Questions for marketing**:
1. Can you use our existing event names instead of renaming? Renaming would break historical data across all platforms (Mixpanel, GA4, Firebase)
2. For `select_payment_method` — the payment method is already captured as `booking_type` on the `checkout` event. Do you need a separate event, or can you segment using this parameter?
3. For surveys — the events exist but go to Survicate, not MoEngage. Do you want us to also send them to MoEngage, or can you configure Survicate's webhook to push to MoEngage? (No code needed for the webhook approach)

---

### Discussion 2: Event Properties Naming

**Who**: Rizik + Reham

**Context**: Same naming issue with properties. Car properties use `post_*` prefix in our code:

| Marketing Sheet Name | Our Existing Property Name | Tracked On |
|---|---|---|
| `car_make` | `post_make` | `car_view`, `checkout`, `book_car`, order events |
| `car_model` | `post_model` | Same |
| `car_year` | `post_year` | Same |
| `car_condition` | `post_condition` (New/Used) | Same |
| `payment_method` | `booking_type` (checkout) + `payment_option` (order submit) | Checkout + order events |
| `revenue` | `total_amount` / `post_price` | Order events |

**Properties NOT currently tracked** (need code changes):
| Property | Notes |
|---|---|
| `car_category` (SUV, Sedan) | Tracked as `category_path` on browse/search but NOT on `car_view` or order events |
| `coupon_used` (true/false) | Not tracked anywhere |
| `finance_partner` (ALJ, Al Jabr) | Not tracked on events |
| `last_funnel_step` | Not tracked |

**Question for marketing**:
1. Can you use `post_make`/`post_model`/`post_year`/`post_condition` and `total_amount`? Or do we need to rename them?
2. Which of the missing properties (`car_category`, `coupon_used`, `finance_partner`, `last_funnel_step`) are critical for the campaigns you want to run?

---

### Discussion 3: User Profile Attributes

**Who**: Rizik + Reham

**Context**: Some attributes already exist, some need to be mirrored from Mixpanel to MoEngage, some need new logic:

| Attribute | Status |
|---|---|
| `user_id` | ✅ Already on MoEngage |
| `uuid` | ✅ Already on MoEngage |
| `ui_language` | ✅ Already on MoEngage |
| `$phone` / `phone_number` | ✅ In Mixpanel — NOT on MoEngage yet |
| `user_city` | ✅ In Mixpanel — NOT on MoEngage yet |
| `wa_promote_optin` | ✅ In Mixpanel — NOT on MoEngage yet |
| `app_version` | ✅ Auto-captured by Mixpanel — NOT on MoEngage |
| `first_source` / `last_source` | ❌ Not tracked anywhere |
| `preferred_car_category` | ❌ Needs logic (derived from browsing behavior) |
| `preferred_payment_method` | ❌ Needs logic |
| `last_viewed_car_id` | ❌ Easy to add on `car_view` |
| `is_buyer` | ❌ Needs backend data |
| `cars_purchased_count` | ❌ Needs backend data |

**Questions for marketing**:
1. Which of the "NOT on MoEngage yet" attributes do you need RIGHT NOW for upcoming campaigns?
2. For `preferred_car_category` and `preferred_payment_method` — these need us to build logic to compute them from user behavior. What campaigns would use these? Is it worth the investment now?
3. For `is_buyer` and `cars_purchased_count` — these need backend data. What's the use case?

---

### Discussion 4: Backend Events — Frontend vs Server-Side

**Who**: Rizik + Lina + Ahmad Marzouq

**Context**: These events happen in the backend (ERP/order system), not in the customer's browser or app:

| Event | When It Happens |
|---|---|
| `financing_approved` | Bank approves via ARIB |
| `financing_rejected` | Bank rejects via ARIB |
| `sale_completed` | Ownership transfer in ERP |
| `delivery_scheduled` | Operations sets delivery date |
| `delivery_completed` | Car handed to customer |

The order tracking page on the website/app **shows** these statuses but doesn't **fire events** when they change. Two options:

- **Option A (Frontend)**: Fire an event when the user visits the tracking page and sees a new status. Simpler but only fires if the user visits the page.
- **Option B (Backend server-to-server)**: Send events directly from backend to MoEngage API when status changes. More reliable — fires even if user doesn't visit the page.

**Question**: Which approach? Option B is better for automated campaigns (e.g., "Your financing was approved! Complete your purchase") but needs backend work from Lina's team.

---

### Discussion 5: MoEngage Web Integration

**Who**: Rizik + Reham + Ahmad Marzouq + Mohamad Rkebat

**Context**: MoEngage is NOT on the website at all. Adding it means:
- Integrating the MoEngage Web SDK
- Sending events to MoEngage from the frontend
- Enabling web push notifications

**Questions**:
1. Is web MoEngage integration a priority for this quarter?
2. What campaigns would marketing run on web that they can't run on mobile?
3. If yes — this is a medium-sized project that needs dedicated sprint capacity

---

## 4. Work That Can Be Assigned Now (No Dependencies)

These tickets don't depend on any discussions. They can go to engineering immediately.

---

### Ticket 1: [Mobile] Add add_favorite Event to MoEngage Adapter

**Background**: The `add_favorite` event fires when a user taps the heart icon to save a car. It currently goes to Mixpanel and Firebase but is NOT sent to MoEngage. Marketing needs this to build campaigns targeting users who saved cars but didn't purchase.

**What to do**: Add `AddFavouriteEvent` handling in the MoEngage adapter on both iOS and Android, similar to how `CarViewEvent` and `CheckoutEvent` are handled.

**Files**:
- `core/analytics/src/iosMain/.../MoEngageAnalyticAdapter.kt` — add case for `AddFavouriteEvent`
- `core/analytics/src/androidMain/.../MoEngageAnalyticAdapter.kt` — same

**UAT**:
1. Log in to the mobile app
2. Tap the heart icon on any car
3. Open MoEngage dashboard → User Activity
4. ✅ Verify `add_favorite` event appears with correct `post_id`
5. ✅ Test on both iOS and Android
6. ✅ Verify it doesn't break existing Mixpanel/Firebase tracking

---

### Ticket 2: [Mobile] Add User Profile Attributes to MoEngage

**Background**: Several user attributes that already exist in Mixpanel are NOT sent to MoEngage. Marketing needs these for user segmentation and campaign targeting.

**What to do**: In the `setSuperProperties` function of both MoEngage adapters, add the following user attributes:
- `phone_number` — from user profile
- `user_city` — from user profile
- `platform` — hardcode `"ios"` or `"android"` per platform
- `app_version` — from app build info

**Files**:
- `core/analytics/src/iosMain/.../MoEngageAnalyticAdapter.kt` → `setSuperProperties`
- `core/analytics/src/androidMain/.../MoEngageAnalyticAdapter.kt` → `setSuperProperties`

**UAT**:
1. Log in to the mobile app with a test account
2. Open MoEngage dashboard → User Profile for this test user
3. ✅ Verify `phone_number` shows the correct phone number
4. ✅ Verify `user_city` shows the correct city
5. ✅ Verify `platform` shows `ios` or `android` correctly
6. ✅ Verify `app_version` shows the current app version
7. Log out → ✅ Verify attributes are cleared / reset
8. ✅ Test on both iOS and Android

---

### Ticket 3: [Mobile] Set last_viewed_car_id on Each Car View

**Background**: Marketing wants to know the last car each user looked at, so they can send personalized push notifications (e.g., "Still interested in this Toyota Camry?"). Currently, MoEngage doesn't know which car a user last viewed.

**What to do**: In the MoEngage adapter, when `CarViewEvent` is tracked, also update the user attribute `last_viewed_car_id` with the car's `post_id`.

**Files**:
- `core/analytics/src/iosMain/.../MoEngageAnalyticAdapter.kt` → inside `CarViewEvent` handling, add `setUserAttribute("last_viewed_car_id", event.postId)`
- Same on Android

**UAT**:
1. Log in to the mobile app
2. View Car A → check MoEngage dashboard → ✅ `last_viewed_car_id` = Car A's ID
3. View Car B → check MoEngage dashboard → ✅ `last_viewed_car_id` updated to Car B's ID
4. ✅ Verify the old value is replaced, not appended
5. ✅ Test on both iOS and Android

---

### Ticket 4: [Mobile] Add Survey Events to MoEngage Adapter

**Background**: Survey events (`survey_start`, `survey_progress`, `survey_submit`) exist on the website and Survicate handles surveys on mobile, but these events are NOT sent to MoEngage. Marketing wants to segment users by survey completion for follow-up campaigns.

**What to do**: If Survicate events flow through the KMP analytics layer, add handling in the MoEngage adapter. If they're handled entirely by the Survicate SDK, coordinate with marketing to configure Survicate's webhook to MoEngage instead.

**Pre-check**: Verify whether Survicate events go through our analytics adapter or are entirely separate. If separate → this ticket becomes a **marketing config task** (Survicate webhook), not a code task.

**UAT**:
1. Trigger a survey on the mobile app
2. Start the survey → ✅ Verify `survey_start` appears in MoEngage
3. Complete the survey → ✅ Verify `survey_submit` appears in MoEngage
4. ✅ Test on both iOS and Android

---

### Ticket 5: [QA] Verify MoEngage Data Flow on Mobile

**Background**: Before adding more events and attributes, we need to confirm that MoEngage is actually receiving the ~40 events already implemented. Marketing should verify this on their end too, but QA should do a technical verification.

**What to do**: Log in to the app, perform key actions, and verify data appears in the MoEngage dashboard.

**Events to verify**:

| Event | Test Action | Expected in MoEngage? |
|---|---|---|
| `car_view` | View any car | ✅ |
| `checkout` | Start a checkout | ✅ |
| `book_car` | Book a car | ✅ |
| `cash_form_submit` | Submit cash form | ✅ |
| `cash_order_submit` | Complete cash order | ✅ |
| `finance_form_submit` | Submit finance form | ✅ |
| `finance_order_submit` | Complete finance | ✅ |
| `search` | Search for a car | ✅ |
| `user_login` | Log in | ✅ |
| `user_signup` | Sign up | ✅ |
| `online_contact` | Contact us | ✅ |
| `sell_car_started` | Start sell-car | ✅ |

**UAT**:
1. Open MoEngage dashboard → User Activity
2. On mobile app, perform each action above
3. ✅ Document which events appear and which don't
4. ✅ Check if user attributes (`user_id`, `uuid`, `ui_language`) are set correctly
5. ✅ Check if push notification token is registered
6. ✅ Deliver findings as a spreadsheet to Rizik and Reham

---

## 5. Tickets That Depend on Discussions

These can only be created after the discussions above are resolved.

| Ticket | Depends On | Team |
|---|---|---|
| Add missing properties (`car_category`, `coupon_used`, `finance_partner`) to events | Discussion 2 (which are critical?) | Shopping Tech (Mobile + Frontend) |
| Add derived user attributes (`preferred_car_category`, `is_buyer`) | Discussion 3 (is it worth it?) | Shopping Tech + Backend |
| Backend server-side events to MoEngage (`financing_approved`, `delivery_completed`, etc.) | Discussion 4 (frontend vs server approach) | Leads & Orders (Lina) or ERP (Johary) |
| MoEngage Web SDK integration | Discussion 5 (is it a priority?) | Shopping Tech (Frontend) |
| Event renaming (if marketing insists) | Discussion 1 | Shopping Tech (all platforms) |

---

## 6. Abandoned Funnel Events (Defined)

These events were discussed and now have precise definitions. They need to be tracked on MoEngage (mobile) and GA4 + Mixpanel (all platforms). Full ticket with params: [abandoned-funnel-events.md](./jira-tickets/abandoned-funnel-events.md)

| Event | Trigger | Key Params |
|---|---|---|
| `contact_us_abandoned` | User clicks "Call Us To Book" but doesn't complete | `post_id`, `post_make`, `post_model`, `post_year`, `post_price`, `contact_type` |
| `lead_abandoned` | User starts finance after checkout but doesn't complete | `post_id`, car details, `booking_type`, `finance_type`, `last_completed_step` |
| `add_to_cart_abandoned` | User books a car (`book_car`) but doesn't proceed to checkout | `post_id`, car details, `is_finance`, `is_tamara`, `is_tabby`, `is_amwal` |
| `add_to_wishlist_still` | User adds favorite but doesn't purchase | `post_id`, `post_make`, `post_model`, `post_year`, `post_price` |
| `start_checkout_abandoned` | User enters checkout info but doesn't reach payment | `post_id`, car details, `booking_type`, `from_finance_calculator` |
| `add_payment_info_abandoned` | User does `cash_form_submit` but not `cash_order_submit` | `order_id`, `post_id`, car details, `total_amount`, `payment_option`, `discount_code` |

---

## 7. Related Cross-Platform Tracking Tickets

During the MoEngage analysis, we discovered broader tracking issues across GA4, TikTok, and Adjust that affect all platforms. These have separate Jira tickets:

| Issue | Ticket File | Platform | Priority |
|---|---|---|---|
| `user_id` missing from 40+ GA4 events on web | [ga4-userid-fix.md](./jira-tickets/ga4-userid-fix.md) | Web + Mobile | Critical |
| `user_id` missing from 4 key revenue events on mobile | [ga4-userid-mobile-revenue-events.md](./jira-tickets/ga4-userid-mobile-revenue-events.md) | Mobile | Critical |
| `user_id` missing from Adjust purchase event | [adjust-purchase-userid.md](./jira-tickets/adjust-purchase-userid.md) | Mobile | Critical |
| `cash_order_submit` empty params (`payment_status`, `response_code`) | [ga4-cash-order-missing-params.md](./jira-tickets/ga4-cash-order-missing-params.md) | Web + Mobile | Critical |
| `tamara_order_submit` late timestamp on GA4 | [ga4-tamara-late-timestamp.md](./jira-tickets/ga4-tamara-late-timestamp.md) | Web + Mobile | Critical |
| Sell Your Car missing from Adjust (token `pqkid3`) | [adjust-sell-car-event.md](./jira-tickets/adjust-sell-car-event.md) | Mobile | High |
| TikTok event_id deduplication mismatch | [tiktok-event-id-dedup.md](./jira-tickets/tiktok-event-id-dedup.md) | Web + Mobile | High |
| TikTok phone number not in E.164 format | [tiktok-phone-format.md](./jira-tickets/tiktok-phone-format.md) | Web | High |
| Abandoned funnel events (6 new events) | [abandoned-funnel-events.md](./jira-tickets/abandoned-funnel-events.md) | Web + Mobile | High |

---

## 8. Summary

| Category | Items | Owner | Status |
|---|:---:|---|---|
| Events that already exist (name mapping) | 15 | Marketing (Reham) uses existing names | ✅ No work needed |
| Properties that already exist (name mapping) | 6 | Marketing uses `post_*` names | ✅ No work needed |
| Marketing config tasks | 3 | Marketing (Reham) | ✅ Can start now |
| Small mobile code fixes (Tickets 1–4) | 4 | Shopping Tech (Mobile) | ✅ Can start now |
| QA verification (Ticket 5) | 1 | QA (Mohamad Sallam) | ✅ Can start now |
| Abandoned funnel events (defined) | 6 | Shopping Tech (Mobile + Frontend) | ✅ Tickets created |
| Cross-platform tracking fixes | 9 | Shopping Tech + Marketing | ✅ Tickets created |
| Discussions needed before more work | 5 | Rizik + Reham + others | ⏳ Schedule meetings |
| Dependent tickets (after discussions) | 5 | Various teams | ⏳ Blocked |

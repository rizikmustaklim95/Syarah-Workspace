# Tracking Gaps — Action Plan

> **Date**: March 23, 2026
> **Context**: Marketing (Reham) flagged gaps in event tracking affecting performance campaigns and data analytics.
> **Source**: [Tracking Gaps Google Sheet](https://docs.google.com/spreadsheets/d/107CDXVd3DnkG8XQeqA0mJlPFtL-QjE_fpOnJreW5cVU/edit?gid=0#gid=0)

---

## Part 1 — All Problems Found

### P1: user_id is NOT sent to Adjust on the mobile app

**Sheet Row**: 4 | **Priority**: Critical | **Platform**: App (iOS + Android)

The mobile app sends events to Adjust for ad attribution, but `user_id` is never included as a session parameter. This affects **every event** sent to Adjust:

| Event sent to Adjust | What it tracks |
|---|---|
| `checkout` | User starts any checkout |
| `book_car` | User books a car |
| `cash_form_submit` | User submits cash checkout form |
| `cash_order_submit` | Cash payment completed |
| `finance_order_submit` | Finance application completed |
| `tamara_order_submit` | Tamara BNPL completed |
| `amwal_order_submit` | Amwal BNPL completed |
| `tabby_order_submit` | Tabby BNPL completed |
| `online_contact` | User contacts us |
| `search` | User searches |
| `user_login` | User logs in |
| `user_signup` | User signs up |

**Impact**: Ad platforms (Google, Meta, TikTok) can't match app purchases/actions back to ad clicks. All mobile ad attribution is broken at the user level.

---

### P2: user_id is missing from many events across platforms

**Sheet Row**: 3, 17 | **Priority**: Critical | **Platform**: Web + App

The sheet specifically calls out these events as affected: `cash_form_submit`, `sell_car_appointment_select`, `sell_car_appointment_book`, `sell_car_started`.

After a full codebase audit, the problem is much bigger. Here are ALL events missing `user_id`:

#### Website (GA4 / Mixpanel) — missing user_id

| Event | What it tracks |
|---|---|
| `checkout` | User starts any checkout |
| `book_car` | User books a car |
| `cash_form_submit` | User submits cash checkout form |
| `finance_form_submit` | User submits finance application |
| `finance_calculator_open` | User opens finance calculator |
| `finance_calculator_interact` | User interacts with calculator |
| `online_contact` | User contacts us |
| `add_favorite` | User favorites a car |
| `sell_car_started` | User starts sell-car flow |
| `sell_car_form_landing` | User lands on sell-car form |
| `sell_car_contact_submit` | User submits contact info |
| `sell_car_details_submit` | User submits car details |
| `sell_car_appointment_book` | User books inspection |
| `sell_car_location_select` | User selects location |

#### Mobile App (Mixpanel / Firebase) — missing user_id

Only **3 out of 48** event mappers in the mobile app include `user_id`:
- ✅ `DynamicFinanceOrderSubmit` — has `user_id`
- ✅ `TamaraFormSubmit` — has `user_id`
- ✅ `UserLogout` — has `user_id`

**All other 45 events do NOT include `user_id`** — including `checkout`, `book_car`, `cash_order_submit`, `finance_order_submit`, `cash_form_submit`, all `sell_car_*` events, `car_view`, `search`, etc.

#### Events that DO have user_id on web (for reference)

| Event | Platform |
|---|---|
| `cash_order_submit` | Web ✅ |
| `finance_order_submit` | Web ✅ |
| `tamara_order_submit` / `tamara_form_submit` | Web ✅ |
| `amwal_order_submit` / `amwal_form_submit` | Web ✅ |
| `tabby_order_submit` / `tabby_form_submit` | Web ✅ |
| `user_login` / `user_signup` / `user_logout` | Web ✅ |
| `notification_*` events | Web ✅ |
| `recommendation_*` events | Web ✅ |

**Impact**: Can't trace a user's full journey — only the final purchase step on web. On mobile, almost no events carry `user_id`.

---

### P3: No conversion_value (car price) sent with GA4 purchase events

**Sheet Row**: 14 | **Priority**: Critical | **Platform**: Web + App

When a purchase completes (`cash_order_submit`, `finance_order_submit`, etc.), the car price is NOT sent to GA4 as `conversion_value`. Google Ads can't optimize ad spend based on actual revenue — all purchases look equal regardless of car price.

---

### P4: cash_order_submit may send empty parameter values

**Sheet Row**: 16 | **Priority**: Critical | **Platform**: Web + App

The `cash_order_submit` event has the right parameters defined in code, but some fields (`payment_status`, `response_code`, `response_message`) may not always be populated at the time the event fires. Needs QA investigation.

---

### P5: Tamara Order Submit has timestamp/timezone issues

**Sheet Row**: 15 | **Priority**: Critical | **Platform**: Web + App

The `tamara_order_submit` event may have timezone mismatches — the timestamp shared could be in a different timezone than expected. May be a GTM configuration issue.

---

### P6: Sell Your Car events not sent to Adjust

**Sheet Row**: 23 | **Priority**: High | **Platform**: App (iOS + Android)

When a user completes the sell-your-car flow on the mobile app, the events go to Mixpanel and GA4 but are NOT sent to Adjust. Marketing can't measure if their sell-car ad campaigns are working.

---

### P7–P11: Missing "Abandoned" Events

**Sheet Rows**: 18, 19, 20, 22, 24 | **Priority**: Med | **Platform**: Web + App | **System**: GA4

These events don't exist in any codebase. We only track when users **complete** an action, never when they **start and leave**:

| # | Event | What it would track |
|---|---|---|
| P7 | `contact_us_abandoned` | User taps "Call Us To Book" or "اتصل بنا للحجز" but doesn't complete the call |
| P8 | `lead_abandoned` | User starts a finance order but doesn't complete the process |
| P9 | `add_to_cart_abandoned` | User chooses "Cash payment" but doesn't complete the process |
| P10 | `start_checkout_abandoned` | User enters their info before payment but doesn't complete |
| P11 | `add_payment_info_abandoned` | User adds their payment info but it was skipped — didn't place a down payment |

---

### P12: Add to Wishlist Still — favorites without purchase

**Sheet Row**: 21 | **Priority**: Med | **Platform**: Web + App | **System**: GA4

Marketing wants to track users who add a car to their favourites (`add_favorite`) but **don't complete a purchase**. This is NOT a missing event — the `add_favorite` event exists and fires correctly. What marketing needs is a way to identify users who favorited but never bought.

**This can be solved without code changes** — through GA4 Audiences or Mixpanel Cohorts:
- **GA4**: Create an audience of users who triggered `add_favorite` but did NOT trigger `cash_order_submit` / `finance_order_submit` / `tamara_order_submit` within 7 days
- **Mixpanel**: Build a cohort with the same logic

This audience can then be used for retargeting ads.

---

## Part 2 — Discussions Needed Before Assigning Work

### Discussion 1: user_id — Scope and Format

**Who**: Rizik + Reham + Ahmad Marzouq (Tech Lead)

**Decide**:
- Should `user_id` be added to ALL events on all platforms, or only revenue-related ones?
- For Adjust, should we send it as a session-level parameter (applies to all events automatically) or per-event?
- What format? Phone number (966xxxxxxxxx) or internal Syarah ID?

---

### Discussion 2: conversion_value — What Value to Send

**Who**: Rizik + Reham + Lina

**Decide**:
- Full car price or the amount actually paid (e.g., down payment for BNPL)?
- Include VAT or not?
- Which events? Just order_submit events? Or also checkout?

---

### Discussion 3: Abandoned Events — Do We Need Them?

**Who**: Rizik + Reham + Mohamad Rkebat

**Decide**:
- What does "abandoned" mean? (page exit? back button? timer?)
- What will marketing DO with this data? If it's just funnel reporting → Mixpanel already shows drop-offs between existing events. No new events needed.
- If it's for retargeting ads → then new events are needed. Which platforms?

---

### Discussion 4: Tamara Timestamp

**Who**: Reham + Ahmad Marzouq

**Decide**:
- Is this a GTM timezone config issue or a code issue?
- What specific mismatch is being seen?

---

## Part 3 — Work That Can Be Assigned Now

### Marketing Team (Reham)

| # | Action | Problem |
|---|---|---|
| M1 | Build a GA4 Audience: users who did `add_favorite` but NOT `cash_order_submit` / `finance_order_submit` / `tamara_order_submit` within 7 days — use for retargeting | P12 |
| M2 | Build a Mixpanel funnel: `checkout` → `cash_form_submit` → `cash_order_submit` to see payment drop-off | General |
| M3 | Check GTM timezone configuration for Tamara timestamp issue | P5 |

### Shopping Funnel Tech Team (Rizik → Ahmad Marzouq)

See **Part 5** for detailed tickets.

### Leads & Orders Tech Team (Lina)

| # | Action | Problem | Status |
|---|---|---|---|
| L1 | Investigate `cash_order_submit` — are all parameters populated when the event fires? | P4 | ✅ Can start now |

---

## Part 4 — Team Assignment Summary

| Work Item | Team | Status |
|---|---|---|
| Add to Wishlist audience (GA4/Mixpanel) | Marketing (Reham) | ✅ Can start now |
| Payment drop-off funnel in Mixpanel | Marketing (Reham) | ✅ Can start now |
| Tamara timezone GTM check | Marketing (Reham) | ✅ Can start now |
| Add `user_id` to Adjust sessions | Shopping Tech (Mobile) | ✅ Can start now |
| Sell Car → Adjust | Shopping Tech (Mobile) | ✅ Can start now |
| Add `conversion_value` to GA4 events | Shopping Tech (Frontend + Mobile) | ⏳ After Discussion 2 |
| Add `user_id` to missing events (web) | Shopping Tech (Frontend) | ⏳ After Discussion 1 |
| Add `user_id` to missing events (app) | Shopping Tech (Mobile) | ⏳ After Discussion 1 |
| `cash_order_submit` parameter audit | Leads & Orders (QA + Backend) | ✅ Can start now |
| Abandoned events (5) | Shopping Tech | ⏳ After Discussion 3 |

---

## Part 5 — Shopping Tech Team Tickets

---

### Ticket 1: [Mobile] Add user_id to Adjust Session Parameters

**Problem (P1)**: The mobile app sends events to Adjust but never includes `user_id`. All 12 Adjust events (checkout, book_car, cash_order_submit, finance_order_submit, tamara/amwal/tabby_order_submit, online_contact, search, user_login, user_signup) are affected.

**What to do**: Add `user_id` as a session partner parameter in the Adjust setup — same way `uuid`, `unique_id`, `ui_language` are already sent.

**UAT**:
1. Log in to the mobile app with a known test account
2. Perform any tracked action (e.g., view a car, start checkout)
3. Open Adjust dashboard → Event Log for this test device
4. ✅ Verify `user_id` appears as a partner parameter on all events
5. ✅ Verify format matches GA4/Mixpanel (966xxxxxxxxx)
6. Log out → perform an action → ✅ Verify `user_id` is empty or absent (no crash)
7. Log back in → ✅ Verify `user_id` reappears on subsequent events
8. ✅ Test on both iOS and Android

---

### Ticket 2: [Mobile] Add Sell Your Car Events to Adjust

**Problem (P6)**: Sell-car events go to Mixpanel/GA4 but NOT to Adjust. Marketing can't measure sell-car ad campaign performance.

**What to do**: Add handling for sell-car events in the Adjust adapter. At minimum track the final completion (`SellCarAppointmentBookEvent`). Ideally also track `SellCarStartedEvent` for full funnel.

**Events to add**:
| Event | Purpose |
|---|---|
| `SellCarStartedEvent` | Track ad-driven sell-car funnel starts |
| `SellCarAppointmentBookEvent` | Track ad-driven sell-car completions (the "conversion") |

**Pre-requisite**: Create two new event tokens in the Adjust dashboard.

**UAT**:
1. Create new Adjust event tokens for both events
2. On the mobile app, start the "Sell Your Car" flow
3. ✅ Check Adjust Event Log — `sell_car_started` should appear
4. Complete the full flow through appointment booking
5. ✅ Check Adjust Event Log — `sell_car_appointment_book` should appear
6. ✅ Verify parameters include: `car_make`, `car_model`, `car_year`, `inspection_city`
7. ✅ Test on both iOS and Android

---

### Ticket 3: [QA] Audit user_id on All Events (Web + App)

**Problem (P2)**: Many events are missing `user_id`. Before making code changes, QA should verify the current state.

**What to do**: Test each event on both web and app. Document which ones actually send `user_id` and which don't.

**Events to verify on Website**:

| Event | Expected | Test Action |
|---|---|---|
| `checkout` | ❌ Missing | Start any checkout |
| `book_car` | ❌ Missing | Complete car booking |
| `cash_form_submit` | ❌ Missing | Submit cash checkout form |
| `finance_form_submit` | ❌ Missing | Submit finance form |
| `online_contact` | ❌ Missing | Click "Contact Us" |
| `add_favorite` | ❌ Missing | Tap heart icon |
| `sell_car_started` | ❌ Missing | Start sell-car flow |
| `sell_car_contact_submit` | ❌ Missing | Submit contact in sell-car |
| `sell_car_details_submit` | ❌ Missing | Submit car details |
| `sell_car_appointment_book` | ❌ Missing | Book inspection appointment |
| `cash_order_submit` | ✅ Expected | Complete cash payment |
| `finance_order_submit` | ✅ Expected | Complete finance application |
| `tamara_order_submit` | ✅ Expected | Complete Tamara payment |

**Events to verify on Mobile App** (same list — expect almost all to be missing except `DynamicFinanceOrderSubmit`, `TamaraFormSubmit`, `UserLogout`).

**UAT**:
1. Log in to syarah.com with a test account
2. Open browser DevTools → Network tab (or GA4 DebugView)
3. For each event, perform the action and check if `user_id` appears in the payload
4. ✅ Document results as a spreadsheet
5. Repeat on the mobile app
6. ✅ Deliver findings to Rizik

---

### Ticket 4: [Frontend] Add user_id to Missing Website Events

**Depends on**: Ticket 3 (QA audit results) + Discussion 1 (scope decision)

**Problem (P2)**: Many website events don't include `user_id`, making user-level journey analysis impossible.

**What to do**: After QA confirms exactly which events are missing, add `user_id` to the parameter list in `gtmEvents.ts` and ensure the calling code passes it.

**UAT**:
1. Log in to syarah.com with a test account
2. Open GA4 DebugView or browser DevTools
3. Perform each action (checkout, book_car, cash_form_submit, add_favorite, sell_car_*, etc.)
4. ✅ Verify `user_id` appears in the event payload for every updated event
5. Log out → repeat → ✅ Verify `user_id` is absent (no errors or "undefined")
6. Log back in → ✅ Verify `user_id` reappears
7. ✅ Test on staging first, then production

---

### Ticket 5: [Frontend] Add conversion_value to GA4 Purchase Events

**Depends on**: Discussion 2 (what value to send)

**Problem (P3)**: Google Ads can't optimize campaigns based on revenue because purchase events don't include the car price.

**Events to update**:
- `cash_order_submit`
- `finance_order_submit`
- `tamara_order_submit`
- `amwal_order_submit`
- `tabby_order_submit`

**What to do**: Add `conversion_value` (car price) and `currency` ("SAR") to each event.

**UAT**:
1. Complete a test purchase (cash and/or finance) on staging
2. Open GA4 DebugView
3. ✅ Verify event includes `conversion_value` with the correct car price
4. ✅ Verify `currency` = `SAR`
5. Check Google Ads → Conversions to confirm value appears
6. ✅ Test with different car prices — value must be dynamic not hardcoded
7. ✅ Test BNPL orders — verify correct value per Discussion 2 decision

---

### Ticket 6: [Mobile] Add user_id to Missing Mobile App Events

**Depends on**: Ticket 3 (QA audit) + Discussion 1 (scope decision)

**Problem (P2)**: Only 3 out of 48 mobile app event mappers include `user_id`. All other events — including checkout, cash_order_submit, finance_order_submit, all sell_car events — are missing it.

**What to do**: Update Mixpanel and Firebase event mappers to include `user_id` for identified events.

**UAT**:
1. Log in to the mobile app with a test account
2. Perform actions that trigger each event
3. ✅ Check Mixpanel Live View — verify `user_id` appears on each event
4. ✅ Check Firebase DebugView — verify same
5. Log out → perform action → ✅ Verify no crash, `user_id` absent
6. ✅ Test on both iOS and Android

---

> **Next steps**: Schedule Discussions 1–4 (see Part 2), then assign remaining work based on outcomes.

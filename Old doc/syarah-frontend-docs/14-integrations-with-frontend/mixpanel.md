# Mixpanel Integration

> **What it is**: Mixpanel is Syarah's **primary funnel analytics platform** — tracking user behavior, conversion funnels, and user-level events across web + mobile.
>
> **How it connects**: Mixpanel SDK is loaded externally (not imported in React code). Events are tracked via the global `mixpanel` object. The frontend sends ~115 distinct events.

---

## Architecture

```
Mixpanel SDK (loaded externally via CDN/GTM)
    │
    │  Global: window.mixpanel
    │  Platforms: Web (JS SDK), iOS (Swift), Android (Kotlin)
    │
    ├── Auto-tracked events (SDK built-in):
    │   ├── $mp_web_page_view     — page load (1.5M)
    │   ├── $session_start        — session begins
    │   ├── $session_end          — session ends
    │   ├── $ae_session           — app session >10s (2.5M)
    │   ├── $ae_first_open        — first app open
    │   ├── $ae_updated           — app updated (238K)
    │   └── $mp_session_record    — session recording (899K)
    │
    └── Custom events (fired by app code):
        ├── car_view, checkout, book_car, search, filter_search
        ├── *_form_submit, *_order_submit
        ├── sell_car_*, user_login, user_signup
        └── ~100 more (see Event Catalog)
```

### Key Difference from GA4

| Aspect | Mixpanel | GA4 |
|--------|---------|-----|
| **Implementation** | External SDK, not in React code | `dataLayer.push()` in `gtmEvents.ts` |
| **Event naming** | `car_view`, `checkout`, `cash_order_submit` | `cash_checkout_1`, `purchase`, `addToCart` |
| **Identity** | `$user_id`, `$device_id`, `unique_id` | Client ID, User ID |
| **Platform** | Web + iOS + Android | Web only |
| **Primary use** | Funnel analysis, retention | Ads conversion, audience building |

---

## Events by Funnel Stage

### Awareness (7 events, ~8.6M volume)

| Event | Volume | Description |
|-------|-------:|-------------|
| `$mp_web_page_view` | 1.55M | Auto page view on web |
| `$session_start` | virtual | Session start |
| `$session_end` | virtual | Session end |
| `$ae_session` | 2.55M | App session (mobile) |
| `$ae_first_open` | — | First app open per device |
| `$ae_updated` | 238K | App opened after update |
| `$ae_crashed` | 1.1K | App crash with reason |

### Discovery (6 events, ~13M volume)

| Event | Volume | Description |
|-------|-------:|-------------|
| `browse_cars` | 4.48M | Browse sections access |
| `search` | 2.66M | Search function used |
| `filter_search` | 5.94M | Filter applied |
| `finance_filter_search` | 11K | Finance filter |
| `save_search_click` | 585 | Search saved |
| `save_search_list_view` | 994 | Saved searches viewed |

### Evaluation (10 events, ~8.1M volume)

| Event | Volume | Description |
|-------|-------:|-------------|
| `car_view` | 5.76M | Car detail view |
| `inspection_view` | 855K | Inspection report |
| `image_view` | 40.5K | Car images |
| `car_360_view` / `360_view` | 6.9K | 360° view |
| `add_favorite` | 126K | Favorited |
| `car_share` | 43.8K | Shared |
| `recommendation_car_clicked` | 34.8K | Rec clicked |
| `recommendation_section_appeared` | 57K | Rec loaded |

### Purchase — All Paths

| Event | Volume | Funnel Stage |
|-------|-------:|-------------|
| `checkout` | 193K | Entry (all types) — `booking_type` differentiates |
| `cash_form_submit` | 5.4K | Cash form |
| `cash_order_submit` | 1.4K | Cash order |
| `finance_form_submit` | 40K | Finance form |
| `finance_order_submit` | 10K | Finance order |
| `tamara_widget_click` | 154K | BNPL widget |
| `tamara_form_submit` | 30K | Tamara form |
| `tamara_order_submit` | 2.2K | Tamara order |
| `amwal_widget_click` | 95K | Amwal widget |
| `amwal_form_submit` | 8.7K | Amwal form |
| `amwal_order_submit` | 1.2K | Amwal order |
| `book_car` | 148K | Booking confirmed |

### Sell/Trade (14 events, ~232K volume)

See [ERPNext Integration](./erpnext.md) for the API connection.

| Event | Volume | Description |
|-------|-------:|-------------|
| `sell_car_started` | 134K | Flow started |
| `sell_car_form_landing` | 37K | Form page |
| `sell_car_contact_submit` | 12K | Contact info |
| `sell_car_details_submit` | 29K | Car details |
| `sell_car_appointment_book` | 2.2K | Appointment booked |
| `sell_car_request_cancel` | 16.6K | Cancelled |

### Account (3 events)

| Event | Volume | Description |
|-------|-------:|-------------|
| `user_login` | 193K | Login |
| `user_signup` | 65K | Registration |
| `user_logout` | 3.8K | Logout |

---

## Key Properties

### Most-Queried by Analytics Team

| Rank | Property | Queries | Used For |
|:----:|----------|:-------:|----------|
| 1 | `mp_country_code` | 9,865 | Geo segmentation |
| 2 | `current_url_path` | 1,767 | Page analysis |
| 3 | `version` | 902 | Sell form A/B tests |
| 4 | `booking_type` | 354 | Cash vs finance segmentation |
| 5 | `inspection_city` | 230 | Branch performance |
| 6 | `referral_location` | 227 | Attribution |
| 7 | `is_tamara` | 140 | BNPL analysis |
| 8 | `from_finance_calculator` | 111 | Calculator impact |
| 9 | `tamara_status` | 109 | BNPL status tracking |
| 10 | `post_make` | 92 | Make-level analysis |

### Segmentation Property: `booking_type`

The `checkout` event's `booking_type` property (354 queries) is the #1 segmentation key:

```
checkout (booking_type)
    ├── "cash"     → cash_form_submit → cash_order_submit
    ├── "finance"  → finance_form_submit → finance_order_submit
    ├── "tamara"   → tamara_form_submit → tamara_order_submit
    └── "amwal"    → amwal_form_submit → amwal_order_submit
```

---

## Features Used

| Feature | Purpose |
|---------|---------|
| **Funnels** | Conversion tracking: car_view → checkout → order_submit |
| **Retention** | User return rate analysis |
| **Segmentation** | Breakdown by booking_type, post_make, city |
| **Session Replay** | `$mp_replay_id` for recording user sessions |
| **Experiments** | `experiment_variant` on checkout + tamara events |

---

## Hidden Events (Active but Hidden)

These events are hidden in Mixpanel Lexicon but still receive data:

| Event | Volume | Status |
|-------|-------:|--------|
| `tamara_form_submit` | 30K | Hidden — likely deliberate |
| `tamara_order_submit` | 2.2K | Hidden |
| `amwal_form_submit` | 8.7K | Hidden |
| `amwal_order_submit` | 1.2K | Hidden |
| `sell_car_form_landing` | 37K | Hidden |
| `experiment_viewed` | 1.25M | Hidden — internal use |

---

> **Related docs**: [Event Catalog](../11-analytics-events/analytics-event-catalog.md) · [Event Properties](../11-analytics-events/mixpanel-event-properties.md) · [Funnel Map](../13-customer-funnel-map/complete-funnel-map.md)

# Complete Customer Funnel Map

> **End-to-end visualization** of every customer path through syarah.com — from first visit to post-purchase.
> 
> Updated with real Mixpanel event names (March 2026 Lexicon export).

---

## Entry Points

```
How customers arrive:
├── Organic Search (Google) → Homepage, Car Prices, Search pages
├── Paid Ads (Google, Social) → Landing Pages, Car Detail
├── Direct (syarah.com) → Homepage
├── Referral → Homepage with referral code
├── Social Media → Landing Pages, Car Detail
├── SMS/WhatsApp → Specific car or offer link
├── Mobile App → Native screens
└── Affiliate → /network page
```

---

## The Complete Funnel

```
┌──────────────────────────────────────────────────────────────────────┐
│                       AWARENESS                                      │
│  Homepage, Landing Pages, Affiliate, /financing                      │
│                                                                      │
│  Mixpanel: $mp_web_page_view, $session_start, $ae_session            │
│  GA4:      page_view, visitor                                        │
└──────────────────────┬───────────────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                       DISCOVERY                                      │
│  Browse Cars, Search, Filters, Trends, New Arrivals,                 │
│  Car Prices Guide, Recommendations                                   │
│                                                                      │
│  Mixpanel: browse_cars (4.5M), search (2.7M), filter_search (5.9M)  │
│  GA4:      selectNewFiltersEvent, Unbxd impressions                  │
│  Drop-off: no relevant results, price shock                         │
└──────────────────────┬───────────────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                       EVALUATION                                     │
│  Car Detail, 360° View, Inspection Report, Car Comparison,           │
│  Similar Cars, Recommendations                                      │
│                                                                      │
│  Mixpanel: car_view (5.8M), inspection_view (856K), image_view,      │
│            car_360_view, add_favorite (126K), car_share              │
│            comparison_start, compare_car_select                      │
│  Drop-off: inspection grade concern, price too high                  │
└──────────┬─────────────┬─────────────┬─────────────┬─────────────────┘
           ▼             ▼             ▼             ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────────┐
│ CASH PURCHASE│ │   FINANCE    │ │ BNPL:TAMARA  │ │  BNPL: AMWAL     │
│              │ │              │ │              │ │                  │
│ 1. checkout  │ │ 1. checkout  │ │ 1. checkout  │ │ 1. checkout      │
│    193K      │ │    193K      │ │    193K      │ │    193K          │
│              │ │              │ │              │ │                  │
│ 2. cash_     │ │ 2. finance_  │ │ 2. tamara_   │ │ 2. amwal_        │
│   form_submit│ │   calculator │ │   widget_    │ │   widget_click   │
│    5.4K      │ │   _open 76K  │ │   click 154K │ │    95K           │
│              │ │              │ │              │ │                  │
│ 3. cash_     │ │ 3. finance_  │ │ 3. tamara_   │ │ 3. amwal_        │
│   order_     │ │   form_submit│ │   form_submit│ │   form_submit    │
│   submit     │ │    40K       │ │    30K       │ │    8.7K          │
│    1.4K      │ │              │ │              │ │                  │
│              │ │ 4. finance_  │ │ 4. tamara_   │ │ 4. amwal_        │
│  book_car    │ │   order_     │ │   order_     │ │   order_submit   │
│   148K       │ │   submit 10K │ │   submit 2K  │ │    1.2K          │
│              │ │              │ │              │ │                  │
│              │ │  book_car    │ │ 5. approved  │ │ 5. approved      │
│              │ │   148K       │ │    /failed   │ │    /failed       │
└──────┬───────┘ └──────┬───────┘ └──────┬───────┘ └────────┬─────────┘
       │                │                │                   │
       └────────────────┴────────────────┴───────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                     POST-PURCHASE                                    │
│  Order Tracking, Document Upload, Moaqib, Delivery,                  │
│  Dhamen Warranty Upsell, Return Request                              │
│                                                                      │
│  Mixpanel: order_document_upload (24K), dhamen_form_submit,          │
│            return_request_submit, tracking_book_appointment_click     │
│  Touchpoints: SMS, WhatsApp, Email, In-app                          │
└──────────────────────┬───────────────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────────────┐
│                      RETENTION                                       │
│  Customer Reviews, Referral Program, Saved Searches,                 │
│  Recommendations, Push Notifications, Surveys                        │
│                                                                      │
│  Mixpanel: notification_popup_shown/response, survey_start/submit,   │
│            save_search_click, add_favorite, experiment_viewed (1.3M) │
│  Goal: future purchases, referrals                                   │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Parallel Funnels

### Sell / Trade Car Funnel

```
sell_car_started (134K)
    │
    ▼
sell_car_form_landing (37K)
    │
    ├──→ sell_car_contact_submit (12K) ──→ validation
    │
    ▼
sell_car_details_submit (29K)
    │     car_make, car_model, car_year, car_trim,
    │     car_odometer_range, ownership_type
    │
    ├──→ sell_car_cities_far (2.8K)  ← city not served
    │
    ▼
sell_car_location_select (548) / sell_car_location_pick (4K)
    │
    ▼
sell_car_appointment_select (2K) → sell_car_appointment_book (2.2K)
    │     inspection_city, inspection_location
    │
    ├──→ sell_car_request_cancel (16.6K)  ← high cancellation!
    │
    ▼
Branch Inspection → offer_accepted (323) / offer_rejected (256)
    │
    ▼
Car Collected + Payment
```

> ⚠️ **Drop-off insight**: `sell_car_request_cancel` (16.6K) vs. `sell_car_appointment_book` (2.2K) — **88% cancellation rate** after booking. This is a critical optimization area.

### Service / Support Funnel

```
Contact Page / FAQ → online_contact (23.5K) → CustomerCare → Ticket
```

---

## Key Conversion Points (Mixpanel)

| Funnel Step | From Event | To Event | KPI |
|-------------|-----------|----------|-----|
| Browse → Car Detail | `browse_cars` (4.5M) | `car_view` (5.8M) | Click-through rate |
| Detail → Checkout | `car_view` (5.8M) | `checkout` (193K) | **3.3% intent rate** |
| Checkout → Cash Submit | `checkout` | `cash_form_submit` (5.4K) | Cash form rate |
| Cash Submit → Order | `cash_form_submit` (5.4K) | `cash_order_submit` (1.4K) | **26% completion** |
| Checkout → Finance Submit | `checkout` | `finance_form_submit` (40K) | Finance form rate |
| Finance Submit → Order | `finance_form_submit` (40K) | `finance_order_submit` (10K) | **25% completion** |
| Tamara Widget → Submit | `tamara_widget_click` (154K) | `tamara_form_submit` (30K) | **19% form rate** |
| Tamara Submit → Order | `tamara_form_submit` (30K) | `tamara_order_submit` (2.2K) | **7% completion** |
| Sell Start → Appointment | `sell_car_started` (134K) | `sell_car_appointment_book` (2.2K) | **1.6% completion** |
| Visit → Signup | `$mp_web_page_view` | `user_signup` (65K) | Registration rate |
| Visit → Login | `$mp_web_page_view` | `user_login` (193K) | Login rate |

---

## Drop-Off Risk Matrix (Updated)

| Stage | Risk Level | Main Causes | Evidence |
|-------|:----------:|-------------|----------|
| Browse → Detail | 🟡 Medium | Irrelevant results | 4.5M browse vs 5.8M views (multi-source) |
| Detail → Checkout | 🔴 High | Price shock, insufficient info | 5.8M → 193K (**3.3% conversion**) |
| Checkout → Form | 🟡 Medium | Form friction, login wall | 193K → ~83K total forms |
| Form → Order | 🔴 High | Payment failure, eligibility | Varies: 25% cash, 7% tamara |
| Sell Start → Book | 🔴 **Critical** | Too many steps, city coverage | 134K → 2.2K (**1.6%!**) |
| Sell Book → Complete | 🔴 **Critical** | Price disagreement, logistics | 88% cancel after booking |
| Tamara Widget → Order | 🔴 High | Form complexity | 154K → 2.2K (**1.4%**) |

---

> **This document is the strategic foundation for funnel optimization, UX improvements, and PRD writing.**

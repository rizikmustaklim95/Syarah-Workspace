# Analytics & Conversion Tracking

> **What is tracked**: Every meaningful customer interaction — from first visit through purchase, sell-car, and post-purchase — across GA4 and Mixpanel.

---

## Analytics Tools

| Tool | Role | Coverage |
|------|------|----------|
| **Mixpanel** | Primary funnel analytics, user tracking, session replay | Web + iOS + Android |
| **GA4 / GTM** | Google Ads conversion, audience building | Web only |
| **Unbxd** | Search analytics — queries, clicks, impressions | Web only |
| **Sentry** | Error tracking | Web (client + server) |
| **Datadog** | Server performance monitoring | Web (server-side) |

---

## Complete Customer Funnel

```
┌───────────────────────────────────────────────────────────┐
│ AWARENESS — Homepage, Landing Pages, Financing Page       │
│ Events: page_view, session_start                          │
└────────────────────────┬──────────────────────────────────┘
                         ▼
┌───────────────────────────────────────────────────────────┐
│ DISCOVERY — Search, Filters, Trends, Recommendations     │
│ Events: browse_cars, search, filter_search                │
└────────────────────────┬──────────────────────────────────┘
                         ▼
┌───────────────────────────────────────────────────────────┐
│ EVALUATION — Car Detail, Inspection, Comparison           │
│ Events: car_view, inspection_view, add_favorite, car_share│
└───────┬─────────┬──────────┬──────────┬───────────────────┘
        ▼         ▼          ▼          ▼
┌──────────┐ ┌──────────┐ ┌──────┐ ┌──────────┐
│   CASH   │ │ FINANCE  │ │TAMARA│ │  AMWAL   │
│  forms   │ │  forms   │ │ forms│ │  forms   │
│    ↓     │ │    ↓     │ │  ↓   │ │    ↓     │
│  orders  │ │  orders  │ │orders│ │  orders  │
└────┬─────┘ └────┬─────┘ └──┬───┘ └────┬─────┘
     └─────────────┴──────────┴──────────┘
                         ▼
┌───────────────────────────────────────────────────────────┐
│ POST-PURCHASE — Tracking, Documents, Warranty, Returns    │
│ Events: order_document_upload, return_request_submit      │
└────────────────────────┬──────────────────────────────────┘
                         ▼
┌───────────────────────────────────────────────────────────┐
│ RETENTION — Reviews, Referrals, Saved Searches, Push      │
│ Events: notification_popup, experiment_viewed              │
└───────────────────────────────────────────────────────────┘
```

---

## Key Conversion Points

| Funnel Step | From → To |
|-------------|----------|
| Browse → Car Detail | `browse_cars` → `car_view` |
| Detail → Checkout | `car_view` → `checkout` |
| Cash form → Order | `cash_form_submit` → `cash_order_submit` |
| Finance form → Order | `finance_form_submit` → `finance_order_submit` |
| Tamara widget → Order | `tamara_widget_click` → `tamara_order_submit` |
| Sell start → Booking | `sell_car_started` → `sell_car_appointment_book` |
| Visit → Signup | `page_view` → `user_signup` |

---

## Drop-Off Risk Matrix

| Stage | Risk | Root Cause |
|-------|:----:|------------|
| Detail → Checkout | 🔴 High | Price shock, insufficient info |
| Checkout → Form | 🟡 Medium | Login wall, form friction |
| Form → Order | 🔴 High | Payment failures, eligibility issues |
| Sell start → Book | 🔴 **Critical** | Too many steps, limited cities |
| Sell book → Complete | 🔴 **Critical** | Post-booking cancellations — price disagreement |
| Tamara widget → Order | 🔴 High | Form complexity |

---

## Sell Funnel

```
sell_car_started
    ▼
sell_car_form_landing
    ▼
sell_car_details_submit
    ▼
sell_car_appointment_book
    │
    ├── sell_car_request_cancel
    │
    ▼
offer_accepted / offer_rejected
```

---

## BNPL Funnel Stages (Tamara + Amwal)

| Stage | Tamara Event | Amwal Event |
|-------|-------------|-------------|
| Widget click | `tamara_widget_click` | `amwal_widget_click` |
| Form submit | `tamara_form_submit` | `amwal_form_submit` |
| Order submit | `tamara_order_submit` | `amwal_order_submit` |
| Approved | `tamara_order_approved` | `amwal_order_approved` |
| Failed | `tamara_order_failed` | `amwal_order_failed` |

---

## GA4 vs. Mixpanel Event Mapping

| GA4 Event | Mixpanel Equivalent |
|-----------|-------------------|
| `cash_checkout_1` | `checkout` (cash) |
| `finance_checkout_1` | `checkout` (finance) |
| `purchase` | `cash_order_submit` / `finance_order_submit` |
| `purchase_failed` | `*_order_failed` |
| `selectNewFiltersEvent` | `filter_search` |
| `mojaz_report` | `inspection_view` |

---

## Common Properties Across Events

| Property | Description | Top Queries |
|----------|-------------|:-----------:|
| `platform` | web / ios / android | 53 |
| `booking_type` | cash / finance / tamara / amwal | 354 |
| `referral_location` | Where user came from | 227 |
| `post_make` | Car make | 92 |
| `post_model` | Car model | 82 |
| `post_price` | Car price in SAR | 26 |
| `post_condition` | new / used | 38 |
| `payment_status` | Success / Fail | 25 |

> **Parent**: [← Marketing](./09-marketing-and-promotions.md)

# Analytics & Event Tracking

> **62 tracked events** dispatched to **6 analytics platforms** with location-aware referral tracking and cross-platform identity management.

---

## Analytics Pipeline

```
User action triggers event in any screen
    ↓
Event queued (thread-safe dispatch)
    ↓
Dispatched to all target platforms simultaneously:
    ├── Mixpanel ─── Funnel analytics, user behavior
    ├── Firebase ─── Google Analytics, crash-free rates
    ├── Adjust ───── Ad campaign attribution
    ├── MoEngage ─── Push notification targeting
    ├── Jitsu ────── Server-side data pipeline
    └── Survicate ── In-app survey triggers
```

---

## Platform Coverage

| Platform | Purpose | Platforms |
|----------|---------|-----------|
| **Mixpanel** | Funnel analytics — user behavior, retention | iOS + Android |
| **Firebase Analytics** | Google Analytics — crash-free rates, usage | iOS + Android |
| **Adjust** | Mobile attribution — install tracking, ROAS | iOS + Android |
| **MoEngage** | Marketing automation — push, in-app messaging | iOS + Android |
| **Jitsu** | Event streaming — server-side data pipeline | iOS + Android |
| **Survicate** | In-app surveys — user feedback | iOS + Android |

---

## User Identity

| Identity | Description |
|----------|-------------|
| **UUID** | Anonymous device identifier (generated at onboarding) |
| **Unique ID** | Platform device ID (IDFA on iOS, GAID on Android) |
| **User ID** | Authenticated app user ID (phone number) |

### Super Properties (Sent with Every Event)

| Property | Value |
|----------|-------|
| `uuid` | Device UUID |
| `unique_id` | Platform device ID |
| `user_id` | Syarah user ID |
| `mobile_number` | Phone (international format) |
| `language` | `ar` / `en` |
| `country` | User country |
| `environment` | `prod` / `staging` |
| `platform` | `ios` / `android` |
| `app_agent` | `SyarahKmp` (constant) |

---

## Location Referrals

Every event tracks where the user was:

| Location | When Used |
|----------|----------|
| `home` | Home screen |
| `search` | Search results |
| `car_detail` | Car detail page |
| `pre_checkout` | Payment method selection |
| `checkout` | During checkout |
| `filter` | Filter screen |
| `browse` | Browse categories |
| `favorite` | Favorites list |
| `finance_order` | Finance application |
| `cash_order` | Cash purchase |
| `deep_link` | Deep link arrival |
| `recommended_cars` | Recommendations section |
| `similar_cars` | Similar cars section |
| `recently_viewed` | Recently viewed section |
| `sell_your_car` | Sell flow |

---

## Event Catalog (62 Events)

### Shopping Funnel (7 Events)
| Event | Description |
|-------|-------------|
| `browse_cars` | User browses listings |
| `product_click` | Taps a car card |
| `car_view` | Car detail page viewed |
| `view_post` | Post view tracked |
| `book_car` | Initiates booking |
| `checkout` | Checkout initiated |
| `usp_view` | Trust section viewed |

### Search & Browse (6 Events)
| Event | Description |
|-------|-------------|
| `search` | Search executed |
| `filter_search` | Filter applied |
| `finance_filter_search` | Finance filter applied |
| `image_view` | Car image viewed |
| `360_view` | 360° view opened |
| `car_share` | Listing shared |

### Payment & Finance (12 Events)
| Event | Description |
|-------|-------------|
| `cash_form_submit` | Cash form submitted |
| `cash_order_submit` | Cash order completed |
| `finance_form_submit` | Finance form submitted |
| `finance_order_submit` | Finance order completed |
| `dynamic_finance_order_submit` | Dynamic finance submitted |
| `tamara_form_submit` | Tamara form submitted |
| `tamara_widget_click` | Tamara widget tapped |
| `order_document_upload` | Document uploaded |
| `price_approval_click` | Price approval action |
| `continue_finance_clicked` | Finance continue button |
| `finance_faq_clicked` | Finance FAQ tapped |
| `finance_info_clicked` | Finance info tapped |

### Sell Your Car (11 Events)
| Event | Description |
|-------|-------------|
| `sell_car_started` | Flow started |
| `sell_car_form_landing` | Landing page viewed |
| `sell_car_details_submit` | Car details submitted |
| `sell_car_contact_submit` | Contact info submitted |
| `sell_car_location_pick` | Location set |
| `sell_car_cities_far` | Unsupported city |
| `sell_car_appointment_select` | Slot selected |
| `sell_car_appointment_book` | Appointment confirmed |
| `sell_car_request_cancel` | Request cancelled |
| `sell_car_track_edit_appointment` | Appointment edited |
| `how_to_sell_click` | "How to sell" tapped |

### User Session (4 Events)
`user_login`, `user_signup`, `user_logout`, `app_status`

### Screen Navigation (2 Events)
`enter_screen_view`, `leave_screen_view`

### Favorites & Recommendations (4 Events)
`add_favorite`, `recommendation_section_appeared`, `recommendation_car_clicked`, `recommendation_listing_page_viewed`

### Notifications (4 Events)
`notification_popup_shown`, `notification_popup_response`, `notification_whatsapp_open`, `notification_whatsapp_unsubscribe`

### Inspection (4 Events)
`inspection_view`, `inspection_image_view`, `inspection_share`, `inspection_appointment_cancel`

### Marketing (3 Events)
`marketing_theme_click`, `in_app_webview`, `deep_link_opened`

### Technical (5 Events)
`validation_error`, `online_contact`, `tracking_book_appointment_click`, `tracking_inspection_view`, plus pre-checkout events

---

## Events NOT in KMP (Available on Web)

| Missing Event | Web Volume | Reason |
|--------------|----------:|--------|
| `save_search_click/list_view` | 1.6K | Feature not built |
| `comparison_*` (6 events) | 11K | Feature not built |
| `amwal_*` (5 events) | 106K | Amwal uses WebView |
| `dhamen_*` (5 events) | 35 | Feature not built |
| `return_*` (3 events) | 279 | Feature not built |
| `finance_calculator_open/interact` | 131K | Calculator exists but not tracked |
| `eligibility_check_*` (3 events) | 3.9K | Feature not built |

> **Parent**: [← Account](./07-account-and-authentication.md)

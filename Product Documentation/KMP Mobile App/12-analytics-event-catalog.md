# Analytics Event Catalog

> **What this covers**: Every analytics event in the KMP app — 65+ events organized by customer journey, with properties, location referrals, and platform dispatch matrix.  
> **Last Verified**: April 2026 (verified against `core/analytics/events/` — 65 event classes)

---

## How Events Work

Every analytics event in the app extends the `EventBased` class, which gives each event a unique ID, a creation timestamp, and a list of target analytics platforms. By default, all events dispatch to all 6 platforms (Mixpanel, Firebase, Adjust, MoEngage, Jitsu, Survicate) simultaneously. Specific events can narrow their targets for events only relevant to certain platforms.

The `AnalyticsEventDispatcher` processes events through a thread-safe queue — events are added asynchronously and processed one at a time. Each event is dispatched to its target platforms in parallel, then the next event in the queue is processed.

---

## Super Properties (Sent With Every Event)

These properties are attached to every single event automatically, providing consistent context.

| Property | Value | Description |
|----------|-------|-------------|
| `uuid` | Device UUID | Permanent anonymous identifier generated during onboarding |
| `unique_id` | Platform device ID | IDFA (iOS) or GAID (Android) — advertising identifier |
| `user_id` | Syarah user ID | Authenticated user ID (empty for guests) |
| `mobile_number` | Phone in international format | The logged-in customer's phone number (empty for guests) |
| `language` | `ar` or `en` | Current app language |
| `country` | Country code | Customer's country setting |
| `environment` | `prod` or `staging` | Current environment |
| `platform` | `ios` or `android` | Operating system |
| `app_agent` | `SyarahKmp` | Constant identifier for this app (distinguishes from web and other apps) |

---

## Location Referrals (Event Context)

Many events include a `referral` property that tracks where the customer was when the event fired. This is critical for funnel analysis — knowing whether a `product_click` happened from search results vs. home recommendations provides very different insights.

| Referral Value | Where The Customer Was |
|---------------|----------------------|
| `home` | Home screen |
| `search` | Search results |
| `car_detail` | Car detail page |
| `pre_checkout` | Payment method selection |
| `checkout` | During checkout |
| `filter` | Filter screen |
| `filter_search` | Filter with search |
| `browse` | Browse categories |
| `favorite` | Favorites list |
| `finance_order` | Finance application |
| `cash_order` | Cash purchase |
| `deep_link` | Deep link arrival |
| `recommended_cars` | Recommendations section |
| `new_arrival` | New arrival notifications |
| `similar_cars` | Similar cars section |
| `recently_viewed` | Recently viewed section |
| `sell_your_car` | Sell flow |
| `direct_account` | Account screen |
| `post view` | Post/listing view |

---

## Shopping Funnel (7 Events)

These events track the primary customer journey from browsing to booking.

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 1 | `browse_cars` | `referral`, `variant`, `variantValue`, `categoryPath`, `pageNumber`, `resultCount` | Customer browses car listings |
| 2 | `product_click` | `productId`, `query`, `pageNumber`, `productPosition`, `referral`, `sectionType` | Customer taps a car card anywhere |
| 3 | `car_view` | `referral`, `productPosition`, `pageNumber`, `listingType`, `g4Data`, `sectionType` | Car detail page viewed (full GA4 data included) |
| 4 | `view_post` | — | Post/listing view tracked |
| 5 | `book_car` | `referral`, `postId` | Customer initiates booking from car detail |
| 6 | `checkout` | `referral`, `postId` | Checkout screen opened |
| 7 | `usp_view` | `referral`, `uspName` | Trust badges section viewed on car detail |

---

## Search & Browse (6 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 8 | `search` | `query`, `resultCount`, `referral`, `pageNumber`, `variant`, `variantValue` | Search query executed |
| 9 | `filter_search` | `referral`, `filters` | Filters applied to search results |
| 10 | `finance_filter_search` | `filters` | Finance-specific filter applied |
| 11 | `image_view` | — | Car image viewed in gallery |
| 12 | `360_view` | — | 360° panoramic view opened |
| 13 | `car_share` | — | Car listing shared via share sheet |

---

## Payment & Finance (12 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 14 | `cash_form_submit` | `referral`, `postId`, `formData` | Cash checkout form submitted |
| 15 | `cash_order_submit` | `postId` | Cash order completed (→ Adjust conversion) |
| 16 | `finance_form_submit` | `referral`, `postId`, `formData` | Finance form submitted |
| 17 | `finance_order_submit` | `referral`, `postId`, `formData` | Finance order completed (→ Adjust conversion) |
| 18 | `dynamic_finance_order_submit` | `financeName`, `financeType`, `postId`, `formData` | Dynamic finance provider form submitted |
| 19 | `tamara_form_submit` | `referral`, `postId`, `tamaraData` | Tamara BNPL form submitted |
| 20 | `tamara_widget_click` | `referral`, `postId` | Tamara widget tapped on car detail page |
| 21 | `order_document_upload` | `referral`, `postId`, `documentType` | Finance document uploaded |
| 22 | `price_approval_click` | `referral`, `postId`, `action` | Price approval action taken |
| 23 | `continue_finance_clicked` | `referral`, `postId` | "Continue" button tapped in finance flow |
| 24 | `finance_faq_clicked` | — | Finance FAQ section tapped |
| 25 | `finance_info_clicked` | — | Finance info section tapped |

---

## Sell Your Car (11 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 26 | `sell_car_form_landing` | — | Sell car landing page viewed |
| 27 | `sell_car_started` | — | Wizard opened ("Start Selling" tapped) |
| 28 | `sell_car_details_submit` | `carData` | Step 1 car information submitted |
| 29 | `sell_car_contact_submit` | `contactData`, `sellCarData` | Step 3 contact info submitted |
| 30 | `sell_car_location_pick` | `sellCarData`, `city` | Step 4 location selected on map |
| 31 | `sell_car_cities_far` | `sellCarData`, `city` | Customer location is in unsupported city |
| 32 | `sell_car_appointment_select` | `appointmentData`, `sellCarData` | Step 5 time slot selected |
| 33 | `sell_car_appointment_book` | `appointmentData`, `sellCarData` | Appointment confirmed and submitted |
| 34 | `sell_car_request_cancel` | `cancelStage`, `reason` | Sell request cancelled (with stage and reason) |
| 35 | `sell_car_track_edit_appointment` | — | Appointment edited after confirmation |
| 36 | `how_to_sell_click` | — | "How to sell" educational section tapped |

The `CancelStageEnum` tracks which stage the cancellation happened at: `PENDING`, `INSPECTION_BOOKED`, `INSPECTION_DONE`, `OFFER_PENDING`, `OFFER_SENT`, or `OFFER_ACCEPTED`.

---

## User Session (4 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 37 | `user_login` | `userId`, `phoneNumber` | Customer logs in via OTP |
| 38 | `user_signup` | `userId`, `phoneNumber`, `signupMethod` | New customer account created (→ Adjust conversion) |
| 39 | `user_logout` | — | Customer logs out |
| 40 | `app_status` | `status`, `osVersion` | App lifecycle status change |

---

## Screen Navigation (2 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 41 | `enter_screen_view` | `screenName` | Customer enters any screen (automatic via NavigationObserver) |
| 42 | `leave_screen_view` | `screenName` | Customer leaves any screen (automatic via NavigationObserver) |

These two events fire automatically for every screen transition — they are registered in the `NavigationObserver` composable that listens to the navigation controller.

---

## Favorites & Recommendations (4 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 43 | `add_favorite` | — | Car added to favorites |
| 44 | `recommendation_section_appeared` | `sectionType`, `referral`, `carIds` | Recommendation section becomes visible |
| 45 | `recommendation_car_clicked` | `carId`, `sectionType`, `position`, `referral` | Recommended car card tapped |
| 46 | `recommendation_listing_page_viewed` | `sectionType`, `referral` | Full recommendations page opened |

---

## Notifications (4 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 47 | `notification_popup_shown` | — | WhatsApp notification dialog displayed |
| 48 | `notification_popup_response` | — | Customer responded to WhatsApp dialog |
| 49 | `notification_whatsapp_open` | — | Customer approved WhatsApp notifications |
| 50 | `notification_whatsapp_unsubscribe` | — | Customer unsubscribed from WhatsApp |

---

## Inspection (4 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 51 | `inspection_view` | — | Inspection report viewed |
| 52 | `inspection_image_view` | `imageUrl`, `category` | Inspection photo viewed |
| 53 | `inspection_share` | `postId` | Inspection report shared |
| 54 | `inspection_appointment_cancel` | `appointmentId`, `postId`, `reason` | Inspection appointment cancelled |

---

## Marketing & Deep Links (3 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 55 | `marketing_theme_click` | `themeId`, `themeName`, `imageUrl`, `clickUrl` | Marketing banner or theme card tapped |
| 56 | `in_app_webview` | `eventName`, `payload` | Events fired from within a WebView (bridge from web → native) |
| 57 | `deep_link_opened` | `schema`, `deeplink` | App opened via deep link |

The `in_app_webview` event is special — it bridges analytics from WebView content into the native event pipeline, parsing JSON payloads from the web layer.

---

## Technical & Monitoring (5 Events)

| # | Event | Properties | When It Fires |
|---|-------|-----------|--------------|
| 58 | `validation_error` | `fieldName`, `errorType` | Form validation error encountered |
| 59 | `online_contact` | `contactType`, `referral` | Customer used phone or WhatsApp contact |
| 60 | `tracking_book_appointment_click` | — | Order tracking appointment button tapped |
| 61 | `tracking_inspection_view` | — | Order tracking inspection view opened |
| 62+ | Pre-checkout events | Various | Pre-checkout flow interactions |

---

## Events NOT Available on Mobile (Available on Web)

| Missing Event Category | Web Volume* | Why Not on Mobile |
|----------------------|:----------:|:-----------------|
| `save_search_click/list_view` | 1.6K | Feature not built |
| `comparison_*` (6 events) | 11K | Feature not built |
| `amwal_*` (5 events) | 106K | Amwal uses WebView — events tracked on web side |
| `dhamen_*` (5 events) | 35 | Feature not built (deprecated on web too) |
| `return_*` (3 events) | 279 | Feature not built |
| `finance_calculator_open/interact` | 131K | Calculator exists but events not tracked |
| `eligibility_check_*` (3 events) | 3.9K | Feature not built |

*Volume based on last 30-day web event counts at time of documentation.

---

> **Previous**: [← Platform Integrations](./11-platform-integrations.md)

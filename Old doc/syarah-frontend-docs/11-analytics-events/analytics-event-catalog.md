# Analytics Event Catalog

> **Complete catalog of all tracked analytics events** across GA4 and Mixpanel on Syarah.com.
> 
> Source: Mixpanel Lexicon export (March 2026) + GA4 dataLayer code analysis.

---

## Event Summary by Funnel Stage

| Stage | Active Events | Total Volume |
|-------|:------------:|-------------:|
| Awareness & Sessions | 7 | ~8.6M |
| Discovery & Search | 5 | ~19M |
| Evaluation (Car Detail) | 10 | ~8.1M |
| Purchase — Cash | 3 | ~7.3K |
| Purchase — Finance | 5 | ~128K |
| Purchase — BNPL (Tamara) | 5 | ~186K |
| Purchase — BNPL (Amwal) | 4 | ~105K |
| Purchase — Generic | 2 | ~341K |
| Sell / Trade Car | 8 | ~232K |
| Post-Purchase | 3 | ~24K |
| Account & Identity | 3 | ~261K |
| Engagement & UI | 9 | ~171K |
| Marketing & Experimentation | 3 | ~1.3M |
| System / Auto | 4 | ~3.7M |

---

## 1. Awareness & Sessions

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `$mp_web_page_view` | Auto page view on web page load | 1.55M | Web | ❌ |
| `$session_start` | Virtual event at session start | — | All | ❌ |
| `$session_end` | Virtual event at session end | — | All | ❌ |
| `$ae_session` | App session (>10s in-app) | 2.55M | Mobile | ❌ |
| `$ae_first_open` | First time app opened per device | — | Mobile | ❌ |
| `$ae_updated` | App opened after update | 238K | Mobile | ❌ |
| `$ae_crashed` | App crash with reason | 1.1K | Mobile | 🟡 |

**Key properties**: `current_url_path` (1,767 queries — most queried property), `$ae_session_length`, `current_domain`, `current_page_title`

---

## 2. Discovery & Search

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `browse_cars` | Any access point towards browsing sections | 4.48M | All | ❌ |
| `search` | Using search function | 2.66M | All | ❌ |
| `filter_search` | Searching using filters | 5.94M | All | ❌ |
| `finance_filter_search` | Finance-specific filter search | 11.1K | All | 🟡 |
| `save_search_click` | Saving a search | 585 | All | 🟡 |
| `save_search_list_view` | Viewing saved searches list | 994 | All | 🟡 |

**Key properties**: `search_query`, `search_type`, `filter_name`, `filter_value`, `result_count`

---

## 3. Evaluation (Car Detail)

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `car_view` | Any view to a car detail page | 5.76M | All | ❌ |
| `inspection_view` | Inspection report view | 855K | All | ❌ |
| `inspection_image_view` | Viewing inspection images | 126K | All | ❌ |
| `image_view` | Car images view | 40.5K | All | ❌ |
| `car_360_view` / `360_view` | 360° car view | 6.9K | All | ❌ |
| `car_share` | Sharing a car listing | 43.8K | All | ❌ |
| `add_favorite` | Adding car to favorites | 126K | All | ❌ |
| `recommendation_section_appeared` | Recommendation section loading | 57K | All | ❌ |
| `recommendation_car_clicked` | Click on a recommended car | 34.8K | All | ❌ |
| `recommendation_listing_page_viewed` | Viewing recommendations page | 3K | All | ❌ |

**Key `car_view` properties** (business-critical):
- Car data: `post_id`, `post_make`, `post_model`, `post_year`, `post_price`, `post_condition`, `post_trim`
- Context: `is_rec` (boolean — from recommendation?), `referral_location` (227 queries!), `screen_view_referral`, `section_type`
- Inventory: `inventory_type`, `is_finance`, `marketing_theme`

---

## 4. Comparison

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `comparison_on` | Entering comparison mode | 3.6K | All | 🟡 |
| `comparison_off` | Exiting comparison mode | 1.6K | All | 🟡 |
| `compare_car_select` | Selecting a car to compare | 4.2K | All | ❌ |
| `comparison_start` | Starting the comparison view | 1.4K | All | ❌ |
| `comparison_tab_view` | Viewing a comparison tab | 233 | All | ❌ |
| `comparison_book_car` | Booking from comparison | 44 | All | ❌ |

---

## 5. Purchase — Generic / Checkout

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `checkout` | Universal checkout event (all types) | 193K | All | ❌ |
| `book_car` | Car booking completed | 148K | All | ❌ |

**Critical `checkout` properties**:
- `booking_type` (354 queries — **#1 segmentation key**: cash / finance / tamara / amwal)
- `from_finance_calculator` (boolean — came via calculator?)
- `experiment_variant` (A/B test variant)
- Car data: full `post_*` suite + `inventory_type`, `marketing_theme`

---

## 6. Purchase — Cash Flow

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `cash_form_submit` | Cash checkout form submitted | 5.4K | All | ❌ |
| `cash_order_submit` | Cash order submitted (API response) | 1.4K | All | ❌ |

**Cash-specific properties**:
- `discount_code` (6 queries), `ppc_code`, `ppc_type`, `ppc_discount_amount`, `ppc_warranty_duration`
- `payment_status` (25 queries), `response_code`, `response_message`
- `total_amount`, `referral_location` (227 queries)

---

## 7. Purchase — Finance Flow

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `finance_calculator_open` | Finance calculator opened | 75.6K | All | ❌ |
| `finance_calculator_interact` | Interaction with calculator | 55.5K | All | ❌ |
| `finance_form_submit` | Finance application form submitted | 39.6K | All | ❌ |
| `finance_order_submit` | Finance order submitted (API response) | 9.7K | All | ❌ |
| `finance_initial_form_submit` | Initial finance form (newer flow?) | 29 | All | 🟡 |
| `finance_payment_submit` | Finance payment submitted | 3 | All | 🟡 |

**Finance-specific properties**:
- `from_finance_calculator` (111 queries), `salary`, `salary_transfer_method`
- `finance_type`, `is_new`, `status`, `fees`
- `payment_status` (25 queries), `response_code`, `response_message`

---

## 8. Purchase — BNPL (Tamara)

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `tamara_widget_click` | Click on Tamara payment widget | 154K | All | 🟡 |
| `tamara_form_submit` | Tamara BNPL form submitted | 30K | All | 🟡 |
| `tamara_order_submit` | Tamara order submitted | 2.2K | All | 🟡 |
| `tamara_order_approved` | Tamara order approved | 94 | All | 🟡 |
| `tamara_order_failed` | Tamara order failed | 1.3K | All | 🟡 |
| `tamara_remaining_payment_initiated` | Remaining payment initiated | 24 | All | 🟡 |
| `tamara_remaining_payment_completed` | Remaining payment completed | 13 | All | 🟡 |

**Tamara-specific properties**: `tamara_status` (109 queries), `experiment_variant`, `user_city`, `content_type`, `purchase_value`

---

## 9. Purchase — BNPL (Amwal)

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `amwal_widget_click` | Click on Amwal payment widget | 94.8K | All | 🟡 |
| `amwal_form_submit` | Amwal BNPL form submitted | 8.7K | All | 🟡 |
| `amwal_order_submit` | Amwal order submitted | 1.2K | All | 🟡 |
| `amwal_order_approved` | Amwal order approved | 20 | All | 🟡 |
| `amwal_order_failed` | Amwal order failed | 227 | All | 🟡 |

**Amwal-specific properties**: `amwal_status` (76 queries), `failure_reason` (1 query), `mobile_number`, `content_type`, `purchase_value`

---

## 10. Sell / Trade Car

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `sell_car_started` | User started the sell-car flow | 134K | All | ❌ |
| `sell_car_form_landing` | Landing on sell-car form | 37.4K | All | 🟡 |
| `sell_car_contact_submit` | Contact info submitted | 12.2K | All | ❌ |
| `sell_car_details_submit` | Car details submitted | 28.9K | All | ❌ |
| `sell_car_location_select` | Location selected | 548 | All | ❌ |
| `sell_car_location_pick` | Location picked on map | 3.9K | All | 🟡 |
| `sell_car_appointment_book` | Inspection appointment booked | 2.2K | All | ❌ |
| `sell_car_cities_far` | User shown "city too far" message | 2.8K | All | ❌ |
| `sell_car_request_cancel` | Sell request cancelled | 16.6K | All | 🟡 |
| `sell_car_request_canceled` | Sell request canceled (duplicate?) | 163 | All | 🟡 |
| `sell_car_price_suggestion_submit` | Price suggestion submitted | 511 | All | 🟡 |
| `Sell_car_appointment_select` | Appointment slot selected (legacy) | 2K | All | 🟡 |
| `sell_car_appointment_select` | Appointment slot selected (new) | 63 | All | 🟡 |
| `sell_car_price_accept` | Price accepted | 0 | All | ❌ |

**Sell-car-specific properties**:
- `car_make`, `car_model`, `car_year`, `car_trim`, `car_odometer_range`, `car_color`, `car_status`, `car_city`
- `inspection_city` (230 queries), `inspection_location` (230 queries)
- `ownership_type`, `version` (902 queries — tracks form version), `estimated_price`, `suggested_price`
- `payment_status` (25 queries), `payment_option` (11 queries), `fail_reason`, `status`

---

## 11. Finance Info & Eligibility

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `finance_info_clicked` | Clicked finance info section | 24.6K | All | 🟡 |
| `finance_faq_clicked` | Clicked finance FAQ | 40.3K | All | 🟡 |
| `finance_requirements_open` | Opened finance requirements | 1.2K | All | 🟡 |
| `eligibility_check_opened` | Opened eligibility checker | 2K | All | 🟡 |
| `eligibility_check_complete` | Completed eligibility check | 1.7K | All | 🟡 |
| `eligibility_check_cancel` | Cancelled eligibility check | 217 | All | 🟡 |
| `continue_finance_clicked` | Clicked "Continue with Finance" | 1.7K | All | 🟡 |
| `edit_calculator_clicked` | Clicked to edit calculator | 4.1K | All | 🟡 |

---

## 12. Post-Purchase & Warranty

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `order_document_upload` | Document uploaded for order | 23.8K | All | ❌ |
| `order_document_download` | Document downloaded | 127 | All | ❌ |
| `validation_error` | Document upload validation error | 1K | All | 🟡 |
| `dhamen_form_submit` | Warranty (Dhamen) form submitted | 7 | All | 🟡 |
| `dhamen_link_open` | Warranty link opened | 19 | All | 🟡 |
| `dhamen_offer_receive` | Warranty offer received | 5 | All | 🟡 |
| `dhamen_offer_revise` | Warranty offer revised | 1 | All | 🟡 |
| `dhamen_order_submit` | Warranty order submitted | 3 | All | 🟡 |
| `edit_appointment` | Editing an appointment | 612 | All | 🟡 |
| `return_button_click` | Return button clicked | 107 | All | 🟡 |
| `return_request_form_start` | Return request form started | 107 | All | 🟡 |
| `return_request_submit` | Return request submitted | 65 | All | 🟡 |
| `tracking_book_appointment_click` | Tracking: book appointment | 364 | All | 🟡 |

---

## 13. Account & Identity

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `user_login` | User logged in | 192K | All | ❌ |
| `user_signup` | User signed up | 64.9K | All | ❌ |
| `user_logout` | User logged out | 3.8K | All | ❌ |

---

## 14. Engagement & UI Interactions

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `online_contact` | Contacted support/dealer online | 23.5K | All | ❌ |
| `marketing_theme_click` | Clicked a marketing theme | 34.8K | All | ❌ |
| `notification_popup_shown` | Push notification popup shown | 17.1K | All | ❌ |
| `notification_popup_response` | User responded to popup | 10.2K | All | ❌ |
| `notification_whatsapp_open` | WhatsApp notification opened | 420 | All | ❌ |
| `usp_view` | USP section viewed | 32.7K | All | ❌ |
| `usp_cta_clicked` | USP call-to-action clicked | 778 | All | 🟡 |
| `element_click` | Generic element click | 33.4K | All | 🟡 |
| `survey_start` | Survey started | 2K | All | ❌ |
| `survey_progress` | Survey in progress | 2K | All | ❌ |
| `survey_submit` | Survey submitted | 959 | All | ❌ |
| `inspection_share` | Inspection report shared | 4.3K | All | ❌ |
| `car_color_selected` | Car color selected (configurator?) | 50.6K | All | 🟡 |
| `price_approval_click` | Price approval clicked | 81 | All | 🟡 |
| `offer_accepted` | Offer accepted | 323 | All | 🟡 |
| `offer_rejected` | Offer rejected | 256 | All | 🟡 |

---

## 15. Marketing & Experimentation

| Event | Description | Volume | Platforms | Hidden |
|-------|------------|-------:|-----------|:------:|
| `experiment_viewed` | A/B experiment exposure | 1.25M | All | 🟡 |
| `$experiment_started` | Mobile A/B experiment start | 0 | Mobile | ❌ |
| `generate_virtual_bank_clicked` | Virtual bank card generation | 856 | All | 🟡 |

---

## 16. Legacy / Zero-Volume Events

These events exist in Lexicon but have **0 volume** — likely deprecated or never fully implemented:

| Event | Status |
|-------|--------|
| `CompleteRegistration` | Legacy — likely old Facebook pixel |
| `Homepage - Page View` | Legacy naming |
| `Login - Login Success` | Legacy naming |
| `Page View` / `PageView` | Replaced by `$mp_web_page_view` |
| `VWO` | Visual Website Optimizer integration |
| `Viewed Feedback Button` | Old feedback widget |
| `browse_impression` / `search_impression` | Legacy impression tracking |
| `product_click` | Replaced by `car_view` |
| `post_share` | Replaced by `car_share` |
| `emkan_lead` / `emkan_lead_apply` | Emkan integration (removed?) |
| `ppc_banner_shown` / `ppc_banner_closed` | Old PPC banner tracking |
| `webstore2.0-*` | Old webstore launch events |

---

## GA4 dataLayer Events (Separate Pipeline)

These events are fired via `dataLayer.push()` to GTM → GA4. They use different naming:

| GA4 Event | Trigger | Equivalent Mixpanel |
|-----------|---------|-------------------|
| `page_view` | Any page load | `$mp_web_page_view` |
| `cash_checkout_1` | Click "Buy Cash" | `checkout` (booking_type: cash) |
| `cash_checkout_3` | Enter phone | `cash_form_submit` |
| `finance_checkout_1` | Click "Finance It" | `checkout` (booking_type: finance) |
| `addToCart` | Start checkout | `checkout` |
| `purchase` | Payment success | `cash_order_submit` / `finance_order_submit` |
| `purchase_failed` | Payment failure | `amwal_order_failed` / `tamara_order_failed` |
| `selectNewFiltersEvent` | Filter usage | `filter_search` |
| `mojaz_report` | View Mojaz report | `inspection_view` |

---

## Common Properties Across All Events

### Syarah Custom Properties (sent with most events)

| Property | Type | Description | Top Queries |
|----------|------|-------------|:-----------:|
| `platform` | string | web / ios / android | 53 |
| `app_agent` | string | App user agent | 20 |
| `ui_language` | string | ar / en | — |
| `country` | string | User country | — |
| `environment` | string | prod / staging | — |
| `unique_id` | string | Syarah user ID | — |
| `uuid` | string | Syarah device ID | — |
| `marketing_theme` | string | Active marketing campaign theme | 14 |
| `inventory_type` | string | online / offline / marketplace | 4 |
| `referral_location` | string | Where user came from | 227 |

### Car Properties (sent with car-related events)

| Property | Type | Description | Top Queries |
|----------|------|-------------|:-----------:|
| `post_id` | string | Car listing ID | 30 |
| `post_make` | string | Car make (Toyota, etc.) | 92 |
| `post_model` | string | Car model | 82 |
| `post_year` | string | Car year | 4 |
| `post_price` | number | Car price in SAR | 26 |
| `post_condition` | string | new / used | 38 |
| `post_trim` | string | Car trim level | 4 |
| `post_mileage` | string | Car mileage | — |
| `post_city` | string | Car city | — |
| `post_exterior_color` | string | Exterior color | — |
| `post_interior_color` | string | Interior color | — |
| `post_fuel` | string | Fuel type | — |
| `post_transmission` | string | Transmission type | — |
| `post_drivetrain` | string | Drivetrain type | — |
| `post_engine_size` | string | Engine size | — |
| `post_cylinder` | string | Number of cylinders | — |
| `post_cabin` | string | Cabin type | — |
| `post_origin` | string | Car origin | — |
| `post_discount` | string/number | Discount info | 2 |

---

> **Parent**: [← Analytics](../README.md)

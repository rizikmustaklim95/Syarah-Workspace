# Analytics & Event Catalog

> **What it covers**: The complete catalog of every analytics event fired by the Syarah.com frontend, organized by customer journey stage, with all properties listed and the triggering context explained.  
> **Last Verified**: April 2026 (verified against `gtmEvents.ts` in codebase — 90+ events)

---

## How the Event System Works

Every customer action on the Syarah website triggers an analytics event. These events flow through a central pipeline:

### Event Pipeline

```
Customer Action (click, view, submit)
    ↓
trackEvents("event_name", { properties })
    ↓
Deduplication (same event blocked for 500ms)
    ↓
┌─────────────── Is Webview? ──────────────┐
│                                          │
│  YES                                NO   │
│  ↓                                  ↓    │
│  Android: window.Android      GTM Data   │
│    .trackEvent()              Layer Push  │
│  iOS: webkit.messageHandlers            │
│    .trackEvent.postMessage()            │
│                                          │
└──────────────────────────────────────────┘
    ↓
Auto-enriched with:
  • user_country (from localStorage)
  • language (current UI language)
```

### Key Rules
- **No duplicate events**: If the same event fires twice within 500ms, the second is silently dropped.
- **Property whitelist**: Each event has a predefined list of allowed properties. Extra properties passed to `trackEvents` are silently ignored.
- **Webview isolation**: In webview mode, GTM is completely disabled. Events go to the native app's analytics instead.

---

## Event Catalog by Journey Stage

### 1. Discovery & Search Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `search` | Customer performs a text search or interacts with search | `search_query`, `interaction_type`, `results_count`, `page_number`, `referral_location` |
| `filter_search` | Customer applies or changes a search filter | `filter_name`, `filter_value`, `results_count`, `page_number`, `referral_location` |
| `search_impression` | Search results page loads with results | `search_query`, `page_number`, `results_count` |
| `browse_impression` | Customer views a category/browse page | `category_path`, `page_number`, `results_count` |
| `product_click` | Customer clicks a car from search results | `search_query`, `listing_type`, `product_position`, `page_number` |
| `browse_cars` | Customer browses cars by category | `referral_location`, `browse_variant`, `variant_value`, `page_number`, `results_count` |
| `finance_filter_search` | Customer uses the finance filter slider | `filter_range` |
| `save_search_click` | Customer saves a search | `filter_count`, `filter_name` |
| `save_search_list_view` | Customer opens saved searches list | `save_search_count` |
| `save_search_results_show` | Customer re-runs a saved search | `search_title`, `filter_count`, `filter_name` |
| `recommendation_listing_page_viewed` | Recommendation listing page loads | `uuid`, `user_id`, `referral_location` |
| `recommendation_car_clicked` | Customer clicks a recommended car | `uuid`, `user_id`, `post_id`, `referral_location` |

---

### 2. Car Detail & Evaluation Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `view_post` | Customer opens a car detail page | `post_id`, `is_finance`, `inventory_type`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_exterior_color`, `post_fuel`, `post_transmission`, `post_cabin`, `post_cylinder`, `post_mileage`, `post_drivetrain`, `post_engine_size`, `post_price`, `marketing_theme`, `logged_in`, `listing_type`, `product_position`, `page_number`, `is_rec`, `post_discount`, `section_type`, `list_date`, `lot_age` |
| `view_inspection` | Customer views the inspection report | `post_id` |
| `view_video` | Customer plays a car video | `post_id` |
| `view_360` | Customer opens the 360° view | `post_id` |
| `usp_view` | Customer views a USP (Unique Selling Point) callout | `post_id`, `usp_type` |
| `usp_cta_clicked` | Customer clicks a USP action button | `referral_location`, `usp_number` |
| `post_share` | Customer shares a car listing | `post_id`, `share_medium` |
| `inspection_share` | Customer shares the inspection report | `post_id`, `share_medium` |
| `car_color_selected` | Customer selects a different exterior color option | `referral_location`, `post_id`, `selected_color`, `post_make`, `post_model` |
| `video_displayed` | Video player loads on screen | `page_location` |
| `video_closed` | Customer closes the video player | `page_location` |
| `marketing_theme_click` | Customer clicks a marketing theme badge (e.g., "Sale", "New Arrival") | `post_id`, `post_condition`, `theme_type`, `marketing_theme`, `referral_location`, `has_timer` |
| `howtobuy_cta_clicked` | Customer clicks "How to Buy" on the car detail page | `referral_location` |

---

### 3. Favorites & Engagement Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `add_favorite` | Customer adds a car to favorites | `post_id` |
| `element_click` | Generic element interaction tracking | `element_name`, `user_login_status` |
| `online_contact` | Customer initiates contact (call, WhatsApp, chat) | `post_id`, `contact_type`, `contact_location` |
| `notification_popup_shown` | New arrivals notification popup appears | `uuid`, `user_id` |
| `notification_popup_response` | Customer responds to notification popup | `uuid`, `user_id`, `popup_response` |
| `notification_whatsapp_open` | Customer opens WhatsApp notification link | `uuid`, `user_id` |
| `notification_whatsapp_unsubscribe` | Customer unsubscribes from WhatsApp notifications | `uuid`, `user_id` |

---

### 4. Car Comparison Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `compare_car_select` | Customer adds a car to comparison | `user_id`, `post_id`, `referral_location`, `post_make`, `post_model`, `post_year` |
| `compare_car_remove` | Customer removes a car from comparison | `post_id`, `referral_location`, `post_make`, `post_model`, `post_year`, `post_condition` |
| `comparison_on` | Customer enables comparison mode | `referral_location` |
| `comparison_off` | Customer disables comparison mode | `referral_location` |
| `comparison_start` | Customer starts the comparison view | `user_id`, `referral_location`, + both cars' `post_id`, `make`, `model`, `year`, `condition` |
| `comparison_tab_view` | Customer switches tabs in comparison view | `user_id`, `tab_name`, `referral_location`, + both cars' details |
| `comparison_book_car` | Customer books a car from comparison view | `user_id`, `post_id`, `post_make`, `post_model`, `post_year` |

---

### 5. Finance Calculator Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `finance_calculator_open` | Customer opens the installment calculator | `post_id`, `inventory_type`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price` |
| `finance_calculator_interact` | Customer adjusts a calculator slider | `field_interaction`, `post_id`, `post_price`, + car details |
| `edit_calculator_clicked` | Customer clicks edit on the calculator | `referral_location` |
| `eligibility_check_opened` | Customer opens finance eligibility checker | `referral_location` |
| `eligibility_check_cancel` | Customer cancels eligibility check | `question_id` |
| `eligibility_check_complete` | Customer completes eligibility check | `is_eligible` |
| `finance_requirements_open` | Customer opens finance requirements info | `referral_location` |
| `finance_info_clicked` | Customer clicks finance info link | `referral_location` |
| `finance_faq_clicked` | Customer clicks a finance FAQ | `question_number` |
| `continue_finance_clicked` | Customer clicks "Continue with Finance" | `post_id`, `car_make`, `car_model`, `car_year` |

---

### 6. Checkout Events — Cash Purchase

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `book_car` | Customer clicks "Book This Car" on the car detail page | `post_id`, `is_finance`, `inventory_type`, `post_make`–`post_price`, `marketing_theme`, `is_tamara`, `is_tabby`, `is_amwal` |
| `checkout` | Customer reaches the checkout page | `booking_type`, `post_id`, `inventory_type`, car details, `from_finance_calculator`, `experiment_variant` |
| `cash_form_submit` | Customer submits the cash checkout form | `order_id`, `post_id`, `user_city`, `discount_code`, car details, `total_amount`, `marketing_theme`, `referral_location`, PPC fields |
| `cash_order_submit` | Payment is processed for cash order | `post_id`, `order_id`, `user_id`, `payment_option`, `response_code`, `response_message`, car details, `payment_status`, `total_amount`, `discount_code`, PPC fields |

---

### 7. Checkout Events — Finance Purchase

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `finance_initial_form_submit` | Customer starts finance application | `post_id`, `order_id`, `post_price`, car details, `finance_type`, `fees` |
| `finance_form_submit` | Customer completes finance form | `order_id`, `post_id`, car details, `salary`, `salary_transfer`, `status`, `referral_location`, `finance_type`, `fees` |
| `finance_order_submit` | Finance payment is processed | `post_id`, `order_id`, `user_id`, `payment_option`, `payment_status`, car details, `finance_type`, `fees` |
| `finance_payment_submit` | Finance deposit payment result | `order_id`, `post_id`, `payment_type`, `payment_status`, `response_code`, `response_message`, `user_id`, `total_amount`, `payment_option`, car details, `fees` |
| `arib_check` | Arib eligibility check submitted | `post_id`, `order_id`, car details, `user_salary`, `finance_type` |
| `arib_response` | Arib returns eligibility result | `post_id`, `order_id`, car details, `user_salary`, `arib_response_status`, `arib_eligibility_status` |

---

### 8. Checkout Events — BNPL (Tamara, Tabby, Amwal)

Each BNPL provider follows an identical event pattern:

| Event Pattern | Tamara | Tabby | Amwal |
|--------------|--------|-------|-------|
| Form submitted | `tamara_form_submit` | `tabby_form_submit` | `amwal_form_submit` |
| Order sent to provider | `tamara_order_submit` | `tabby_order_submit` | `amwal_order_submit` |
| Provider approved | `tamara_order_approved` | `tabby_order_approved` | `amwal_order_approved` |
| Provider rejected | `tamara_order_failed` | `tabby_order_failed` | `amwal_order_failed` |
| Remaining payment started | `tamara_remaining_payment_initiated` | `tabby_remaining_payment_initiated` | `amwal_remaining_payment_initiated` |
| Remaining payment done | `tamara_remaining_payment_completed` | `tabby_remaining_payment_completed` | `amwal_remaining_payment_completed` |
| Widget clicked | `tamara_widget_click` | `tabby_widget_click` | `amwal_widget_click` |

**Common properties across all BNPL events**: `post_id`, `order_id`, `user_id`, `user_city`, `inventory_type`, `post_make`–`post_price`, `total_amount`, `platform`, `referral_location`, `experiment_variant`.

**Provider-specific properties**:
- Tamara: `tamara_status`
- Tabby: `tabby_status`
- Amwal: `amwal_status`, `failure_reason`

---

### 9. Checkout Events — Legacy Finance (Dhamen)

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `dhamen_link_open` | Customer opens Dhamen finance link | `order_id`, `post_id`, `transaction_id`, `post_price`, `platform` |
| `dhamen_form_submit` | Customer submits Dhamen form | + `salary`, `monthly_commitments`, `financing_duration`, `first_payment`, `requested_financing_amount` |
| `dhamen_offer_receive` | Customer receives financing offer | + `approved_financing_amount`, `fees_vat`, `APR`, `monthly_installment` |
| `dhamen_offer_revise` | Customer revises financing terms | Same as offer_receive |
| `dhamen_order_submit` | Customer accepts/rejects offer | + `customer_action` |
| `dhamen_form_quit` | Customer quits Dhamen flow | Basic fields only |

---

### 10. Post-Purchase & Order Tracking Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `tracking_book_appointment_click` | Customer clicks to schedule delivery | `order_id`, `car_make`, `car_model`, `car_year`, `car_mileage_range`, `car_city` |
| `edit_appointment` | Customer reschedules delivery | `order_id` |
| `inspection_appointment_cancel` | Customer cancels inspection appointment | `order_id`, car details, `inspection_location`, `cancellation_reason` |
| `order_document_upload` | Customer uploads required documents | `order_id`, `order_type`, `post_condition`, `document_id_type`, `status`, `platform` |
| `order_document_download` | Customer downloads a document | `order_id`, `order_type`, `post_condition`, `document_id_type` |
| `return_button_click` | Customer clicks "Return Car" button | `user_id`, `order_id` |
| `return_request_form_start` | Customer starts the return form | `user_id`, `order_id` |
| `return_request_submit` | Customer submits a return request | `user_id`, `order_id`, `return_reason`, `original_delivery_city`, `customer_city`, `odometer_photo_upload`, `issue_photos_upload`, `whatsapp_opt_in` |
| `generate_virtual_bank_clicked` | Customer generates a virtual IBAN for payment | `order_id`, `status`, `virtual_iban`, `virtual_account_number` |

---

### 11. Customer Survey Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `survey_start` | Customer opens a satisfaction survey | `user_id`, `survey_type`, `order_id`, `order_type`, `post_condition` |
| `survey_progress` | Customer answers a survey question | `user_id`, `survey_type`, `order_id`, `question_order`, `order_type`, `post_condition` |
| `survey_submit` | Customer completes and submits the survey | `user_id`, `survey_type`, `order_id`, `order_type`, `post_condition`, `csat_score` |

---

### 12. Sell Your Car Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `sell_car_started` | Customer initiates the sell flow from any entry point | `referral_location`, `platform`, `version` |
| `sell_car_form_landing` | Customer clicks CTA on sell/trade landing page | `referral_location`, `platform`, `version` |
| `sell_car_details_submit` | Customer submits car details (make/model/year/etc.) | `car_make`, `car_model`, `car_trim`, `car_year`, `car_odometer_range`, `car_status`, `car_color`, `ownership_type`, `platform`, `version` |
| `sell_car_contact_submit` | Customer submits contact information | + `car_city`, `inspection_city`, `status`, `fail_reason` |
| `sell_car_price_accept` | Customer accepts the estimated price | + `estimated_price` |
| `sell_car_price_suggestion_submit` | Customer counter-offers with a suggested price | + `estimated_price`, `suggested_price` |
| `sell_car_location_select` | Customer selects inspection location | + `inspection_location` |
| `sell_car_location_pick` | Customer confirms location pick | `request_id`, `inspection_location`, `specific_location`, `platform`, `version` |
| `sell_car_appointment_select` | Customer selects appointment date/time | `request_id`, `booking_date`, `booking_time`, `platform`, `version` |
| `sell_car_appointment_book` | Appointment is confirmed/booked | Full car + inspection details, `payment_option`, `payment_status`, `appointment_type` |
| `sell_car_cities_far` | Customer's city is far from inspection centers | Full car details + `car_city`, `inspection_city` |
| `sell_car_request_cancel` | Customer cancels during the sell flow | `order_id`, `cancel_stage`, `cancellation_reason` |
| `how_to_sell_click` | Customer clicks "How It Works" on sell page | `referral_location`, `version` |

---

### 13. Price Offer Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `offer_accepted` | Customer accepts Syarah's final price offer | `car_make`, `car_model`, `car_year`, `offer_amount` |
| `offer_rejected` | Customer rejects Syarah's final price offer | `car_make`, `car_model`, `car_year`, `offer_amount`, `rejection_reason` |
| `price_approval_click` | Customer interacts with price approval page | `request_id`, `car_year`, `car_odometer_range`, `car_city`, `inspection_city`, `min_proposed_price`, `max_proposed_price`, `platform`, `version` |
| `attach_location_clicked` | Customer clicks to attach their car location | `car_make`, `car_model`, `car_year`, `ownership_type` |
| `location_added` | Customer submits their location | `area_id`, `city_name`, `city_id`, `formatted_address`, `latitude`, `longitude` |

---

### 14. Authentication Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `user_signup` | New account created | `user_signup_status`, `user_id`, `ui_language`, `user_city`, `user_name`, `referral_location` |
| `user_login` | Existing user logs in | `user_login_status`, `user_id`, `ui_language`, `referral_location` |
| `user_logout` | User logs out | `user_id`, `ui_language` |

---

### 15. Personalized Promo Code Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `ppc_banner_shown` | Personalized promo code banner appears | `ppc_code`, `ppc_type`, `ppc_discount_amount`, `ppc_warranty_duration`, `post_id`, `post_make`, `post_model`, `post_year`, `post_condition`, `views_count` |
| `ppc_banner_closed` | Customer closes the promo banner | Same as ppc_banner_shown |

---

### 16. Validation Events

| Event Name | When It Fires | Key Properties |
|-----------|--------------|----------------|
| `validation_error` | A form validation error occurs | `document_id_type`, `error_description` |

---

## Property Glossary

| Property | Description | Example Values |
|----------|-------------|---------------|
| `post_id` | Unique car listing identifier | `12345` |
| `order_id` | Order reference number | `ORD-67890` |
| `user_id` | Customer identifier (phone-based) | `966500001234` |
| `inventory_type` | Car source | `syarah_owned`, `dealer` |
| `post_condition` | New or used | `new`, `used` |
| `post_make` / `post_model` / `post_trim` | Car classification | `Toyota`, `Camry`, `GLE` |
| `post_year` | Manufacturing year | `2024` |
| `post_price` | Listed price in SAR | `85000` |
| `total_amount` | Order total after discounts | `82500` |
| `payment_option` | Payment method used | `card`, `saddad`, `apple_pay` |
| `payment_status` | Payment outcome | `success`, `failed`, `pending` |
| `platform` | Where the action occurred | `web`, `android`, `ios` |
| `referral_location` | Where the customer came from | `homepage`, `search_results`, `car_detail`, `bottom_cta` |
| `experiment_variant` | A/B test group | `control`, `variant_a` |
| `listing_type` | How the car was listed | `organic`, `promoted`, `recommended` |
| `marketing_theme` | Active marketing campaign on the listing | `summer_sale`, `eid_offer` |
| `finance_type` | Type of financing | `bank_finance`, `bnpl` |
| `ppc_type` | Promo code type | `discount`, `warranty_extension` |
| `csat_score` | Customer satisfaction score | `1`–`5` |

---

## Event Count Summary

| Journey Stage | Number of Events |
|--------------|:----------------:|
| Discovery & Search | 12 |
| Car Detail & Evaluation | 13 |
| Favorites & Engagement | 7 |
| Car Comparison | 7 |
| Finance Calculator | 10 |
| Cash Checkout | 4 |
| Finance Checkout | 6 |
| BNPL (×3 providers) | 21 |
| Dhamen (Legacy) | 6 |
| Post-Purchase | 9 |
| Customer Surveys | 3 |
| Sell Your Car | 12 |
| Price Offer | 5 |
| Authentication | 3 |
| Promo Codes | 2 |
| Validation | 1 |
| **Total** | **~121** |

---

> **Previous**: [← Platform Integrations](./12-platform-integrations.md)  
> **First**: [Platform Overview →](./01-platform-overview.md)

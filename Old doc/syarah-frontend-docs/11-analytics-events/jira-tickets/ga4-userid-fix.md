# GA4 user_id Implementation Fix

---

## TITLE: [Frontend] Fix user_id Implementation on GA4 Events (Web)

### Description
> As the marketing team, we need `user_id` consistently sent on all GA4 events on the website so that cross-device and cross-session user tracking works correctly.

Currently only 9 out of 50+ events include `user_id`. GA4 cannot stitch user journeys without it.

**Events already WITH user_id** (no change needed):
`compare_car_select`, `survey_start`, `survey_progress`, `survey_submit`, `user_signup`, `user_login`, `user_logout`, `cash_order_submit`, `finance_order_submit`

**Events MISSING user_id:**

| Area | Events |
|---|---|
| Discovery | `view_post`, `add_favorite`, `online_contact`, `post_share`, `view_inspection`, `view_video`, `view_360`, `usp_view`, `element_click`, `inspection_share` |
| Search | `search`, `filter_search`, `search_impression` |
| Checkout & Orders | `checkout`, `book_car`, `cash_form_submit`, `finance_form_submit`, `finance_filter_search`, `order_document_upload`, `order_document_download` |
| Sell Your Car | `sell_car_started`, `sell_car_form_landing`, `sell_car_details_submit`, `sell_car_contact_submit`, `sell_car_cities_far`, `sell_car_location_select`, `sell_car_price_suggestion_submit`, `sell_car_price_accept`, `sell_car_appointment_book` |
| Comparison | `compare_car_remove`, `comparison_on`, `comparison_off`, `comparison_start` |
| Marketing | `ppc_banner_shown`, `ppc_banner_closed`, `video_displayed`, `video_closed` |
| Finance | `eligibility_check_opened` |

Reference: [GA4 User-ID docs](https://developers.google.com/analytics/devguides/collection/ga4/user-id?client_type=gtag)

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Frontend** | GA4 event layer — GTM / dataLayer events |

### UAC
- [ ] All GA4 events on web include `user_id` when the user is logged in
- [ ] When user is not logged in, `user_id` is omitted (not sent as empty/null)
- [ ] Verified on GA4 DebugView that `user_id` appears on all key events
- [ ] No regression on existing event tracking

### Out of Scope
- Mobile app GA4 (separate ticket)
- Adding new events

### Dependencies
- None

---

## TITLE: [Mobile] Fix user_id Implementation on GA4 Events (App)

### Description
> As the marketing team, we need `user_id` consistently sent on all GA4 events on iOS and Android so that cross-device user tracking works correctly.

The KMP app has 62 events. Only 5 include `user_id`. The remaining 57 do not.

**Events already WITH user_id** (no change needed):
`user_login`, `user_signup`, `user_logout`, `dynamic_finance_order_submit`, `tamara_form_submit`

**Events MISSING user_id (57 events):**

| Area | Events |
|---|---|
| Shopping Funnel | `browse_cars`, `product_click`, `car_view`, `view_post`, `book_car`, `checkout`, `usp_view` |
| Search | `search`, `filter_search`, `finance_filter_search`, `image_view`, `image_360`, `car_share` |
| Payment & Orders | `cash_form_submit`, `cash_order_submit`, `finance_form_submit`, `finance_order_submit`, `continue_finance_clicked`, `finance_faq_clicked`, `finance_info_clicked`, `tamara_widget_click`, `order_document_upload`, `price_approval_click` |
| Sell Your Car | `sell_car_started`, `sell_car_form_landing`, `sell_car_details_submit`, `sell_car_contact_submit`, `sell_car_location_pick`, `sell_car_cities_far`, `sell_car_appointment_select`, `sell_car_appointment_book`, `sell_car_request_cancel`, `sell_car_track_edit_appointment`, `how_to_sell_click` |
| Favorites & Recs | `add_favorite`, `recommendation_section_appeared`, `recommendation_car_clicked`, `recommendation_listing_page_viewed` |
| Notifications | `notification_popup_shown`, `notification_popup_response`, `notification_whatsapp_open`, `notification_whatsapp_unsubscribe` |
| Inspection | `inspection_view`, `inspection_image_view`, `inspection_share`, `inspection_appointment_cancel` |
| Marketing | `marketing_theme_click`, `in_app_webview`, `deep_link_opened` |
| Navigation | `enter_screen_view`, `leave_screen_view` |
| Technical | `validation_error`, `online_contact`, `tracking_book_appointment_click`, `tracking_inspection_view`, `app_status` |

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | GA4 (Firebase) event mappers in KMP analytics layer |

### UAC
- [ ] All GA4/Firebase events on iOS include `user_id` when user is logged in
- [ ] All GA4/Firebase events on Android include `user_id` when user is logged in
- [ ] When user is not logged in, `user_id` is omitted
- [ ] Verified on GA4 DebugView for both platforms
- [ ] No regression on existing event tracking

### Out of Scope
- Web GA4 (separate ticket)
- Adding new events

### Dependencies
- None

# Firebase Remote Config — Complete Key Reference

> **What this covers**: Every Firebase Remote Config key used by the app — what it controls, which screen it affects, and what happens when changed.  
> **Last Verified**: April 2026 (verified against `FirebaseRemoteConfigPlatform.kt`)

---

## Overview

Firebase Remote Config is the mobile app's central configuration system. Unlike the website, which uses Ta7akum (Syarah's internal CMS admin panel) for configuration, the mobile app relies entirely on Firebase Remote Config for feature flags, URLs, contact information, and behavior settings.

The app reads Remote Config values during initialization — specifically during onboarding for first-time users and at every app launch for returning users. The "Skip" and "Start Now" buttons on the onboarding pager remain disabled until Remote Config finishes loading, ensuring no feature runs with missing configuration.

There are **38+ keys** organized into 8 categories below.

---

## Authentication & Security Keys

These keys configure the JWT (JSON Web Token) authentication system used for all API calls to the Syarah backend.

| Key | Type | What It Controls |
|-----|------|-----------------|
| `mobile_jwt_audience` | String | The JWT audience claim. Must match the backend's expected audience value. |
| `mobile_jwt_issuer` | String | The JWT issuer claim. Identifies the app as the token originator. |
| `mobile_jwt_secret` | String | The secret key used to sign JWT tokens. Shared between Firebase and the backend. |
| `mobile_jwt_expire_at` | Long | Token expiration time in seconds. Controls how long a JWT remains valid before the app needs to generate a new one. |

**Impact of changes**: Changing any JWT key requires coordinated deployment with the backend — if the app's JWT configuration doesn't match the backend's expectations, all API calls will fail with authentication errors, effectively breaking the entire app.

---

## Payment & Finance URL Keys

These keys configure the URLs for payment processing and financial services.

| Key | Type | What It Controls |
|-----|------|-----------------|
| `mobile_checkout_payment_url` | String | The URL loaded in the WebView for card payment processing (Moyasar/Checkout.com). |
| `mobile_tamara_url` | String | Tamara's BNPL checkout URL for order processing. |
| `mobile_tamara_js_url` | String | Tamara's JavaScript widget URL for rendering the installment breakdown on the car detail page. |
| `mobile_tabby_url` | String | Tabby's BNPL checkout URL, loaded in WebView after eligibility check. |
| `mobile_amwal_url` | String | Amwal's BNPL URL for the full installment flow in WebView. |
| `arib_url` | String | Arib's finance aggregator URL for bank finance applications. |
| `mobile_finance_calculator_url` | String | URL for the finance calculator WebView. |
| `mobile_financing_url` | String | General financing information/application URL. |
| `mobile_finance_type` | String (nullable) | Configures which finance type is active. Can be changed to switch finance providers dynamically. |
| `mobile_ios_finance_visible_version_v2` | String | Controls which iOS app version and above shows finance options. Used for gradual rollout of finance features. |
| `mobile_enable_email_field_in_dynamic_finance_form` | Boolean | When `true`, adds an email field to the dynamic finance application form. When `false`, email is not collected. |

**Impact of changes**: Payment URLs can be updated without an app release. This is useful for switching payment environments (staging → production), rotating endpoints during maintenance, or updating to new provider versions.

---

## Content URL Keys

These keys point to web content pages displayed in the in-app WebView.

| Key | Type | What It Controls |
|-----|------|-----------------|
| `mobile_terms_condition` | String | Terms and conditions page URL. Shown from the More tab and during terms consent. |
| `mobile_privacy_policy` | String | Privacy policy page URL. Shown from the More tab. |
| `mobile_tracking_orders` | String | Order tracking page URL. Loaded in WebView when a customer tracks their order. |
| `mobile_contact_us_url` | String | Contact us information page URL. |
| `mobile_about_us_url` | String | About Syarah page URL. |
| `mobile_vat_link` | String | VAT documentation PDF URL. |
| `mobile_sell_trade_terms_and_condition_url` | String | Terms and conditions specific to the sell/trade flow. |

**Impact of changes**: Content URLs can be changed freely — the app loads them dynamically. This is useful for deploying new landing pages, seasonal content, or updated legal documents without an app release.

---

## Contact Number Keys

These keys configure the customer support phone numbers and WhatsApp links displayed throughout the app.

| Key | Type | What It Controls |
|-----|------|-----------------|
| `mobile_contact_us_number` | String | General customer support phone number. |
| `mobile_whatsapp_number` | String | General WhatsApp support number. |
| `mobile_contact_us_number_used_car` | String | Dedicated phone number for used car inquiries. Shown on used car detail pages and related screens. |
| `mobile_whatsapp_number_used_car` | String | Dedicated WhatsApp number for used car inquiries. |
| `mobile_contact_us_number_new_car` | String | Dedicated phone number for new car inquiries. |
| `mobile_whatsapp_number_new_car` | String | Dedicated WhatsApp number for new car inquiries. |

**Impact of changes**: Contact numbers can be changed immediately. The app reads them dynamically, so updating a phone number in Firebase takes effect on the next screen load — no app release needed. This is critical for routing calls to seasonal support teams or routing new vs. used car inquiries to specialized agents.

---

## Feature Flag Keys

These keys enable or disable app features. All are boolean toggles.

| Key | Default | What It Controls |
|-----|---------|-----------------|
| `mobile_recommendation_enabled` | `true` | Shows or hides the AI-powered car recommendations section on the home screen and as a fallback for empty search results. Disabling removes recommendations from all surfaces. |
| `mobile_enable_storyly_in_home_screen` | `true` | Shows or hides the interactive Storyly stories carousel on the home screen. Also controls Storyly in the payment checkout flow. Disabling removes all Storyly content. |
| `mobile_sentry_enabled` | `false` | Enables or disables Sentry error tracking. When disabled, errors are not reported to Sentry. Used to manage Sentry quota or disable during false-positive periods. |
| `mobile_enable_bugfender` | `false` | Enables or disables Bugfender remote logging. When enabled, app logs are streamed to Bugfender's dashboard for remote debugging. Typically only enabled for specific user segments or during active debugging. |
| `mobile_enable_native_sell_your_car` | `true` | Controls whether the Sell Your Car tab shows the native 6-step KMP wizard or falls back to a WebView of the website's sell flow. Critical for gradual rollout of the native experience. |

**Impact of changes**: Feature flags take effect on the next app launch (after Remote Config fetches). Disabling a flag hides the feature from all users globally. There is no per-user or per-segment targeting from Remote Config alone — for segment targeting, use Firebase's conditions or MoEngage's audience segmentation.

---

## UI Configuration Keys

These keys control visual behavior and timing in the app's interface.

| Key | Type | What It Controls |
|-----|------|-----------------|
| `mobile_home_hero_banner_auto_swipe_delay` | Integer | The number of milliseconds between automatic banner transitions on the home screen hero carousel. A lower value makes banners cycle faster; a higher value gives customers more time to read each banner. |
| `mobile_sell_trade_contact_us_description` | String | The description text shown in the sell/trade contact us bottom sheet. Can be updated to match seasonal messaging or promotions. |
| `mobile_force_update` | JSON String | A JSON object containing force update configuration: `minAppVersion`, `minOsVersion`, bilingual title/description, CTA text, and redirect URL. When the app version or OS version is below the specified minimums, a blocking force update screen appears. |

**Impact of changes**: The force update key is the most powerful configuration — changing `minAppVersion` immediately blocks all users on older versions. This should only be changed when a critical update is released. The hero banner delay affects user engagement metrics (banner clicks, scroll depth) and should be A/B tested before permanent changes.

---

## WhatsApp Notification Configuration

These keys control the WhatsApp opt-in system's behavior.

| Key | Type | What It Controls |
|-----|------|-----------------|
| `mobile_whatsapp_notification_limit_days` | Integer | The minimum number of days between WhatsApp notification prompt appearances. For example, setting this to 7 means the prompt won't appear more than once per week. |
| `mobile_whatsapp_notification_appear_count` | Integer | The maximum total number of times the WhatsApp prompt can appear for a single customer. After reaching this count, the prompt is permanently hidden (unless the customer has already opted in or unsubscribed). |

**Impact of changes**: Lowering the limit days increases prompt frequency (more aggressive opt-in). Raising the appear count allows more attempts. Monitor `notification_popup_response` analytics to track approval vs. dismiss rates when tuning these values.

---

## Analytics Pipeline Keys

| Key | Type | What It Controls |
|-----|------|-----------------|
| `mobile_jitsu_event_api_endpoint` | String | The URL endpoint for Jitsu event streaming. All analytics events are bulk-posted to this endpoint for the data warehouse pipeline. Default fallback: `syarah_v1/search/track`. |

**Impact of changes**: Changing the Jitsu URL redirects the entire analytics event stream to a different endpoint. This is used during data infrastructure migrations or for routing events to staging/production data warehouses.

---

## Remote Config vs. Ta7akum (Website)

| Aspect | Firebase Remote Config (Mobile) | Ta7akum Admin (Website) |
|--------|:-------------------------------:|:----------------------:|
| **Used by** | iOS and Android apps | Syarah.com web frontend |
| **Feature flags** | Boolean keys | Feature flag system |
| **Payment URLs** | Remote Config keys | Environment variables |
| **Contact numbers** | Remote Config keys | CMS content |
| **Propagation** | Next app launch (or force-fetch) | Real-time on page load |
| **Targeting** | Firebase conditions (OS, language, country) | Server-side logic |
| **Access** | Firebase Console | Ta7akum admin dashboard |

---

> **Previous**: [← Notifications, WhatsApp & Engagement](./09-notifications-and-engagement.md)  
> **Next**: [Platform Integrations →](./11-platform-integrations.md)

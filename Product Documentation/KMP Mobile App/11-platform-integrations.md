# Platform Integrations

> **What this covers**: Every third-party service powering the mobile app — analytics platforms, payment providers, content, and developer tools.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase — 65+ events, 6 analytics platforms, 38+ Remote Config keys)

---

## Integration Architecture

The Syarah KMP app integrates with 14+ external services across four categories. These integrations are what transform the app from a simple car browser into its full purchase-ready product. Understanding which service does what — and where the customer encounters it — is essential for diagnosing issues, planning features, and understanding the operational footprint.

---

## Analytics Platforms (6 Services)

All analytics events are dispatched through a central `AnalyticsEventDispatcher` that uses a thread-safe queue with mutex locking. When an event fires, it is added to the queue and processed sequentially. Each event specifies its target platforms — by default, all events go to all 6 platforms, but individual events can limit their targets.

### Mixpanel — Funnel Analytics

**Business purpose**: Track user behavior, conversion funnels, retention, and user-level engagement.

- **48 event mappers** translate KMP event objects into Mixpanel event names and properties.
- Separate iOS and Android API tokens.
- Receives super properties with every event (UUID, user ID, platform, language, country, environment).
- Key metrics tracked: browse → view → checkout → purchase conversion funnel, sell wizard completion rates, finance application drop-offs.
- **Customer encounter**: Invisible — customers never see Mixpanel directly. Its data powers dashboards used by product, marketing, and business teams.

### Firebase Analytics — Google Analytics & Crashlytics

**Business purpose**: Track app usage for Google's ecosystem (Google Ads optimization, crash tracking, user engagement).

- Shares the Firebase SDK with Remote Config and FCM — no additional installation.
- Events are mapped through a Firebase-specific adapter.
- Crashlytics tracks crash-free rates and crash reports.
- **Customer encounter**: Invisible. Crashlytics may trigger a crash report dialog on fatal errors.

### Adjust — Install Attribution

**Business purpose**: Connect marketing ad campaigns (Google Ads, Facebook, TikTok, etc.) to app installs and in-app conversions, enabling ROAS (Return on Ad Spend) measurement.

- Platform-specific adapters: iOS uses Swift SDK with IDFA (via ATT), Android uses Kotlin SDK with GAID.
- Maps specific conversion events to Adjust event tokens:
  - `book_car` — Lead event
  - `cash_order_submit` — Cash purchase
  - `finance_order_submit` — Finance purchase
  - `user_signup` — New user registration
- **Customer encounter**: On iOS, the ATT popup ("Allow tracking?") during onboarding is triggered for Adjust. On Android, invisible.
- **Mobile-only**: The website uses UTM parameters and Trackier for affiliate attribution instead.

### MoEngage — Marketing Automation

**Business purpose**: Push notifications, in-app messaging, user segmentation, and campaign targeting.

- Initialized at app startup with platform-specific adapters.
- FCM token registration enables push delivery.
- Ad ID tracking enabled (`enableAdIdTracking`) for cross-platform targeting.
- Receives all 65+ events for audience segmentation (e.g., "viewed 3+ cars but didn't purchase").
- Powers the WhatsApp notification opt-in system.
- Dedicated notification events: popup shown, popup response, WhatsApp open, WhatsApp unsubscribe.
- **Customer encounter**: Customers see MoEngage-powered push notifications, in-app message banners, and the WhatsApp opt-in dialog.
- **Mobile-only**: No MoEngage equivalent on the website.

### Jitsu — Event Streaming

**Business purpose**: Stream all analytics events to the data warehouse for business intelligence and reporting.

- Bulk event POST to a configurable endpoint (URL from Remote Config: `mobile_jitsu_event_api_endpoint`).
- Default fallback URL: `syarah_v1/search/track`.
- Streams the same events as other platforms but formatted for data warehouse ingestion.
- **Customer encounter**: Invisible. Jitsu is entirely server-side.
- **Mobile-only**: No Jitsu equivalent on the website (web uses GTM → BigQuery).

### Survicate — In-App Surveys

**Business purpose**: Collect user feedback through targeted in-app surveys.

- Initialized at app startup.
- Context-aware survey targeting — surveys can appear after specific actions (e.g., completing a purchase, viewing 5+ cars).
- Survey responses sent to the Survicate dashboard for analysis.
- **Customer encounter**: Customers may see a small survey popup after specific actions.
- **Mobile-only**: No Survicate equivalent on the website.

---

## Payment & Finance Providers (5 Services)

| Provider | Integration Type | Mobile Experience | Where Customer Sees It |
|----------|:----------------|:-----------------|:----------------------|
| **Tamara** | Native widget + native forms | Installment breakdown on car detail page. Native checkout form with Tamara API submission. | Car detail page (widget), checkout flow (form) |
| **Tabby** | API + WebView | Native eligibility check via API. If eligible, WebView checkout. | Pre-checkout eligibility result, then WebView for payment |
| **Amwal** | WebView only | Entire flow in WebView. URL from Remote Config (`mobile_amwal_url`). | Full WebView screen |
| **Arib** | WebView only | Finance application in WebView. URL from Remote Config (`arib_url`). | Full WebView screen |
| **Card payment** | WebView only | Moyasar/Checkout.com payment form loaded in WebView. URL from Remote Config (`mobile_checkout_payment_url`). | WebView after cash order form submission |

**Key difference from website**: The website processes card payments natively through Moyasar and Checkout.com SDKs. The mobile app routes all card payments through a WebView. Tamara is the only payment provider with a fully native mobile experience.

---

## Content & Engagement (2 Services)

### Storyly — Interactive Stories

**Business purpose**: Engage customers with swipeable, full-screen story content on the home screen and within the checkout flow.

- Feature-flagged via Remote Config (`mobile_enable_storyly_in_home_screen`).
- **Home screen**: Stories carousel with circular avatars at the top of the feed.
- **Checkout flow**: `PaymentMethodCardV2` renders Storyly content alongside payment options. Story types `"finance"` and `"cash"` educate customers about payment methods.
- Stories support deep links — tapping a story can navigate to car detail, search results, or other in-app screens via `NavigateToStoryly` effect.
- Cross-platform: Android, iOS, and desktop views exist.
- Content managed externally through the Storyly dashboard (no app release needed for content updates).
- **Customer encounter**: Visible stories on home screen and educational stories during checkout.
- **Mobile-only**: No Storyly equivalent on the website.

### Coil 3 — Image Loading

**Business purpose**: High-performance loading, caching, and display of car images throughout the app.

- Configured with SVG decoder support and crossfade animations.
- Single singleton image loader configured in `App.kt`.
- Handles car photos, banner images, brand logos, story thumbnails, and all other visual content.
- **Customer encounter**: Invisible — customers see fast-loading images with smooth fade-in animations.

---

## Developer & Monitoring Tools (3 Services)

| Tool | Purpose | Feature Flag | When Active |
|------|---------|:------------:|:-----------:|
| **Sentry** | Error tracking, crash reporting, and performance monitoring | `mobile_sentry_enabled` | Typically enabled in production |
| **Bugfender** | Remote logging — streams app logs to a web dashboard for debugging | `mobile_enable_bugfender` | Typically enabled for specific users or debugging sessions |
| **Event Logger** | Live view of all analytics events being dispatched | Built-in (no flag) | Debug/QA builds only |
| **Network Inspector** | Live view of all network requests with details | Built-in (no flag) | Debug/QA builds only |

**Debug Tools Access**: In debug builds, shaking the device or using a long-press gesture opens the Debug Tools screen, which provides access to the Event Logger and Network Inspector. The `DebugTools` destination in the navigation system handles this routing.

---

## Web vs. Mobile Integration Comparison

| Integration | Website | Mobile App |
|-------------|:-------:|:----------:|
| **Mixpanel** | ✅ | ✅ (48 mappers) |
| **Google Analytics** | ✅ GTM/GA4 | ✅ Firebase Analytics |
| **Firebase Remote Config** | ❌ (uses Ta7akum CMS) | ✅ (38+ keys) |
| **Adjust** | ❌ | ✅ (attribution) |
| **MoEngage** | ❌ | ✅ (push + in-app) |
| **Jitsu** | ❌ | ✅ (event streaming) |
| **Survicate** | ❌ | ✅ (in-app surveys) |
| **Sentry** | ✅ | ✅ (feature-flagged) |
| **Datadog** | ✅ | ❌ |
| **TypeSense / Unbxd** | ✅ (search engine) | ❌ (uses backend API) |
| **Moyasar** | ✅ (native SDK) | ⚠️ (WebView) |
| **Checkout.com** | ✅ (native SDK) | ⚠️ (WebView) |
| **Tamara** | ✅ (native widget) | ✅ (native widget + checkout) |
| **Tabby** | ✅ (native) | ⚠️ (API + WebView) |
| **Amwal** | ✅ (native widget) | ⚠️ (WebView only) |
| **Trackier** | ✅ (affiliate) | ❌ |
| **Storyly** | ❌ | ✅ (feature-flagged) |
| **Bugfender** | ❌ | ✅ (feature-flagged) |
| **Coil 3** | ❌ | ✅ (image loading) |

**Legend**: ✅ = Fully integrated | ⚠️ = Partial/WebView | ❌ = Not available

---

> **Previous**: [← Firebase Remote Config](./10-remote-config-reference.md)  
> **Next**: [Analytics Event Catalog →](./12-analytics-event-catalog.md)

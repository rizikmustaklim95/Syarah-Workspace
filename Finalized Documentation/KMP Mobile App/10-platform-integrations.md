# Platform Integrations

> **All third-party services and backend systems** powering the Syarah mobile app.
> **Last Verified**: March 2026 (code-verified via Syarah MCP — 65+ events, 32+ Remote Config keys)

---

## Integration Map

```
KMP Mobile App
    │
    ├── Backend API (newapi)
    │   ├── Search ──────── Car listings, filters, pagination
    │   ├── Payment ─────── Cash/finance checkout
    │   ├── User ────────── Auth, profile, OTP
    │   ├── Home ────────── Banners, categories, deals
    │   └── 15+ more ───── Favorites, recommendations, FAQ, etc.
    │
    ├── Analytics (6 platforms)
    │   ├── Mixpanel ────── Funnel analytics (48 event mappers)
    │   ├── Firebase ───── Google Analytics, Crashlytics, Remote Config
    │   ├── Adjust ─────── Install attribution + ad campaign ROI
    │   ├── MoEngage ───── Push notifications + marketing automation
    │   ├── Jitsu ──────── Server-side event streaming pipeline
    │   └── Survicate ──── In-app surveys + user feedback
    │
    ├── Payment / Finance
    │   ├── Tamara ──────── BNPL (native widget + checkout)
    │   ├── Tabby ───────── BNPL (API eligibility + WebView)
    │   ├── Amwal ───────── BNPL (WebView only)
    │   └── Arib ────────── Finance aggregator (WebView only)
    │
    ├── Content / Engagement
    │   ├── Storyly ────── Home screen stories (feature-flagged)
    │   └── Coil 3 ─────── Image loading + caching + SVG
    │
    └── Developer Tools
        ├── Sentry ─────── Error tracking (feature-flagged)
        └── Bugfender ──── Remote logging (feature-flagged)
```

---

## Mixpanel — Primary Funnel Analytics

**Role**: Track user behavior, conversion funnels, and user-level events.

- **48 event mappers** mapping KMP events to Mixpanel event names
- Separate iOS and Android tokens
- Super properties sent with every event (UUID, user ID, platform, language, etc.)
- Key funnels: browse → view → checkout → purchase, sell wizard steps

---

## Firebase — Analytics + Configuration

**Role**: Three services in one — Google Analytics, Crashlytics, and Remote Config.

### Remote Config (38 Keys) — The App's Configuration System

| Category | Examples |
|----------|---------|
| **Auth & Security** | JWT audience, issuer, secret, expiration |
| **Payment URLs** | Checkout, Tamara, Tabby, Amwal, Arib URLs |
| **Content URLs** | Terms, privacy, FAQs, contact, tracking |
| **Contact Numbers** | General + new/used car phone + WhatsApp |
| **Feature Flags** | Recommendations, Storyly, Sentry, Bugfender, native sell car, email in finance |
| **UI Config** | Force update content, hero banner swipe delay, WhatsApp prompt limits |
| **Event Pipeline** | Jitsu endpoint URL |

> **Key difference**: The website uses Ta7akum admin for configuration. The app uses Firebase Remote Config exclusively.

---

## Adjust — Install Attribution

**Role**: Connect ad campaigns (Google, Facebook, etc.) to app installs and in-app conversions.

- Platform-specific adapters (iOS: Swift SDK, Android: Kotlin SDK)
- Maps conversion events to Adjust event tokens
- Key events tracked: `book_car`, `cash_order_submit`, `finance_order_submit`, `amwal_order_submit`, `user_signup`
- iOS: IDFA via App Tracking Transparency (ATT)

> **Mobile-only**: The web uses UTM parameters and Trackier for affiliate marketing instead.

---

## MoEngage — Marketing Automation

**Role**: Push notifications, in-app messaging, and user segmentation.

- Campaign-based push notifications with deep link support via FCM (`FcmConfig`)
- In-app messaging with `CustomAction` and `NavigationAction` handlers
- Notification configuration at app startup (`NotificationConfig`)
- Ad ID tracking enabled (`enableAdIdTracking`) for targeting
- Powers the **WhatsApp notification opt-in** system with configurable throttling:
  - `mobile_whatsapp_notification_limit_days` — minimum days between prompts
  - `mobile_whatsapp_notification_appear_count` — max appearance count
- Receives all 62+ events for segmentation
- Dedicated events: `NotificationPopUpShownEvent`, `NotificationPopUpResponseEvent`, `NotificationWhatsAppOpenEvent`, `NotificationWhatsAppUnSubscribeEvent`

> **Mobile-only**: No equivalent on the website.

---

## Jitsu — Event Streaming

**Role**: Server-side event data pipeline for data warehouse.

- Bulk event POST to configurable endpoint (URL from Remote Config)
- Streams all analytics events to the data warehouse
- Separates client analytics from server-side data needs

---

## Survicate — In-App Surveys

**Role**: Collect user feedback through in-app surveys.

- Initialized at app startup
- Context-aware survey targeting based on user actions
- Survey responses collected and sent to Survicate dashboard

> **Mobile-only**: No equivalent on the website.

---

## Payment Providers

| Provider | Integration Level | Mobile Experience |
|----------|:-:|:-:|
| **Tamara** | Native widget + forms | Installment split on car detail + native checkout |
| **Tabby** | API + WebView | Eligibility check native → payment in WebView |
| **Amwal** | WebView only | Full flow in WebView (Remote Config URL) |
| **Arib** | WebView only | Finance application in WebView |
| **Card payment** | WebView only | Via `mobile_checkout_payment_url` |

> **Key difference from web**: Website has native Moyasar/Checkout.com card processing. App routes card payments through WebView.

---

## Storyly — Content Stories

**Role**: Interactive story content — **not just home screen, also embedded in payment checkout**.

- Feature-flagged via Remote Config (`mobile_enable_storyly_in_home_screen`)
- **Payment integration**: `PaymentMethodCardV2` renders Storyly content alongside payment options
- Story types: `"finance"` and `"cash"` — educates customers about payment methods during checkout
- `NavigateToStoryly` effect handles deep navigation from stories
- `storylyUiStyleId` deprecated — now uses section-based styling (`section.storyly?.uiStyle`)
- Cross-platform: Android, iOS, and desktop platform views exist
- Content managed externally via Storyly dashboard

> **Mobile-only**: No equivalent on the website.

---

## Developer Monitoring

| Tool | Purpose | Status |
|------|---------|--------|
| **Sentry** | Error tracking and crash reporting | Feature-flagged |
| **Bugfender** | Remote logging for debugging | Feature-flagged |
| **Event Logger** | Live analytics event viewer (debug builds) | Always in debug |

---

## Web vs. Mobile Integration Comparison

| Integration | Web | Mobile |
|-------------|:---:|:------:|
| Mixpanel | ✅ | ✅ (48 mappers) |
| GA4 / GTM | ✅ | ❌ (uses Firebase GA) |
| Firebase Remote Config | ❌ (uses Ta7akum) | ✅ (38 keys) |
| Adjust | ❌ | ✅ |
| MoEngage | ❌ | ✅ |
| Jitsu | ❌ | ✅ |
| Survicate | ❌ | ✅ |
| Sentry | ✅ | ✅ (flagged) |
| Datadog | ✅ | ❌ |
| Unbxd | ✅ | ❌ |
| Moyasar | ✅ | ❌ (WebView) |
| Checkout.com | ✅ | ❌ (WebView) |
| Tamara | ✅ | ✅ (native) |
| Tabby | ✅ | ✅ (API) |
| Amwal | ✅ (native) | ⚠️ (WebView) |
| Trackier | ✅ | ❌ |
| Storyly | ❌ | ✅ (flagged) |
| Bugfender | ❌ | ✅ (flagged) |

> **Parent**: [← Cross-Cutting](./09-cross-cutting-features.md)

# Firebase Integration

> **What it is**: Firebase provides **three core services** to the Syarah mobile app: Analytics (GA), Crashlytics (crash reporting), and Remote Config (feature flags + dynamic configuration).
>
> **How it connects**: Firebase is initialized at app startup. Analytics runs as a `FirebaseAnalyticAdapter` in the analytics pipeline. Remote Config is the **central configuration system** for the app.

---

## Architecture

```
Firebase Console
    │
    ├── Firebase Analytics (GA)
    │   └── FirebaseAnalyticAdapter
    │       ├── Receives ALL 62 events via AnalyticsEventDispatcher
    │       ├── Event mappers in: platform/firebase/mapper/
    │       └── Common code (shared iOS + Android)
    │
    ├── Firebase Crashlytics
    │   └── Platform-specific crash reporting
    │       ├── iOS: native Swift integration
    │       └── Android: native Kotlin integration
    │
    └── Firebase Remote Config ← Most critical integration
        └── FirebaseRemoteConfigPlatform interface
            ├── 38 configurable keys
            ├── Initialized at app launch
            └── Controls: URLs, feature flags, JWT, UI config
```

---

## Remote Config Keys (38 Total)

### Authentication & Security

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_jwt_audience` | String | JWT token audience |
| `mobile_jwt_expire_at` | Long | JWT expiration time |
| `mobile_jwt_issuer` | String | JWT issuer |
| `mobile_jwt_secret` | String | JWT secret key |

### Payment & Finance URLs

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_checkout_payment_url` | String | Checkout payment page URL |
| `mobile_tabby_url` | String | Tabby BNPL URL |
| `mobile_amwal_url` | String | Amwal BNPL URL |
| `mobile_tamara_url` | String | Tamara BNPL URL |
| `mobile_tamara_js_url` | String | Tamara widget JS URL |
| `mobile_finance_calculator_url` | String | Finance calculator WebView URL |
| `mobile_finance_type` | String | Active finance type |
| `mobile_financing_url` | String | Financing page URL |
| `arib_url` | String | Arib finance aggregator URL |

### Content & Navigation URLs

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_terms_condition` | String | Terms & conditions URL |
| `mobile_privacy_policy` | String | Privacy policy URL |
| `mobile_vat_link` | String | VAT certificate PDF URL |
| `mobile_tracking_orders` | String | Order tracking WebView URL |
| `mobile_sell_trade_url` | String | Sell/Trade WebView URL |
| `mobile_contact_us_url` | String | Contact us URL |
| `mobile_about_us_url` | String | About us URL |
| `mobile_sell_trade_terms_and_condition_url` | String | Sell/Trade T&C URL |

### Contact Numbers

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_contact_us_number` | String | General contact us phone |
| `mobile_whatsapp_number` | String | General WhatsApp number |
| `mobile_contact_us_number_used_car` | String | Used car contact number |
| `mobile_whatsapp_number_used_car` | String | Used car WhatsApp |
| `mobile_whatsapp_number_new_car` | String | New car WhatsApp |
| `mobile_contact_us_number_new_car` | String | New car contact number |

### Feature Flags

| Key | Type | Default | Purpose |
|-----|------|---------|---------|
| `mobile_recommendation_enabled` | Boolean | — | Enable recommendation engine |
| `mobile_enable_storyly_in_home_screen` | Boolean | — | Enable Storyly stories |
| `mobile_sentry_enabled` | Boolean | — | Enable Sentry error tracking |
| `mobile_enable_bugfender` | Boolean | — | Enable Bugfender logging |
| `mobile_enable_native_sell_your_car` | Boolean | — | Native vs WebView sell car flow |
| `mobile_enable_email_field_in_dynamic_finance_form` | Boolean | — | Show email in finance form |
| `mobile_ios_finance_visible_version_v2` | String | — | iOS version threshold for finance |

### UI Configuration

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_force_update` | JSON | Force update version + content |
| `mobile_home_hero_banner_auto_swipe_delay` | Int | Home banner auto-swipe delay (ms) |
| `mobile_whatsapp_notification_limit_days` | Int | WhatsApp prompt cooldown days |
| `mobile_whatsapp_notification_appear_count` | Int | Max WhatsApp prompt appearances |
| `mobile_sell_trade_contact_us_description` | String | Sell/Trade contact description |

### Event Pipeline

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_jitsu_event_api_endpoint` | String | Jitsu event streaming URL |

---

## Key Difference from Frontend

The frontend uses **Ta7akum admin dashboard** for configuration (20+ build-time APIs). The KMP app uses **Firebase Remote Config** exclusively — no Ta7akum dependency in the app.

| Configuration | Frontend | KMP |
|--------------|---------|-----|
| Feature flags | Ta7akum admin | Firebase Remote Config |
| URLs | `.env` + Ta7akum | Firebase Remote Config |
| JWT secrets | Environment vars | Firebase Remote Config |
| Force update | N/A (web auto-updates) | Firebase Remote Config |
| Contact numbers | Backend API | Firebase Remote Config |

---

> **Related docs**: [Developer Tools](./developer-tools.md) · [Frontend GA4/GTM](../../syarah-frontend-docs/14-integrations-with-frontend/ga4-gtm.md)

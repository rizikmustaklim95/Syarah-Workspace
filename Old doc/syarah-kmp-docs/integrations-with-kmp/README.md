# Integrations with KMP

> **All third-party services, SDKs, and backend systems** that the Syarah KMP mobile app integrates with — analytics, payment providers, APIs, and developer tools.

---

## Integration Map

```
KMP Mobile App (syarah-kmp)
    │
    ├── Backend API (newapi)
    │   ├── Search ─────── Car listings, filters, pagination
    │   ├── Payment ────── Cash/finance checkout processing
    │   ├── User ────────── Auth, profile, OTP
    │   ├── Home ────────── Banners, categories, deals
    │   └── 15+ more ──── Favorites, recommendations, FAQ, etc.
    │
    ├── Analytics (6 platforms)
    │   ├── Mixpanel ───── Funnel analytics, user tracking (iOS+Android)
    │   ├── Firebase ──── Google Analytics, Crashlytics, Remote Config
    │   ├── Adjust ────── Mobile attribution, install tracking (iOS+Android)
    │   ├── MoEngage ──── Push notifications, marketing automation
    │   ├── Jitsu ─────── Server-side event streaming pipeline
    │   └── Survicate ─── In-app surveys, user feedback
    │
    ├── Payment / Finance
    │   ├── Tamara ─────── BNPL widget + checkout (native)
    │   ├── Tabby ──────── BNPL eligibility check + checkout (WebView)
    │   ├── Amwal ──────── BNPL (WebView via Remote Config URL)
    │   └── Arib ──────── Finance aggregator (WebView via Remote Config URL)
    │
    ├── Content / Engagement
    │   ├── Storyly ───── Home screen stories (feature-flagged)
    │   └── Coil 3 ────── Image loading + caching + SVG
    │
    └── Developer Tools
        ├── Sentry ────── Error tracking (feature-flagged)
        └── Bugfender ─── Remote logging (feature-flagged)
```

---

## Files

| Integration | Doc | Description |
|------------|-----|-------------|
| [Mixpanel](./mixpanel.md) | Funnel analytics | 48 event mappers, super properties, cross-platform |
| [Firebase](./firebase.md) | Analytics + Config | GA, Crashlytics, Remote Config (38 keys) |
| [Adjust](./adjust.md) | Attribution | Install tracking, IDFA/ATT, revenue events |
| [MoEngage](./moengage.md) | Marketing automation | Push notifications, in-app messaging |
| [Jitsu](./jitsu.md) | Event streaming | Server-side pipeline, bulk event POST |
| [Survicate](./survicate.md) | In-app surveys | User feedback collection |
| [Payment & BNPL](./payment-bnpl.md) | Payments | Tamara (native), Tabby (API), Amwal (WebView) |
| [Backend API](./backend-api.md) | Syarah API | 18+ data sources, Ktor HTTP client |
| [Developer Tools](./developer-tools.md) | Monitoring | Sentry, Bugfender, Event Logger |

---

## Comparison with Frontend Integrations

| Integration | Frontend (Web) | KMP (Mobile) |
|-------------|:-:|:-:|
| **Mixpanel** | ✅ External SDK | ✅ Native adapter (48 mappers) |
| **Firebase Analytics** | ❌ Uses GA4/GTM | ✅ Native adapter |
| **Firebase Remote Config** | ❌ Uses Ta7akum | ✅ 38 config keys |
| **GA4 / GTM** | ✅ dataLayer.push | ❌ Not used |
| **Adjust** | ❌ Not used | ✅ iOS + Android |
| **MoEngage** | ❌ Not used | ✅ Push + in-app |
| **Jitsu** | ❌ Not used | ✅ Event API |
| **Survicate** | ❌ Not used | ✅ In-app surveys |
| **Sentry** | ✅ Client + SSR | ✅ Feature-flagged |
| **Datadog** | ✅ dd-trace | ❌ Not used |
| **Unbxd** | ✅ Search analytics | ❌ Not used |
| **Moyasar** | ✅ Card payments | ❌ Not used |
| **Checkout.com** | ✅ Google Pay | ❌ Not used |
| **Tamara** | ✅ Native widget | ✅ Native widget |
| **Tabby** | ✅ (via flags) | ✅ API + WebView |
| **Amwal** | ✅ Native widget | ⚠️ WebView only |
| **Arib** | ✅ Native forms | ⚠️ WebView only |
| **Trackier** | ✅ Affiliate | ❌ Not used |
| **Storyly** | ❌ Not used | ✅ Feature-flagged |
| **Bugfender** | ❌ Not used | ✅ Feature-flagged |

> **Key takeaway**: The mobile app has **more analytics depth** (6 platforms vs 3 on web) but **less payment gateway variety** (relies on WebView for Amwal, Arib). The web relies on Ta7akum admin for configuration; the app uses Firebase Remote Config.

> **See also**: [Frontend Integrations](../../syarah-frontend-docs/14-integrations-with-frontend/README.md)

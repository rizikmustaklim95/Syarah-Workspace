# Adjust Integration

> **What it is**: Adjust is a **mobile attribution and install tracking** SDK that connects ad campaigns to app installs and in-app events.
>
> **How it connects**: Platform-specific `AdjustAnalyticAdapter` on both iOS and Android. Registered in `AnalyticModuleDI`. Receives events via `AnalyticsEventDispatcher`.

---

## Architecture

```
Ad Click (Google Ads, Facebook, etc.)
    ↓
User installs app from App Store / Play Store
    ↓
Adjust SDK captures install attribution
    ↓
AdjustAnalyticAdapter (platform-specific)
    ├── iOS: core/analytics/src/iosMain/.../AdjustAnalyticAdapter.kt
    └── Android: core/analytics/src/androidMain/.../AdjustAnalyticAdapter.kt
    ↓
Maps key conversion events to Adjust tokens
    ↓
Adjust Dashboard ← campaign ROI, cohort analysis
```

---

## Implementation

### Platform-Specific Code

Unlike Mixpanel/Firebase (which have common-source adapters), Adjust is **platform-specific** because it needs native SDK access:

| Platform | File | Initialization |
|----------|------|---------------|
| iOS | `iosMain/.../AdjustAnalyticAdapter.kt` | Native Swift Adjust SDK |
| Android | `androidMain/.../AdjustAnalyticAdapter.kt` | Native Kotlin Adjust SDK |

### Event Mapping

Adjust uses **event tokens** (not names). The adapter maps KMP events to Adjust tokens:

```kotlin
// From AdjustAnalyticAdapter (iOS)
"amwal_order_submit" to EventConfig(...)
// ... other conversion events
```

### Key Events Tracked

Adjust focuses on **high-value conversion events** for campaign attribution:

| Event | Purpose |
|-------|---------|
| `book_car` | Order completed — primary conversion |
| `cash_order_submit` | Cash checkout — revenue event |
| `finance_order_submit` | Finance checkout — revenue event |
| `amwal_order_submit` | Amwal BNPL — revenue event |
| `user_signup` | Registration — install-to-signup conversion |

### iOS: App Tracking Transparency (ATT)

On iOS 14.5+, the app requests IDFA permission via the ATT framework:
- `DeviceIdentifierUseCase.getDeviceUniqueID()` returns IDFA if granted
- If denied, Adjust uses probabilistic modeling
- IDFA is sent as `unique_id` super property

---

## Not Available in Frontend

Adjust is **mobile-only** — the frontend has no equivalent. The frontend uses **Trackier** for affiliate marketing instead.

| Feature | KMP (Mobile) | Frontend (Web) |
|---------|:-:|:-:|
| Install attribution | ✅ Adjust | ❌ N/A |
| Campaign tracking | ✅ Adjust | ❌ N/A (uses UTM params) |
| IDFA/GAID | ✅ Adjust | ❌ N/A |
| Affiliate marketing | ❌ Not used | ✅ Trackier |

---

> **Related docs**: [Analytics Event Catalog](../08-analytics-events/event-catalog.md) · [Frontend Trackier](../../syarah-frontend-docs/14-integrations-with-frontend/trackier.md)

# Survicate Integration

> **What it is**: Survicate is an **in-app survey and user feedback** platform. It enables Syarah to collect qualitative feedback from mobile users through targeted surveys.
>
> **How it connects**: `SurvicateAnalyticAdapter` on both iOS and Android (platform-specific). Receives events via `AnalyticsEventDispatcher` to trigger survey display based on user actions.

---

## Architecture

```
AnalyticsEventDispatcher
    ↓
SurvicateAnalyticAdapter (platform-specific)
    ├── iOS: iosMain/.../SurvicateAnalyticAdapter.kt
    └── Android: androidMain/.../SurvicateAnalyticAdapter.kt
    ↓
Survicate SDK (platform-specific)
    ├── Evaluates survey targeting rules
    ├── Checks: user segment, event triggers, display frequency
    ↓
Survey displayed in-app
    ├── NPS surveys
    ├── Feature satisfaction surveys
    └── Post-purchase experience surveys
```

---

## Implementation

### Platform-Specific Adapters

Unlike Mixpanel/Firebase (common-source), Survicate is **platform-specific** because it needs native SDK access:

| Platform | File |
|----------|------|
| iOS | `core/analytics/src/iosMain/.../SurvicateAnalyticAdapter.kt` |
| Android | `core/analytics/src/androidMain/.../SurvicateAnalyticAdapter.kt` |

### DI Registration

```kotlin
// AnalyticModuleDI.ios.kt
put(AnalyticService.SURVICATE, SurvicateAnalyticAdapter(get()))
```

### Event Flow

Survicate receives all 62 events through the analytics pipeline. The Survicate dashboard defines rules for when to show surveys based on:
- **Event triggers** — e.g., show NPS after `cash_order_submit`
- **User properties** — e.g., only to users who made 2+ purchases
- **Frequency caps** — e.g., maximum once per 30 days
- **Segment targeting** — based on super properties (language, platform)

---

## Use Cases

| Survey Type | Likely Trigger | Purpose |
|-------------|---------------|---------|
| Post-purchase NPS | After `cash_order_submit` or `finance_order_submit` | Measure purchase satisfaction |
| Feature feedback | After using key features | Understand feature usability |
| App experience | Session-based | General app satisfaction |

---

## Not Available in Frontend

Survicate is **mobile-only**. The frontend does not have Survicate integration (the frontend tracks `survey_start`, `survey_progress`, `survey_submit` events in Mixpanel, but those may come from a different survey tool or web widget).

---

> **Related docs**: [Analytics Event Catalog](../08-analytics-events/event-catalog.md)

# Developer Tools Integration

> **What it is**: Error monitoring, remote logging, and debug tools integrated into the Syarah KMP app for development and QA.
>
> **How it connects**: All developer tools are **feature-flagged** via Firebase Remote Config — can be toggled on/off without app updates.

---

## Sentry (Error Tracking)

### Implementation

```
App Error / Exception
    ↓
logException() helper function
    ↓
Sentry SDK (platform-specific)
    ├── iOS: Sentry Swift SDK
    └── Android: Sentry Kotlin SDK
    ↓
Sentry Dashboard (error reports, stack traces, breadcrumbs)
```

### Feature Flag

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_sentry_enabled` | Boolean | Enable/disable Sentry tracking |

### Key Differences from Frontend

| Aspect | Frontend | KMP |
|--------|---------|-----|
| **Coverage** | Client + SSR errors | iOS + Android native |
| **Implementation** | `@sentry/react` + `@sentry/node` | Platform-specific SDKs |
| **Feature flag** | Always on | Remote Config toggle |
| **Lazy loading** | ✅ `useSentry` hook | N/A (native SDK) |

---

## Bugfender (Remote Logging)

### Implementation

```
AppLogger.i(tag, message)  /  AppLogger.e(tag, error)
    ↓
Bugfender SDK (platform-specific)
    ├── iOS: Bugfender Swift SDK
    └── Android: Bugfender Kotlin SDK
    ↓
Bugfender Dashboard (remote logs, session replay)
```

### Feature Flag

| Key | Type | Purpose |
|-----|------|---------|
| `mobile_enable_bugfender` | Boolean | Enable/disable Bugfender logging |

### Use Cases

- **Remote debugging**: View logs from user devices without physical access
- **Session replay**: Trace user actions leading to issues
- **QA support**: Reproduce bugs with detailed logs

---

## Event Logger (Debug Builds Only)

### Implementation

```
AnalyticsEventDispatcher dispatches event
    ↓
EventLocalLogger (debug only)
    │  allowLog = Platform.isDebugBinary  (iOS)
    │  or BuildConfig.DEBUG (Android)
    ↓
Destinations.EventLogger screen
    ├── Live view of all analytics events
    ├── Event name, properties, timestamp
    └── Target services (which platforms received it)
```

### Access

- **Screen**: `Destinations.EventLogger`
- **Trigger**: `SharedUIViewModel.Effect.OpenDebugEventLogger`
- **Visibility**: Debug builds only (`Platform.isDebugBinary`)

---

## Not Available in Frontend

| Tool | KMP | Frontend |
|------|:---:|:-------:|
| **Sentry** | ✅ Feature-flagged | ✅ Always on |
| **Bugfender** | ✅ Feature-flagged | ❌ Not used |
| **Event Logger** | ✅ Debug builds | ❌ Not used (uses browser console) |
| **Datadog** | ❌ Not used | ✅ dd-trace (SSR) |

---

## Logger Architecture

The app uses a unified logging system:

```
AppLogger
    ├── .i(tag, message)  — Info log
    ├── .e(tag, message)  — Error log
    ├── logInfo(message)  — Convenience function
    └── logException(message, exception)  — Error with stack trace
```

**Log Tags** (`LogTag` enum):
- `ANALYTIC` — Analytics events
- Other feature-specific tags

---

> **Related docs**: [Firebase Remote Config](./firebase.md) · [Frontend Sentry](../../syarah-frontend-docs/14-integrations-with-frontend/sentry.md) · [Frontend Datadog](../../syarah-frontend-docs/14-integrations-with-frontend/datadog.md)

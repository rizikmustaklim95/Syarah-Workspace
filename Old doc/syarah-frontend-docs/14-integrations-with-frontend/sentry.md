# Sentry Integration

> **What it is**: Sentry is Syarah's **error tracking** platform — catching JavaScript errors on both client and server side.
>
> **How it connects**: `@sentry/react` (client) and `@sentry/node` (server) SDKs. Client-side is lazy-loaded for performance.

---

## Architecture

```
Client Side (Browser):
    src/common/hooks/useSentry.ts
        │  Lazy-loaded: loadSentryClient() → import('@sentry/react')
        │  Delayed: waits for useDelayRender() (non-critical load)
        │
        └── Sentry.init({
              dsn: SENTRY_CLIENT_DSN,
              tracesSampleRate: SENTRY_TRACE_SAMPLE_RATE,
              sampleRate: SENTRY_SAMPLE_RATE,
              environment: SELECTED_ENV,
              release: BUILD_VERSION,
              integrations: [browserTracingIntegration()]
            })

Server Side (SSR):
    src/server/Sentry.js
        └── import * as Sentry from "@sentry/node"

    src/errorHandler.js
        └── import * as Sentry from "@sentry/node"

    src/serverHooks/onRequestHook.js
        └── import * as Sentry from "@sentry/node"
```

---

## Configuration

| Env Variable | Purpose |
|-------------|---------|
| `SENTRY_CLIENT_DSN` | Client-side DSN (Sentry project URL) |
| `SENTRY_DEBUG` | Enable debug mode |
| `SENTRY_SAMPLE_RATE` | Error sampling rate |
| `SENTRY_TRACE_SAMPLE_RATE` | Performance trace sampling |
| `BUILD_VERSION` | Release version tag |
| `SELECTED_ENV` | Environment identifier |

---

## Error Filtering (beforeSend)

Sentry is configured with extensive `beforeSend` filters to reduce noise. The following errors are **silently dropped**:

| Filtered Error | Reason |
|---------------|--------|
| HTTP 404 responses | Not actionable |
| Network errors | Transient connectivity |
| `null is not an object` | Third-party scripts |
| `webpush/moe_webSdk` | MoEngage push SDK |
| `IndexSizeError` | DOM manipulation edge case |
| Google Maps load failures | Third-party CDN |
| `removeItem` on null | Storage edge case |
| `scrollReadRandom` not a function | Third-party |
| Device orientation permission | iOS Safari quirk |
| `__transferData` on null | Drag-and-drop edge case |
| Transaction timeout (IDB) | IndexedDB timeout |
| `Cannot redefine property: websre` | Browser extension |
| AbortError | User navigation |
| Unexpected token `<` | HTML response to JS request |

---

## Loading Strategy

Sentry client is **not loaded immediately** — it's lazy-loaded to minimize impact on page load:

```
Page loads → useDelayRender() resolves → loadSentryClient() → initSentry()
```

This means errors during initial page render may not be captured on the client side (but would be captured server-side via `@sentry/node`).

---

> **Related docs**: [Analytics Integrations](../11-analytics-events/analytics-integrations.md)

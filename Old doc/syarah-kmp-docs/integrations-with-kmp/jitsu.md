# Jitsu Integration

> **What it is**: Jitsu is an **open-source event streaming platform** — a self-hosted alternative to Segment. Syarah uses it to stream mobile events to their own data pipeline/warehouse.
>
> **How it connects**: `JitsuAnalyticAdapter` dispatches events via `JitsuDataSourceImp`, which sends bulk JSON POSTs to a configurable Jitsu endpoint.

---

## Architecture

```
AnalyticsEventDispatcher
    ↓
JitsuAnalyticAdapter (common code)
    │  Receives all 62 events
    │  Maps events to JSON objects
    ↓
JitsuDataSourceImp (common code)
    │  Bulk POST: List<JsonObject> → Jitsu endpoint
    │  HTTP method: POST
    │  Content-Type: application/json
    ↓
Jitsu Server (configurable URL)
    │  Default path: "syarah_v1/search/track"
    │  URL from Remote Config: mobile_jitsu_event_api_endpoint
    ↓
Data Warehouse / Analytics Pipeline
```

---

## Implementation

### JitsuDataSourceImp

```kotlin
// core/analytics/src/commonMain/.../jitsu/JitsuDataSourceImp.kt
class JitsuDataSourceImp(
    private val httpClient: HttpClient,    // Ktor HTTP client
    private val jitsuUrl: Lazy<String>     // Lazy-loaded from Remote Config
) : JitsuDataSource {
    override suspend fun sendBulk(events: List<JsonObject>): ResultData<String?> {
        return httpClient.call<String> {
            contentType(ContentType.Application.Json)
            url(jitsuUrl.value)
            setBody(events)
            method = HttpMethod.Post
        }
    }
}
```

### Configuration

| Config | Source | Key |
|--------|--------|-----|
| Jitsu endpoint URL | Firebase Remote Config | `mobile_jitsu_event_api_endpoint` |
| Default fallback URL | Code constant | `"syarah_v1/search/track"` |

### DI Registration

```kotlin
// AnalyticModuleDI.ios.kt (same pattern on Android)
put(AnalyticService.JITSU, JitsuAnalyticAdapter(
    jitsuUseCase = get(),
    eventLocalLogger = get()
))
```

---

## What Makes Jitsu Different

| Aspect | Mixpanel / Firebase | Jitsu |
|--------|-------------------|-------|
| **Hosting** | Third-party SaaS | Self-hosted / Syarah infrastructure |
| **Data ownership** | Vendor-controlled | Syarah-owned data warehouse |
| **Implementation** | Native SDKs | HTTP POST via Ktor |
| **Event format** | SDK-specific mapping | Raw JSON objects |
| **Purpose** | Product analytics | Data pipeline / warehouse feed |

---

## Not Available in Frontend

Jitsu is **mobile-only**. The frontend does not integrate with Jitsu.

---

> **Related docs**: [Analytics Event Catalog](../08-analytics-events/event-catalog.md) · [Firebase Remote Config](./firebase.md)

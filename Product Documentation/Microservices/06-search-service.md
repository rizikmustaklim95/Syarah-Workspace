# Search Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — fastify.ts, api/search.ts, api/tracking.ts, application.ts, tasks.mjs, package.json)  
> **Team**: SE Team

---

## What It Does

The Search Service is a **proxy and tracking layer** that sits between Syarah's frontend platforms and **Typesense** — a fast, typo-tolerant search engine. Every car search request from Syarah.com and the KMP mobile app passes through this service, which forwards it to Typesense while capturing search analytics data in real time.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Provides fast, relevant car search results with typo tolerance, Arabic text support, and faceted filtering. Also captures search behavior analytics to understand what customers are looking for |
| **Who uses it?** | Syarah.com frontend (car browsing, filtering, autocomplete), KMP mobile app (car search), analytics dashboards (search tracking data) |
| **What problem does it solve?** | Direct database queries are too slow for real-time search with thousands of car listings. Typesense provides sub-millisecond search results. The proxy layer adds tracking without adding latency to the search experience |
| **Technology** | Node.js with Fastify (high-performance HTTP framework), TypeScript |

---

## Architecture

The Search Service has a simple but effective architecture — it's essentially an **intelligent proxy** with analytics attached:

```mermaid
flowchart LR
    A[Syarah.com Frontend] -->|Search request| B[Search Service]
    C[KMP Mobile App] -->|Search request| B
    B -->|Proxy forward via HTTP/2| D[Typesense]
    D -->|Search results| B
    B -->|Results| A
    B -->|Results| C
    B -.->|Search events| E[Jitsu Analytics]
    B -.->|Tracking events| F[Tracking Service]
```

### How It Works

1. **Client sends search request** — the frontend/app makes a standard Typesense search request
2. **Proxy intercepts** — the Search Service registers itself as a transparent HTTP/2 proxy to Typesense
3. **Pre-validation hook** — before forwarding, the service captures search data for analytics
4. **Forward to Typesense** — the request is passed through unchanged via HTTP/2 for maximum performance
5. **Return results** — Typesense results flow back through the proxy to the client

> [!IMPORTANT]
> The Search Service is **not a search engine itself** — it's a proxy. All search logic (ranking, filtering, facets, typo tolerance) lives in Typesense. The service adds tracking, CORS handling, health checks, and a unified entry point.

---

## Search Tracking

The service captures analytics data for every search and multi-search request:

### What Gets Tracked

| Data Point | Source | Purpose |
|------------|--------|---------|
| **Search URL** | Request URL | Which search endpoint was called |
| **Query parameters** | URL query string | Search filters, sort order, page number |
| **Request body** | POST body (for multi_search) | Full search query including filters |
| **User ID** | `uid` param, `x-user-id` header, or query | Which user performed the search |
| **Request headers** | HTTP headers | Device type, platform, locale |

### Tracking Endpoints Captured

Only two types of requests are tracked:
1. **`/documents/search`** — Single collection search
2. **`multi_search`** — Multi-collection search (e.g., searching cars + brands simultaneously)

### Analytics Pipeline

When `FULL_REQUEST_TRACKING` is enabled:
1. Search data is sent to **Jitsu** (analytics tracking platform) as `search_raw` events
2. Jitsu forwards to the configured data warehouse for long-term analysis
3. Data includes user identification for personalization and behavior analysis

---

## Tracking Proxy

In addition to search analytics, the service provides a **tracking proxy** for general analytics events:

| Endpoint | Method | Purpose |
|----------|:------:|---------|
| `/tracking/*` | POST | Proxies tracking events to Jitsu |

The tracking proxy:
1. Immediately returns `200` to the client (non-blocking)
2. Forwards the event to Jitsu asynchronously in the background
3. Strips `host`, `connection`, `content-length`, and `transfer-encoding` headers
4. Has a **5-second timeout** to prevent hanging connections
5. Reports errors to **Sentry** without affecting the client response

This design ensures frontend analytics tracking never blocks the user experience.

---

## Server Configuration

### Fastify Framework

The service uses **Fastify** — one of the fastest Node.js HTTP frameworks — with the following configuration:

| Setting | Value/Source | Purpose |
|---------|-------------|---------|
| **Port** | `PORT` env (default: 8000) | HTTP server port |
| **Host** | `HTTP_HOST` env (default: 0.0.0.0) | Bind address |
| **Max listeners** | 150 | Handles high concurrency |
| **CORS** | Enabled by default | Cross-origin access for frontend |
| **Health check** | `HEALTHCHECK_PATH` env | Kubernetes health probe endpoint |
| **Access logging** | `ACCESS_LOGGER_PATH` or `LOG_STDOUT` | Request/response logging |

### CORS Configuration

| Allowed Header | Purpose |
|---------------|---------|
| `Origin` | Standard CORS |
| `X-Requested-With` | AJAX detection |
| `Content-Type` | Request body format |
| `Accept` | Response format |
| `Authorization` | API auth |
| `token` | Syarah platform auth |

### Content Type Handling

The service accepts **any content type** — it registers fallback parsers for `application/x-www-form-urlencoded` and a catch-all `*` parser. This flexibility ensures all Typesense request formats are forwarded correctly.

---

## Typesense Integration

### What Typesense Provides

| Feature | Benefit for Syarah |
|---------|-------------------|
| **Sub-millisecond search** | Users see results as they type |
| **Typo tolerance** | "Toyata" still finds "Toyota" |
| **Arabic text support** | Full support for Arabic search queries and car names |
| **Faceted search** | Filter by brand, model, price range, year, color, city |
| **Geo-search** | Find cars near a specific location |
| **Multi-search** | Search multiple collections in a single request |
| **Relevance ranking** | Most relevant results appear first based on configurable rules |

### Data Indexing

The Typesense index is populated by the **monolith console cron jobs** (see [Console — Background Jobs](13-console-cron-jobs.md)). When car listings are created, updated, or deleted in the Syarah database, the changes are synced to Typesense to keep search results current.

---

## Monitoring

| Tool | Purpose |
|------|---------|
| **Sentry** | Error tracking and performance monitoring |
| **Access Logs** | Detailed request/response logging (file or stdout) |
| **Health Check** | Kubernetes readiness/liveness probe |
| **Jitsu** | Search event analytics pipeline |

### Sentry Configuration

| Setting | Source |
|---------|-------|
| **DSN** | `SENTRY_DSN` env variable |
| **Environment** | `SENTRY_ENV` (default: local) |
| **Release** | `SENTRY_RELEASE` (default: 0.0.0) |
| **Integration** | `@immobiliarelabs/fastify-sentry` plugin |

---

## Environment Variables

| Variable | Purpose | Default |
|----------|---------|---------|
| `SEARCH_HOST` | Typesense server URL | **Required** |
| `TRACKING_HOST` | Jitsu tracking server URL | **Required** |
| `PORT` | HTTP server port | 8000 |
| `HTTP_HOST` | Server bind address | 0.0.0.0 |
| `FULL_REQUEST_TRACKING` | Enable search analytics | `false` |
| `TRACKING_KEY` | Jitsu API key | Default key |
| `LOG_LEVEL` | Logging verbosity | `info` |
| `HEALTHCHECK_PATH` | Health check URL path | (not set = disabled) |
| `ACCESS_LOGGER_PATH` | File-based access log directory | (not set = disabled) |
| `LOG_STDOUT` | Log to stdout instead of file | `false` |
| `CORS` | Disable CORS (if set) | CORS enabled |
| `CORS_HOST` | Allowed CORS origin | `true` (all origins) |
| `ENABLE_SENTRY` | Enable Sentry monitoring | `false` |
| `SENTRY_DSN` | Sentry data source name | Default DSN |
| `SENTRY_ENV` | Sentry environment label | `local` |
| `SENTRY_RELEASE` | Sentry release version | `0.0.0` |

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **Syarah.com Frontend** | Inbound | Car search queries, filter applications, autocomplete requests |
| **KMP Mobile App** | Inbound | Mobile car search queries |
| **Typesense** | Outbound | Proxied search requests → search results |
| **Jitsu Analytics** | Outbound | Search event tracking data |
| **Sentry** | Outbound | Error tracking and performance monitoring |
| **Console Cron Jobs** | Related | Indexes car data into Typesense (not via Search Service) |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Performance** | HTTP/2 proxy adds minimal latency (<5ms). Fastify is chosen over Express for 2-3x better throughput |
| **Transparency** | The proxy is transparent — frontends talk to it as if it were Typesense directly |
| **Non-blocking tracking** | Analytics tracking never delays search results. The tracking proxy returns 200 immediately |
| **Scalability** | Stateless proxy — can be horizontally scaled behind a load balancer |
| **Search quality** | All search relevance tuning happens in Typesense, not in this service — changes don't require deployment |
| **Zero data storage** | The service stores nothing locally — it's pure proxy + event streaming |
| **Resilience** | If Jitsu/tracking is down, search still works perfectly — tracking failures don't affect search |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [Syarah.com Frontend](../Syarah.com%20Frontend/) | Primary consumer of search functionality |
| [Console — Background Jobs](13-console-cron-jobs.md) | Cron jobs that index car data into Typesense |
| [Image Resizer Service](08-image-resizer-service.md) | Car images displayed in search results |

---

*Verified against: `search-service-server` repository — `src/fastify.ts` (264 lines: Fastify HTTP/2 server, CORS config, content type parsers, health check, Sentry integration, configureApis connecting SearchApi + TrackingApi), `src/api/search.ts` (SearchApi: HTTP/2 proxy to Typesense via @fastify/http-proxy, preValidation hook for tracking /documents/search and multi_search, Jitsu event streaming with user_id extraction from uid/x-user-id/query params), `src/api/tracking.ts` (TrackingApi: async POST proxy to Jitsu with 5-second timeout, non-blocking 200 response, header stripping, Sentry error capture), `src/application.ts` (singleton Application orchestrator), `package.json` (dependencies: fastify, @fastify/http-proxy, @fastify/cors, @jitsu/sdk-js, @sentry/node, tsyringe).*

# Datadog APM Integration

> **What it is**: Datadog Application Performance Monitoring — tracks **server-side performance** (SSR render time, API call duration, request tracing).
>
> **How it connects**: `dd-trace` package imported at the very top of `server.js` (must be first import for auto-instrumentation).

---

## Architecture

```
src/server.js (line 1)
    │
    └── import tracer from "dd-trace"
        │
        └── Auto-instruments:
            ├── HTTP requests (incoming SSR requests)
            ├── Outgoing API calls (to Syarah backend)
            ├── Express/Fastify middleware
            └── DNS lookups, TCP connections
```

### Package

```json
// package.json
"dd-trace": "^5.81.0"
```

---

## What It Tracks

| Metric | Description |
|--------|-------------|
| SSR render time | How long each page takes to server-render |
| API response time | Latency of backend API calls made during SSR |
| Error rate | Server-side errors (5xx, timeouts) |
| Request throughput | Requests per second |
| Resource utilization | CPU, memory under load |

---

## Important Notes

1. **Server-side only** — Datadog does not run in the browser
2. **Must be first import** in `server.js` — `dd-trace` patches Node.js modules at startup for auto-instrumentation
3. **No client-side RUM** — browser monitoring is not implemented (Sentry handles client errors instead)
4. **Dashboard**: Accessible via Datadog APM → Syarah React service

---

> **Related docs**: [Analytics Integrations](../11-analytics-events/analytics-integrations.md)

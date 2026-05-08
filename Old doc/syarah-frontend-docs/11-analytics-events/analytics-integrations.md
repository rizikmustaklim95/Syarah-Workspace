# Analytics Integrations

> **All third-party analytics and monitoring tools** integrated into the Syarah.com frontend.

---

## Integrations

### 1. Google Analytics 4 (GA4) via GTM
- **Purpose**: User behavior tracking, conversion tracking, audience building
- **Implementation**: `dataLayer.push()` events via `onPushDataLayerObject`
- **Key events**: Page views, filter usage, checkout steps, purchases
- **GTM hiding**: `useHideGTM` hook — can conditionally hide GTM (for webview or testing)
- **Platforms**: Web only

### 2. Mixpanel
- **Purpose**: **Funnel analytics, user-level tracking, conversion analysis** — the primary tool for tracking purchase funnels, sell-car flows, and BNPL journeys
- **Implementation**: Mixpanel SDK (Web JS, iOS, Android)
- **Key events**: `car_view`, `checkout`, `book_car`, `*_form_submit`, `*_order_submit`, `sell_car_*`
- **Platforms**: Web + iOS + Android (cross-platform)
- **Features used**: Funnels, Retention, Segmentation, Session Replay (`$mp_replay_id`), Auto Page Views
- **Identity**: Tracks `$user_id`, `$device_id`, and custom `unique_id`/`uuid`
- **Status**: 18 active custom/auto events tracked (see [Event Catalog](./analytics-event-catalog.md))

### 3. Unbxd
- **Purpose**: **Search analytics** — tracks search queries, filter usage, product clicks
- **Implementation**: `unbxdAnalytics` function in `App.tsx`
- **Data**: URL, action type ("visitor"), search terms, result interactions
- **Why separate**: Unbxd powers the search engine and needs its own analytics loop

### 4. Sentry
- **Purpose**: **Error tracking** — catches JavaScript errors and performance issues
- **Implementation**: `useSentry` hook initialized in `App.tsx`
- **Packages**: `@sentry/react`, `@sentry/node` (SSR errors too)
- **Coverage**: Both client-side and server-side errors

### 5. Datadog APM
- **Purpose**: **Application Performance Monitoring** — request tracing, latency tracking
- **Implementation**: `dd-trace` package
- **Coverage**: Server-side request tracing (SSR render time, API call duration)

### 6. Consent Management
- **Purpose**: GDPR/PDPL compliance — track consent before firing pixels
- **Implementation**: `ConsentContext` + `ConsentModal`
- **Behavior**: Shows consent modal → user accepts → marketing trackers fire

### 7. ERPNext (Backend Data Store)
- **Purpose**: **Financial records & order management** — stores payment status, purchase invoices, and order financials
- **Relationship to Analytics**: `payment_status` and `response_code` originate from the payment gateway, are stored in MySQL + synced to ERPNext, then passed through API transformers to the frontend, which sends them to Mixpanel and GA4
- **Key module**: `api/modules/erpnext/v1/controllers/ErpNextController.php`
- **What it stores**: Purchase invoices, payment status (Paid/Not Paid), order completion records
- **Note**: ERPNext is the **source of truth for financial data** — Mixpanel only receives a copy for analytics

---

## Data Flow

```
User interacts with page
    │
    ├── GA4 dataLayer event → Google Tag Manager → GA4 + Google Ads
    ├── Mixpanel SDK event → Mixpanel cloud → Funnels / Retention / Segmentation
    ├── Unbxd analytics → Unbxd dashboard (search metrics)
    ├── Sentry (if error) → Sentry dashboard (error logs)
    └── Datadog (server) → Datadog dashboard (performance)

Payment / Order events have an additional backend flow:

    Payment Gateway → Backend (MySQL) → ERPNext sync
                          │
                          ▼
                    API Transformer → Frontend response
                          │
                          ├── Mixpanel: *_order_submit (payment_status, response_code)
                          └── GA4: dataLayer.push (payment_status, response_code)
```

---

## Platform Coverage Matrix

| Tool | Web | iOS | Android | Purpose |
|------|:---:|:---:|:-------:|---------|
| GA4/GTM | ✅ | ❌ | ❌ | Behavior + Ads conversion |
| **Mixpanel** | ✅ | ✅ | ✅ | Funnel analytics + user tracking |
| Unbxd | ✅ | ❌ | ❌ | Search analytics |
| Sentry | ✅ | ❌ | ❌ | Error monitoring |
| Datadog | ✅ (SSR) | ❌ | ❌ | Performance tracing |

---

> **Parent**: [← Analytics](../README.md)

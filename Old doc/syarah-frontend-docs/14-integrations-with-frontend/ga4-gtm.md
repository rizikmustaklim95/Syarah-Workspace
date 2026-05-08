# GA4 / GTM Integration

> **What it is**: Google Analytics 4 (via Google Tag Manager) tracks user behavior for **Google Ads conversion optimization** and audience building.
>
> **How it connects**: The frontend fires events via `window.dataLayer.push()`. GTM picks up these events and forwards them to GA4.

---

## Architecture

```
React Frontend
    │
    ├── Client-side events:
    │   └── src/common/events/gtmEvents.ts
    │       └── onPushDataLayerObject() → window.dataLayer.push({...})
    │
    ├── Server-side rendering (SSR):
    │   ├── src/server/renderer/gtm_renderer.ts
    │   │   └── Injects GTM script: GTM-NN548QV
    │   └── src/server/renderer/dataLayerRenderer.ts
    │       └── Pre-renders dataLayer with page-level data:
    │           ├── dataLayer (general)
    │           ├── dataLayer_crto (Criteo retargeting)
    │           ├── dataLayer_view (page view)
    │           └── dataLayer_productDetail (product detail)
    │
    ├── GTM visibility control:
    │   └── useHideGTM hook — hides GTM in webview/testing
    │
    └── Metadata initialization:
        └── src/common/hooks/useInitDataLayerMeta.ts
            └── Sets window.dataLayerMeta (user/session context)
```

### GTM Container

- **ID**: `GTM-NN548QV`
- **Injected in**: SSR renderer (`gtm_renderer.ts`)
- **Platform**: Web only

---

## Events Reference

### Event Source: `gtmEvents.ts`

The main event file defines event builders that construct dataLayer pushes with specific property sets.

| GA4 Event | Trigger | Mixpanel Equivalent |
|-----------|---------|-------------------|
| `Pageview` | Every page load (SSR) | `$mp_web_page_view` |
| `cash_checkout_1` | Click "Buy Cash" | `checkout` (booking_type: cash) |
| `cash_checkout_3` | Enter phone in cash checkout | `cash_form_submit` |
| `finance_checkout_1` | Click "Finance It" | `checkout` (booking_type: finance) |
| `addToCart` | Start checkout | `checkout` |
| `purchase` | Payment success | `cash_order_submit` / `finance_order_submit` |
| `purchase_failed` | Payment failure | Same, with payment_status: "Fail" |
| `selectNewFiltersEvent` | Filter applied | `filter_search` |
| `mojaz_report` | View inspection report | `inspection_view` |

### Properties Sent via dataLayer

GTM events include these property sets (defined in `gtmEvents.ts`):

**Car properties** (sent with product events):
`post_id`, `post_make`, `post_model`, `post_year`, `post_price`, `post_condition`, `post_trim`, `is_finance`, `is_tamara`, `is_amwal`, `inventory_type`, `marketing_theme`

**Order properties** (sent with checkout/purchase):
`payment_status`, `response_code`, `response_message`, `order_id`, `total_amount`, `booking_type`, `discount_code`

**Context** (sent with all via `dataLayerMeta`):
User info, session data, environment

---

## SSR Data Layer

The server pre-renders dataLayer entries before the page loads:

```typescript
// dataLayerRenderer.ts
// Renders into HTML <script> tags:

dataLayer.push({
  'event': 'Pageview',
  'pagePath': req.url,
  'pageTitle': title
});

// Plus optional product/category pushes:
// dataLayer_crto  — Criteo retargeting data
// dataLayer_view  — Page category data
// dataLayer_productDetail — Product detail for GA4 ecommerce
```

---

## Consent Dependency

GTM fires only after user consent is obtained via `ConsentContext`:

```
ConsentContextProvider
    │  Checks: has user accepted cookies?
    │
    ├── Yes → GTM loads, trackers fire
    └── No → ConsentModal shown → user accepts → GTM loads
```

---

> **Related docs**: [Event Catalog](../11-analytics-events/analytics-event-catalog.md) · [Analytics Integrations](../11-analytics-events/analytics-integrations.md)

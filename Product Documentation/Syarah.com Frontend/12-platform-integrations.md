# Platform Integrations

> **What it covers**: Every external service, API, and third-party platform that the Syarah.com frontend connects to — what it does, how the customer interacts with it, and where it appears in the experience.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Overview

The Syarah frontend is not a standalone application — it relies on a web of integrations to deliver its car buying, selling, and financing experience. These integrations fall into five categories:

1. **Payment Gateways** — Processing card payments and deposits.
2. **Buy Now, Pay Later (BNPL)** — Tamara, Tabby, and Amwal installment services.
3. **Finance Partners** — Arib for car financing applications.
4. **Search & AI** — Unbxd/TypeSense for car search and discovery.
5. **CMS & Content** — Strapi headless CMS for landing pages.
6. **Analytics & Tracking** — Google Tag Manager (GTM) data layer.
7. **Mobile App Bridge** — Webview communication with the Syarah native app.

---

## Payment Gateways

### Moyasar

**What it does**: Processes card payments (Visa, Mastercard, Mada) and Apple Pay for car deposits and remaining payments.

**SDK Version**: Moyasar Payment Form v2.2.5 (loaded from CDN at `cdn.jsdelivr.net`)

**Where it appears**:
- Cash checkout deposit payment.
- Finance checkout deposit payment.
- Sell-your-car inspection fee payment.
- Remaining payment after order creation.

**How it works**:
1. The frontend loads the Moyasar JS SDK and CSS dynamically.
2. An embedded payment form renders inside the checkout page with card input fields.
3. Apple Pay is supported via `validate_merchant_url` pointing to `api.moyasar.com/v1/applepay/initiate`.
4. After payment, the callback URL `/process-payment-moyasar-callback` captures the result.
5. The `useMoyasarHook` manages the complete lifecycle — form initialization, validation, submission, and callback handling.

**A/B Control**: `AB_PAYMENT_MOYASAR` flag determines whether Moyasar is the active payment gateway.

---

### Checkout.com

**What it does**: Alternative card payment processor supporting Visa, Mastercard, Mada, and Google Pay.

**SDK**: Checkout Web Components (loaded from `checkout-web-components.checkout.com`)

**Where it appears**: Same surfaces as Moyasar — the A/B test determines which provider is used.

**How it works**:
1. The frontend loads the Checkout.com Web Components SDK.
2. A payment session is created via the backend (`createSession` API).
3. The embedded payment form renders with card fields and Google Pay option.
4. The `useCheckoutDotComHook` manages form lifecycle.

**A/B Control**: `AB_PAYMENT_CHECKOUT.COM` flag determines whether Checkout.com is the active gateway.

**Gateway Selection Logic**: The `usePaymentHook` checks the gateway type returned from the backend session and routes to either `moyasar` or `checkout.com` handler — the customer never knows which provider is being used.

---

### SADDAD

**What it does**: Saudi Arabia's national bill payment system. Allows customers to pay car deposits via bank transfer using a SADDAD bill number.

**Where it appears**: Checkout payment method selection (alternative to card payment).

**How it works**:
1. Customer selects "SADDAD" as payment method during checkout.
2. The `sendSadadInvoice` API creates a SADDAD bill with the deposit amount.
3. The customer receives a bill number and payment instructions.
4. The customer pays via their bank's SADDAD interface (outside Syarah).
5. The backend receives a confirmation webhook and updates the order status.

---

### Virtual IBAN (Bank Transfer)

**What it does**: Generates a unique virtual IBAN for bank wire transfers — particularly useful for remaining payments.

**Where it appears**: Remaining Payment page (when `FF_VIRTUAL_IBAN` is ON).

**How it works**:
1. Customer clicks "Generate Virtual IBAN."
2. A `generate_virtual_bank_clicked` event fires with order details.
3. A unique IBAN and account number are generated and displayed.
4. The customer transfers the remaining amount to this IBAN.
5. The payment is automatically matched to the order.

---

## Buy Now, Pay Later (BNPL) Providers

### Tamara

**What it does**: Split payment into 3 or 4 monthly installments with zero interest.

**Frontend Touchpoints**:

| Touchpoint | Component | What Happens |
|-----------|-----------|-------------|
| **Widget on car card** | `useTamaraWidget` | Shows "Or pay X/month with Tamara" on search results and car detail page. Controlled by `FF_ENABLE_TAMRA_WIDGET`. |
| **Checkout form** | `tamara_form_submit` event | Customer selects Tamara, fills form, gets redirected to Tamara's website for approval. |
| **Order callback** | `tamara_order_submit` → `tamara_order_approved` / `tamara_order_failed` | Tamara redirects back with approval or rejection status. |
| **Remaining payment** | `tamara_remaining_payment_initiated` → `tamara_remaining_payment_completed` | Outstanding balance can be paid via Tamara. |

**User Info Persistence**: Customer's Tamara info is stored in `localStorage` as `tamara_user_info_{post_id}` for session continuity.

---

### Tabby

**What it does**: Alternative BNPL provider with 4-installment split payments.

**Frontend Touchpoints**: Same pattern as Tamara with parallel events (`tabby_form_submit`, `tabby_order_submit`, `tabby_order_approved`, `tabby_order_failed`, `tabby_remaining_payment_initiated`, `tabby_remaining_payment_completed`).

**Order Tracking**: `useTamaraOrderTracking` hook (shared name) handles Tabby status tracking as well, using `tabby_status` field.

---

### Amwal

**What it does**: Third BNPL option with a different installment structure.

**Frontend Touchpoints**: Same pattern with events (`amwal_form_submit`, `amwal_order_submit`, `amwal_order_approved`, `amwal_order_failed`, `amwal_remaining_payment_initiated`, `amwal_remaining_payment_completed`).

**Unique Property**: Amwal events include a `failure_reason` field for more granular rejection diagnostics, unlike Tamara and Tabby.

---

## Finance Partner

### Arib

**What it does**: Full car financing application — the customer applies for a car loan through Arib's platform, which connects to multiple banks.

**Where it appears**: Finance checkout flow (when `FF_ARIB_ENABLED` is ON).

**How it works**:
1. Customer starts finance checkout → `finance_initial_form_submit` fires.
2. Frontend submits basic info to check Arib eligibility → `arib_check` fires.
3. Arib responds with eligibility status → `arib_response` fires (includes `arib_response_status` and `arib_eligibility_status`).
4. If eligible, customer is redirected to Arib's website to complete the full bank application.
5. After completing on Arib, the customer returns to Syarah with the financing outcome.

**Context Provider**: `AribFinanceContext` manages the entire Arib state machine — tracking which step the customer is on, storing responses, and handling redirects.

---

### Dhamen (Legacy)

**What it does**: Previous finance partner (being phased out / replaced by Arib).

**Events still in codebase**: `dhamen_link_open`, `dhamen_form_submit`, `dhamen_offer_receive`, `dhamen_offer_revise`, `dhamen_order_submit`, `dhamen_form_quit`.

**Status**: Events remain in the codebase but the flow is deprecated. Finance applications are routed to Arib when `FF_ARIB_ENABLED` is ON.

---

## Search & Discovery

### Unbxd / TypeSense

**What it does**: Powers the car search engine — handling text search, faceted filtering, browse categories, and search analytics.

**Frontend Touchpoints**:

| Feature | Hook/Action | What Happens |
|---------|------------|-------------|
| **Text search** | `useUnbxdTextSearch` | Customer types in search bar → query sent to search engine → results returned with facets. |
| **Search analytics** | `unbxdAnalytics` | Tracks search queries, result clicks, and conversions for search ranking optimization. |
| **Result impressions** | `search_impression` event | Logs which results the customer sees on each page load. |
| **Product clicks** | `product_click` event | Tracks which result the customer clicks, including position and page number. |

**Note**: The analytics function is named `unbxdAnalytics` for historical reasons but the comment in the codebase clarifies: *"this was needed for Unbxd but not for TypeSense"* — indicating a migration occurred.

---

## CMS & Content

### Strapi (Headless CMS)

**What it does**: Manages all marketing and content page data — landing page sections, hero banners, FAQs, comparison tables, and promotional content.

**How the frontend consumes it**: The `LandingPageRoot` component receives structured `contentSections` from the backend, which are fetched from Strapi. Each section has a `__component` type that maps to a React component (SellTradeHero, CardsSlider, BrowseCarsBy, etc.).

**No direct Strapi calls**: The frontend does not call Strapi directly — the backend (API) fetches content from Strapi and serves it to the frontend via SSR data or API responses.

---

## Analytics & Tracking

### Google Tag Manager (GTM) — Data Layer

**What it does**: All analytics events are pushed to the GTM data layer (`window.dataLayer`), which then forwards them to configured destinations (Google Analytics 4, Mixpanel, Meta Pixel, etc.).

**How it works**:
1. Every user action calls `trackEvents(eventName, data)`.
2. `trackEvents` deduplicates (ignores same event within 500ms).
3. It detects whether the app is running in a webview or browser.
4. **Browser**: `handleGtmEvent()` validates the event against the allowed events catalog, builds parameters, and pushes to `PushDataLayerObject` → `window.dataLayer.push()`.
5. **Webview (Android)**: Calls `window.Android.trackEvent(eventName, payload)` — forwarding to the native app's analytics.
6. **Webview (iOS)**: Calls `window.webkit.messageHandlers.trackEvent.postMessage({eventName, payload})` — forwarding to the native app's analytics.

**Enrichment**: Every event is automatically enriched with `user_country` (from localStorage) and `language` (current UI language).

**Hidden GTM**: GTM is completely disabled in webview contexts via `useHideGTM` hook — all tracking flows through the native app bridge instead.

---

## Mobile App Bridge (Webview)

### How It Works

When the Syarah website runs inside the native mobile app (as a webview), a bidirectional communication bridge connects the web and native layers.

**Detection**: `useIsWebview` checks for a `webview` URL parameter or a `webview_v2` cookie to identify the webview context.

**Web → Native Communication**:

| Method | Platform | Purpose |
|--------|----------|---------|
| `window.Android.trackEvent()` | Android | Send analytics events to native tracking |
| `window.webkit.messageHandlers.trackEvent` | iOS | Send analytics events to native tracking |
| `webview.closeScreen()` | Both | Close the webview and return to native |
| `webview.showTitleBar(false)` | Both | Hide/show the native title bar |

**Native → Web Communication**: The native app can pass context to the webview via:
- URL parameters (`?webview=true`, `?hideGtm=true`).
- Cookies (`webview_v2`).
- Screen data for specific flows (e.g., car details, Tamara form screen data).

**API Headers**: When in webview mode, all API requests include additional headers:
- `webview-app-source`: Platform identifier (android/ios).
- `webview-app-version`: App version string.

These headers allow the backend to differentiate between web and app traffic and adjust responses accordingly.

---

## Integration Dependencies Map

```
Customer Session
├── Payment ── Moyasar ─┐
│              └── Checkout.com ─┤── A/B tested, only one active
│                                │
├── BNPL ──── Tamara ────────────┤
│              ├── Tabby ─────────┤── All available simultaneously
│              └── Amwal ─────────┤
│                                │
├── Finance ── Arib ─────────────┤── Replaces Dhamen when FF_ARIB_ENABLED
│                                │
├── Search ─── TypeSense ────────┤── Core search engine
│                                │
├── CMS ────── Strapi ───────────┤── Content via backend API
│                                │
├── Analytics ─ GTM Data Layer ──┤── Routes to GA4, Mixpanel, Meta
│               └── Webview Bridge ── Native app analytics
│                                │
└── Payment ── SADDAD ───────────┤── Bill payment (separate from card)
               └── Virtual IBAN ─┘── Bank transfer (when FF_VIRTUAL_IBAN ON)
```

---

> **Previous**: [← Admin-to-Frontend Configuration Map](./11-admin-configuration-map.md)  
> **Next**: [Analytics & Event Catalog →](./13-analytics-event-catalog.md)

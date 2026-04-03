# Platform Integrations

> **All third-party services and backend systems** that power the Syarah.com customer experience.
> **Last Verified**: March 2026 (code-verified via Syarah MCP)

---

## Integration Map

```
Syarah.com Frontend
    │
    ├── Backend Systems
    │   ├── Ta7akum ──── Admin dashboard (CMS, config, feature flags)
    │   └── ERPNext ──── Sell/trade, appointments, returns, financials
    │
    ├── Search
    │   └── Unbxd ─────── Search engine, filters, autocomplete, analytics
    │
    ├── Analytics
    │   ├── Mixpanel ──── Funnel analytics, user tracking (Web+iOS+Android)
    │   ├── GA4/GTM ───── Google Ads conversion, audience building (Web only)
    │   └── Unbxd ─────── Search-specific analytics
    │
    ├── Payment Gateways
    │   ├── Moyasar ───── Credit/debit cards (Visa, Mastercard, Mada)
    │   ├── Checkout.com ── Google Pay, cards (A/B tested)
    │   ├── SADDAD ────── Saudi bank bill payments
    │   ├── Tamara ────── BNPL (Buy Now, Pay Later)
    │   └── Amwal ─────── BNPL
    │
    ├── Finance
    │   ├── Arib ──────── Finance engine (powers ALL finance checkout flows)
    │   └── SEMA ──────── Customer identity validation (within Arib flow)
    │
    ├── Marketing
    │   └── Trackier ──── Affiliate marketing (commissions, conversions)
    │
    ├── Maps
    │   └── Google Maps ── Sell/trade inspection location picker
    │
    └── Monitoring
        ├── Sentry ────── Client + server error tracking
        └── Datadog ───── Server-side performance monitoring

    ├── Privacy
    │   └── Consent ───── PDPL consent management (versioned, API-backed)
    │
    └── Payments (Agent)
        └── Paylink ───── UUID-based shareable payment URLs (/paylink/:uuid)
```

---

## Ta7akum (Admin Dashboard)

**Role**: Central control panel — drives nearly all content, pricing, and configuration on the website.

**Two connection types:**
1. **Build-time** — pre-compiled content (translations, banners, feature flags, SEO, landing pages)
2. **Runtime** — live business operations (cars, orders, users, checkout, payments, tracking)

### Build-Time Content (compiled at deployment)
Translations (AR+EN), banners, website settings, feature flags, landing pages, SEO metadata, finance forms, required documents, sell/trade terms, car catalog data.

### Runtime Data
- **Cars**: Search/filter, car details, pricing, homepage sections (hero, deals, FAQs, testimonials)
- **Orders**: Create, track, payment sessions, remaining balance, SADDAD bills
- **Users**: OTP auth, profile, favorites, saved searches, referral codes
- **Finance**: Eligibility checks, bank applications, calculator data
- **BNPL**: Tamara/Amwal/Tabby checkout sessions, order status
- **Contact/Support**: Contact forms, working hours

---

## ERPNext (ERP System)

**Role**: Manages sell/trade requests, inspection appointments, returns, and financial records.

### Sell/Trade Operations
- Submit sell/trade request with car details → receive request ID
- Update request (location, offer response, rating)
- Update asking price
- Get full request details
- List all requests

### Inspection Appointments
- Get available days for a location
- Get time slots for a specific day
- Book or reschedule appointments

### Return Orders
- Get secure upload URLs for photos (odometer + condition)
- Upload photos to cloud storage
- Submit return request with reason, notes, and photo evidence

### Payment Sync (Server-Side)
ERPNext is **not called directly** by customers. Payment results flow:
```
Payment Gateway → Backend (MySQL) → ERPNext sync → Purchase invoice
                        ↓
                 API response → Frontend → Analytics (Mixpanel + GA4)
```

ERPNext is the **source of truth for financial data**.

### Data Flow Architecture
```
Customer → Website → Backend API → SingleView API → ERPNext
```

The SingleView API is the middleware connecting ERPNext to all Syarah platforms.

---

## Payment Gateways

### Moyasar (Primary Card Gateway)
- Supports: Visa, Mastercard, Mada (Saudi local debit)
- Flow: Enter card → 3DS verification popup → Success/failure redirect
- Used for: Cash checkout, sell/trade payments, Arib finance payments

### Checkout.com (Google Pay + Cards)
- A/B tested against Moyasar for card payments
- Powers Google Pay one-tap mobile payment
- Feature-flagged — can be enabled/disabled

### SADDAD (Saudi Bill Payment)
- Generates bill number → customer pays via banking app or ATM
- Bill expires after configurable hours
- Confirmation is automatic (system polls)

### Tamara (BNPL)
- Split into 3–4 installments, no interest
- Eligibility based on car price limits
- Customer data stored locally between steps
- Analytics: 154K widget clicks → 30K forms → 2.2K orders → 94 approved

### Amwal (BNPL)
- Similar to Tamara with separate widget and flow
- Analytics: 95K widget clicks → 8.7K forms → 1.2K orders → 20 approved

### Tabby (BNPL)
- Third BNPL option alongside Tamara and Amwal
- API endpoints: checkout session creation (`tabby.ts`) + remaining payment queries (`tabbyRemainingPayment.ts`)
- Lighter integration than Tamara/Amwal — 2 API files vs. full checkout modules

### Payment Result Flow (All Gateways)
```
Gateway callback → Success/Failure page → Analytics events fired
    └── Backend stores in MySQL → syncs to ERPNext
```

---

## Search — Unbxd

**Role**: Powers the car search engine — full-text search, faceted filtering, autocomplete, and relevance ranking.

- Frontend sends search queries and filter actions to Unbxd
- Unbxd indexes Syarah's car data and returns ranked results
- Separate analytics tracking: search queries, product clicks, visitor activity
- Persistent user tracking via browser cookies (10-year user ID, 30-minute session ID)

> **Confirmed**: The frontend codebase has ZERO TypeSense references. Unbxd analytics remain fully active in search, favorites, and checkout modules. The TypeSense migration only affected the backend search indexing layer (search-service-server), not the frontend.

---

## Marketing — Trackier (Affiliate Program)

**Role**: Powers the affiliate marketing program for referral-based sales.

**Flow:**
1. Affiliate registers at Trackier portal → gets affiliate ID
2. Admin creates referral codes in Ta7akum linked to affiliate ID (individually or via bulk CSV upload)
3. Affiliate shares code → buyer uses it on Syarah.com
4. Order completes → backend sends conversion to Trackier API
5. Affiliate credited → all interactions logged for auditing

> No Trackier SDK on the frontend — integration is entirely server-to-server.

---

## Monitoring

### Sentry (Error Tracking)
- Catches JavaScript errors on both client and server
- Errors categorized by severity, frequency, and affected users

### Datadog (Server Performance)
- Monitors server-side request tracing and latency
- Tracks SSR render time and API call duration

---

## Platform Coverage Matrix

| Tool | Web | iOS | Android | Primary Purpose |
|------|:---:|:---:|:-------:|----------------|
| Mixpanel | ✅ | ✅ | ✅ | Funnel analytics + user tracking |
| GA4/GTM | ✅ | ❌ | ❌ | Google Ads conversion |
| Unbxd | ✅ | ❌ | ❌ | Search analytics |
| Sentry | ✅ | ❌ | ❌ | Error monitoring |
| Datadog | ✅ | ❌ | ❌ | Performance tracing |

> **Parent**: [← Admin Config Map](./11-admin-configuration-map.md)

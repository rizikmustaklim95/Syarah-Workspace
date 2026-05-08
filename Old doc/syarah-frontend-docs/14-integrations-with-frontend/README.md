# Integrations with Frontend

> **All third-party services and backend systems** that the Syarah.com React frontend integrates with — APIs, SDKs, analytics, and payment providers.

---

## Integration Map

```
React Frontend (syarah_react)
    │
    ├── Backend / Admin
    │   ├── Ta7akum ──── Admin dashboard (CMS, config, feature flags, lookups)
    │   └── ERPNext ──── Sell-trade, appointments, returns, payment sync
    │
    ├── Analytics
    │   ├── Mixpanel ─── Funnel analytics, user tracking (Web+iOS+Android)
    │   ├── GA4/GTM ──── Google Ads conversion, audience building (Web only)
    │   └── Unbxd ────── Search analytics, product click tracking
    │
    ├── Payment Gateways
    │   ├── Moyasar ──── Credit/debit cards (Visa, Mastercard, Mada)
    │   ├── Checkout.com ── Google Pay, cards (A/B tested)
    │   ├── SADDAD ───── Bank bill payments
    │   ├── Tamara ───── BNPL (Buy Now, Pay Later)
    │   └── Amwal ────── BNPL
    │
    ├── Finance
    │   └── Arib ─────── Finance aggregator (bank applications, OTP)
    │
    ├── Marketing
    │   └── Trackier ──── Affiliate marketing (registration links, conversion postbacks)
    │
    ├── Maps
    │   └── Google Maps ── Sell-trade inspection location picker
    │
    └── Monitoring
        ├── Sentry ───── Client + server error tracking
        └── Datadog ──── Server-side APM (dd-trace)
```

---

## Files

| Integration | Doc | Description |
|------------|-----|-------------|
| [Ta7akum](./ta7akum.md) | Admin dashboard | 20+ build-time APIs, 4 runtime API base paths, feature flags, CMS |
| [ERPNext](./erpnext.md) | Backend ERP | Sell-trade, inspection appointments, returns, payment sync (via SingleView API) |
| [Mixpanel](./mixpanel.md) | Funnel analytics | ~115 events, external SDK |
| [GA4 / GTM](./ga4-gtm.md) | Google Analytics | GTM-NN548QV, dataLayer, SSR rendering |
| [Payment Gateways](./payment-gateways.md) | Payments | Moyasar, Checkout.com, SADDAD, Tamara, Amwal |
| [Arib Finance](./arib-finance.md) | Finance aggregator | Bank applications, OTP, lookups |
| [Google Maps](./google-maps.md) | Maps | Sell-trade inspection location picker |
| [Unbxd](./unbxd.md) | Search analytics | Product tracking, search analytics |
| [Sentry](./sentry.md) | Error tracking | Client + server, lazy-loaded |
| [Datadog](./datadog.md) | Server APM | dd-trace, auto-instrumented |
| [Trackier](./trackier.md) | Affiliate marketing | Registration links, server-to-server conversion postbacks |

> **See also**: [Full ERPNext Documentation](../../erpnext-docs/README.md) for the complete ERP system docs, including 320+ custom doctypes, integration map, and all module documentation.

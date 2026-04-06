# Ta7akum — Platform Integrations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Ta7akum sits at the center of Syarah's technology ecosystem, connecting with internal platforms (Syarah.com, ERPNext, Mazad, Syarah Ops) and 15+ external services. This document maps all integration points and explains what each connection does from a business perspective.

> [!NOTE]
> **Shared Microservices**: Several integrations listed here are powered by centralized microservices documented in the [Microservices documentation](../Microservices/01-services-overview.md) — including [Insurance](../Microservices/05-insurance-service.md) (Yasmina), [Search](../Microservices/06-search-service.md) (Typesense), and [Call Forwarding](../Microservices/09-call-forwarding-service.md) (Ziwo).

---

## Internal Platform Integrations

### Ta7akum ↔ Syarah.com (Website & Mobile Apps)

```mermaid
graph LR
    subgraph "Ta7akum Sends"
        A1["Car listings<br/>(photos, specs, prices)"]
        A2["Marketing content<br/>(banners, campaigns, popups)"]
        A3["Configuration<br/>(finance calculator, fees)"]
        A4["Feature flags<br/>(what's enabled/disabled)"]
    end

    subgraph "Syarah.com Sends"
        B1["Customer orders<br/>(cash & finance)"]
        B2["Customer registrations"]
        B3["Sell-my-car requests"]
    end

    A1 & A2 & A3 & A4 -->|"via API"| SY["Syarah.com"]
    SY --> B1 & B2 & B3 -->|"via API"| TA["Ta7akum"]
```

| What Flows | Direction | Business Impact |
|-----------|-----------|-----------------|
| Car listings | Ta7akum → Syarah.com | Everything customers see about cars comes from Ta7akum |
| Marketing assets | Ta7akum → Syarah.com | Heroes, campaigns, popups, landing pages all served from Ta7akum |
| Site configuration | Ta7akum → Syarah.com | Finance calculator parameters, feature toggles, support numbers |
| SEO data | Ta7akum → Syarah.com | Structured data, meta descriptions, search content |
| Customer orders | Syarah.com → Ta7akum | Orders placed on the website appear in Ta7akum for processing |
| Search & discovery | Ta7akum → Syarah.com | Deal search listings, search feed, car ranking rules |

### Ta7akum ↔ ERPNext

Connected via the **SingleView API** (central middleware).

| What Flows | Direction | Business Impact |
|-----------|-----------|-----------------|
| Car inventory data | ERPNext → Ta7akum | Cars processed through ERPNext pipeline appear in Ta7akum |
| Order data | Ta7akum → ERPNext | Completed orders create Sales Orders in ERPNext for fulfillment |
| Inspection configuration | Ta7akum → ERPNext | Inspection categories, damage types, grading rules flow to ERPNext |
| Pricing data | Both ways | Registration fees linked to ERPNext records for reconciliation |
| Car sync flags | ERPNext → Ta7akum | `Sync With Thkm` flag controls which cars appear in Ta7akum |

### Ta7akum ↔ Mazad (Auctions)

| What Flows | Direction | Business Impact |
|-----------|-----------|-----------------|
| Listing control | Ta7akum → Mazad | Cars can be listed on auction from Ta7akum |
| Auction results | Mazad → ERPNext → Ta7akum | Winning bids create orders visible in Ta7akum |
| Mazad ID tracking | Both ways | Orders from Mazad are linked via Mazad ID for full traceability |

### Ta7akum → Syarah Ops (Mobile App)

| What Flows | Direction | Business Impact |
|-----------|-----------|-----------------|
| Inspection categories | Ta7akum → ERPNext → Ops | Defines what inspectors check in the field |
| Damage definitions | Ta7akum → ERPNext → Ops | Damage types and car part mappings flow to inspectors |
| Grading rules | Ta7akum → ERPNext → Ops | NAAA grading system configuration for inspection scoring |
| Photos & reports | Ops → ERPNext → Ta7akum | Inspection results and photos flow back for content team review |

---

## External Service Integrations

### Communications

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Infobip** | SMS, WhatsApp, OTP verification, chatbot | Customer communications — order confirmations, OTP codes, WhatsApp template messages |
| **Rasan** | SMS gateway | Receives and redirects SMS messages to clients; has dedicated API and admin log viewer |
| **Firebase (FCM)** | Push notifications | Sends push notifications to mobile app users |
| **MoEngage** | Customer engagement platform | Previously used for deeplink generation; **partially retired** (deeplink generator removed from menu Feb 2025) |

### Call Center

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Five9** | Cloud contact center | Sales team call management — auto-dialer, agent management, call recording |
| **Maqsam** | Cloud telephony | Alternative call center platform — call tracking and recording, synced with Freshdesk |

Both call center platforms' recordings are linked to individual orders in Ta7akum, providing a complete communication history per customer.

### Customer Support

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Freshdesk** | Ticketing system | Customer support tickets linked to orders; WhatsApp conversations from Infobip also linked to Freshdesk tickets |

### Government Services (ELM)

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Mojaz** | Vehicle inspection reports | Government-backed inspection reports with separate payment flow (Visa, Mastercard, Saddad, PayPal) |
| **Dhamen** | Ownership transfer | Vehicle ownership transfer processing with configurable status tracking and eligibility checks |

### Insurance

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Yasmina** | Insurance service | Insurance integration with logging, configuration management, and admin dashboards for request/response monitoring — powered by the dedicated [Insurance Service](../Microservices/05-insurance-service.md) microservice |

### Finance

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Emkan** | Finance/voucher program | Finance application tracking with voucher codes; orders flagged with Emkan status |
| **Arib** | External financing platform | Distributes finance applications to partner banks; configured in Ta7akum |

### Search

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Typesense** | Search engine | Powers car search, autosuggest, similar items, and recommendations on Syarah.com — managed via the dedicated [Search Service](../Microservices/06-search-service.md) microservice |

### Analytics & Tracking

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Jitsu** | Server-side event tracking | Tracks user activities and search behavior for analytics |
| **PostHog** | Product analytics | Used on the **Moaqib** (field ops) platform only, not on Syarah.com or Ta7akum |

### Email & Calendar

| Service | What It Does | Business Use |
|---------|-------------|-------------|
| **Nylas** | Email and calendar API | Configurable email/calendar service with per-action enable/disable; all API calls logged |

---

## Integration Health Monitoring

Ta7akum provides several tools for monitoring integration health:

| Tool | What It Shows | Where |
|------|-------------|-------|
| **Service logs** | Request/response data for external API calls | Dashboard Admins → Logs |
| **Error logs** | Failed integration attempts with error details | Reports → Error Logs |
| **Yasmina insurance logs** | Insurance API call history | Dashboard Admins → Logs |
| **Rasan logs** | SMS gateway activity | Dashboard Admins → Logs |
| **Dealer app login logs** | External dealer partner login activity | Dashboard Admins → Dealer App Login |

---

## Key Integration Notes

> [!IMPORTANT]
> **MoEngage deeplink generator was removed from the admin menu in February 2025.** The integration may be fully retired. Alternative deeplink generation should be verified.

> [!NOTE]
> **Mozn Focal (AI insights)** has been found at a staging URL in the configuration. It may be in early evaluation phase and is not yet production-active.

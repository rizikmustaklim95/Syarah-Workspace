# Microservices & Standalone Services — Overview

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP — all 10 service repos explored)

---

## What Are These Services?

Syarah's backend isn't a single application — it's built from **10 specialized services** that each handle one piece of the business. These services work alongside the main backend (monolith) and ERPNext to power all Syarah platforms.

Think of them as independent departments that any Syarah product can call upon:

```mermaid
graph TB
    subgraph "Consumer Platforms"
        WEB["🖥️ Syarah.com"]
        KMP["📱 KMP App"]
        MAZ["🔨 Mazad"]
        OPS["🔧 Syarah Ops"]
        T7K["📊 Ta7akum"]
        ERP["📋 ERPNext"]
    end

    subgraph "Core Microservices"
        PAY["💳 Payment Service"]
        INS["🔍 Inspections Service"]
        INSUR["🛡️ Insurance Service"]
        SRCH["🔎 Search Service"]
    end

    subgraph "Standalone Services"
        NOTIF["📱 Notifications Service"]
        ESIG["✍️ E-Signature Service"]
        IMG["🖼️ Image Resizer"]
        CALL["📞 Call Forwarding"]
        AI["🤖 Multimedia Extractor AI"]
        URL["🔗 URL Shortener"]
    end

    WEB & KMP & MAZ --> PAY
    WEB & KMP --> SRCH
    OPS --> INS
    ERP & T7K --> INSUR
    WEB & KMP & MAZ & OPS & T7K --> NOTIF
    T7K & ERP --> ESIG
    WEB & KMP & MAZ --> IMG
    T7K --> CALL
    OPS --> AI
    NOTIF --> URL
```

---

## Service Catalog

### Core Microservices (4)

These handle critical business transactions.

| Service | What It Does | Who Uses It | Provider |
|---------|-------------|-------------|----------|
| **[Payment Service](02-payment-service.md)** | Processes credit card payments, manages refunds | Mazad, Syarah.com, KMP | Moyasar, Checkout.com |
| **[Inspections Service](04-inspections-service.md)** | Manages inspection templates, findings, and ratings | Syarah Ops, ERPNext | Internal |
| **[Insurance Service](05-insurance-service.md)** | Manages car insurance policies | ERPNext, Ta7akum | Yasmina (KSA) |
| **[Search Service](06-search-service.md)** | Powers car search and filtering | Syarah.com, KMP | Typesense |

### Standalone Services (6)

These provide utility functions shared across platforms.

| Service | What It Does | Who Uses It | Provider |
|---------|-------------|-------------|----------|
| **[Notifications Service](03-notifications-service.md)** | Sends OTPs, SMS, and WhatsApp messages | All platforms | Multi-vendor |
| **[E-Signature Service](07-esignature-service.md)** | Digital contract signing | Ta7akum, ERPNext | Signit (KSA) |
| **[Image Resizer](08-image-resizer-service.md)** | Dynamic photo thumbnails via CDN | Syarah.com, KMP, Mazad | AWS Lambda |
| **[Call Forwarding](09-call-forwarding-service.md)** | VoIP call routing for agents | Ta7akum | Ziwo (UAE) |
| **[Multimedia Extractor AI](10-multimedia-extractor-ai.md)** | AI damage detection from inspections | Syarah Ops | Gemini AI |
| **[URL Shortener](11-url-shortener-service.md)** | Creates short links for SMS/marketing | Notifications, Marketing | Internal |

---

## Team Ownership

| Team | Services Owned |
|------|---------------|
| **SE Team** | Payment, Notifications, Insurance, Search, E-Signature, Call Forwarding, Image Resizer, URL Shortener |
| **CP Team** | Inspections, Multimedia Extractor AI |

---

## How Services Communicate

All services use **REST APIs** with API key authentication (`X-API-Key` header). Each service has its own database and operates independently.

| Pattern | How It Works | Example |
|---------|-------------|---------|
| **Direct API call** | Platform calls service endpoint | Mazad → Payment Service to create payment session |
| **Webhook callback** | Service sends result back asynchronously | Payment Service → Mazad webhook when payment confirmed |
| **Event notification** | Service notifies other services | Insurance Service → Client webhook when policy approved |

---

## Service Health

All services expose a `/health-check` endpoint for monitoring. Error tracking is handled via **Sentry** (payment, inspections) or **Laravel Telescope** (insurance).

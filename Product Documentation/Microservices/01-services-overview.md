# Microservices & Standalone Services — Overview

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — all service repos explored)

---

## What Are These Services?

Syarah's backend isn't a single application — it's built from **13 specialized services** that each handle one piece of the business. These services work alongside the main backend (monolith) and ERPNext to power all Syarah platforms.

Think of them as independent departments that any Syarah product can call upon:

```mermaid
graph TB
    subgraph "Consumer Platforms"
        WEB["🖥️ Syarah.com"]
        KMP["📱 KMP App"]
        MAZ["🔨 Mazad"]
        OPS["🔧 SyarahOps"]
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
        SV["🏦 SingleView Banking"]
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
    ERP --> SV
```

---

## Service Catalog

### Core Microservices (4)

These handle critical business transactions.

| Service | What It Does | Who Uses It | Provider |
|---------|-------------|-------------|----------|
| **[Payment Service](02-payment-service.md)** | Processes credit card payments, manages refunds | Mazad, Syarah.com, KMP | Moyasar, Checkout.com |
| **[Inspections Service](07-inspections-service.md)** | Manages inspection templates, findings, and ratings | SyarahOps, ERPNext, Content Dashboard | Internal |
| **[Insurance Service](04-insurance-service.md)** | Manages car insurance policies | ERPNext, Ta7akum | Yasmina |
| **[Search Service](06-search-service.md)** | Powers car search and filtering | Syarah.com, KMP | Typesense |

### Standalone Services (9)

These provide utility functions shared across platforms.

| Service | What It Does | Who Uses It | Provider |
|---------|-------------|-------------|----------|
| **[Notifications Service](03-notifications-service.md)** | Sends OTPs, SMS, and WhatsApp messages | All platforms | Multi-vendor |
| **[E-Signature Service](05-esignature-service.md)** | Digital contract signing | ERPNext, Moaqib | SignIt |
| **[Image Resizer](08-image-resizer-service.md)** | Dynamic photo thumbnails via CDN | Syarah.com, KMP, Mazad | AWS Lambda + Sharp |
| **[Call Forwarding](09-call-forwarding-service.md)** | VoIP call routing for inspectors | SyarahOps | Ziwo (UAE) |
| **[Multimedia Extractor AI](10-multimedia-extractor-ai.md)** | AI vehicle data extraction from photos/audio | SyarahOps / KMP | Google Gemini |
| **[URL Shortener](11-url-shortener-service.md)** | Creates short links + secure file download gateway | Notifications, Marketing | Internal |
| **[SingleView Banking](12-singleview-banking.md)** | IBAN validation and bank account management | ERPNext, Financial ops | Internal |
| **[Console Cron Jobs](13-console-cron-jobs.md)** | 67 scheduled background automation tasks | All platforms (automated) | Internal |
| **[Syarah Sourcing](14-syarah-sourcing.md)** | Car procurement pipeline (Frappe module) | Sourcing team | ⚠️ Potentially inactive |

---

## Team Ownership

| Team | Services Owned |
|------|---------------|
| **SE Team** | Payment, Notifications, Insurance, Search, E-Signature, Call Forwarding, Image Resizer, URL Shortener |
| **CP Team** | Inspections, Multimedia Extractor AI |
| **ERP Team** | SingleView Banking, Syarah Sourcing |
| **Shared** | Console Cron Jobs (SE, CP, LO teams) |

---

## How Services Communicate

All services use **REST APIs** with API key authentication (`X-API-Key` header). Each service has its own database and operates independently.

| Pattern | How It Works | Example |
|---------|-------------|---------|
| **Direct API call** | Platform calls service endpoint | Mazad → Payment Service to create payment session |
| **Webhook callback** | Service sends result back asynchronously | Payment Service → Mazad webhook when payment confirmed |
| **Event notification** | Service notifies other services | Insurance Service → Client webhook when policy approved |
| **gRPC** | High-performance internal calls | Call Forwarding Service gRPC on port 50051 |

---

## Service Health

All services expose a `/health-check` or `/health` endpoint for monitoring. Error tracking is handled via **Sentry** (payment, inspections) or **Laravel Telescope** (insurance, e-signature).

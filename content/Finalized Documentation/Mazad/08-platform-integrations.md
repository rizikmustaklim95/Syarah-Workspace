# Mazad — Platform Integrations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP — 14 models, 13 services, 2 webhook controllers)

---

## Overview

Mazad integrates with 4 external services. It does not maintain its own car inventory — all cars are synced from ERPNext. Payments are handled via the Syarah Payment Service, notifications via the Syarah Notifications Service, and car data is cross-referenced with Syarah.com.

> [!NOTE]
> **Shared Microservices**: The [Payment Service](../Microservices/02-payment-service.md) (NestJS, Moyasar + Checkout.com) and [Notifications Service](../Microservices/03-notifications-service.md) (Laravel, OTP + SMS) are centralized microservices shared across all Syarah platforms — see the [Microservices documentation](../Microservices/01-services-overview.md) for full details.

---

## Integration Architecture

```mermaid
graph TB
    subgraph "Mazad Platform"
        WEB["🖥️ Website<br/>(mazad.syarah.com)"]
        API["🔧 Backend"]
        ADMIN["👤 Admin Panel"]
    end

    subgraph "External Services"
        ERP["ERPNext<br/>(Cars, Sadad, Winners)"]
        PAY["Payment Service<br/>(Moyasar / Checkout.com)"]
        NOTIF["Notifications Service<br/>(OTP + WhatsApp)"]
        SY["Syarah.com<br/>(Post matching)"]
    end

    API <-->|"1. Car sync (hourly)<br/>2. Sadad invoices<br/>3. Winner notifications<br/>4. Deposit webhooks<br/>5. Car-sold webhooks"| ERP
    
    API <-->|"1. CC payment sessions<br/>2. Payment webhooks<br/>3. Refund processing"| PAY
    
    API <-->|"1. OTP send/verify<br/>2. WhatsApp templates"| NOTIF
    
    API -->|"Post ID matching"| SY
```

---

## Integration #1: ERPNext

The largest integration — ERPNext is the source of truth for car inventory and Sadad payments.

### Data Flows

| Direction | What | How | Schedule |
|-----------|------|-----|----------|
| **ERP → Mazad** | Eligible cars (aged inventory) | Hourly sync job | Every hour |
| **ERP → Mazad** | Deposit confirmation (Sadad) | Webhook | Event-driven |
| **ERP → Mazad** | Car sold notification | Webhook | Event-driven |
| **Mazad → ERP** | Sadad invoice request | API call | User-triggered |
| **Mazad → ERP** | Winner selection | API call | Admin-triggered |

### Car Sync Process

```mermaid
graph TD
    A["Hourly sync job<br/>triggers"] --> B["Fetch eligible cars<br/>from ERPNext"]
    B --> C["Filter: unsold 80-90+<br/>days, by origin"]
    C --> D["Create/update car<br/>records in Mazad"]
    D --> E["Sync images from<br/>ERP to cloud storage"]
    E --> F["Match with<br/>Syarah.com post IDs"]
```

| Filter | Description |
|--------|-------------|
| **Age-based** | Cars meeting inventory aging criteria (configurable) |
| **Manufacturing country** | Filter by origin (e.g., Chinese, non-Chinese) |

### Sadad Payment Flow

| Step | Direction | What Happens |
|------|-----------|-------------|
| 1 | Mazad → ERP | User requests Sadad invoice |
| 2 | ERP → User | SMS sent with invoice number |
| 3 | User → Bank | User pays via banking app |
| 4 | ERP → Mazad | Webhook confirms payment |
| 5 | Mazad | Deposit status updated to "Paid" |

### Winner Notification

| Step | Direction | What Happens |
|------|-----------|-------------|
| 1 | Mazad | Admin selects winner in admin panel |
| 2 | Mazad → ERP | Webhook sent with winner phone, post ID, final price |
| 3 | ERP | Creates order or initiates deal process |

### Car Sold (Delisting)

When a car is sold on Syarah.com while also listed in an auction, ERP sends a "car sold" webhook to Mazad. The car is automatically delisted to prevent bidding on unavailable inventory.

---

## Integration #2: Payment Service

Handles credit card payments for deposits via Moyasar and Checkout.com.

### How It Works

| Step | What Happens |
|------|-------------|
| 1 | User chooses "Pay by Card" |
| 2 | Mazad creates a payment session with the Payment Service |
| 3 | User is redirected to the payment gateway (Moyasar or Checkout.com) |
| 4 | After payment, user redirected back to Mazad with result |
| 5 | Payment Service sends webhook to confirm server-side |
| 6 | Deposit status updated to "Paid" |

### Refund Processing

| Method | How Refund Works |
|--------|-----------------|
| **Credit card** | Automatic refund to the original card via Payment Service |
| **Sadad** | Manual process through ERP |

Both methods result in deposit status moving to "Refunded".

### Dual Payment Comparison

| Method | Speed | User Experience |
|--------|-------|----------------|
| **Credit Card** | Instant | Redirect → pay → instant confirmation |
| **Sadad** | Async (hours) | Receive SMS invoice → pay in banking app → ERP confirms |

---

## Integration #3: Notifications Service

Centralized service for sending OTP codes and WhatsApp messages.

### OTP (Registration)

| Action | Flow |
|--------|------|
| **Send OTP** | Mazad → Notifications Service → SMS to user |
| **Verify OTP** | Mazad → Notifications Service → verification result |

### WhatsApp (Infobip)

| Action | Flow |
|--------|------|
| **Send notification** | Mazad → Notifications Service → Infobip → WhatsApp delivery |

8 WhatsApp templates cover the full auction lifecycle — see [Notifications & Analytics](06-notifications-and-analytics.md) for the complete list.

---

## Integration #4: Syarah.com

Used during car sync to match auction cars with their Syarah.com post listings.

| Purpose | Description |
|---------|-------------|
| **Post matching** | Links auction cars to Syarah.com listings by post ID |
| **Data enrichment** | Pulls additional car data from the main platform |

---

## Webhook Summary

### Inbound Webhooks (Services → Mazad)

| Webhook | Source | Purpose |
|---------|--------|---------|
| **Deposit status update** | ERPNext | Sadad payment confirmed/refunded |
| **Car sold** | ERPNext | Delist car sold on Syarah.com |
| **Payment status update** | Payment Service | Credit card payment confirmed |

### Outbound Calls (Mazad → Services)

| Call | Destination | Purpose |
|------|-------------|---------|
| **Car sync** | ERPNext | Fetch eligible aged inventory |
| **Sadad invoice** | ERPNext | Generate bank invoice for deposit |
| **Winner notification** | ERPNext | Notify winner details + final price |
| **Payment session** | Payment Service | Create CC payment session |
| **Refund** | Payment Service | Process credit card refund |
| **OTP send/verify** | Notifications Service | Registration OTP |
| **WhatsApp send** | Notifications Service | 8 lifecycle templates |

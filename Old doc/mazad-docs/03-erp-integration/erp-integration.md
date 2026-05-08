# ERP Integration

> Documentation of all integrations between the Mazad Auction system and external services — ERP (car sync, Sadad, winner notification), Payment Service (credit cards), and Notifications Service (OTP, WhatsApp).
>
> **Backend**: `ErpService` (54.9KB), `PaymentService`, `OtpService`, `CarSyncService`, `SyarahNotificationsService`
> **Source**: [Confluence — Auction (Mazad) Integration with ERP](https://syarah.atlassian.net/wiki/x/A4Dpzw)

## Architecture Overview

The Mazad system integrates with **4 external services**:

```
┌──────────────────────────────────────────────────────────────────┐
│                        Mazad Auction System                      │
│               (Laravel 12 + React/Vite + Reverb)                │
└──────┬──────────┬──────────────┬──────────────┬─────────────────┘
       │          │              │              │
       ↕          ↕              ↕              ↕
┌──────────┐ ┌──────────┐ ┌──────────────┐ ┌──────────────────┐
│ Syarah   │ │ Payment  │ │ Notification │ │  Syarah.com      │
│ ERP/NEX  │ │ Service  │ │ Service      │ │  (SyarahService) │
│          │ │ (NestJS) │ │              │ │                  │
│ Sadad    │ │ Moyasar  │ │ OTP (SMS)    │ │ Car data match   │
│ Car sync │ │ Checkout │ │ WhatsApp     │ │                  │
│ Winner   │ │          │ │ (Infobip)    │ │                  │
└──────────┘ └──────────┘ └──────────────┘ └──────────────────┘
```

---

## 1. ERP Integration (ErpService — 54.9KB)

The `ErpService` is the largest service in the codebase, handling all ERP communication.

### 1A. Car Sync (Outbound: Auction → ERP)

Cars are fetched from ERP hourly via the `CarSyncService`:

| | |
|---|---|
| **Command** | `php artisan fetch:cars` |
| **Schedule** | Hourly (non-production only) |
| **Flags** | `--recheck-without-posts` — re-check cars missing Ta7akum data |

#### Sync Process

```
1. CarSyncService calls ErpService to fetch eligible cars
    ↓
2. Filter by: purchase_days (80/90+), car_manufacture_country
    ↓
3. For each car:
   a. Create/update Car record with all fields
   b. Sync images from ERP → S3 (cars/{external_id}/)
   c. Match with Ta7akum post (SyarahService)
    ↓
4. Cache flush: Cache::tags(['auction_cars'])->flush()
```

#### Fetch Parameters

| Parameter | Type | Example | Description |
|-----------|------|---------|-------------|
| `purchase_days` | integer | `80`, `90` | Cars purchased more than X days ago |
| `car_manufacture_country` | string | `"chinese"`, `"non-chinese"` | Filter by manufacturing country |

### 1B. Sadad Payment (Outbound: Auction → ERP)

| | |
|---|---|
| **Trigger** | User taps "Pay by Sadad" or admin generates invoice |
| **API Route** | `POST /api/site-user/request-payment` |
| **Backend** | `AuthController.requestPayment()` → `ErpService.createSadadPayment()` |

#### Request

```json
{
  "mobile_number": "05XXXXXXXX"
}
```

#### Behavior

1. ERP generates Sadad invoice
2. ERP sends SMS to user with invoice number
3. User pays via banking app
4. ERP confirms → calls deposit webhook

### 1C. Deposit Status Webhook (Inbound: ERP → Auction)

| | |
|---|---|
| **Endpoint** | `POST /api/webhooks/erp/update-deposit-status` |
| **Controller** | `ErpWebhookController.updateDepositStatus()` |
| **Direction** | ERP → Auction |

#### Payload

```json
{
  "mobile_number": "05XXXXXXXX",
  "status": "payed"
}
```

#### Status Values

| Status | Meaning | Effect on User |
|--------|---------|---------------|
| `payed` | Sadad payment confirmed | `deposit_status → 'paid'`, `deposit_payment_method → 'erp_service'` |
| `refunded` | Deposit refunded | `deposit_status → 'refunded'` |
| `consumed` | Deposit applied (won auction) | `deposit_status → 'cancelled'` or similar |

### 1D. Car Sold Webhook (Inbound: ERP → Auction)

| | |
|---|---|
| **Endpoint** | `POST /api/webhooks/erp/car-sold` |
| **Controller** | `ErpWebhookController.handleCarSold()` |
| **Direction** | ERP → Auction |
| **Purpose** | Delist a car that was sold on Syarah.com |

#### Payload

```json
{
  "post_id": "12345",
  "status": "purchased"
}
```

When a car is sold on Syarah.com while listed in an auction, this webhook automatically removes it to prevent bidding on unavailable inventory.

### 1E. Winner Notification (Outbound: Auction → ERP)

| | |
|---|---|
| **Trigger** | Admin selects winner in Filament |
| **Backend** | `BiddingService.selectWinner()` → `ErpService.notifyWinnerSelection()` |
| **ERP Endpoint** | `POST erp.syarah.com/webhook/auction/set-winner` |

#### Payload

```json
{
  "mobile_phone_number": "0512312312",
  "post_id": 12345,
  "last_bid_price": 9999,
  "currency": "SAR"
}
```

---

## 2. Payment Service Integration (Credit Cards)

The `PaymentService` handles credit card deposits via the Syarah Payment Service (NestJS microservice), which integrates with **Moyasar** and **Checkout.com**.

### 2A. Create Payment Session (Outbound)

| | |
|---|---|
| **API Route** | `POST /api/site-user/create-payment-session` |
| **Backend** | `AuthController.createPaymentSession()` → `PaymentService.createSession()` |
| **Payment Service URL** | `{PAYMENT_URL}/v2/payment/create-session` |

#### Request

```json
{
  "amount": 2000,
  "reference": "mazad-deposit-42-8374",
  "description": "عربون مزاد سيارة",
  "description_en": "Auction car deposit",
  "customer_name": "User Name",
  "success_url": "https://mazad.syarah.com?status=paid&message=APPROVED",
  "failure_url": "https://mazad.syarah.com?status=failed&message=DECLINED",
  "metadata": {
    "env": "payment_webview_production",
    "order_type": "auction"
  },
  "currency": "SAR",
  "country": "SA",
  "display_name": "Syarah"
}
```

### 2B. Payment Callback (Inbound)

After payment, user is redirected to mazad.syarah.com with URL params:

| Param | Example | Description |
|-------|---------|-------------|
| `status` | `paid` / `failed` | Payment result |
| `message` | `APPROVED` / `DECLINED` | Gateway message |
| `id` | `pay_xxx` | Moyasar payment ID |
| `cko-payment-id` | `pay_xxx` | Checkout.com payment ID |

### 2C. Payment Webhook (Inbound: Payment Service → Auction)

| | |
|---|---|
| **Endpoint** | `POST /api/webhooks/payment/update-payment-status` |
| **Controller** | `PaymentWebhookController.updatePaymentStatus()` |
| **Purpose** | Server-side confirmation of payment |

### 2D. Refund (Outbound)

| | |
|---|---|
| **Backend** | `PaymentService.refund(paymentId)` |
| **Payment Service URL** | `POST {PAYMENT_URL}/v2/payment/{id}/refund` |
| **Idempotent** | Returns `true` if "already refunded" error (treats as success) |

### Authentication

| Header | Value |
|--------|-------|
| `x-api-secret` | `config('services.payment.secret')` |
| `x-api-client-id` | `config('services.payment.client_id')` |

---

## 3. Notification Service Integration (OTP + WhatsApp)

### 3A. OTP Service

| | |
|---|---|
| **Backend** | `OtpService` |
| **External API** | Syarah Notifications Service |

#### Send OTP

```
POST {NOTIFICATIONS_URL}/api/otp/send
Body: { channel: "otp", destination: "966XXXXXXXX", length: 6, lang: "ar", type: "auction" }
```

#### Verify OTP

```
POST {NOTIFICATIONS_URL}/api/otp/verify
Body: { destination: "966XXXXXXXX", otp: "123456" }
```

### 3B. WhatsApp Notifications

| | |
|---|---|
| **Backend** | `SyarahNotificationsService` |
| **Provider** | Infobip (via Syarah Notifications Service proxy) |

#### Send Flow

```
POST {NOTIFICATIONS_URL}/api/notification/send
Headers: { token: ACCESS_TOKEN }
Body: {
  channel: "whatsapp",
  priority: 3,
  messageBody: "<infobip template JSON>",
  whatsappChannel: 1
}
```

See [notifications-and-events.md](../01-bidder-experience/notifications-and-events.md) for the 8 WhatsApp template details.

---

## 4. Syarah.com Integration

| | |
|---|---|
| **Backend** | `SyarahService` (6.2KB) |
| **Purpose** | Match auction cars with Ta7akum/Syarah.com posts |

Used during car sync to find `post_id` for cars that exist on Syarah.com.

---

## Dual Payment Architecture Summary

| Method | Service | Flow | User Experience |
|--------|---------|------|-----------------|
| **Credit Card** | PaymentService → Moyasar/Checkout.com | Redirect to payment page → callback URL | Immediate — pay in browser |
| **Sadad** | ErpService → ERP → Sadad | Generate invoice → SMS → user pays via bank | Async — pay later via banking app |

Both methods result in `deposit_status → 'paid'` but with different `deposit_payment_method` values:
- Credit card: `payment_service`
- Sadad: `erp_service`

---

## Environment Configuration

| Variable | Purpose |
|----------|---------|
| `ERP_API_URL` | ERP base URL |
| `ERP_API_KEY` | ERP authentication |
| `PAYMENT_URL` | Payment Service base URL |
| `PAYMENT_SECRET` | Payment Service API secret |
| `PAYMENT_CLIENT_ID` | Payment Service client ID |
| `SYARAH_NOTIFICATIONS_URL` | Notifications Service base URL |
| `SYARAH_NOTIFICATIONS_TOKEN` | Notifications Service auth token |
| `SYARAH_NOTIFICATIONS_ENABLED` | Feature flag |
| `SYARAH_NOTIFICATIONS_FROM_NUMBER` | WhatsApp sender number |

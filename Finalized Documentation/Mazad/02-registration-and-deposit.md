# Mazad — Registration & Deposit

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Before placing bids, users must register with their phone number and pay a refundable deposit. Registration uses SMS-based OTP verification, and the deposit can be paid via credit card (instant) or Sadad bank transfer (async).

---

## Registration Flow

### Phone Number Entry & OTP

```mermaid
graph TD
    A["User enters Saudi<br/>phone number<br/>(05XXXXXXXX)"] --> B["OTP sent via SMS<br/>(6-digit code)"]
    B --> C["User enters OTP"]
    C --> D{"Valid?"}
    D -->|"Yes"| E["Account created<br/>(if new user)"]
    D -->|"No"| F["Error message<br/>(invalid/expired/blocked)"]
    E --> G["Logged in ✅<br/>Deposit status: Draft"]
```

| Detail | Value |
|--------|-------|
| **Phone format** | Saudi mobile: `05XXXXXXXX` |
| **OTP length** | 6 digits |
| **OTP delivery** | SMS via Syarah Notifications Service |
| **Rate limit** | 20 requests per minute |

### OTP Error Handling

| Error | User Sees |
|-------|----------|
| Invalid OTP | "الرمز غير صحيح" (OTP invalid) |
| Expired OTP | "انتهت صلاحية الرمز" (OTP expired) |
| Too many attempts | "تم حظرك لمدة 24 ساعة" (Blocked for 24 hours) |
| Rate limited | "محاولات كثيرة" (Too many attempts) |

---

## Deposit Payment

A refundable deposit (typically **2,000 SAR**, configurable) must be paid before bidding. Two payment methods are supported:

### Payment Method Comparison

| Method | Provider | Experience | Confirmation |
|--------|----------|-----------|-------------|
| **Credit Card** | Moyasar / Checkout.com | Redirect to payment page → instant result | Immediate — webhook confirms |
| **Sadad** | Via ERPNext | Invoice number sent via SMS → user pays in banking app | Async — ERP confirms via webhook |

### Credit Card Payment Flow

```mermaid
graph TD
    A["User taps<br/>'Pay by Card'"] --> B["Payment session<br/>created"]
    B --> C["Redirect to<br/>payment gateway"]
    C --> D{"Payment result"}
    D -->|"Approved"| E["Redirect back<br/>with success"]
    D -->|"Declined"| F["Redirect back<br/>with error"]
    E --> G["Deposit status:<br/>Paid ✅"]
    F --> H["Show error<br/>+ retry option"]
```

### Sadad Payment Flow

```mermaid
graph TD
    A["User taps<br/>'Pay by Sadad'"] --> B["Invoice generated<br/>by ERP"]
    B --> C["SMS sent with<br/>invoice number"]
    C --> D["User pays via<br/>banking app"]
    D --> E["ERP confirms<br/>payment"]
    E --> F["Deposit status:<br/>Paid ✅"]
```

---

## Deposit Status Lifecycle

| Status | Description | Can Bid? |
|--------|-------------|----------|
| **Draft** | No payment initiated | ❌ |
| **Pending Payment** | Invoice generated, awaiting payment | ❌ |
| **Paid** | Deposit confirmed — eligible to bid | ✅ |
| **Refund Requested** | User requested their deposit back | ❌ |
| **Refunded** | Deposit returned to user | ❌ |
| **Cancelled** | Payment was cancelled | ❌ |
| **Expired** | Invoice expired without payment | ❌ |

```mermaid
stateDiagram-v2
    [*] --> Draft : New registration
    Draft --> PendingPayment : Invoice generated
    Draft --> Paid : CC payment instant
    PendingPayment --> Paid : Payment confirmed
    PendingPayment --> Expired : Invoice expires
    PendingPayment --> Cancelled : User cancels
    Paid --> RefundRequested : User requests refund
    RefundRequested --> Refunded : Refund processed
    Refunded --> Draft : User can re-deposit
    Expired --> Draft : Can retry
    Cancelled --> Draft : Can retry
```

---

## Deep Link Support

The platform supports URL-based deep linking:
- `mazad.syarah.com/#deposit` — opens the deposit flow directly (triggers login if needed)

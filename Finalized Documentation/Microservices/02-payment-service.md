# Payment Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The Payment Service is the **central payment processing hub** for all Syarah platforms. Any time a customer pays by credit card — whether buying a car on Syarah.com, placing a deposit on Mazad, or making a payment on the KMP app — it goes through this service.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Centralizes payment logic so each platform doesn't need its own payment integration |
| **Who uses it?** | Mazad (auction deposits), Syarah.com (car purchases), KMP app (mobile payments) |
| **What problem does it solve?** | One integration handles Moyasar AND Checkout.com, with consistent logging, refunds, and webhook handling |

---

## Payment Gateways

| Gateway | Region | Use Case |
|---------|--------|----------|
| **Moyasar** | KSA | Primary credit card gateway for Saudi transactions |
| **Checkout.com** | International | Alternative gateway |

> Both gateways are abstracted behind a common interface — clients don't need to know which gateway processes their payment.

---

## How Payments Work

### Payment Flow

```mermaid
sequenceDiagram
    participant User
    participant Platform as Platform (Mazad/Syarah)
    participant PS as Payment Service
    participant Gateway as Moyasar/Checkout.com
    
    User->>Platform: "Pay by Card"
    Platform->>PS: Create payment session
    PS->>Gateway: Initialize payment
    Gateway-->>PS: Payment URL
    PS-->>Platform: Redirect URL
    Platform->>User: Redirect to payment page
    User->>Gateway: Enter card details & pay
    Gateway-->>User: Redirect back to platform
    Gateway->>PS: Webhook (payment result)
    PS->>Platform: Webhook (confirmed/failed)
    Platform->>User: Show result
```

### Payment Lifecycle

| Status | Meaning |
|--------|---------|
| **Created** | Payment session initialized |
| **Processing** | User redirected to gateway |
| **Paid** | Payment confirmed by gateway webhook |
| **Failed** | Payment declined or timed out |
| **Refunded** | Refund processed back to original card |

---

## Multi-Client Architecture

The service supports **multiple clients** — each platform is a registered client with its own API key and gateway configuration.

| Client | Gateway Config | Webhook URL |
|--------|---------------|-------------|
| **Mazad** | Moyasar (KSA) | `mazad.syarah.com/webhook/payment` |
| **Syarah.com** | Moyasar / Checkout.com | Syarah backend webhook |
| **ERP** | Configurable | ERPNext webhook |

Each client can have different:
- Gateway preferences
- Webhook endpoints
- Payment notification settings

---

## Refund Processing

| Method | How It Works | Speed |
|--------|-------------|-------|
| **Credit card** | Automatic refund to original card via gateway | 3–7 business days |

Refund requests are initiated by the platform (e.g., Mazad admin refunding a deposit) and processed through the same gateway that handled the original payment.

---

## Security

| Feature | Description |
|---------|-------------|
| **API key authentication** | All requests require `X-API-Key` header |
| **Webhook signature verification** | Validates gateway webhooks are authentic |
| **Transaction logging** | Every payment action is logged with full request/response |
| **Sentry monitoring** | Real-time error tracking and performance monitoring |



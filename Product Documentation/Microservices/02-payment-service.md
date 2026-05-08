# Payment Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — payment.service.ts, payment.controller.ts, v2/payment.controller.ts, v2/webhooks.controller.ts, invoice.controller.ts, gateway.interface.ts, moyasar.gateway.ts, checkout.gateway.ts, payment.entity.ts, client.entity.ts, payment-gateway-client.entity.ts, payment-gateway-config.json)  
> **Team**: SE Team

---

## What It Does

The Payment Service is Syarah's **centralized payment gateway**. It processes all online payments across Syarah platforms — from car deposits and insurance premiums to ownership transfer fees. Instead of each platform talking directly to payment providers, they all go through this single service, which handles the complexity of multiple payment gateways, transaction logging, webhook processing, and client notification.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Centralizes all payment processing into one service. Without it, every platform (frontend, Mazad, ERPNext) would need its own payment integration — duplicating code, complicating reconciliation, and increasing PCI compliance scope |
| **Who uses it?** | Syarah.com (car purchases), Mazad (auction deposits/payments), ERPNext (backend financial operations), any internal platform needing payment processing |
| **What problem does it solve?** | Provides a unified API for all payments, regardless of which gateway processes them. Platforms don't need to know whether a payment goes through Moyasar or Checkout.com — the Payment Service handles that |
| **Market** | Saudi Arabia (KSA) — all payments in SAR |

---

## Payment Gateways

The service supports **two payment gateway providers**, with the ability to add more through a pluggable gateway architecture:

### Moyasar (Primary — KSA)

| Aspect | Detail |
|--------|--------|
| **What it is** | Saudi payment gateway supporting credit cards, Apple Pay, and SADAD |
| **Use case** | Primary gateway for KSA transactions |
| **Features** | Direct payments, invoices, payment sessions, refunds, voids |
| **Webhook events** | `payment_paid`, `payment_failed`, `payment_captured`, `payment_declined` |
| **Security** | Webhook signature verification via `moyasar_secret_token` |

### Checkout.com (International)

| Aspect | Detail |
|--------|--------|
| **What it is** | International payment gateway with advanced fraud detection |
| **Use case** | Alternative gateway, supports more card networks |
| **Features** | Payment sessions, hosted payment pages, 3D Secure support |
| **Webhook events** | `payment_captured`, `payment_failed`, `payment_declined` |
| **Security** | Webhook signature verification via `checkout_sign_key` with `Cko-Signature` header |
| **Extra config** | Requires `processing_channel_id` for routing |

### Gateway Selection

Each **client** (a platform that uses the Payment Service) has a **preferred gateway** configured in the system. When a payment is initiated:

1. The service looks up the client's preferred gateway
2. Loads the appropriate API keys (public + secret) for that gateway
3. Routes the payment through the correct gateway
4. If the request specifies a `preferred_gateway` parameter, that overrides the client's default

> [!NOTE]
> The gateway architecture is pluggable — adding a new payment provider means implementing the `GatewayInterface` with 5 methods (createPayment, fetchPayment, voidPayment, capturePayment, refundPayment) and registering it.

---

## Client System

The Payment Service uses a **multi-client architecture**. Each Syarah platform that needs payment processing is registered as a separate **client** with its own:

| Component | Description |
|-----------|-------------|
| **Client ID** | Unique identifier for the platform (sent via `x-api-client-id` header) |
| **API Secret** | Authentication key (sent via `x-api-secret` header) |
| **Preferred Gateway** | Default payment gateway for this client |
| **Gateway Credentials** | Each client has its own public/secret key pair per gateway |
| **Webhook Configuration** | Per-client callback URLs for payment status notifications |
| **Invoice Configuration** | Per-client callback URLs and auth headers for invoice callbacks |

This means Syarah.com and Mazad can use different payment gateways (or the same gateway with different merchant accounts) without any code changes.

---

## Payment Lifecycle

Every payment goes through a defined lifecycle. The service tracks the status at each stage:

```mermaid
stateDiagram-v2
    [*] --> created: Payment initiated
    created --> captured: Payment successful (money collected)
    created --> failed: Payment declined/error
    created --> cancelled: Payment voided before capture
    captured --> refunded: Money returned to customer
    
    note right of created: Transaction log created
    note right of captured: Client notified via webhook
    note right of failed: Client notified via webhook
    note right of refunded: Transaction log updated
```

### Transaction Statuses

| Status | Meaning | Next Possible Statuses |
|--------|---------|----------------------|
| **created** | Payment initiated, awaiting processing | captured, failed, cancelled |
| **captured** | Payment successful — money collected from customer | refunded |
| **failed** | Payment declined by the gateway or card issuer | (terminal) |
| **cancelled** | Payment voided before capture (e.g., customer cancelled) | (terminal) |
| **refunded** | Money returned to the customer after successful capture | (terminal) |

---

## Payment Types

The service supports two distinct payment types:

### Direct Payments

Standard payment flow — the calling platform creates a payment, the customer pays, and the gateway processes it.

**Flow**:
1. Platform calls `POST /payment` with amount, currency, metadata
2. Payment Service creates a payment record and sends to gateway
3. Gateway returns authorization
4. Platform later calls `POST /payment/{uuid}/capture` to collect money
5. Or calls `DELETE /payment/{uuid}` to void the payment

### Invoices (Moyasar Only)

Invoice-based payments — the service creates a Moyasar invoice with a payment link that the customer can use to pay.

**Flow**:
1. Platform calls `POST /invoice` with amount, currency, description, metadata
2. Payment Service creates the invoice on Moyasar
3. Moyasar returns a payment URL
4. Customer opens the URL and pays
5. Moyasar calls the invoice callback URL on the Payment Service
6. Payment Service updates the record and notifies the calling platform

> [!NOTE]
> The invoice callback URL is dynamically constructed: `{BASE_URL}/invoice/callback/{gatewayClientId}/{paymentId}`. This ensures each callback can be traced to a specific client and payment.

### Payment Sessions (V2 API)

The newer V2 API introduces **payment sessions** — a more flexible flow that supports both Moyasar and Checkout.com:

**Flow**:
1. Platform calls `POST /v2/payment/create-session` with amount, currency, metadata, and optional `preferred_gateway`
2. Payment Service creates a session based on the gateway type:
   - **Checkout.com**: Returns a hosted payment session object for the frontend
   - **Moyasar**: Returns the payment data for direct integration
3. The `gateway_type` field in the response tells the platform which gateway was used, so the frontend knows which payment widget to render

---

## API Endpoints

### V1 API (Legacy)

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **POST** | `/payment` | Create a new payment |
| **GET** | `/payment/{uuid}` | Get payment details by UUID |
| **DELETE** | `/payment/{uuid}` | Cancel/void a payment |
| **POST** | `/payment/{uuid}/capture` | Capture an authorized payment |
| **POST** | `/payment/{uuid}/refund` | Refund a captured payment |
| **POST** | `/invoice` | Create a new invoice (Moyasar) |
| **POST** | `/invoice/callback/{gatewayClientId}/{invoiceId}` | Invoice payment callback (internal) |

### V2 API (Current)

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **POST** | `/v2/payment/create-session` | Create a payment session (supports gateway selection) |
| **GET** | `/v2/payment/{uuid}` | Get payment details |
| **POST** | `/v2/payment/{uuid}/refund` | Refund a payment |
| **POST** | `/v2/webhooks/moyasar` | Moyasar webhook receiver |
| **POST** | `/v2/webhooks/checkout` | Checkout.com webhook receiver |

### Health Check

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **GET** | `/health` | Health check — also verifies database connectivity |

---

## Webhook Processing

When a payment gateway processes a transaction, it sends a **webhook** back to the Payment Service. Here's how it's handled:

```mermaid
sequenceDiagram
    participant GW as Payment Gateway (Moyasar/Checkout)
    participant PS as Payment Service
    participant DB as Payment Database
    participant Client as Calling Platform (e.g., Syarah.com)

    GW->>PS: POST /v2/webhooks/{gateway} (payment_captured/payment_failed)
    PS->>PS: Verify webhook signature
    PS->>GW: Fetch full payment details (verify with gateway)
    PS->>PS: Check environment match (prevent cross-env processing)
    PS->>PS: Match payment to client gateway
    PS->>DB: Update payment status
    PS->>DB: Log transaction
    PS->>Client: POST to configured webhook URL with payment details
    Client-->>PS: 200 OK
    PS->>DB: Mark payment as notified
```

### Webhook Security

The service implements multiple security layers for webhook processing:

1. **Signature verification**: Each gateway has its own signature verification guard (`MoyasarWebhookGuard`, `CheckoutWebhookGuard`)
2. **Environment matching**: Webhook metadata includes the app environment — a production webhook won't be processed by QA
3. **Client-gateway matching**: The webhook metadata includes the `client_gateway_id` — ensuring payments go to the right client
4. **Full payment verification**: After receiving a webhook, the service fetches the full payment from the gateway API to verify the data

### Client Notification

After processing a webhook, the Payment Service notifies the calling platform:

| Configuration | Detail |
|--------------|--------|
| **Captured URL** | Configurable per client — called when payment succeeds |
| **Failed URL** | Configurable per client — called when payment fails |
| **Custom Headers** | Each notification endpoint can have custom auth headers |
| **Notification Payload** | Includes payment ID, status, amount, currency, metadata, gateway reference ID, and card details (first 6 + last 4 digits) |
| **Notified Flag** | After successful notification, the payment record is marked as `notified = true` |

---

## Transaction Logging

Every action on a payment creates a **transaction log entry**:

| Field | Description |
|-------|-------------|
| **Request** | The original request data |
| **Response** | The gateway response data |
| **Payment** | The payment record reference |
| **Transaction Status** | The status at the time of logging (created, captured, fetched, refunded, cancelled) |

Additionally, all HTTP requests to payment gateways are logged via **Axios logging**:

| Field | Description |
|-------|-------------|
| **Method** | HTTP method (GET, POST) |
| **URL** | Gateway API URL called |
| **Status Code** | Response status |
| **Response Time** | Request duration in milliseconds |
| **Request Body** | Outgoing request data |
| **Response Body** | Gateway response data |

This dual-layer logging provides complete audit trails for financial compliance and debugging.

---

## Data Model

| Entity | Purpose | Key Fields |
|--------|---------|------------|
| **Payment** | Core payment record | id (UUID), amount, currency, transaction_status, payment_type, reference_id, metadata, notified |
| **Client** | Registered platform | id, name, preferred gateway |
| **PaymentGateway** | Gateway provider definition | id, name (moyasar/checkout.com) |
| **PaymentGatewayClient** | Client-gateway relationship | client_id, gateway_id, public_key, secret_key, config (JSON) |
| **TransactionLog** | Every payment action logged | request, response, payment_id, transaction_status |
| **AxiosLog** | HTTP request/response logging | method, url, status_code, response_time, request_body, response_body |

---

## Security

| Layer | Implementation |
|-------|---------------|
| **API Authentication** | API key guard (`x-api-secret` + `x-api-client-id` headers) |
| **Webhook Verification** | Gateway-specific signature verification (HMAC) |
| **Environment Isolation** | Metadata prefix (`payment_service_`) + environment tag prevents cross-env processing |
| **Sensitive Data** | Card numbers are never stored — only first 6 digits (BIN) and last 4 digits |
| **Error Handling** | Sentry integration for monitoring and alerting |

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **Syarah.com Frontend** | Inbound | Payment creation for car purchases, deposit payments |
| **Mazad** | Inbound | Auction deposit and full payment requests |
| **ERPNext** | Inbound | Backend payment initiation for ownership transfers, insurance |
| **Moyasar** | Outbound/Inbound | Payment processing → webhook callbacks |
| **Checkout.com** | Outbound/Inbound | Payment processing → webhook callbacks |
| **Calling Platforms** | Outbound | Webhook notifications for payment status changes |
| **Sentry** | Outbound | Error tracking and monitoring |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Multi-gateway flexibility** | The platform can switch gateways per client without code changes — just update the gateway config |
| **Partial refunds** | Refund API supports partial amounts (refunding less than the full payment) |
| **Duplicate prevention** | Payment records check status before processing — a `captured` payment can't be captured again |
| **Invoice limitations** | Invoices are Moyasar-only. Attempting to create an invoice with Checkout.com throws an error |
| **Tokenization** | Token controller exists but is currently disabled (endpoints commented out) — future capability for saved card payments |
| **Financial compliance** | Full transaction logging, no sensitive card data storage, and audit trails meet Saudi financial regulation requirements |
| **Scalability** | NestJS with request-scoped services ensures isolation between concurrent payment requests |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [Syarah.com Frontend](../Syarah.com%20Frontend/) | Frontend integration for customer-facing payments |
| [ERPNext — Sales Operations](../ERPNext/04-sales-and-order-management.md) | Backend payment initiation for car orders |
| [Mazad Platform](../Mazad/) | Auction payment processing |
| [Notifications Service](03-notifications-service.md) | Payment confirmation notifications to customers |

---

*Verified against: `payment-service` repository — `src/payment/payment.service.ts` (775 lines: createPayment, fetchPayment, capturePayment, voidPayment, refundPayment, createInvoice, createPaymentSession, handleEventMoyasar, handleEventCheckout, webhookNotification), `src/payment/payment.controller.ts` (5 CRUD endpoints), `src/payment/controllers/v2/payment.controller.ts` (create-session, refund, get), `src/payment/controllers/v2/webhooks.controller.ts` (moyasar, checkout webhook receivers), `src/payment/invoice.controller.ts` (createInvoice, callback), `src/payment/gateways/gateway.interface.ts` (abstract base: createPayment, fetchPayment, voidPayment, capturePayment, refundPayment, axios logging), `src/payment/models/payment.entity.ts` (TransactionStatus: created|captured|refunded|cancelled|failed, PaymentType: invoice|payment), `src/payment/models/client.entity.ts`, `src/payment/models/payment-gateway-client.entity.ts`, `payment-gateway-config.json` (webhook config structure).*

# Payment Gateways Integration

> **What it is**: Multiple payment providers integrated into the checkout flow for credit cards, BNPL, and bank transfers.
>
> **How it connects**: Each gateway has its own frontend SDK/form embedded in the checkout page. The gateway type is determined by business logic and A/B testing.

---

## Supported Gateways

| Gateway | Methods | Used In | Frontend Files |
|---------|---------|---------|---------------|
| **Moyasar** | Credit/Debit (Visa, Mastercard, Mada) | Cash checkout, Sell/Trade payments | `checkout/moyasar/`, `MoyasarSellTradeStyleOverRide.css` |
| **Checkout.com** | Google Pay, Credit cards | Cash checkout (A/B tested) | `checkout/arib-finance/PaymentComponent.tsx` |
| **SADDAD** | Saudi bill payment | Cash checkout | Configured via admin settings |
| **Tamara** | Buy Now, Pay Later (installments) | BNPL checkout | `TamaraFinanceContext.tsx`, tamara widget CDN |
| **Amwal** | Buy Now, Pay Later | BNPL checkout | `PostDetailsContext.tsx` (amwal flag) |

---

## Moyasar (Primary Card Gateway)

### Implementation

```
src/pages/checkout/moyasar/
    ├── styles.css              — Moyasar form styling
    └── (SDK loaded externally)

src/pages/module-sell-trade/components/
    └── MoyasarSellTradeStyleOverRide.css  — Custom styling for sell-trade payments
```

### Flow

```
Customer selects Credit/Debit Card
    │
    ▼
Moyasar.init({
    amount: deposit_amount (SAR),
    currency: "SAR",
    description: order_description,
    success_url: "/checkout/pay-success?...",
    failure_url: "/checkout/pay-failed?...",
    methods: ["creditcard"],
    ...
})
    │
    ▼
Moyasar renders payment form in .moyasarFormWrapper
    │
    ▼
Customer enters card details → submits
    │
    ├── Success → redirect to success_url with payment_id
    └── Failure → redirect to failure_url with error
```

### Where Moyasar is Used

1. **Cash checkout** — main payment form in CheckoutV2
2. **Sell/Trade inspection payment** — `CarPaymentScreen.tsx` uses `gatewayType: "moyasar" | "checkout.com"`
3. **Finance Arib payments** — callback at `/process-payment-moyasar-callback`

---

## Checkout.com (Google Pay + Cards)

### Implementation

```
src/pages/checkout/arib-finance/component/
    └── PaymentComponent.tsx
        │  A/B tested via: AB_PAYMENT_CHECKOUT flag
        │  gatewayType = AB_PAYMENT_CHECKOUT ? "checkout.com" : null
        │  Google Pay shown when: shouldUseCheckoutCom && gateway is checkout.com
```

### A/B Testing Logic

```typescript
// PaymentComponent.tsx:106-113
const AB__gateway_type = AB_PAYMENT_CHECKOUT === true
    ? "checkout.com"
    : null;

// Google Pay via checkout.com when:
// 1. A/B flag is true, OR
// 2. shouldUseCheckoutCom config flag
const gatewayType = AB__gateway_type ?? (shouldUseCheckoutCom ? "checkout.com" : null);
```

---

## Tamara (BNPL)

### Implementation

```
src/common/Contexts/TamaraFinanceContext.tsx
    │  Full context provider for Tamara BNPL flow
    │
    ├── State management:
    │   ├── tamara_user_info_{post_id}  (localStorage)
    │   └── tamara_order_data_{post_id} (localStorage)
    │
    ├── Widget (CDN):
    │   └── TAMRA_WIDGET_URL = 'https://cdn-sandbox.tamara.co/widget-v2/tamara-widget.js'
    │       (configured via RAZZLE_TAMARA_WIDGET_URL env var)
    │
    └── Eligibility:
        └── has_tamara flag from post/order API response
```

### Tamara Flow

```
Car detail shows Tamara widget (tamara_widget_click: 154K)
    │
    ▼
Customer clicks → Checkout with booking_type: "tamara"
    │
    ▼
TamaraFinanceContext loads:
    │  1. Check has_tamara eligibility
    │  2. Load user info from localStorage
    │  3. Load order data from localStorage
    │
    ▼
Tamara form displayed (tamara_form_submit: 30K)
    │
    ▼
Order submitted (tamara_order_submit: 2.2K)
    │
    ├── Approved (tamara_order_approved: 94)
    └── Failed (tamara_order_failed: 1.3K)
```

---

## Amwal (BNPL)

### Implementation

```
src/common/Contexts/PostDetailsContext.tsx
    │  BNPL flags checked: ["tamara", "tabby", "amwal"]
    │  Each flag comes from the post API: has_tamara, has_amwal
```

### Amwal Flow (similar to Tamara)

```
Car detail shows Amwal widget (amwal_widget_click: 95K)
    │
    ▼
Checkout with booking_type: "amwal"
    │
    ▼
Amwal form (amwal_form_submit: 8.7K)
    │
    ▼
Order submitted (amwal_order_submit: 1.2K)
    │
    ├── Approved (amwal_order_approved: 20)
    └── Failed (amwal_order_failed: 227)
```

---

## Payment Status Flow (All Gateways)

Regardless of gateway, the result follows the same flow:

```
Gateway callback (success/failure URL)
    │
    ▼
Frontend success/failure page loads:
    ├── CheckoutSuccess.tsx → payment_status: "Success"
    └── CheckoutFailed.tsx  → payment_status: "Fail"
    │
    ▼
Analytics events fired:
    ├── Mixpanel: cash_order_submit / finance_order_submit
    │   Properties: payment_status, response_code
    └── GA4: purchase / purchase_failed
    │
    ▼
Backend stores in MySQL → syncs to ERPNext
```

---

> **Related docs**: [Cash Checkout Flow](../03-purchase-cash/checkout-flow.md) · [ERPNext Integration](./erpnext.md)

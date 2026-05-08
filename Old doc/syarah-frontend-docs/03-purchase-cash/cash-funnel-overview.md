# Cash Purchase Funnel — Overview

> **What the customer experiences**: The complete **cash buying journey** from deciding to buy a car through payment confirmation.

---

## The Funnel

```
Car Detail Page (/car/:id)
    │  Customer clicks "Buy Cash"
    │  GA4: cash_checkout_1 | Mixpanel: checkout (booking_type: cash)
    ▼
Pre-Checkout
    │  Login required (redirect to /user/signup if not logged in)
    │  Car availability check
    ▼
Checkout (CheckoutV2)
    │  Step 1: Confirm car details + enter customer info
    │  Step 2: Select payment method
    │  Step 3: Pay deposit (500 SAR minimum)
    │  GA4: cash_checkout_3 | Mixpanel: cash_form_submit
    ▼
Payment Processing
    │  Routes to selected payment provider:
    │  ├── Moyasar (credit/debit card)
    │  ├── SADDAD (bank transfer)
    │  ├── Tamara (buy now, pay later)
    │  └── Google Pay
    ▼
├── pay-success → Confirmation + next steps
└── pay-failed → Retry or contact support
```

---

## Key Decision Points (Drop-Off Risks)

| Stage | Risk | Mitigation |
|-------|------|-----------| 
| Login wall | User doesn't want to create account | OTP-based login (fast, no password needed) |
| Price shock | Total price higher than expected (VAT) | Clear price breakdown before checkout |
| Payment method | SADDAD requires bank app | Multiple payment alternatives |
| Card decline | Payment rejected | Retry with different card or switch method |

---

## Analytics Events

| Stage | GA4 Event | Mixpanel Event | Data Sent |
|-------|-----------|---------------|-----------|
| Click "Buy Cash" | `cash_checkout_1` | `checkout` (booking_type: cash) | lead_type, car data |
| Enter phone | `cash_checkout_3` | `cash_form_submit` | customer_mobile, discount_code |
| Payment attempted | `addToCart` | — | Product data with currency SAR |
| Payment success | `purchase` | `cash_order_submit` | payment_status: "Success", response_code |
| Payment failed | `purchase_failed` | `cash_order_submit` | payment_status: "Fail", response_code |
| Car booked | — | `book_car` | order_id, car data, total_amount |

---

## Backend Data Flow (ERPNext)

After payment, `payment_status` and `response_code` flow through the backend:

```
Payment Gateway (Moyasar / SADDAD / Checkout.com)
    │
    ▼
Syarah Backend (MySQL)
    │  Stores in: OrderCarOnline.payment_status
    │             CashOrderPayment.payment_status_description
    │
    ├──→ ERPNext sync → purchase invoice created (payment_status == 1)
    │
    └──→ API response (OrderPostTransformer)
              │  payment_status → 'success' / 'fail'
              │  response_code → gateway error code
              ▼
         Frontend reads response → sends to Mixpanel + GA4
```

> **Note**: The frontend does **not** call ERPNext APIs directly for cash checkout. ERPNext is synced server-side. The frontend only receives the payment result via API transformers.

---

> **Next**: [Checkout Flow →](./checkout-flow.md)

# Payment Methods

> **What the customer sees**: All available ways to **pay for a car** — from credit cards to buy-now-pay-later.

---

## Available Methods

### 1. Credit/Debit Card (Moyasar)
- **Provider**: Moyasar
- **Cards**: Visa, Mastercard, Mada (Saudi local debit)
- **Hook**: `useMoyasarHook` — handles tokenization, 3DS verification
- **Flow**: Enter card → 3DS popup → Payment confirmed

### 2. SADDAD
- **Provider**: SADDAD (Saudi bill payment infrastructure)
- **Flow**: System generates a SADDAD bill number → Customer pays via their banking app or ATM
- **Expiry**: Bill expires after X hours (configured by admin **Settings → SADDAD Config**)
- **Confirmation**: Automatic — system polls for payment confirmation

### 3. Tamara (Buy Now, Pay Later)
- **Provider**: Tamara
- **Widget**: Embedded Tamara widget (`TamaraProvider` wraps the app)
- **Options**: Split into 3 or 4 installments, no interest
- **Eligibility**: Not all cars qualify — price limits apply
- **Cancel page**: `/checkout/tamara-cancel` if customer cancels during Tamara flow

### 4. Google Pay
- **Provider**: Checkout.com (via `useCheckoutDotComHook`)
- **Support**: Feature-flagged — `supportGooglePay` check
- **Flow**: Tap Google Pay button → Confirm in Google Pay → Done

### 5. BNPL Remaining Payment
- For customers who already made a deposit and need to pay the remaining balance
- Separate flow via `finance-remaining-payment` and `RemainingPayment` pages
- Can use any of the above methods for remaining balance

### 6. Arib Finance
- **Provider**: Arib
- **Purpose**: Alternative finance integration
- Separate checkout flow via `arib-finance` directory

### 7. Pay Link
- Admin-generated payment link sent to customer
- Customer receives SMS/WhatsApp with a payment URL
- Opens a simplified payment form

---

## Payment Flow States

```
Payment Initiated
    │
    ├── Processing → Loading spinner + "Please wait"
    │
    ├── Success → /checkout/pay-success
    │   └── Shows: Order confirmation, order number, next steps
    │
    └── Failed → /checkout/pay-failed
        └── Shows: Error message, retry button, alternative methods
```

---

> **Parent**: [← Cash Purchase](./cash-funnel-overview.md)

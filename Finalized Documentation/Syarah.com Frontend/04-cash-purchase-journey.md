# Cash Purchase Journey

> **What the customer experiences**: The complete cash buying journey — from deciding to buy through payment and order confirmation.

---

## The Funnel

```
Car Detail Page
    │  Customer clicks "Buy Cash"
    ▼
Pre-Checkout
    │  Login required (OTP-based, no password)
    │  Car availability check
    ▼
Checkout — Step 1: Confirm Car & Customer Info
    │  Car summary, customer name, phone (OTP verified),
    │  national ID/Iqama, city, delivery vs. pickup
    ▼
Checkout — Step 2: Select Payment Method
    │  Credit/Debit Card | SADDAD | Tamara BNPL |
    │  Google Pay | Bank Transfer
    ▼
Checkout — Step 3: Pay Deposit
    │  Typically 500 SAR (configurable by admin)
    │  Remaining balance paid before delivery
    ▼
Payment Processing
    │  Routes to selected provider
    ├── Success → Confirmation page
    └── Failed → Retry page with alternatives
```

---

## Payment Methods

| Method | Provider | How It Works |
|--------|----------|-------------|
| **Credit/Debit Card** | Moyasar | Visa, Mastercard, Mada — 3DS verification popup |
| **SADDAD** | Saudi bill payment | System generates bill number → customer pays via banking app/ATM |
| **Tamara** | Buy Now, Pay Later | Split into 3–4 installments, no interest (price limits apply) |
| ~~**Google Pay**~~ | ~~Checkout.com~~ | ~~One-tap mobile payment~~ *(not shown — see note below)* |
| **Bank Transfer** | Direct | Manual transfer with reference number |
| **Pay Link** | Admin-generated | SMS/WhatsApp link opening simplified payment form |

> [!WARNING]
> **Google Pay (via Checkout.com) is currently not displayed on the frontend.** The integration is feature-flagged and not visible to customers.

---

## What Happens After Payment

When payment succeeds, the system simultaneously:
1. **Creates order** in the admin panel
2. **Auto-assigns agent** via assignment rules
3. **Sends SMS + WhatsApp** confirmation to customer
4. **Sends email** if customer has email on file
5. **Removes car** from search results (reserved)
6. **Fires analytics** — purchase conversion event
7. **Syncs to ERPNext** — creates purchase invoice

### Confirmation Page Shows
- Order number, car summary, payment summary (deposit paid + remaining), expected timeline, assigned agent contact

### Failed Payment Page Shows
- Error message, retry button, alternative payment methods, support contact

---

## Drop-Off Risks

| Stage | Risk | Mitigation |
|-------|------|-----------|
| Login wall | User doesn't want to create account | OTP-based login (fast, no password) |
| Price shock | Total with VAT higher than expected | Clear price breakdown before checkout |
| Payment method | SADDAD requires bank app | Multiple alternatives offered |
| Card decline | Payment rejected | Retry with different card or switch method |

---

## Analytics Events

| Stage | GA4 Event | Mixpanel Event |
|-------|-----------|---------------|
| Click "Buy Cash" | `cash_checkout_1` | `checkout` (booking_type: cash) |
| Enter phone | `cash_checkout_3` | `cash_form_submit` |
| Payment attempted | `addToCart` | — |
| Payment success | `purchase` | `cash_order_submit` (Success) |
| Payment failed | `purchase_failed` | `cash_order_submit` (Fail) |

---

## Admin Connections

| Admin Setting | Checkout Effect |
|--------------|----------------|
| Price Configuration | Displayed price, VAT calculation |
| SADDAD Config | SADDAD option availability and bill expiry |
| VAS Configuration | Add-on offers during checkout (warranty, insurance) |
| Auto-Assign Agents | Which agent gets the order after payment |
| Automated Messaging | Post-payment SMS/WhatsApp messages |
| Service Configurations | Deposit amounts and return policy |

> **Parent**: [← Car Detail](./03-car-detail-and-evaluation.md)

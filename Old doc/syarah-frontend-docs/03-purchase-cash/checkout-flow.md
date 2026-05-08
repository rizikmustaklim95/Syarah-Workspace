# Checkout Flow (CheckoutV2)

> **What the customer sees**: The **checkout wizard** — a multi-step form to complete the car purchase.

---

## Steps

### Step 1: Confirm Car & Customer Info
- Car summary card (photo, make, model, price)
- Customer information:
  - Full name (pre-filled if logged in)
  - Phone number (verified via OTP)
  - National ID / Iqama number
  - City (for delivery)
- Delivery vs. pickup selection

### Step 2: Select Payment Method
Available payment methods:

| Method | Description | Provider |
|--------|-------------|----------|
| **Credit/Debit Card** | Visa, Mastercard, Mada | Moyasar |
| **SADDAD** | Saudi bill payment system | SADDAD integration |
| **Buy Now, Pay Later** | Split into installments (no bank needed) | Tamara |
| **Google Pay** | One-tap mobile payment | Checkout.com |
| **Bank Transfer** | Manual transfer + reference | Direct |

### Step 3: Pay Deposit
- **Deposit amount**: Typically 500 SAR (configurable by admin)
- Remaining balance paid later (before delivery)
- Payment confirmation triggers order creation

---

## What Happens After Payment

```
Payment confirmed
    │
    ├── Order created in admin (Online Cars Admin → All Orders)
    ├── Customer receives SMS + WhatsApp confirmation
    ├── Agent assigned via Auto-Assign system
    ├── Car reserved (removed from search results)
    ├── Customer redirected to pay-success page
    │
    └── Backend sync (server-side, not visible to customer):
        ├── payment_status + response_code stored in MySQL
        ├── ERPNext purchase invoice created (when payment_status == 1)
        └── payment_status sent back via API → frontend → Mixpanel/GA4
```

---

## Error Handling

| Error | Customer Experience |
|-------|-------------------|
| Car sold during checkout | "Sorry, this car is no longer available" + similar cars |
| Payment declined | Retry with different method, card error details shown |
| Session timeout | Return to checkout with data preserved where possible |
| Network error | Retry button with auto-save of progress |

---

## Admin Connections

| Admin Setting | Checkout Effect |
|--------------|----------------|
| Settings → Price Configuration | → Displayed price, VAT calculation |
| Settings → SADDAD Config | → SADDAD payment option availability + bill expiry |
| Dashboard → VAS Configuration | → Add-on offers during checkout (warranty, insurance) |
| Auto-Assign Agents | → Which agent gets the order after payment |
| Automated Messaging | → Post-payment SMS/WhatsApp messages |

---

> **Parent**: [← Cash Purchase](./cash-funnel-overview.md)

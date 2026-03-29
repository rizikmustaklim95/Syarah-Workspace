# Purchase & Payment Journey

> **The complete buying flow**: From tapping "Buy" on a car detail page to order confirmation.

---

## Flow Overview

```
Car Detail → "Buy" CTA
    ↓
Working Hours Check
    ├── Outside hours → Off-Hours Contact Form
    └── Within hours → Payment Method Selection
                          ↓
                      Choose Method:
                        ├── Cash → Cash Checkout
                        ├── Bank Finance → Finance Checkout (3-step)
                        ├── Tamara BNPL → Native Tamara Flow
                        └── Tabby BNPL → Eligibility Check → WebView
```

---

## Payment Method Selection

Before checkout, users choose their payment method:

| Method | Description |
|--------|-------------|
| **Cash** | Full cash purchase with card payment via WebView |
| **Bank Finance** | Multi-bank financing with full application |
| **Tamara** | BNPL — native installment flow |
| **Dynamic Finance** | Other server-configured finance options |

---

## Cash Checkout

Two tabs:

### Tab 1: User Information
| Field | Description |
|-------|-------------|
| Full Name | Customer's full name |
| Phone Number | With edit-warning if changed (affects OTP/communication) |
| National ID | Saudi ID / Iqama |
| City | Delivery city selection |
| Terms & Conditions | Must accept to proceed |

### Tab 2: Payment
- Order summary and price breakdown
- Promo code entry and validation
- Shipping price note
- Submit → payment via WebView (`mobile_checkout_payment_url`)

> **Key difference from web**: The website uses Moyasar/Checkout.com for native card processing. The app routes card payments through a WebView.

---

## Finance Checkout (3-Step Form)

```
Step 1: Personal Information → Step 2: Job Information → Step 3: Document Upload → Submit
```

### Step 1 — Personal Info
Full name, National ID, date of birth, phone, email (optional/mandatory per bank config), city, monthly salary

### Step 2 — Job Info
Employment status, employer name, work sector, job title, time at company

### Step 3 — Document Upload
National ID (front/back photos), salary certificate, additional documents per bank requirements

### Dynamic Finance Forms
Finance forms are **server-configured** — the API defines endpoints, payment URLs, redirect URLs, and flow type. This enables adding new finance providers without app updates.

---

## Tabby BNPL

1. Eligibility check via API (native)
2. If eligible → redirect to Tabby WebView
3. If ineligible → show error/alternatives

---

## Tamara BNPL

1. Tamara widget on car detail shows installment split
2. User selects Tamara at checkout
3. Native form collects user + payment details
4. Submit via Tamara API → success/error screen

---

## Outside Working Hours

If the user tries to buy outside business hours:
- Car title and price shown
- Contact form: name, phone, preferred callback time
- Creates a callback request for the sales team

---

## Payment Security

| Feature | Protection |
|---------|-----------|
| RSA encryption | Sensitive payment data encrypted before sending |
| Base64 encoding | Additional encoding layer |
| JWT authentication | Token-based API authentication (secrets from Remote Config) |

---

## Error Handling

The configurable error screen provides:
- Bilingual error message (title + description)
- Primary action button (retry, go home)
- Secondary action button (contact support)
- Special icon for BNPL-specific errors

> **Parent**: [← Car Detail](./04-car-detail-page.md)

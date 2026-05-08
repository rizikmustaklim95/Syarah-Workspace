# Mazad — Registration, Login & Deposit

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

Before a user can place any bid on Mazad, they must complete two steps: register with a Saudi phone number and pay a refundable deposit. Registration uses SMS-based OTP verification through the Syarah Notifications Service, and the deposit can be paid instantly via credit card or asynchronously through Sadad bank transfer. The entire flow is designed as a multi-step modal experience — the user never leaves the page they were on.

---

## The Login Flow (4 Steps)

The login experience on Mazad is a unified, linear flow that combines registration, OTP verification, and deposit payment into a single seamless modal. There is no separate "signup" page — new users and returning users both enter through the same flow, and the system automatically determines whether the phone number belongs to an existing account or requires a new one.

### Step 1: Phone Number Entry

The first screen shows a clean modal with a phone input field. The user enters their Saudi mobile phone number in `05XXXXXXXX` format (10 digits, must start with `05`). Jordanian numbers starting with `9627` are also accepted with a longer format.

When the user taps "Start Now" (ابدأ الآن), the system sends a 6-digit OTP to their phone via SMS. If the number is new, a new account is created automatically — the user sees no difference between "signing up" and "logging in." The system tracks this distinction internally for analytics (`user_signup` vs `user_login` events).

The bottom of the screen shows clickable links to the Terms & Conditions and Privacy Policy, which open in a drawer overlay without leaving the modal.

| Validation | Rule |
|-----------|------|
| **Format** | Must be 10 digits starting with `05` (Saudi) or valid Jordanian format |
| **Empty check** | Phone number field cannot be blank |
| **Error display** | Inline red text below input + toast notification |

### Step 2: OTP Verification

After submitting the phone number, the modal transitions to the OTP verification screen. This screen displays the phone number the code was sent to, with an "Edit phone" link that lets the user go back and correct it.

The OTP input is a 6-slot numeric field that only accepts digits. When the user enters the code and taps "Confirm Code" (تأكيد الرمز), the system verifies it against the Notifications Service.

| Detail | Value |
|--------|-------|
| **OTP length** | 6 digits |
| **OTP delivery** | SMS via Syarah Notifications Service |
| **Resend cooldown** | 39 seconds countdown before "Resend" becomes available |
| **Rate limit** | 20 requests per minute |
| **Error handling** | Invalid OTP shows inline error + prevents re-submission of same code |
| **Auto-focus** | OTP input is automatically focused when the screen appears |

If verification succeeds and the user already has a paid deposit, the modal closes immediately and the user is logged in with full bidding access. If the user does not have a paid deposit, the flow continues to the success/deposit step.

### Step 3: Success Screen (Deposit Prompt)

After successful OTP verification, a success screen appears congratulating the user on their registration. This screen presents two options:

- **"Pay Deposit"** (ادفع العربون) — primary orange button that advances to the deposit payment step
- **"Continue Browsing"** (تصفح المزاد) — secondary outlined button that closes the modal without paying

If the user chooses to continue browsing without paying the deposit, the system tracks a `deposit_skipped` analytics event. They can browse freely but will be prompted to pay the deposit whenever they attempt to place a bid.

### Step 4: Deposit Payment

The deposit step renders one of four different screens depending on the user's current deposit status:

| Deposit Status | What They See |
|---------------|--------------|
| **No deposit (draft)** | Payment options: choose between Credit Card or Sadad |
| **Pending Payment (no invoice)** | Pending invoice screen with Sadad generation option |
| **Pending Payment (with invoice)** | Invoice details with Sadad payment instructions |
| **Refund Requested** | Message that refund is being processed, no actions available |

---

## Deposit Payment Methods

A refundable deposit of **2,000 SAR** (configurable) must be paid before placing any bid. This deposit serves as a commitment mechanism — it ensures only serious buyers participate in auctions. Two payment methods are supported:

### Credit Card Payment

Credit card payments are instant and processed through the Syarah Payment Service, which integrates with Moyasar and Checkout.com payment gateways.

When the user selects "Pay by Card," the system creates a payment session with the Payment Service and redirects the user to the payment gateway's hosted page. After completing (or failing) the payment, the user is redirected back to Mazad. The Payment Service also sends a server-side webhook to confirm the transaction, ensuring the deposit status is updated even if the redirect fails.

```mermaid
graph TD
    A["User selects<br/>'Pay by Card'"] --> B["Payment session<br/>created with<br/>Payment Service"]
    B --> C["Redirect to<br/>Moyasar / Checkout.com"]
    C --> D{"Payment result"}
    D -->|"Approved"| E["Redirect back<br/>+ webhook confirms"]
    D -->|"Declined"| F["Redirect back<br/>with error"]
    E --> G["Deposit: Paid ✅<br/>Can now bid"]
    F --> H["Error displayed<br/>+ retry option"]
```

The platform tracks detailed analytics during this flow: `cc_option_clicked` when the user selects credit card, `cc_payment_submit` when the form is submitted (including the payment gateway name and amount), and `cc_payment_response` when the result is received (including success/failure status and failure reason).

### Sadad Bank Transfer

Sadad is an asynchronous payment method that allows users to pay through their Saudi banking app. The flow is:

1. User selects "Pay by Sadad" — tracked as `sadad_option_clicked`
2. System requests an invoice from ERPNext via API
3. ERPNext generates a Sadad invoice and sends the invoice number to the user via SMS
4. User pays the invoice through their banking app (this happens outside Mazad)
5. ERPNext confirms the payment via webhook to Mazad
6. Deposit status updates to "Paid"

Because Sadad payments happen outside the platform, there can be a delay of minutes to hours between the invoice being generated and the payment being confirmed. During this waiting period, the user's deposit status shows as "Pending Payment" and they cannot bid.

### Comparison

| Aspect | Credit Card | Sadad |
|--------|:-----------:|:-----:|
| **Speed** | Instant | Hours (async) |
| **User experience** | Redirect to gateway → instant result | SMS invoice → pay in banking app → wait |
| **Confirmation** | Webhook + redirect | ERP webhook only |
| **Refund method** | Automatic to original card | Manual via ERP |
| **Analytics tracking** | CC-specific events | Sadad-specific events |

---

## Deposit Status Lifecycle

The deposit goes through a well-defined lifecycle with clear status transitions. Each status determines what the user can do on the platform.

| Status | Description | Can Bid? | Available Actions |
|--------|-------------|:--------:|------------------|
| **Draft** | No payment initiated | ❌ | "Pay Deposit" button |
| **Pending Payment** | Invoice generated, awaiting Sadad payment | ❌ | View invoice / wait |
| **Paid** | Deposit confirmed — fully eligible | ✅ | "Request Refund" button |
| **Refund Requested** | User requested their deposit back | ❌ | None — processing |
| **Refunded** | Deposit returned to user | ❌ | "Pay Deposit" again |
| **Cancelled** | Payment was cancelled | ❌ | "Pay Deposit" again |
| **Expired** | Sadad invoice expired without payment | ❌ | "Pay Deposit" again |

```mermaid
stateDiagram-v2
    [*] --> Draft : New registration
    Draft --> PendingPayment : Sadad invoice generated
    Draft --> Paid : CC payment instant
    PendingPayment --> Paid : Sadad payment confirmed
    PendingPayment --> Expired : Invoice expires
    PendingPayment --> Cancelled : User cancels
    Paid --> RefundRequested : User requests refund
    RefundRequested --> Refunded : Refund processed
    Refunded --> Draft : Can re-deposit
    Expired --> Draft : Can retry
    Cancelled --> Draft : Can retry
```

---

## Where Login Is Triggered

The login modal does not only appear when the user clicks the "Login" button in the navigation. It is triggered contextually throughout the platform whenever an anonymous user attempts a protected action:

| Trigger Point | What Happens |
|--------------|-------------|
| **"Start Bidding" hero CTA** | Login modal opens with `referral_location: hero_cta` |
| **Bid button on car detail** | Login modal opens with `referral_location: bid_button` |
| **Favorite (heart) icon** | Login modal opens with `referral_location: favorite` |
| **My Bids nav link** | Redirects to login page with `from` redirect parameter |
| **Favorites nav link** | Redirects to login page with `from` redirect parameter |
| **Profile nav link** | Redirects to login page with `from` redirect parameter |
| **Direct URL access** | Protected routes redirect to `/auth/login?from=...` |

Each trigger point passes a `referral_location` parameter that is included in analytics events, allowing the team to understand where users are most motivated to register.

---

## Token Management

After successful authentication, the system manages two types of tokens stored as HTTP-only cookies:

| Cookie | Purpose | Auto-Refresh |
|--------|---------|:------------:|
| `guestToken` | Browsing access for anonymous users | ✅ |
| `guestTokenExpiry` | Expiration timestamp for guest token | — |
| `userToken` | Full access for authenticated users | ✅ |
| `userTokenExpiry` | Expiration timestamp for user token | — |

Token refresh happens automatically in the Next.js middleware layer, before any page loads. When either token is expired, the middleware calls the `/site-user/refresh` endpoint with the current token and updates the cookies with the new token and expiry. This is completely invisible to the user — they never see a "session expired" message under normal circumstances.

---

## Deep Link Support

The platform supports hash-based deep linking for the deposit flow:
- `mazad.syarah.com/#deposit` — opens the deposit flow directly (triggers login first if the user is not logged in)

---

## Analytics Events in the Auth Flow

The registration and deposit flow generates comprehensive analytics tracking:

| Event | When It Fires | Key Properties |
|-------|--------------|----------------|
| `user_signup` | New user completes phone entry | `referral_location`, `signup_status` |
| `user_login` | Existing user completes phone entry | `referral_location`, `login_status` |
| `otp_sent` | OTP dispatched successfully | — |
| `otp_verified` | OTP verified successfully | — |
| `otp_failed` | OTP verification failed | `failure_reason` |
| `deposit_screen_viewed` | Deposit payment screen shown | `referral_location` |
| `deposit_skipped` | User closes without paying deposit | `referral_location` |
| `sadad_option_clicked` | User selects Sadad payment | `referral_location` |
| `cc_option_clicked` | User selects credit card payment | `referral_location` |
| `generate_invoice_clicked` | User requests Sadad invoice | `referral_location`, `status` |
| `invoice_generated` | Sadad invoice created successfully | `referral_location` |
| `invoice_viewed` | User views Sadad invoice details | `referral_location` |
| `cc_payment_submit` | Credit card form submitted | `referral_location`, `payment_gateway`, `payment_amount` |
| `cc_payment_response` | Payment gateway returns result | `payment_gateway`, `amount`, `status`, `failure_reason` |

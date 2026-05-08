# Cash Purchase Journey

> **What the customer experiences**: The complete flow from clicking "Buy Cash" to receiving payment confirmation — including purchase method selection, customer information collection, phone verification, payment, and order confirmation.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Journey Overview

The cash purchase flow is a multi-step process that guides the customer from interest to paid deposit. Here is the complete flow:

```
Customer clicks "Buy Cash" on Car Detail page
    ▼
Pre-Checkout: Choose purchase method (Cash/Finance/BNPL)
    ▼
Shop-Apply: Enter customer information (name, phone, city, national ID)
    ▼
OTP Verification: Verify phone number via 6-digit code
    ▼
Payment: Select payment method + enter card details or generate bill
    ▼
Success/Failure: Confirmation page → Order tracking begins
```

At each step, the system performs validations, fires analytics events, and syncs data with the backend. The customer can exit at any point, and their progress is maintained via the `CheckoutOrderContext` provider.

---

## Step 1: Pre-Checkout — Purchase Method Selection

**URL**: `/pre-checkout/:postId`

When a customer clicks "Buy Cash" or "Finance It" on the car detail page, they don't go directly to a checkout form. Instead, they arrive at the Pre-Checkout page, which is a choice screen asking: "How would you like to purchase this car?"

### What Happens on Page Load

1. The system calls `fetch__getOrderWithPaymentInfo` with the car's post ID to fetch or create an order record.
2. The car summary (title, price, photo) loads in the sidebar (desktop) or header (mobile).
3. The shipping cost info icon shows a popup explaining that shipping costs will be determined by a sales agent after booking confirmation.
4. Pre-checkout FAQs appear below the form (mobile: below the form, desktop: below FAQs).

### Purchase Methods Available

The customer sees radio-button style cards for each available method:

| Method | Where It Routes | Booking Type |
|--------|----------------|:---:|
| **Cash** | `/checkout/shop-apply?post_id=...` | `"cash"` |
| **Finance** | `/finance-apply-free/:postId` | `"finance"` |
| **Arib Finance** | `/finance-apply-arib` | `"finance"` |
| **Tamara BNPL** | `/finance-apply-tamara?post_id=...` | `"tamara"` |
| **Tabby BNPL** | `/finance-apply-tabby?post_id=...` | `"tabby"` |
| **Amwal BNPL** | `/finance-apply-amwal?post_id=...` | `"amwal"` |

Which methods appear depends on the car's eligibility. For example, BNPL providers have price limits — if the car exceeds a provider's maximum, that option doesn't appear.

### Analytics on Continue

When the customer selects a method and clicks "Continue," the system fires a `checkout` event with the `booking_type` property set to the selected method. This is the critical event that enters the purchase funnel (193K events/month for all types combined). Additionally:
- If Cash is selected: a `cash_checkout_1` GA4 event fires.
- If Finance is selected: a `finance_button_clicked` GA4 event fires.

### Layout Design

The Pre-Checkout page uses a minimal layout: no hamburger menu, no footer, no app download banner, and a simplified header that can't navigate away. On mobile, the header shows the car title with a back arrow. The Continue button is sticky at the bottom of the screen on mobile and becomes shadowed when the page is scrolled.

---

## Step 2: Shop-Apply — Customer Information

**URL**: `/checkout/shop-apply?post_id=...`

This is the form where the customer provides their personal information needed to create the order. The page shows a clear step progress indicator at the top: **"Add Info" → "Verify Code" → "Payment"** — with the current step highlighted.

### Form Fields

The customer information form (`ShopApplyForm` component) collects:

| Field | Validation | Notes |
|-------|-----------|-------|
| **Full Name** | Required, text | Customer's legal name |
| **Phone Number** | Required, Saudi format (05XXXXXXXX) | Must be a valid Saudi mobile number. Used for OTP verification in the next step. |
| **City** | Required, dropdown | Customer's city — used for delivery logistics. Pre-populated with the customer's last known city if available. |
| **National ID / Iqama Number** | Required, normalized | Cleaned/normalized on input (the `normalizeIdNumber` function strips unwanted characters). |

If the customer is already logged in, some fields may be pre-filled from their account data.

### City Auto-Selection

When the page loads, it checks if the customer has a saved city in their profile (`checkoutOrder.city_id`). If so, the city dropdown is automatically pre-populated, saving the customer a step.

### 10-Day Guarantee Badge (Used Cars)

For used car purchases, a prominent "10-Day Guarantee" badge appears in the sidebar (desktop), reminding the customer of Syarah's return policy. This badge only appears when:
- The car is NOT new (`post_is_new != 1`)
- The warranty flag `is_warranty_10_day` is true

### Layout and Navigation

The Shop-Apply page has even more restrictions than Pre-Checkout:
- The Syarah logo is **not clickable** — preventing accidental navigation away during checkout.
- The side/burger menu is hidden.
- The header shows only the car title and a cancel/back button.
- On mobile, the header has a cancel function that returns to the car detail page.
- When the OTP verification step is showing, the cancel button returns to the form (not to the car detail page).

---

## Step 3: OTP Phone Verification

**URL**: Same page (`/checkout/shop-apply`) with OTP overlay

After submitting the customer information form, the system sends a 6-digit OTP code to the provided phone number via SMS. The form is replaced by an OTP verification screen:

### Verification Flow

```
Form submitted → OTP sent to phone
    ▼
Customer enters 6-digit code
    ▼
Code verified by the server
    ├── If customer has existing account: logged in automatically
    └── If new customer: account created automatically
    ▼
OTP visit flagged in localStorage (prevents re-asking on page refresh)
    ▼
Redirect to Payment step: /checkout/create-araboon?post_id=...&order_id=...
```

### OTP Screen Details

- The OTP component (`OtpVerification` from the Auth MiniApp) is used with the `source: "cash_order_verify"` parameter.
- The OTP includes the `order_id` as an extra parameter, linking the verification to the specific order.
- The "Edit Number" button dismisses the OTP screen and returns to the form.
- If the customer is already logged in (`isLoggedIn = true`), the verify step header shows only "Add Info" and "Payment" — the "Verify Code" step is hidden.

### Account Creation

When the OTP is verified successfully, the system checks if the phone number belongs to an existing account:
- **Existing customer** → Logged in with `has_account: true` tracking.
- **New customer** → Account is created immediately with `has_account: false` tracking.

The `referral_location: "cash_order"` parameter is sent with the account event for attribution analysis.

---

## Step 4: Payment — Choose Method & Pay

**URL**: `/checkout/create-araboon?post_id=...&order_id=...`

This is the payment step where the customer selects a payment method and completes the transaction. This page requires authentication — the customer must be logged in (enforced by the OTP step).

### Payment Session Creation

When this page loads, the system immediately creates a **payment session** by calling `api__createPaymentSession`. This API call:

1. Sends the `order_id` and a `paymentProcessingUrl` (the callback URL for Moyasar).
2. Optionally includes a `gateway_type` parameter for A/B testing between payment providers.
3. Returns a `session` object (containing payment gateway credentials and configuration) and `order_details`.

### Payment Gateway A/B Testing

The system uses two A/B flags to test different payment providers:

| Flag | When Active | Result |
|------|------------|--------|
| `AB_PAYMENT_CHECKOUT.COM` | True | Card payments route through **Checkout.com** |
| `AB_PAYMENT_MOYASAR` | True | Card payments route through **Moyasar** |
| Both False | Default | System uses whatever the backend assigns |

The gateway type is determined before the payment session is created, so the backend knows which provider to initialize. This enables split-testing conversion rates and payment success rates between providers.

### Error Handling

The payment page handles three specific error cases:

| Error | What the Customer Sees | What Happened |
|-------|----------------------|---------------|
| **Order Already Paid** | "This order has already been paid" message with order ID | The customer navigated back and tried to pay again. |
| **Car Reserved by Another Customer** | "This car is currently reserved" message | Another customer completed checkout for the same car during this customer's session. |
| **Technical Error** | "A technical error occurred" message | Server error during payment session creation. |

### Loading Behavior

While the payment session is being created, the page shows a shimmer/skeleton placeholder. The shimmer is different based on context:
- **Webview (in-app)**: Compact shimmer (smaller form, no surrounding chrome).
- **Mobile browser**: Full shimmer (includes header layout placeholder).
- **Desktop**: Standard loading spinner.

### BFCache Busting

The payment page includes a `useBFCacheBuster` hook that prevents the browser from caching this page. This is critical because if a customer navigates back after a successful payment, the browser's back-forward cache (BFCache) might show the stale payment page again, potentially allowing a duplicate payment attempt.

### Payment Methods Available

| Method | How It Works |
|--------|-------------|
| **Credit/Debit Card (Moyasar)** | Card form appears embedded in the page. Supports Visa, Mastercard, and Mada (Saudi local debit). After entering card details, a 3D Secure (3DS) verification popup appears for authentication. |
| **Credit/Debit Card (Checkout.com)** | Alternative card processor used in A/B tests. Also supports Google Pay for one-tap mobile payment. |
| **SADDAD** | Generates a bill number. The customer copies the bill number and pays via their banking app, ATM, or online banking. The bill has a configurable expiry timer. The system automatically polls for payment confirmation. |
| **Virtual IBAN** | When `FF_VIRTUAL_IBAN` is enabled, a bank transfer option appears with a dedicated virtual IBAN number for the customer to transfer to. |

---

## Step 5: Payment Processing

### Card Payment (Moyasar Callback)

**URL**: `/process-payment-moyasar-callback?order_id=...&post_id=...`

After the customer completes the 3DS verification, Moyasar redirects to this callback URL. The system processes the payment result:
- **Success** → Redirects to `/payedsuccess`.
- **Failure** → Redirects to `/payedfailed`.

### SADDAD Payment

After generating the SADDAD bill, the system polls the backend periodically to check if the bill has been paid. The customer doesn't need to stay on the page — they pay through their bank and the system detects the payment automatically. Upon detection:
- **Success** → Redirects to `/payedsuccess`.
- **Bill expired** → Shows expiry message with option to regenerate.

---

## Step 6: Payment Result Pages

### Payment Success

**URL**: `/payedsuccess`

The confirmation page that appears after a successful payment. This page:
- Shows the order confirmation details (car, amount paid, order ID).
- Fires conversion analytics events to both Mixpanel (`cash_order_submit`) and GA4 (`purchase`).
- Triggers backend processes: order status update, agent assignment, ERPNext synchronization.
- Provides a link to track the order at `/tracking-checkout-details/:orderId`.
- This page is webview-supported, meaning it renders properly inside the mobile app.

### Payment Failed

**URL**: `/payedfailed`

When payment fails, this page shows:
- The failure reason (when available from the payment provider).
- Option to retry with the same or different payment method.
- Option to return to the car detail page.
- This page is webview-supported.

---

## Agent PayLink Flow

**URL**: `/paylink/:uuid`

A separate payment entry point used by sales agents. When a customer contacts Syarah's support team and wants to pay over the phone or via a shared link:

1. The agent creates a PayLink in the admin system, which generates a UUID-based URL.
2. The link is sent to the customer via WhatsApp, SMS, or email.
3. The customer opens the link and sees a payment form pre-filled with their order details.
4. The customer completes payment as normal.

PayLink data is pre-loaded via SSR (`payLinkFullPageData`), and the page is webview-supported for in-app use. This flow bypasses the normal pre-checkout and shop-apply steps since the agent has already collected the customer's information.

---

## Remaining Payment

**URL**: `/remaining-payment/:id`

After paying the initial deposit, customers may need to pay the remaining balance. The remaining payment page (powered by the `RemainingPaymentComponent` MiniApp) allows customers to:
- View the outstanding balance.
- Choose a payment method.
- Complete the remaining payment.

This page is accessed from the order tracking page when a remaining balance exists.

---

## Promo Code Application

During the checkout flow, customers can apply promotional discount codes. The promo code system:
- Validates codes against the `promoCode` API module.
- Checks eligibility rules (minimum car price, specific makes/models, usage limits).
- Calculates the discount amount and updates the displayed price.
- Shows clear error messages for invalid, expired, or already-used codes.

Promo codes can come from three sources:
1. **Manual entry** — Customer types a code they received.
2. **Referral code** — Automatically captured from the URL on initial visit and stored locally, then applied at checkout.
3. **Exit-intent promo** — The personalized promo code system (`FE_CUTOMIZED_PROMO_CODE` MiniApp) can present codes during browsing, which are saved for checkout.

---

## Value-Added Services (VAS) During Checkout

During the payment step, the customer may be presented with optional add-on services:
- **Extended Warranty (Dhamen)** — Additional coverage beyond the standard warranty.
- **Insurance packages** — Optional insurance add-ons.
- VAS options and pricing are configured in the Ta7akum admin panel under "VAS Configuration."

---

## Analytics Events — Cash Purchase Funnel

| Step | Mixpanel Event | GA4 Event | Volume |
|------|---------------|-----------|--------|
| Select purchase method + Continue | `checkout` `(booking_type: "cash")` | `cash_checkout_1` | 193K/mo (all types) |
| Submit customer info form | `cash_form_submit` | — | 5.4K/mo |
| OTP verified / Account created | `user_login` or `user_signup` | — | — |
| Complete payment | `cash_order_submit` | `purchase` | 1.4K/mo |
| Book car | `book_car` | — | 148K/mo |

### Funnel Drop-off Analysis

The Mixpanel funnel for cash purchases reveals significant drop-off:
- `checkout` → `cash_form_submit`: **97% drop-off** (193K → 5.4K). Most customers explore but don't proceed.
- `cash_form_submit` → `cash_order_submit`: **74% drop-off** (5.4K → 1.4K). Payment-stage attrition.

---

## Admin Connections

| Admin Setting | Checkout Effect |
|--------------|----------------|
| **Price Configuration** | Displayed purchase price, VAT calculation |
| **SADDAD Configuration** | SADDAD bill generation parameters and expiry timing |
| **Service Configurations** | Deposit amount, return days, working hours |
| **Coupon Service Configuration** | Promo code validation rules and discount logic |
| **VAS Configuration** | Add-on service options and pricing |
| **Cities Admin** | Available delivery cities in the city dropdown |
| **Auto-Assign Agents** | Which sales agent is assigned after successful payment |
| **AB_PAYMENT_CHECKOUT.COM** | A/B test: route payments through Checkout.com |
| **AB_PAYMENT_MOYASAR** | A/B test: route payments through Moyasar |
| **FF_VIRTUAL_IBAN** | Toggle Virtual IBAN payment option |
| **FF_ENABLE_PAYMENT_SERVICE_INTEGRATION** | Toggle centralized payment service integration |

---

> **Previous**: [← Car Detail & Evaluation](./03-car-detail-and-evaluation.md)  
> **Next**: [Finance Purchase Journey →](./05-finance-purchase-journey.md)

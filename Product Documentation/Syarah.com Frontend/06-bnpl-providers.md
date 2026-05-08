# BNPL — Tamara, Tabby & Amwal

> **What the customer experiences**: Splitting a car purchase into smaller installments using Buy Now, Pay Later (BNPL) services — without interest, without a bank loan, and with instant approval decisions.  
> **Last Verified**: April 2026 (verified against codebase)

---

## What is BNPL on Syarah?

BNPL (Buy Now, Pay Later) lets customers purchase a car by splitting the payment into installments managed by an external provider. Unlike traditional finance, BNPL providers don't require credit scoring, salary certificates, or bank statements. Instead, each provider uses its own proprietary risk assessment to approve or reject the customer in real-time.

Syarah integrates with three BNPL providers:

| Provider | How the Customer Sees It | Payment Structure |
|----------|------------------------|-------------------|
| **Tamara** | "تمارا" branding with gold/yellow theme | Split into 3–4 equal payments over a few months |
| **Tabby** | "تابي" branding with green theme | Split into installments with specific payment schedule |
| **Amwal** | "أموال" branding | Split into installments with its own payment plan |

All three follow the same general pattern but with provider-specific screens, validation rules, and result handling.

---

## Shared Flow Structure

All three BNPL providers follow essentially the same customer journey:

```
Pre-Checkout: Customer selects BNPL provider
    ▼
Step 1: Syarah collects customer info (name, phone, ID, city)
    ▼
OTP Verification: Verify phone number
    ▼
Provider Redirect: Customer completes approval on provider's checkout page
    ▼
Result: Success, Failure, or Cancel → redirect back to Syarah
```

Each provider has its own set of URLs for each outcome (success, failure, cancel), and the system generates these callback URLs dynamically based on the car's post ID and the customer's language preference.

---

## Tamara

### Entry Point

**URL**: `/finance-apply-tamara?post_id=...`

The customer arrives here after selecting "Tamara" on the Pre-Checkout page. Tamara has the most established integration and includes an A/B-testable flow variant.

### Step 1: Personal Information

The Tamara form (`TamaraInfoComponent`) collects:

| Field | Notes |
|-------|-------|
| **National ID / Iqama** | Required. Normalized and validated. |
| **Full Name** | Required. |
| **Phone Number** | Required. Saudi mobile format. |
| **City** | Required. Dropdown from Syarah's configured city list. |
| **Email** | Required for Tamara (some BNPL providers require it). |

After submitting, the system calls Tamara's backend API to create a checkout session. The API call includes three callback URLs:
- `success_url`: `/finance-apply-tamara/payment-success?post_id=...`
- `failure_url`: `/finance-apply-tamara/payment-failed?post_id=...`
- `cancel_url`: `/finance-apply-tamara/payment-cancel?post_id=...`

An `experiment_variant` parameter is appended to each URL for A/B test tracking.

### Provider Redirect

After Syarah's form, the customer is redirected to Tamara's hosted checkout page. On Tamara's page, the customer:
1. Logs in or creates a Tamara account.
2. Reviews and approves the installment plan.
3. Completes any additional verification required by Tamara.

### Result Pages

**Payment Success** — `/finance-apply-tamara/payment-success`
- Confirmation that the BNPL plan is active.
- The deposit portion is charged immediately.
- Future installment dates are shown.
- Order tracking link is provided.

**Payment Failed** — `/finance-apply-tamara/payment-failed`
- Explains that Tamara declined the transaction.
- The declined message may include Tamara-specific error codes.
- Offers options: retry with Tamara, try a different payment method, or return to the car page.

**Payment Cancelled** — `/finance-apply-tamara/payment-cancel`
- The customer chose to abort on Tamara's page.
- Two options: "Try Again" (returns to `/finance-apply-tamara?post_id=...`) or "Back to Car" (returns to car detail).

### Tamara Widget on Car Detail Page

When the `FF_ENABLE_TAMRA_WIDGET` feature flag is active, a Tamara-branded installment widget appears on the car detail page's price section. This widget shows the estimated installment amount (e.g., "Or pay 4 installments of X SAR with Tamara") directly next to the price, before the customer even starts checkout.

---

## Tabby

### Entry Point

**URL**: `/finance-apply-tabby?post_id=...`

### Form and OTP

Tabby has its own form components (`TabbyInfoComponent`, `TabbyOTPStep`, `TabbyFormContent`) that follow the same Step 1 → OTP → Provider Redirect pattern as Tamara. The key difference is that Tabby has a two-path flow:

1. **InfoComponent path** — The original flow where customer info is collected and sent directly to Tabby's API.
2. **FormContent path** — An alternative flow that may be used based on feature flags or A/B tests.

Both paths generate the same callback URLs:
- `success_url`: `/finance-apply-tabby/payment-success?post_id=...`
- `failure_url`: `/finance-apply-tabby/payment-failed?post_id=...`
- `cancel_url`: `/finance-apply-tabby/payment-cancel?post_id=...`

### Tabby-Specific Rejection Handling

Tabby has more granular rejection reasons than other providers, with dedicated pages for each:

| URL | What Happened |
|-----|--------------|
| `/finance-apply-tabby/payment-cancel-exceeds-limit` | The car price exceeds Tabby's maximum transaction limit for this customer. |
| `/finance-apply-tabby/payment-cancel-low-limit` | The customer's Tabby credit limit is too low for this purchase. |
| `/finance-apply-tabby/payment-failed` | General Tabby rejection (credit check failed or other risk assessment). |

Each rejection page offers tailored guidance:
- **Exceeds Limit**: Suggests looking at lower-priced cars or using a different payment method.
- **Low Limit**: Explains that the customer can build their Tabby limit by using Tabby for smaller purchases first.
- **General Failure**: Standard retry/alternative payment options.

### Result Pages

**Payment Success** — `/finance-apply-tabby/payment-success`
- Confirms Tabby installment plan.
- Shows payment schedule.

**Payment Cancel** — `/finance-apply-tabby/payment-cancel`
- "Try Again" or "Back to Car" options (same as Tamara).

---

## Amwal

### Entry Point

**URL**: `/finance-apply-amwal?post_id=...`

### Form and OTP

Amwal follows the same pattern with its own components (`AmwalInfoComponent`, `AmwalOTPStep`, `AmwalFormContent`). Like Tabby, it has two flow paths.

### Unified Payment Status Page

Unlike Tamara and Tabby which have separate success/failed/cancel pages, Amwal uses a **single unified status page** for all outcomes:

**URL**: `/finance-apply-amwal/payment-status?post_id=...`

All three callback URLs (success, failure, cancel) point to the same `/payment-status` endpoint. The `AmwalPaymentStatusPage` component reads the status from the URL parameters and displays the appropriate result:

- **Success**: Shows confirmation and order details.
- **Failure**: Shows error message with retry option. "Try Again" button navigates back to `/finance-apply-amwal?post_id=...`.
- **Cancel**: Shows cancellation message with retry option.

This unified approach simplifies the routing but requires the status page to handle all three scenarios dynamically.

---

## Provider Availability & Feature Flags

Which BNPL providers appear on the Pre-Checkout page depends on multiple factors:

| Factor | What It Controls |
|--------|-----------------|
| **FF_ENABLE_TAMRA_WIDGET** | Whether Tamara is shown on the car detail page (widget) and available at checkout |
| **Car Price Limits** | Each provider has minimum and maximum price thresholds. Cars outside these ranges don't show that provider. |
| **Car Condition** | Some providers may only support used cars or only new cars. |
| **Backend Eligibility** | The `getOrderWithPaymentInfo` API returns which methods are available for a specific car. |

---

## Common BNPL Elements

### Callback URL Construction

All three providers construct callback URLs the same way, but with language awareness:
- Arabic: `https://syarah.com/finance-apply-{provider}/payment-success?post_id=...`
- English: `https://syarah.com/en/finance-apply-{provider}/payment-success?post_id=...`

This ensures the customer returns to the correct language version of the result page.

### OTP Step

All BNPL flows include an OTP phone verification step before redirecting to the provider. After successful OTP, the `financestep` is reset to 1 with a hard navigation to ensure the form state is fresh.

### Cancel Confirmation

When a customer clicks "Cancel" during the information collection step (before being redirected to the provider), the system shows the same confirmation dialog as the standard finance form: "Are you sure you want to cancel? Your information won't be saved."

---

## Analytics Events

| Action | Mixpanel Event | Properties |
|--------|---------------|------------|
| Select Tamara + Continue | `checkout` | `booking_type: "tamara"` |
| Select Tabby + Continue | `checkout` | `booking_type: "tabby"` |
| Select Amwal + Continue | `checkout` | `booking_type: "amwal"` |
| BNPL payment success | `bnpl_order_submit` | Provider name, car data |
| BNPL payment failed | `bnpl_order_failed` | Provider name, error type |
| BNPL payment cancelled | `bnpl_order_cancelled` | Provider name |

---

## Admin Connections

| Admin Setting | BNPL Effect |
|--------------|-------------|
| **FF_ENABLE_TAMRA_WIDGET** | Tamara widget visibility and checkout availability |
| **BNPL Configuration** | Price limits per provider, enable/disable per car type |
| **City Admin** | Available cities in BNPL application forms |
| **Service Configurations** | Provider-specific API keys and endpoint URLs managed via AppConfig |

---

> **Previous**: [← Finance Purchase Journey](./05-finance-purchase-journey.md)  
> **Next**: [Post-Purchase Experience →](./07-post-purchase-experience.md)

# Purchase & Payment Journeys

> **What this covers**: Every payment path — cash, bank finance, Tamara, Tabby, Amwal — from the "Buy Now" button to order confirmation.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## Overview

The purchase journey in the mobile app supports five distinct payment methods, each with its own flow and integration depth. The journey begins on the car detail page when the customer taps "Buy Now" and ends with an order confirmation or a WebView redirect to a partner's checkout. The entire flow is managed by a single, large `PaymentViewModel` (the largest in the app at ~105KB) that orchestrates form states, validation, and API calls across all payment methods.

---

## Pre-Checkout — Payment Method Selection

When the customer taps "Buy Now" on the car detail page, they are first taken to the **Pre-Checkout screen** (`PreCheckoutScreenContent`). This screen presents the available payment options for the specific car being purchased.

### Authentication Gate

Before reaching the pre-checkout screen, the app checks if the customer is logged in. If not, the login screen appears with a contextual banner (showing "cash_order" or "finance_order" as the referral) explaining why login is needed. After successful login, the customer is returned directly to the pre-checkout screen.

### Working Hours Gate

The pre-checkout screen also checks whether the current time falls within Syarah's business hours. If the customer tries to buy outside working hours, the flow redirects to an **off-hours callback form** (`WorkingHoursFlow`) where the customer leaves their phone number to receive a call when business resumes. Working hours are checked via the backend API.

### Payment Methods Displayed

The pre-checkout screen displays up to five payment methods as selectable cards:

| Method | Display | Integration |
|--------|---------|------------|
| **Cash** | Full price, immediate purchase | Native checkout form |
| **Bank Finance** | Monthly installment, tenure options | Native 3-step form → WebView redirect |
| **Tamara** | Installment split (e.g., 4 payments) | Native form → API submission |
| **Tabby** | Installment plan | API eligibility → WebView checkout |
| **Amwal** | Monthly installments | Full WebView flow |

Each card shows the payment method's logo, the price breakdown specific to that method, and a brief description. Availability depends on the car's eligibility for each payment type, which is determined by the backend response.

**Promo code.** The pre-checkout screen includes a promo code input field. Customers can enter discount codes that adjust the displayed prices. The code is validated against the backend before applying.

**Storyly stories in checkout.** If enabled, Storyly stories of type `"finance"` and `"cash"` appear alongside the payment options, providing educational content about each payment method.

---

## Cash Checkout Flow

When the customer selects "Cash" and proceeds, they enter the `CheckoutScreen` configured for cash flow. This is a **2-tab form**:

### Tab 1 — User Information (`CashFlowUserInformationTab`)

This is the largest single form in the app (~33KB component). It collects:

- **Full name** (first name, last name)
- **Phone number** — Pre-filled from the logged-in account. Editing triggers a warning bottom sheet (`WarningEditNumberBottomSheet`) that explains the implications of changing the number.
- **Email address** — Optional or required depending on Remote Config setting.
- **National ID** — Saudi National ID or resident ID.
- **City** — Selection from available delivery cities.
- **Address** — Delivery address details.
- **Additional notes** — Free text for customer instructions.

All fields have inline validation — red error text appears immediately below a field if the input is invalid.

### Tab 2 — Payment (`CashFlowPaymentTab`)

After completing user information, the customer advances to the payment tab. This tab shows:
- Order summary (car name, price, any applied promo code discounts)
- A note about shipping costs that will be calculated later (`CashFlowLaterShippingPriceNote`)
- The "Submit Order" button

### Post-Submission: WebView Payment

After the cash order is submitted via API, the customer is redirected to a **WebView** for card payment processing. The payment WebView URL is loaded from Firebase Remote Config (`mobile_checkout_payment_url`). This is a key difference from the website, which processes card payments natively through Moyasar/Checkout.com. On mobile, card payment happens in the WebView with the authentication token injected into the session.

---

## Bank Finance Checkout Flow

Selecting "Bank Finance" takes the customer through a **3-step native form** followed by a WebView redirect. The flow is managed by a dedicated `FinancePersonalInfoForm` screen.

### Step 1 — Personal Information (`FinancePersonalInformationFormTab`)

- **Full name, National ID, date of birth**
- **Gender**
- **Marital status**
- **Number of dependents**
- **Education level**
- **City of residence**

The form includes a "Know More About Required Documents" expandable section (`FinanceKnowMoreAboutRequiredDocumentsSection`) that explains what documents the customer will need.

### Step 2 — Job Information (`FinanceJobInforFormTab`)

- **Employment sector** (government, private, self-employed, retired, military)
- **Employer name**
- **Job title**
- **Monthly salary**
- **Years of employment**

The job information form includes validation rules specific to each employment sector — for example, military employees may have different required fields.

### Step 3 — Document Upload (`FinanceFlowUploadDocumentTab`)

- **Salary certificate** — Upload or camera capture
- **National ID photo** — Front and back
- **Additional documents** — As required by the finance provider

Documents can be uploaded from the device's photo library or captured directly using the camera.

### Finance Payment Details

A `FinancePaymentDetailsSection` shows the calculated finance terms:
- Monthly installment amount
- Total repayment amount
- Interest/markup rate
- Tenure (months)
- Down payment amount

### Dynamic Finance System

The finance form system is partially dynamic — the backend can configure which finance providers are available and what fields each requires. This means new finance providers can be added without requiring an app update. The `FinanceAboutSectionContent` and `CashAboutSectionContent` components render provider-specific educational content.

### Post-Submission

After the 3-step form is submitted, the customer is redirected to a **WebView** for the bank's finance processing. The finance URL comes from the backend response.

### Error Handling

If the finance application is rejected (by any bank), the customer sees a `SubmitErrorScreen` — a full-screen error page with:
- A descriptive error message explaining the rejection reason
- A CTA button to return to the payment method selection screen
- Option to try a different payment method

---

## Tamara BNPL Flow

Tamara has the deepest native integration among all BNPL providers. The flow works as follows:

1. **Pre-checkout**: The customer sees the Tamara option with an installment breakdown (e.g., "4 payments of 1,250 SAR").
2. **Selection**: Tapping Tamara opens a native checkout form within the app.
3. **Form submission**: Customer details are submitted via Tamara's API.
4. **Confirmation**: Order is processed and confirmation is shown in-app.

Key Tamara events tracked: `tamara_form_submit`, `tamara_widget_click`.

---

## Tabby BNPL Flow

Tabby uses a hybrid approach:

1. **Pre-checkout eligibility**: When the customer selects Tabby, the app performs an API eligibility check.
2. **If eligible**: The customer is redirected to a Tabby **WebView** checkout page.
3. **If not eligible**: A message explains why (e.g., order amount exceeds limit).
4. **Payment completion**: The WebView handles payment, and the app receives a callback.

---

## Amwal BNPL Flow

Amwal is fully WebView-based on mobile:

1. **Selection**: Customer taps the Amwal option.
2. **Full WebView**: The entire Amwal flow opens in an in-app WebView. The URL is configured in Firebase Remote Config.
3. **Completion**: Payment is processed entirely within the WebView.

---

## Payment Security

All payment-related API calls use:
- **JWT authentication** — Every request includes a JWT token generated from Remote Config credentials.
- **RSA encryption** — Sensitive payment data is encrypted before transmission.
- **WebView token injection** — When redirecting to payment WebViews, the customer's authentication token is injected so they don't need to re-login.

---

## Analytics Events — Payment Journey

| Event | When It Fires |
|-------|--------------|
| `book_car` | Customer initiates booking |
| `checkout` | Checkout screen opened |
| `cash_form_submit` | Cash form submitted |
| `cash_order_submit` | Cash order completed |
| `finance_form_submit` | Finance form submitted |
| `finance_order_submit` | Finance order completed |
| `dynamic_finance_order_submit` | Dynamic finance submitted |
| `tamara_form_submit` | Tamara form submitted |
| `tamara_widget_click` | Tamara widget tapped |
| `order_document_upload` | Document uploaded |
| `price_approval_click` | Price approval action |
| `continue_finance_clicked` | Finance continue button tapped |
| `finance_faq_clicked` | Finance FAQ tapped |
| `finance_info_clicked` | Finance info tapped |

---

> **Previous**: [← Car Detail Page](./05-car-detail-page.md)  
> **Next**: [Sell Your Car →](./07-sell-your-car.md)

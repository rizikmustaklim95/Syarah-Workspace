# Syarah KMP — Purchase & Payment

> The checkout and payment flow in the Syarah mobile app, from "Buy" to order confirmation.

## Flow Overview

```
Car Detail Page → "Buy" CTA
  ↓
Check Working Hours
  ├── Outside hours → Outside Working Hours Screen
  │                    (user can leave contact info for callback)
  └── Within hours  → Payment Method Selection
                        ↓
                    Choose Method:
                      ├── Cash → Checkout (Cash Flow)
                      ├── Finance → Checkout (Finance Flow)
                      └── Tabby BNPL → Tabby Eligibility Check
```

---

## Step 1: Payment Method Selection (Pre-Checkout)

**Screen**: `PaymentFlow.PaymentMethod` → `PreCheckoutScreenContent` (31KB)

This screen presents all available payment options for the selected car. The layout is driven by `PaymentSectionType`:

| Section Type | ID | Description |
|-------------|-----|-------------|
| **Header** | `purchase_method_header` | Title/intro section |
| **Payment Method Title** | `payment_method_title` | Section headings |
| **Payment Method** | Dynamic | Individual payment options (cash, finance, Tamara, etc.) |

### Available Payment Methods

| Method | Description |
|--------|-------------|
| **Cash** | Full cash purchase |
| **Bank Finance** | Traditional bank financing (multiple banks) |
| **Tamara Finance** | Tamara BNPL/installment plans |
| **Dynamic Finance** | Other dynamic finance options (configured server-side) |

Finance price data (`FinancePriceData`) and steps data (`FinanceStepsData`) are passed from the car detail page to pre-populate finance calculations.

---

## Step 2a: Cash Checkout Flow

**Screen**: `PaymentFlow.Checkout` (with `PaymentMethodTypes` = Cash)

The cash checkout has two tabs:

### Tab 1: User Information (`CashFlowUserInformationTab` — 33KB)

| Field | Description |
|-------|-------------|
| **Full Name** | Customer's full name |
| **Phone Number** | Contact number (with edit warning bottom sheet) |
| **National ID** | Saudi National ID / Iqama |
| **City** | Delivery city selection |
| **Terms & Conditions** | Must accept to proceed |

### Tab 2: Payment (`CashFlowPaymentTab`)

| Feature | Description |
|---------|-------------|
| **Order Summary** | Car details, price breakdown |
| **Promo Code** | Apply discount code (`PromoCodeUseCase`) |
| **Shipping Price Note** | Shows if price will be calculated later |
| **Payment submission** | Submits order via `CashFormSubmitUseCase` |

### Phone Number Edit Warning

When a user tries to edit their phone number during checkout, a warning bottom sheet (`WarningEditNumberBottomSheet`) appears to confirm the change, since phone is used for OTP verification and order communication.

---

## Step 2b: Finance Checkout Flow

Finance checkout is significantly more complex, with multiple form steps:

### Finance Flow Steps

```
1. Personal Information Form
   ↓
2. Job Information Form
   ↓
3. Document Upload
   ↓
4. Submission & Review
```

### Step 1: Personal Info (`FinancePersonalInformationFormTab` — 15KB)

| Field | Details |
|-------|---------|
| **Full Name** | Auto-filled if logged in |
| **National ID** | Saudi ID / Iqama |
| **Date of Birth** | Date picker |
| **Phone** | Contact number |
| **Email** | Optional/mandatory based on config (`isEmailMandatory`) |
| **City** | City selector |
| **Salary** | Monthly salary |

State management: `FinancePersonalInfoFormState` (8KB)

### Step 2: Job Info (`FinanceJobInforFormTab` — 11KB)

| Field | Details |
|-------|---------|
| **Employment Status** | Employed, Self-employed, etc. |
| **Employer Name** | Company/organization |
| **Work Sector** | Government, Private, etc. |
| **Job Title** | Position |
| **Employment Duration** | Years/months |

State management: `FinanceJobInfoFormState` (11KB)

### Step 3: Document Upload (`FinanceFlowUploadDocumentTab` — 10KB)

| Document | Description |
|----------|-------------|
| **National ID** | Front/back photo |
| **Salary Certificate** | Employment/salary proof |
| **Required Documents** | Additional docs based on bank requirements |

Uses `UploadDocumentUseCase` for file uploads and `RequiredDocumentUseCase` to determine which documents are needed.

### Finance About Section (`FinanceAboutSectionContent` — 16KB)

Shows detailed information about the financing option:
- Payment details breakdown (`FinancePaymentDetailsSection`)
- Required documents info (`FinanceKnowMoreAboutRequiredDocumentsSection` — 15KB)
- Bank-specific terms and conditions

### Dynamic Finance Forms

The app supports **dynamic finance forms** configured server-side:
- API endpoint, payment URLs, success/failure redirect URLs all parameterized
- `SubmitDynamicFinanceFormUseCase` handles submission
- Different finance types (bank, Tamara, etc.) have different form flows
- `FinancePersonalInfoViewModel` receives: `formSubmitApiEndPoint`, `paymentUrl`, `successPaymentUrl`, `failedPaymentUrl`, `cancelPaymentUrl`, `dynamicFinanceType`

---

## Step 2c: Tabby BNPL

For Tabby Buy Now Pay Later:
1. `TabbyEligibilityCheckUseCase` checks if user/car qualifies
2. If eligible: redirects to Tabby checkout (WebView or external)
3. If not eligible: shows error/alternative options

---

## Outside Working Hours

**Screen**: `WorkingHoursFlow.OutsideWorkingHours`

When a user tries to buy outside Syarah's business hours:

| Feature | Description |
|---------|-------------|
| **Post Info** | Shows car title and total price |
| **Contact Form** | Name, phone, preferred callback time |
| **Submission** | `CreateOrderOutsideWorkingHoursUseCase` creates a callback request |

The `CheckWorkingTimeUseCase` determines current business hours status and drives the flow decision.

---

## Payment ViewModel (104KB)

`PaymentViewModel` is the largest file in the entire codebase, handling:

| Responsibility | Use Case |
|---------------|----------|
| Cash form submission | `CashFormSubmitUseCase` |
| Promo code validation | `PromoCodeUseCase` |
| Payment data preparation | `PaymentPostDataUseCase` |
| Site data fetching | `FetchPaymentRequiredSiteDataUseCase` |
| Finance personal info | `FinancePersonalInfoSubmitUseCase` |
| Finance job info | `FinanceJobInfoSubmitUseCase` |
| Finance conditions | `FetchFinancingConditionsRequiredDocumentsUseCase` |
| Document requirements | `RequiredDocumentUseCase` |
| Document upload | `FinanceUploadDocumentSubmitUseCase`, `UploadDocumentUseCase`, `SendUploadDocumentsToBackendUseCase` |
| Tabby eligibility | `TabbyEligibilityCheckUseCase` |
| Dynamic finance | `SubmitDynamicFinanceFormUseCase` |
| Favorites | `FavoriteUseCase` |
| User session | `UserSessionUseCase` |
| Analytics | `AnalyticsEventDispatcher` |

### Payment Scope

The `PaymentViewModel` lives inside a **Koin scope** (`PaymentScope`), which means:
- All payment-related dependencies are scoped to the checkout lifecycle
- When the user leaves checkout, the scope is destroyed
- This prevents memory leaks and stale state

---

## Security

| Feature | Mechanism |
|---------|-----------|
| **Payment data encryption** | `RSAEncryptUseCase` — RSA encryption for sensitive payment data |
| **Encoding** | `EncodeBase64UseCase` / `DecodeBase64UseCase` — Base64 encoding |
| **User session validation** | Token-based auth checked before checkout |

---

## Error Handling

**Screen**: `DocumentFlow.SubmitError`

| Component | Description |
|-----------|-------------|
| **Title & Description** | Bilingual error message |
| **Main Button** | Primary action (e.g., "Try Again", "Go Home") |
| **Sub Button** | Secondary action (e.g., "Contact Support") |
| **Tabby Error Icon** | Special icon for Tabby-specific errors |
| **Redirection** | Configurable destinations for each button |

---

## Analytics Events (Payment)

Payment analytics are dispatched throughout the flow via `AnalyticsEventDispatcher`:
- Payment method selected
- Form step completed
- Promo code applied/failed
- Order submitted (success/failure)
- Checkout abandoned

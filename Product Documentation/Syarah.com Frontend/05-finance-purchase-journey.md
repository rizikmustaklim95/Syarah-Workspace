# Finance Purchase Journey

> **What the customer experiences**: Applying for vehicle finance through Syarah — from checking eligibility, entering personal and employment data, uploading documents, to receiving an approval decision.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Journey Overview

The finance purchase journey is significantly more complex than the cash flow because it requires collecting detailed personal, financial, and employment information, plus document uploads. The system then evaluates the customer's creditworthiness before a purchase can proceed.

```
                  ┌─────────────────────────────┐
                  │     Pre-Checkout Page        │
                  │   (same as cash purchase)    │
                  │  Customer selects "Finance"  │
                  └──────────┬──────────────────┘
                             ▼
                  ┌─────────────────────────────┐
                  │  Step 1: Personal Info        │
                  │  Name, phone, National ID,   │
                  │  city, birth date + OTP       │
                  └──────────┬──────────────────┘
                             ▼
                  ┌─────────────────────────────┐
                  │  Step 2: Employment Info      │
                  │  Employer, salary, tenure,   │
                  │  bank, commitments            │
                  └──────────┬──────────────────┘
                             ▼
                  ┌─────────────────────────────┐
                  │  Step 3: Document Upload      │
                  │  National ID photo, salary   │
                  │  certificate, bank statement  │
                  └──────────┬──────────────────┘
                             ▼
                  ┌─────────────────────────────┐
                  │  Application Submitted        │
                  │  Agent reviews + contacts     │
                  │  customer with decision       │
                  └─────────────────────────────┘
```

### Arib Redirect

There is an important automatic redirect behavior: when the `FF_ARIB_ENABLED` feature flag is turned on, customers who select "Finance" are automatically redirected to the Arib finance flow (`/finance-apply-arib`) instead of the standard finance form. This means the standard finance form described below is only used when Arib is not enabled. The redirect happens immediately on page load, so the customer never sees the standard form.

---

## Finance Eligibility Check (Car-Independent)

Before even selecting a specific car, customers can check whether they qualify for vehicle finance through Syarah's eligibility assessment.

### Entry Points

Customers can access the eligibility checker from several places:
1. **Dedicated URL**: `/finance-eligibility` — a standalone page.
2. **Search Results A/B Test**: When `AB_SHOW_FINANCE_ELIGIBILITY` is active, promotional cards appear within search results (after position 3, then every 12 positions after position 15) inviting customers to check their eligibility.
3. **Finance Calculator**: The installment calculator links to the eligibility check.

### Eligibility Assessment Flow

**URL**: `/finance-eligibility`

The eligibility page asks the customer a short series of questions (fewer fields than the full finance application). Based on the answers, the system categorizes the customer into one of two outcomes:

#### Qualified

**URL**: `/finance-eligibility/qualified`

If the customer qualifies, they see a congratulations screen with:
- Their estimated monthly payment range.
- Cars within their budget — a filtered search showing vehicles they can afford based on their income and obligations.
- A direct "Apply Now" button for any listed car that routes to `/finance-apply-free/:postId?financestep=1`.

#### Qualified for a Specific Car

**URL**: `/finance-eligibility/qualified/:postId`

If the customer arrived at the eligibility check from a specific car's page and qualified, this variation shows:
- The specific car they were looking at.
- Whether can they finance this particular car at their income level.
- A direct "Apply for Finance" button to proceed with a full application for that car.

#### Disqualified

**URL**: `/finance-eligibility/disqualified`

If the customer doesn't meet the minimum criteria, this page explains:
- Why they didn't qualify (in general terms — never exposing specific credit scoring details).
- Suggestions for improvement (e.g., "Consider a lower-priced vehicle" or "Try again after reducing financial commitments").
- Option to still browse cash-purchase vehicles.

---

## Finance Calculator

### Standard Finance Calculator

**URL**: `/finance-calculator`

A standalone tool allowing customers to calculate estimated monthly payments without starting a finance application. The calculator lets customers adjust:

| Parameter | What It Controls |
|-----------|-----------------|
| **Car Price** | Base vehicle price (auto-filled when coming from a car detail page) |
| **Down Payment** | The upfront amount the customer will pay (adjustable via slider or input) |
| **Finance Period** | Duration in months (12, 24, 36, 48, 60 months typically) |
| **Annual Rate** | Interest/profit rate (may be pre-set based on current Syarah partnerships) |

The calculator shows the resulting monthly installment in real-time as the customer adjusts sliders. It includes a prominent "Apply Now" button that redirects to the full finance application with the calculator parameters passed to pre-fill relevant fields.

When the customer comes from the car detail page's installment calculator MiniApp, their calculator settings are saved in sessionStorage (`installment-calculator-{postId}`) and the `checkout` event fires with `from_finance_calculator: true`.

### Finance Calculator Webview

**URL**: `/finance-calculator-webview`

A specialized version of the finance calculator designed for embedding inside the Syarah mobile app. It has a compact layout without website header/footer, uses a custom mobile header, and is marked as `webViewSupported: true`.

---

## Full Finance Application

**URL**: `/finance-apply-free/:postId?financestep=1|2|3`

This is the main finance application form. It requires that the selected car has finance enabled (`postData.details.have_finance`). If the car doesn't support finance, a loading spinner appears indefinitely (the customer would have no option to proceed, as the form won't render).

The form is a 3-step wizard with clear step titles across the top. Each step is displayed one at a time, and the `financestep` query parameter controls which step is shown.

### Progress Indicator

A horizontal step bar appears at the top of the form showing three steps:
1. "Personal Information" (المعلومات الشخصية)
2. "Employment Information" (معلومات العمل)
3. "Required Documents" (الوثائق المطلوبة)

The current step is highlighted, completed steps show a checkmark, and future steps are dimmed.

### Car Card Sidebar

On the right side (desktop) or below the form (mobile), a `FinanceCarCard` displays the selected car with:
- Car photo, title, year, make, model, trim.
- Price information and estimated monthly installment.
- This card is hidden during the OTP verification screen on mobile and during Step 3 on mobile.

### Step 1: Personal Information

**Component**: `InfoComponent`

| Field | Type | Notes |
|-------|------|-------|
| **National ID / Iqama Number** | Text | Required. Must be a valid Saudi national ID or resident Iqama number. |
| **Full Name (Arabic)** | Text | Required. Legal name in Arabic script. |
| **Full Name (English)** | Text | Required. Legal name in English. |
| **Phone Number** | Phone | Required. Saudi format (05XXXXXXXX). |
| **City** | Dropdown | Required. Delivery city from admin-configured city list. |
| **Date of Birth** | Date picker | Required. Hijri and Gregorian date options. |

After completing Step 1, the customer must verify their phone number via OTP (same verification flow as the cash checkout). Upon successful OTP verification, the system generates a `uuid` for the finance application and navigates to Step 2 with the uuid passed as a query parameter.

### Step 2: Employment Information

**Component**: `WorkInfoComponent`

This step collects the customer's employment and financial details for credit assessment:

| Field | Type | Notes |
|-------|------|-------|
| **Employment Type** | Radio buttons | Government employee, Private sector, Self-employed, Retired, Military |
| **Employer Name** | Text | Required. Who the customer works for. |
| **Monthly Salary** | Number | Required. Gross salary in SAR. |
| **Employment Duration** | Dropdown | How long they've been with their current employer. |
| **Bank Name** | Dropdown | Where they receive their salary. |
| **Existing Obligations** | Number | Monthly total of existing loans/commitments in SAR. |
| **Down Payment Amount** | Number | How much the customer can pay upfront. |
| **Finance Term** | Dropdown | Preferred repayment period in months. |

The employment type selection matters for document requirements — different sectors require different documents in Step 3 (e.g., military personnel may need different certifications).

After completing Step 2, the data is submitted to the backend and the customer moves to Step 3.

### Step 3: Document Upload

**Component**: `UserUploadInfo`

The final step requires the customer to upload supporting documents. The required documents vary based on the employment type selected in Step 2. Typical documents include:

| Document | Usually Required For |
|----------|---------------------|
| **National ID / Iqama (photo)** | All applicants |
| **Salary Certificate** | All employed applicants |
| **Recent Bank Statement (3 months)** | All applicants |
| **Employer Letter** | Private sector employees |
| **Military ID** | Military personnel |
| **Commercial Registration** | Self-employed applicants |
| **Pension Statement** | Retired applicants |

The file upload supports common image formats (JPEG, PNG) and PDF. The `RequiredDocuments` component shows a list of required items with upload slots for each.

On mobile, the custom mobile header is hidden once the customer reaches the upload step (Step 3), giving more screen space for file management.

### Cancel Application

At any step, the customer can click "Cancel." This triggers a confirmation popup asking: "Are you sure you want to cancel your application?" with two options:
- **"Continue Application"** — Dismisses the popup and returns to the form.
- **"Cancel Application"** — Calls `api__deleteFinanceOrder` to delete the in-progress finance application, then navigates back to the car detail page.

### After Submission

Once all three steps are completed and documents uploaded:
- The finance application is created in the backend system.
- A sales agent is assigned to review the application.
- The customer receives an SMS/email confirmation.
- The agent contacts the customer (typically within 24 hours) with a decision or additional questions.

---

## Finance Rejection Page

**URL**: `/finance-rejected`

If a finance application is reviewed and rejected, the customer is directed to this page, which shows:
- A clear message that the application was not approved.
- Alternative options (e.g., try a different car, consider cash purchase, check eligibility again later).
- No specific rejection reason is shared with the customer (this is standard practice for financial products).

---

## Arib Finance Flow

**URL**: `/finance-apply-arib?post_id=...`

When the `FF_ARIB_ENABLED` feature flag is active, all standard finance applications redirect here. Arib is a finance partner integration with its own form flow. The Arib flow:
- Uses Arib's proprietary application form.
- Connects directly to Arib's credit scoring system.
- Has its own approval/rejection flow separate from Syarah's internal finance process.
- Fires a `checkout` event with `booking_type: "finance"` for consistent analytics.

---

## Analytics Events — Finance Funnel

| Action | Mixpanel Event | Volume | Properties |
|--------|---------------|--------|------------|
| Select finance + click Continue | `checkout` (`booking_type: "finance"`) | Part of 193K/mo | car data, from_finance_calculator |
| Check eligibility | `finance_eligibility_check` | — | salary, city, employment |
| Eligibility result (qualified) | `finance_eligibility_result` | — | `result: "qualified"` |
| Eligibility result (disqualified) | `finance_eligibility_result` | — | `result: "disqualified"` |
| Submit personal info | `finance_step1_submit` | 4.3K/mo | car data |
| Submit employment info | `finance_step2_submit` | 3.6K/mo | employment type |
| Upload documents | `finance_step3_submit` | 2.7K/mo | document count |
| Use finance calculator | `finance_calculator_used` | — | price, down payment, term |
| Apply finance filter | `finance_filter_search` | 11K/mo | filter values |

### Funnel Performance

The finance funnel shows natural attrition at each step:
- Step 1 → Step 2: ~16% drop-off (customers abandon after seeing data requirements)
- Step 2 → Step 3: ~25% drop-off (document gathering is the highest friction point)
- Step 3 → Submitted: ~25% drop-off (document upload issues or cold feet)

---

## Admin Connections

| Admin Setting | Finance Effect |
|--------------|---------------|
| **Finance Configuration** | Interest rates, loan terms, down payment minimums, eligible car criteria |
| **Required Documents Config** | Which documents are required per employment type |
| **City Admin** | Available cities in finance application form |
| **FF_ARIB_ENABLED** | Redirect all finance flows to Arib partner integration |
| **AB_SHOW_FINANCE_ELIGIBILITY** | Show eligibility cards in search results |
| **FF_RECOMMENDATION_ENABLED** | Show car recommendations on qualified eligibility page |

---

> **Previous**: [← Cash Purchase Journey](./04-cash-purchase-journey.md)  
> **Next**: [BNPL (Tamara, Tabby & Amwal) →](./06-bnpl-providers.md)

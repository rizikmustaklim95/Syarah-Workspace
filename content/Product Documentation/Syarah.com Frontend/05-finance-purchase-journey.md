# Finance Purchase Journey

> **What the customer experiences**: The complete car financing journey — from interest in financing through bank approval, contract signing, and delivery.
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
>
> **Key clarification**: The finance flow is powered by **Arib** (internally called "freeFinance"), which is the finance aggregator engine. Arib handles bank application routing, document collection, and SEMA identity validation.

---

## The Funnel

```
Car Detail Page
    │  Customer clicks "Finance It"
    ▼
Finance Calculator
    │  Adjust down payment, tenure, see monthly installments
    │  Compare bank offers side-by-side
    ▼
Finance Eligibility
    │  Pre-qualification check:
    │  ├── Personal info (name, ID, DOB)
    │  ├── Employment & income info
    │  └── SIMAH credit bureau check (automated)
    ▼
├── Eligible → Select bank → Upload documents → Submit application
│   ▼
│   Bank Processing (wait)
│   │  Real-time status updates via tracking page
│   ▼
│   ├── Approved → Contract signing → Delivery
│   └── Rejected → Customer-friendly message with alternatives
│
└── Not Eligible → Show alternatives
    ├── Try cash purchase
    ├── Increase down payment
    └── "We'll contact you" option
```

---

## Finance Calculator

**URL**: `/finance-calculator` (also inside the mobile app as webview)

| Input | Options |
|-------|---------|
| Car Price | Pre-filled from car detail or entered manually |
| Down Payment | Slider — minimum % varies by bank (typically 20%+) |
| Tenure | 12, 24, 36, 48, or 60 months |
| Car Condition | New / Used (affects rates and eligibility) |

| Output | Description |
|--------|-------------|
| Monthly Installment | The primary number customers care about |
| Total Cost | Car price + financing charges |
| Annual Rate | APR / financing rate |
| Bank Options | Side-by-side comparison of partner bank offers |
| Eligibility Hints | "Minimum salary: X SAR" per bank |

---

## Finance Eligibility

**URL**: `/finance-eligibility`

### Pre-Qualification Steps
1. **Personal Information** — Name, National ID/Iqama, DOB, marital status
2. **Employment & Income** — Type (Government/Private/Self-employed/Military/Retired), employer, salary, duration
3. **Financial Obligations** — Existing monthly commitments, SIMAH credit bureau consent

### Behind the Scenes
The system checks: age requirements (per bank), minimum salary threshold, employment type eligibility, SIMAH credit score, and debt-to-income ratio. Identity is validated through **SEMA** (Saudi Electronic Identity Verification) within the Arib flow (`ValidateInfoFromSema.tsx`).

- **Eligible** → Show matching bank offers; proceed to full application
- **Not Eligible** → Customer-friendly rejection message with specific reasons and alternatives

---

## Financing Landing Page

**URL**: `/financing`

SEO-driven entry point targeting "car financing Saudi Arabia" keywords. Contains: hero banner, how-it-works steps, partner bank logos, benefits, calculator CTA, eligibility CTA, and FAQ.

---

## Remaining Payment

**URL**: `/finance-remaining-payment`

After finance approval and deposit, customers may need to pay: remaining down payment, administrative fees, or add-on services (warranty, insurance, registration). Same payment methods as regular checkout.

---

## Drop-Off Risks

| Stage | Risk | Mitigation |
|-------|------|-----------|
| Calculator | Monthly payment too high | Adjust down payment/tenure sliders |
| Eligibility form | Too many fields | Progressive disclosure, pre-fill where possible |
| SIMAH rejection | Bad credit history | Customer-friendly messages with alternatives |
| Bank wait | Customer loses patience | Real-time status updates via tracking page |
| Multiple rejections | Frustration | Auto-try next bank, show progress |

---

## Analytics Events

| Stage | Mixpanel Event |
|-------|---------------|
| Click "Finance It" | `checkout` (finance) |
| Open calculator | `finance_calculator_open` |
| Interact with calculator | `finance_calculator_interact` |
| Submit application | `finance_form_submit` |
| Order submitted | `finance_order_submit` |

---

## Admin Connections

| Admin Setting | Finance Effect |
|--------------|---------------|
| Finance Eligibility | Pre-qualification rules and thresholds |
| SIMAH Configuration | Credit bureau check settings, auto-cancellation rules |
| Customer Scoring | Risk scoring factors |
| Finance Settings → Rejection Criteria | Customer-facing rejection messages |
| Marketing → Finance Campaigns | Special rates and promotions |

> **Parent**: [← Cash Purchase](./04-cash-purchase-journey.md)

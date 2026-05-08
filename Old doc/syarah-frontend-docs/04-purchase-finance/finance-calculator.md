# Finance Calculator

> **URL**: `/finance-calculator`  
> **Also available**: Inside the mobile app via webview (`FinanceCalculatorWebview`)  
> **What the customer sees**: An **interactive calculator** to estimate monthly payments and compare bank offers.

---

## Calculator Inputs

| Input | Type | Options |
|-------|------|---------|
| **Car Price** | Pre-filled or manual | From the car detail page or entered manually |
| **Down Payment** | Slider or input | Minimum % varies by bank (typically 20%+) |
| **Tenure** | Selector | 12, 24, 36, 48, 60 months |
| **Car Condition** | Toggle | New / Used (affects rates and eligibility) |

---

## Calculator Outputs

| Output | Description |
|--------|-------------|
| **Monthly Installment** | The primary number customers care about |
| **Total Cost** | Car price + financing charges |
| **Annual Rate** | APR / financing rate |
| **Bank Options** | Which banks offer this financing |
| **Eligibility Hints** | "Minimum salary: X SAR" per bank |

---

## Bank Comparison

The calculator shows offers from multiple partner banks side-by-side:
- Monthly installment per bank
- Rate differences
- Special promotions (from admin **Marketing → Finance Campaigns**)
- "Apply Now" CTA per bank

---

## Webview Support

The finance calculator runs inside the **Syarah mobile app** as a webview — allowing customers to calculate financing from the app without a separate implementation.

---

> **Parent**: [← Finance Purchase](./finance-funnel-overview.md)

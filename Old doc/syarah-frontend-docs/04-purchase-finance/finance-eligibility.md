# Finance Eligibility

> **URL**: `/finance-eligibility`  
> **What the customer sees**: A **pre-qualification form** to check if they're eligible for car financing before formally applying.

---

## Pre-Qualification Steps

### Step 1: Personal Information
- Full name
- National ID / Iqama
- Date of birth
- Marital status

### Step 2: Employment & Income
- Employment type (Government, Private, Self-employed, Military, Retired)
- Employer name
- Monthly salary
- Employment duration

### Step 3: Financial Obligations
- Existing monthly commitments (loans, credit cards)
- SIMAH consent (credit bureau check)

---

## Behind the Scenes

```
Customer submits eligibility form
    │
    ▼
Backend checks:
    ├── Age requirements (per bank rules)
    ├── Minimum salary (per bank threshold)
    ├── Employment type eligibility
    ├── SIMAH credit check (automated)
    │   └── Configured in: Dashboard Admin → SIMAH Configuration
    └── Debt-to-income ratio
    │
    ▼
├── ELIGIBLE → Show matching bank offers
│   Customer can proceed to full application
│
└── NOT ELIGIBLE → Customer-friendly message
    Reasons mapped via: Dashboard Admin → Finance Settings → Rejection Criteria
    Alternatives offered: higher down payment, different car, cash
```

---

## Admin Connections

| Admin Setting | Eligibility Effect |
|--------------|-------------------|
| Dashboard Admins → Finance Eligibility | → Rules for pre-qualification |
| Dashboard Admins → SIMAH Configuration | → Credit bureau check settings |
| Dashboard Admins → Customer Scoring | → Risk scoring factors |
| Dashboard Admins → Finance Settings → Rejection Criteria | → Customer-facing rejection messages |

---

> **Parent**: [← Finance Purchase](./finance-funnel-overview.md)

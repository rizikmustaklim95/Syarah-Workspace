# Finance Purchase Funnel — Overview

> **What the customer experiences**: The complete **car financing journey** — from interest in financing through bank approval and contract.

---

## The Funnel

```
Car Detail Page (/car/:id)
    │  Customer clicks "Finance It"
    │  Event: finance_checkout_1 + ecommerce addToCart
    ▼
Finance Calculator (/finance-calculator)
    │  Adjust down payment, tenure, see monthly installments
    │  Compare bank offers
    ▼
Finance Eligibility (/finance-eligibility)
    │  Pre-qualification check:
    │  ├── Salary / Employment info
    │  ├── Age verification
    │  └── SIMAH credit check (backend)
    ▼
├── Eligible → Proceed to finance application
│   │  Select bank
│   │  Upload documents (if needed)
│   │  Submit application
│   ▼
│   Bank Processing (wait)
│   │  Status updates shown in tracking
│   ▼
│   ├── Approved → Contract signing → Delivery
│   └── Rejected → Customer-friendly rejection message
│       (from Dashboard Admin → Finance Settings → Rejection Criteria)
│
└── Not Eligible → Show alternatives
    ├── Try cash purchase
    ├── Increase down payment
    └── "We'll contact you" option
```

---

## Key Decision Points (Drop-Off Risks)

| Stage | Risk | Mitigation |
|-------|------|-----------|
| Finance calculator | Monthly payment too high | Adjust down payment/tenure sliders |
| Eligibility form | Too many fields | Progressive disclosure, pre-fill where possible |
| SIMAH rejection | Bad credit history | Customer-friendly rejection messages with alternatives |
| Bank processing wait | Customer loses patience | Real-time status updates via tracking page |
| Multiple bank rejections | Frustration | Auto-try next bank, show progress |

---

## Analytics Events

| Stage | Event |
|-------|-------|
| Click "Finance It" | `finance_checkout_1` + ecommerce `addToCart` |
| Submit eligibility | Eligibility form submission |
| Bank application sent | Finance application event |
| Approved/Rejected | Finance outcome event |

---

> **Next**: [Finance Calculator →](./finance-calculator.md)

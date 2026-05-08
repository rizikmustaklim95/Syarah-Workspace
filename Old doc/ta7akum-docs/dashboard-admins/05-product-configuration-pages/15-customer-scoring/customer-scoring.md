# Customer Scoring

> **What it is**: A **weighted scoring system** that evaluates customer quality and risk — used to prioritize leads and personalize the sales approach.

---

## How the Scoring System Works

Each customer receives a **composite score** based on multiple factors, each with a configurable weight. Weights must **always total 100%**.

### Scoring Factors (Examples)

| Factor | Weight (Example) | What It Measures |
|--------|:----------------:|-----------------|
| **Order History** | 20% | Previous purchases, returns, cancellations |
| **Payment Behavior** | 25% | On-time payments, failed attempts, refund claims |
| **Engagement** | 15% | Website/app activity, saved cars, wishlist |
| **Credit Indicator** | 20% | SIMAH-related signals |
| **Referral Value** | 10% | Has the customer referred successful buyers? |
| **Response Rate** | 10% | Do they respond to agent calls/messages? |

---

## Per-Vehicle-Type Scoring

The scoring system supports **separate configurations** for:
- **New car customer scoring** — one set of factors and weights
- **Used car customer scoring** — different factors and weights

This is because new and used car buyers have different behavior patterns and risk profiles.

---

## Score Ranges

Each factor has **configurable ranges** that map raw values to points:

```
Factor: Order History
├── 0 orders → 0 points
├── 1 order → 30 points
├── 2-3 orders → 60 points
└── 4+ orders → 100 points
```

**Final Score** = Sum of (factor points × factor weight) across all factors.

---

## Status Toggle

The entire scoring system can be **activated or deactivated** per vehicle type independently.

---

## Access Control

> Requires **Product Administrator Configurations** role. All weight changes are validated (must sum to 100%) and tracked.

---

> **Parent**: [← Product Configuration](../product-configuration-pages.md)

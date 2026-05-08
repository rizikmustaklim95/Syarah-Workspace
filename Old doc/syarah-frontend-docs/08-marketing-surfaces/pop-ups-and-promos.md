# Pop-ups & Promo Codes

> **What the customer sees**: **Promotional pop-ups and personalized promo code offers** that appear during browsing.

---

## Pop-up Campaigns
- Configured in admin **Site Settings → Pop-up Campaigns**
- Modal overlays triggered by page visit, scroll, or time delay
- One-time or recurring per session

## GlobalPromoManager

The `GlobalPromoManager` component runs on **every page** and handles:
- **Drop-off tracking**: Detects when a customer is about to leave
- **Personalized promo codes**: Shows a custom promotional code to retain the customer
- **Feature flag**: `FE_CUTOMIZED_PROMO_CODE` — can be toggled on/off
- Sits as a global wrapper in `App.tsx`

---

## How Personalized Promos Work

```
Customer browses car X, adds to consideration
    │
    ▼
Customer shows exit intent (mouse toward close tab, back navigation)
    │
    ▼
GlobalPromoManager triggers
    │  Checks if customer qualifies for a personalized offer
    ▼
Pop-up: "Wait! Use code SAVE500 for 500 SAR off this car"
    │
    ├── Customer uses code → Checkout with discount
    └── Customer dismisses → Tracked as "promo rejected"
```

---

## Admin Connections

| Admin Setting | Promo Effect |
|--------------|-------------|
| Site Settings → Pop-up Campaigns | → Campaign content, target audience, timing |
| Dashboard Admins → Coupon Service Configuration | → Code validation and application rules |
| Online Cars Admin → Marketing → Discount Campaigns | → Discount amount and eligibility |

---

> **Parent**: [← Marketing Surfaces](../README.md)

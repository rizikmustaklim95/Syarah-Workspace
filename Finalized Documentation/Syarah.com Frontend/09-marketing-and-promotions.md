# Marketing & Promotions

> **What the customer sees**: Promotional pop-ups, landing pages, affiliate program, and mobile-exclusive offers.

---

## Promotional Pop-ups & Promo Codes

### Pop-up Campaigns
Admin-configured modal overlays triggered by page visit, scroll, or time delay. Each campaign can be one-time or recurring per session.

### Personalized Promo Codes (Exit Intent)
A system monitors customer behavior across all pages:

```
Customer browses car, shows exit intent (closing tab, back navigation)
    ▼
System checks if customer qualifies for personalized offer
    ▼
Pop-up: "Wait! Use code SAVE500 for 500 SAR off this car"
    ├── Uses code → Checkout with discount
    └── Dismisses → Tracked as "promo rejected"
```

This feature is controlled by a **feature flag** and can be toggled on/off.

---

## Campaign Landing Pages

**URL**: `/landingPages/*`

Marketing team creates dynamic pages **without developer involvement**:
- Admin-built via the admin panel
- Content includes: hero banner, filtered car grids, CTAs, custom text
- Custom URL slug (e.g., `/landingPages/ramadan-sale-2024`)

| Type | Examples |
|------|---------|
| **Seasonal** | Ramadan sale, National Day, Back to School |
| **Partnership** | Bank partner co-branded pages |
| **Category** | "SUVs Under 100K SAR" |
| **Event** | Auto show tie-in |
| **Referral** | Influencer-specific landing pages |

---

## Affiliate Marketing Program

**URLs**: `/network` (EN), `/تسويق_بالعمولة` (AR)  
**Powered by**: Trackier (affiliate marketing platform)

| Aspect | Details |
|--------|---------|
| **Who** | Influencers, bloggers, and partners |
| **How** | Get unique affiliate link → share it → earn on sales |
| **Tracking** | Clicks and conversions tracked per affiliate |
| **Registration** | All CTAs link to Trackier registration portal |
| **Payout** | Commission per completed sale |

**Conversion flow**: Affiliate shares code → buyer uses it → order completes → backend sends conversion to Trackier → affiliate credited.

---

## Mobile-Exclusive Offers

**URL**: `/mobile-offers`

Drives app downloads by offering mobile-only deals:
- Cars with special mobile-only pricing
- App-only discount codes
- Accessed via deep-links from push notifications

---

## Analytics Events

| Action | Mixpanel Event |
|--------|---------------|
| Marketing theme click | `marketing_theme_click` |
| Notification popup shown | `notification_popup_shown` |
| Notification response | `notification_popup_response` |
| A/B experiment viewed | `experiment_viewed` |

---

## Admin Connections

| Admin Setting | Marketing Effect |
|--------------|-----------------|
| Pop-up Campaigns | Campaign content, target audience, timing |
| Coupon Service Configuration | Code validation and discount application rules |
| Discount Campaigns | Discount amounts and eligibility |
| Landing Pages | Page creation, car filters, scheduling |
| Theme Campaigns | Seasonal visual themes (banners, colors) |
| WhatsApp Offer | Outbound promotional messages |
| Feature Flags | Toggle personalized promo system |

> **Parent**: [← Account](./08-account-and-authentication.md)

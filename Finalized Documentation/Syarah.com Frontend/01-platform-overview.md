# Syarah.com Frontend — Platform Overview

> **Platform**: syarah.com (Arabic) / syarah.com/en (English)  
> **Purpose**: Saudi Arabia's primary online car marketplace — browse, buy (cash/finance/BNPL), and sell cars  
> **Users**: Car buyers, car sellers, finance applicants, and returning customers

---

## What This Platform Does

Syarah.com is the **customer-facing website** where Saudi car buyers and sellers complete their entire journey:

| Journey | Key Steps |
|---------|-----------|
| **Buy a Car (Cash)** | Browse → Filter → View Details → Checkout → Pay Deposit → Track Order → Delivery |
| **Buy a Car (Finance)** | Browse → Calculate Installments → Check Eligibility → Apply to Banks → Approval → Delivery |
| **Buy Now, Pay Later** | Browse → Select BNPL Provider (Tamara/Amwal/Tabby) → Apply → Approval → Delivery |
| **Sell Your Car** | Enter Car Details → Get Instant Valuation → Schedule Inspection → Accept Offer → Get Paid |

---

## User Types

| User | What They Can Do |
|------|-----------------|
| **Anonymous Visitor** | Browse cars, search/filter, compare, view prices, use finance calculator |
| **Registered Customer** | Everything above + purchase, track orders, upload documents, save favorites, submit reviews |
| **Seller** | Submit car for sale/trade, get valuation, schedule inspection, accept/reject offers |
| **Affiliate** | Register via Trackier portal, earn commissions on referred purchases |

---

## Bilingual Support

| Aspect | Arabic | English |
|--------|--------|---------|
| **URL** | `syarah.com/` (primary) | `syarah.com/en/` |
| **Layout** | Right-to-Left (RTL) | Left-to-Right (LTR) |
| **SEO** | Separate meta titles/descriptions | Separate meta titles/descriptions |
| **Default** | ✅ Yes (Saudi audience) | Secondary |

---

## Feature Flag System

Key website features can be toggled without code deployment:

| Flag | Controls |
|------|----------|
| **Recommendation Engine** | Show/hide personalized car recommendations on homepage |
| **Personalized Promo Codes** | Show/hide exit-intent promotional pop-ups |
| **Finance UX Enhancement** | Always ON — optimized finance flow styling |

Feature flags enable gradual rollouts, quick rollbacks, A/B testing, and regional targeting.

---

## Mobile App Integration (Webview)

Certain website pages run **inside the Syarah mobile app** as embedded web views:
- **Auth flow** (login/signup) — appears native but loads the website
- **Finance calculator** — shared between web and app
- When in webview mode, the navbar and footer are hidden, and navigation uses native deep links

---

## Platform Architecture

The frontend is a server-side rendered (SSR) React application that connects to:

| System | Role |
|--------|------|
| **Ta7akum** | Admin dashboard — controls all content, pricing, feature flags, and configurations |
| **ERPNext** | ERP system — manages sell/trade requests, inspection appointments, returns, and financial records |
| **Unbxd** | Search engine — powers car search, filters, and autocomplete |
| **Payment Gateways** | Moyasar, Checkout.com, SADDAD, Tamara, Amwal — process payments |
| **Mixpanel** | Primary funnel analytics — tracks user behavior across web and mobile |
| **GA4/GTM** | Google Analytics — conversion tracking and audience building (web only) |
| **Sentry** | Error monitoring — catches JavaScript errors |
| **Trackier** | Affiliate marketing — tracks referral conversions |


> **Parent**: [← Finalized Documentation](../)

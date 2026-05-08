# Admin-to-Frontend Configuration Map

> **What it covers**: Every admin-controlled setting, feature flag, A/B test, and MiniApp that affects the Syarah.com customer experience — what it controls, where it appears, and what happens when it changes.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Overview

The Syarah frontend is highly configurable. Many aspects of the customer experience can be changed without code deployments — by toggling feature flags in the Ta7akum admin panel, adjusting A/B test distributions, or updating CMS content. This document is a comprehensive map of every configuration point and its customer-facing impact.

---

## Feature Flags (FF_)

Feature flags are simple on/off toggles managed in the Ta7akum admin panel. They control whether a feature is visible to customers. All feature flags are checked using the `checkFeatureFlag()` function.

| Flag Name | What It Controls | Where It Appears | When OFF |
|-----------|-----------------|-----------------|---------|
| **FF_ARIB_ENABLED** | Routes all "Finance" applications to the Arib partner flow instead of the standard finance form. | Pre-Checkout, Finance Form, Installment Calculator, Finance Eligibility, "How to Finance" info page | Standard finance form is used. |
| **FF_ENABLE_TAMRA_WIDGET** | Shows a Tamara installment widget on car detail pages and search result cards, displaying "Or pay X installments of Y SAR with Tamara." | Car Detail price section, Search card price area (ModernCard component) | Tamara widget is hidden — customer only sees the full price. |
| **FF_VIRTUAL_IBAN** | Adds "Bank Transfer (Virtual IBAN)" as a payment method option during checkout and remaining payment. | CheckoutV2 payment methods, RemainingPayment payment methods | Only card and SADDAD payment methods are available. |
| **FF_RECOMMENDATION_ENABLED** | Enables AI-powered "Recommended for You" car carousels on the homepage and search results. Uses browsing history and preferences. | Homepage (RecommendationSlider), Search results (UnbxRecommendationCards), Recommendation list page | Homepage shows only curated sections. Search results show only search matches. |
| **FF_DISABLE_NEW_CAR_CARD** | Reverts search result cards to the older card design (fallback). | Search results page (mobile only) | New ModernCard design is used for search results. |
| **FF_ENABLE_MULTI_LIST_GALLERY_IOS_SWIPE** | Enables swipe-to-browse through car images directly in search result cards (iOS and Android). | Search result cards (CardHeader, ModernCardHeader) | Card shows only the primary image — customer must tap to see more. |
| **FE_CUTOMIZED_PROMO_CODE** | Enables the personalized promotional code system — exit-intent popups, time-triggered promos, and promo tag visibility in checkout. | App-wide (loaded in App.tsx), Shop-Apply checkout form (promo tag) | No personalized promo codes are presented. Standard promo code input still works. |
| **FF_ENABLE_PAYMENT_SERVICE_INTEGRATION** | Routes payment processing through the centralized Payment Service rather than direct gateway integration. | CheckoutV2, Remaining Payment | Payments go directly to the payment gateway (Moyasar/Checkout.com). |
| **APPOINTMENT_RESCHEDULE_AUTO_SELECT_FIRST_DAY** | Automatically selects the first available day when the appointment scheduling calendar opens. | Delivery scheduling (Schedule page), Price Offer inspection date picker | Calendar opens without any day pre-selected — customer must manually pick a day. |

---

## A/B Test Flags (AB_)

A/B test flags are used for controlled experiments. They split traffic between variants to measure which version performs better. All A/B flags are checked using the `useCheckABFlag()` hook.

| Flag Name | What It Tests | Where It Appears | Variant A (OFF) | Variant B (ON) |
|-----------|--------------|-----------------|----------------|----------------|
| **AB_PAYMENT_CHECKOUT.COM** | Payment provider for card payments. | CheckoutV2, Arib Finance payment | Card payments go through the default provider | Card payments go through **Checkout.com** (supports Google Pay) |
| **AB_PAYMENT_MOYASAR** | Payment provider for card payments. | CheckoutV2, Arib Finance payment | Card payments go through the default provider | Card payments go through **Moyasar** (supports Mada local debit) |
| **AB_SELL_MY_CAR_V3** | Sell Your Car landing page version. | Sell/Trade Landing page hero, CTA section, Car Makes grid | Standard sell/trade landing page | Enhanced v3 landing page with revised hero and updated flow |
| **AB_SHOW_FINANCE_ELIGIBILITY** | Finance eligibility promotion in search results. | Search results page | Standard search results | Finance eligibility check cards injected after position 3 and every 12 positions after position 15 |
| **AB_FINANCE_UX_ENHANCEMENT** | Enhanced document upload experience in Arib finance. | Arib Finance Required Documents form | Standard document upload flow | Enhanced UX with improved guidance and validation |

---

## MiniApps

MiniApps are self-contained feature modules that can be injected into various pages. Each MiniApp encapsulates its own logic, UI, and data — making features portable across the platform.

| MiniApp | What It Does | Where It Appears |
|---------|-------------|-----------------|
| **auth** | Phone-number-based authentication (login/signup/OTP). Provides `AuthContext` globally. | Every page (context provider), Login/Signup pages, Checkout OTP, Sell-your-car OTP |
| **Installment-calculator** | Interactive monthly payment calculator with adjustable sliders for price, down payment, period, and rate. | Car Detail page (embedded), Finance Calculator page, CMS landing pages |
| **RemainingPaymentComponent** | Payment form for outstanding balances after initial deposit. Supports card, SADDAD, and Virtual IBAN. | Remaining Payment page (`/remaining-payment/:id`) |
| **CarCompare** | Side-by-side car specification comparison tool. | Car Compare page (`/car-compare`) |
| **EligibilityComponent** | Finance eligibility quick-check — can appear as card (mobile) or banner (desktop). | Homepage, Finance Calculator landing page, Search results |
| **RecentlyViewedContext** | Tracks and displays recently viewed cars with slider UI. Includes image slider support. | Homepage, Car Detail page sidebar |
| **CurrencyFont** | Handles SAR currency display formatting (Arabic/English numeral switching). | Every price display across the platform |
| **Disclaimer** | Legal disclaimer text component used in checkout and finance flows. | Checkout pages, Finance application pages |
| **NeedHelp** | "Need Help?" floating button or section that connects customer to support. | Car Detail page, Checkout pages |
| **NewArrivalsNotification** | Push notification opt-in for new car arrivals matching customer preferences. | Homepage, Search results |
| **SyarahLabs** | Internal debugging tool — displays all active feature flags and A/B tests. Not visible to customers. | Hidden debug panel (developer access only) |
| **customized_promo_codes** | Exit-intent and behavior-triggered promotional code overlays. | App-wide (controlled by `FE_CUTOMIZED_PROMO_CODE` flag) |
| **Tamweel** | Finance-related components and utilities. | Finance pages |
| **VideoRenderer** | Handles video playback for car listing videos (360° views, exterior videos). | Car Detail page media gallery |

---

## Backend Configuration (Ta7akum Admin Panel)

These are settings managed in the Ta7akum admin panel that directly affect the frontend customer experience:

### Pricing & Payment

| Admin Section | Frontend Impact |
|--------------|----------------|
| **Price Configuration** | Car listing prices, VAT calculation, price display format |
| **SADDAD Configuration** | SADDAD bill generation parameters, expiry timer duration |
| **Coupon Service Configuration** | Promo code validation rules, discount logic, usage limits |
| **VAS Configuration** | Extended warranty and insurance add-on options and pricing during checkout |
| **Payment Gateway Settings** | API keys and configuration for Moyasar, Checkout.com |

### Inventory & Listings

| Admin Section | Frontend Impact |
|--------------|----------------|
| **Post Management** | Which cars appear on the website — active/inactive status, featured flag |
| **Dealer Management** | Dealer profiles, logos, and associated inventory |
| **Campaign Management** | Campaign banners injected into car detail pages |
| **Brands / Models / Trims** | The make/model/trim hierarchy used in search filters and sell-your-car form |

### Operations & Fulfillment

| Admin Section | Frontend Impact |
|--------------|----------------|
| **Service Configurations** | Deposit amounts, return window days, working hours, delivery SLA |
| **Cities Admin** | Available cities in all dropdowns (checkout, sell-your-car, delivery scheduling) |
| **Auto-Assign Agents** | Which sales agent handles orders after payment |
| **Inspection Centers** | Sell-your-car inspection location options and time slot availability |

### Content & Marketing

| Admin Section | Frontend Impact |
|--------------|----------------|
| **Strapi CMS** | All landing page content — hero banners, cards, FAQs, comparison tables |
| **SEO Configuration** | Page meta titles, descriptions, canonical URLs, structured data |
| **Referral Configuration** | Referral reward amounts, conditions, expiry rules |

---

## Configuration Propagation

### How Config Reaches the Frontend

```
Ta7akum Admin Panel → Backend API / AppConfig
    ▼
Frontend loads via:
  1. SSR Data Loading (server-side rendering at page load)
  2. API Calls (client-side, on-demand)
  3. WebsiteConfig endpoint (feature flags / AB tests loaded once on app init)
    ▼
checkFeatureFlag() / useCheckABFlag() read from in-memory config
    ▼
Components conditionally render based on flag values
```

### Important Timing Note

Feature flags and A/B tests are loaded once when the application initializes. If an admin changes a flag in the Ta7akum panel, the change takes effect for **new page loads** — existing browser sessions that are already open will continue using the old flag values until the customer refreshes or starts a new session.

---

## Quick Reference: What to Toggle for Common Scenarios

| Business Scenario | What to Change |
|-------------------|---------------|
| "Switch all finance to Arib" | Turn ON `FF_ARIB_ENABLED` |
| "Show Tamara option on car pages" | Turn ON `FF_ENABLE_TAMRA_WIDGET` |
| "Enable bank transfer payments" | Turn ON `FF_VIRTUAL_IBAN` |
| "Test Checkout.com vs Moyasar" | Configure `AB_PAYMENT_CHECKOUT.COM` and `AB_PAYMENT_MOYASAR` distributions |
| "Show personalized promo codes" | Turn ON `FE_CUTOMIZED_PROMO_CODE` |
| "Enable car recommendations" | Turn ON `FF_RECOMMENDATION_ENABLED` |
| "Promote finance eligibility checker" | Turn ON `AB_SHOW_FINANCE_ELIGIBILITY` |
| "Update landing page content" | Edit in Strapi CMS (no code change needed) |
| "Change deposit amount" | Update in Ta7akum → Service Configurations |
| "Add a new city" | Add in Ta7akum → Cities Admin |

---

> **Previous**: [← Marketing, Promotions & Content Pages](./10-marketing-and-content.md)  
> **Next**: [Platform Integrations →](./12-platform-integrations.md)

# Marketing, Promotions & Content Pages

> **What the customer experiences**: All non-transactional content — landing pages, About Us, Terms & Conditions, referral programs, promotional campaigns, and CMS-powered dynamic content.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Overview

Beyond the buying and selling journeys, the Syarah frontend includes a layer of content and marketing pages designed to educate, promote, and retain customers. These pages fall into several categories:

1. **CMS-Powered Landing Pages** — Dynamic, content-driven pages assembled from modular sections.
2. **Static Information Pages** — About Us, Terms & Conditions, Services.
3. **Referral System** — Share-and-earn referral pages.
4. **Exit-Intent & Engagement Campaigns** — Promotional overlays triggered by customer behavior.

---

## CMS-Powered Landing Pages

**URL**: Dynamic, defined per page in Strapi CMS (e.g., `/financing/calculator`, `/sell-trade`, etc.)

Syarah uses a **headless CMS approach** (Strapi) to power most marketing and content pages. This means the marketing and content teams can create, modify, and publish landing pages without requiring engineering changes.

### How CMS Landing Pages Work

The `LandingPageRoot` component is a generic renderer that:
1. Receives structured content data from the backend (loaded via SSR or client-side API call).
2. Iterates through an array of `contentSections` — each section has a `__component` type.
3. For each section type, the appropriate visual component is rendered.

### Available CMS Section Types

| Component Type | What It Renders | Use Case |
|---------------|----------------|---------|
| **Sell/Trade Hero** | Large hero banner with title, description, image, and CTA button | Top-of-page attention grabber |
| **Cards Slider** | Horizontally scrollable card carousel | Showcase featured cars, offers, or partner deals |
| **Browse Cars By** | Grid of car results from a pre-configured search query | "Cars under 50K" or "SUVs from dealer X" |
| **Financing Calculator** | Interactive installment calculator embedded in the page | Finance-focused landing pages |
| **Bulleted List** | Numbered or icon-based list of features/benefits | "Why Syarah?" sections |
| **Bulleted List Cards** | Same content as bulleted list but in card format | Visual alternative for benefits sections |
| **Banks Group** | Grid of bank/finance partner logos | "Our Finance Partners" sections |
| **Breadcrumb** | Navigation breadcrumb trail | SEO and user orientation |

### Mobile Behavior

On mobile (when the page slug is not `financing/calculator`):
- The standard website header is hidden.
- A custom mobile header with back button and page title is shown.
- A sticky CTA button can appear at the bottom of the screen (configured per page via `mobile_sticky_cta` in the CMS).

### Webview Behavior

Landing pages are webview-supported for in-app use. When accessed inside the app:
- The title bar is hidden via `webview.showTitleBar(false)`.
- The close/back button calls `webview.closeScreen()` to return to the native app screen.
- A dedicated sticky button is shown in webview mode.

### Eligibility Component Integration

Some landing pages (like the finance calculator page) embed the `EligibilityComponent` MiniApp, which invites customers to check their finance eligibility inline on the page. On mobile it appears as a card, on desktop as a banner.

---

## About Us

**URL**: `/about-us`

A corporate information page telling Syarah's story, mission, and values. This page has dedicated SEO metadata generated via `aboutUsHeaderTags`. The content typically includes:
- Company overview and history.
- Mission and vision statements.
- Team highlights.
- Office locations.
- Contact information.

### Services

**URL**: `/about-us/services`

A sub-page detailing Syarah's service offerings — car buying, selling, financing, warranty programs, and delivery services. This helps with SEO for service-related queries.

---

## Terms, Conditions & Legal

Several legal and policy pages exist:

| URL | Purpose |
|-----|---------|
| `/terms` | General platform terms and conditions |
| `/terms-landing` | Landing-style terms page (with visual formatting) |
| `/car-purchase-terms-conditions` | Specific terms for car purchase agreements |
| `/site/sell-trade-terms` | Terms for selling a car through Syarah |

These pages contain the legal text reviewed by Syarah's legal team. The terms are available in both Arabic and English, matching the user's language preference.

During the signup/login flow, the `AuthFormV2` component links to these pages via the `terms-landing` modal screen — customers can read the terms without leaving the authentication form.

---

## Referral Program

### Referral Page

**URL**: `/referral/:id`

After purchasing a car, customers can refer friends to Syarah and earn rewards. The referral page (linked from the order tracking page) displays:

- **Unique Referral Code** — The customer's personal referral identifier.
- **Sharing Options** — Share via WhatsApp, SMS, email, or copy the link.
- **How It Works** — Brief explanation of reward conditions.
- **Link to Order** — Back navigation to `/tracking-checkout-details/:orderId`.

### Referral List

**URL**: `/referral-list/:id/:listType`

A detailed view showing the status of all referrals made by the customer:
- Who signed up using their code.
- Which referrals resulted in purchases.
- Referral reward status (pending, approved, credited).
- This page supports different `listType` views for filtering.

### Referral Code Capture

When a referred visitor lands on Syarah for the first time, the referral code from the URL is captured and stored in localStorage. This code is automatically applied during checkout, creating an attribution chain from referral click to purchase conversion.

---

## Exit-Intent & Personalized Promotions

### Customized Promo Code MiniApp

**MiniApp**: `FE_CUTOMIZED_PROMO_CODE`

When the `FE_CUTOMIZED_PROMO_CODE` MiniApp is enabled, the system can present personalized promotional discount codes to customers during their browsing session. These codes are triggered by:
- **Exit intent** — When the customer moves their mouse toward the browser's close button (desktop).
- **Time on site** — After a configurable period of browsing without action.
- **Page-specific triggers** — Certain pages (like car detail or search results) may show promos.

The presented promo code is saved locally and automatically applied during checkout.

### Campaign Banner Injection

As documented in the Car Detail page (Doc 03), the system supports campaign banners injected into the car detail page via a `CampaignInjection` MiniApp. These banners are controlled by feature flags and can promote seasonal sales, specific financing offers, or partnership deals.

---

## SEO Landing Pages

Syarah generates numerous SEO-optimized pages that serve as entry points from search engines:

### Make/Model/Year SEO Pages

**URL Pattern**: `/:make`, `/:make/:model`, `/:make/:model/:year`

These pages are pre-rendered server-side with:
- Structured data (JSON-LD) for search engine rich results.
- Dynamic meta titles and descriptions (e.g., "Used Toyota Camry 2023 for sale in Saudi Arabia | Syarah").
- Canonical URLs to prevent duplicate content.
- Internal links to related searches.

### City-Based SEO Pages

**URL Pattern**: `/used-cars/:city-name`

Landing pages optimized for city-specific searches (e.g., "Used cars in Riyadh | Syarah"). These pages include:
- City-specific inventory counts.
- Popular makes in that city.
- Localized content and pricing.

### Dealer Pages

**URL Pattern**: `/dealer/:dealerSlug`

When a customer clicks on a dealership from search results, they see a dedicated dealer page showing:
- Dealer name, logo, and description.
- All cars from that dealer (filterable).
- Dealer rating and reviews (if available).
- Dealer location and contact info.

---

## Car Comparison

**URL**: `/car-compare`

A tool that allows customers to compare multiple cars side-by-side. Features include:
- Select two or more cars from search results or favorites.
- Side-by-side specification comparison (engine, price, features, warranty).
- Visual difference highlighting for easy decision-making.

---

## Analytics Events — Content & Marketing

| Action | Mixpanel Event | Properties |
|--------|---------------|------------|
| View landing page | `landing_page_view` | page_slug, source |
| Click landing page CTA | `landing_page_cta_click` | page_slug, cta_text, cta_url |
| View About Us | `about_us_view` | — |
| Share referral | `referral_shared` | order_id, share_method |
| Promo code presented | `promo_code_presented` | code, trigger_type |
| Promo code applied | `promo_code_applied` | code, discount_amount |
| Car comparison started | `car_compare_started` | car_count |
| SEO page view | `seo_page_view` | page_type (make/model/city) |

---

## Admin Connections

| Admin Setting | Content Effect |
|--------------|---------------|
| **Strapi CMS** | Landing page content, sections, images, CTAs, and mobile sticky buttons |
| **Referral Configuration** | Referral reward amounts, conditions, and expiry rules |
| **FE_CUTOMIZED_PROMO_CODE** | Personalized promo code triggering rules |
| **Campaign Configuration** | Campaign banner display rules, date ranges, and targeting |
| **SEO Configuration** | Meta tags, canonical URLs, structured data templates, and sitemap rules |

---

> **Previous**: [← Account, Authentication & User Pages](./09-account-and-authentication.md)  
> **Next**: [Admin-to-Frontend Configuration Map →](./11-admin-configuration-map.md)

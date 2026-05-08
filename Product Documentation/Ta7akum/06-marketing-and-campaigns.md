# Ta7akum — Marketing & Campaigns

> **Audience**: Marketing Teams, Campaign Managers, Operations  
> **Last Verified**: April 2026 (code-verified via HeroAreaV2, PopupCampaign, OnlineCampaigns, DealSearchListing, WhatsappOffer, PromoCodePost, OrderCarOnlineReferralCode, UspSlider models)

---

## Overview

Ta7akum's Marketing module provides tools for managing all customer-facing promotional content on Syarah.com. From homepage banners to popup campaigns, discount codes to WhatsApp offers, every marketing element displayed to customers is configured and controlled through this section.

---

## 1. Hero Area Banners (Homepage Carousel)

The Hero Area is the large banner carousel at the top of the Syarah.com homepage — the most prominent real estate on the entire platform.

### Key Rules
- **Maximum 5 active banners** at any time. The system will not allow activating more.
- Banners are displayed in **rank order** (hero_rank field).
- Each banner requires **4 images** — desktop Arabic, desktop English, mobile Arabic, mobile English.
- Accepted image formats: JPG, JPEG, PNG, BMP, WebP, AVIF.
- Desktop images are optimized for 960px height; mobile images for 480px height.
- All images are uploaded to Amazon S3 automatically.

### Banner Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Name** | Text | ✅ Yes | Internal name for the banner (max 120 characters). Not shown to customers. |
| **Status** | Toggle | No | Active (visible on homepage) or Inactive. Defaults to inactive. |
| **Hero Rank** | Number | No | Display order in the carousel. Lower numbers display first. |
| **Primary Banner Color** | Color Picker | ✅ Yes | The background color for the banner area. |
| **Gradient Enable** | Toggle | No | Enables a color gradient background. When enabled, the secondary color and gradient direction become required. |
| **Secondary Banner Color** | Color Picker | Conditional | The second gradient color. Required when gradient is enabled. |
| **Gradient Direction** | Dropdown | Conditional | Direction of gradient flow (top-to-bottom, left-to-right, etc.). Required when gradient is enabled. |
| **Set Time Frame** | Toggle | No | Enables start/end date scheduling. When enabled, the banner auto-activates and deactivates. |
| **Start Time / End Time** | DateTime | Conditional | Schedule when the banner goes live and when it expires. |

### Call-to-Action (CTA) Buttons

Each banner can have separate CTAs for desktop and mobile:

| Field | What It Does |
|-------|-------------|
| **CTA Desktop Enable** | Shows a clickable button on the desktop version. |
| **CTA Desktop Background** | Background color of the desktop button. |
| **CTA Desktop Text (AR/EN)** | Button label in Arabic and English. |
| **CTA Mobile Enable** | Shows a clickable button on the mobile version. |
| **CTA Mobile Background** | Background color of the mobile button. |
| **CTA Mobile Text (AR/EN)** | Button label in Arabic and English. |

### CTA Click Destinations

When a CTA is enabled, you must choose where clicking the banner takes the customer. There are **4 options**:

| Type | What It Does |
|------|-------------|
| **Search Filters** | Clicking opens a pre-filtered car search page (e.g., all Toyota Camrys under 100K SAR). The filter parameters are configured directly in the form. |
| **Hand-Picked Posts** | Clicking shows a curated set of specific car listings you've selected by ID. |
| **Deal Search ID** | Clicking links to an existing Deal Search Listing (see Section 6). |
| **URL** | Clicking navigates to a custom URL. Must be a syarah.com or syara.at domain. |

When saved, the system clears the fields for the unused CTA types. For example, if you choose "Search Filters," the picked_posts, deal_search_id, and url fields are automatically cleared.

---

## 2. Popup Campaigns

Popup campaigns are overlay messages that appear on the customer's screen during browsing — used for flash sales, limited-time announcements, app download prompts, and similar.

### Popup Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Name** | Text | ✅ Yes | Internal campaign name (max 255 characters). |
| **Title** | Text | ✅ Yes | The headline shown in the popup (max 255 characters). |
| **Description** | Rich Text | ✅ Yes | The body text of the popup. |
| **Language** | Dropdown | ✅ Yes | Which language version the popup targets (Arabic or English). |
| **Status** | Dropdown | ✅ Yes | Active or Inactive. |
| **Button Text** | Text | No | Text on the action button (max 255 characters). |
| **Button Color** | Color | No | Button background color (6-character hex, defaults to 0076FF — Syarah blue). |
| **Enable Sticky** | Toggle | No | When enabled, a sticky banner persists at the top/bottom of the page even after the popup is dismissed. |
| **Sticky Message** | Text | Conditional | The text for the sticky banner. Required when "Enable Sticky" is turned on (max 255 characters). |

### Popup Targeting

Each popup can include optional targeting filters:
- **Make** — Only show to customers browsing a specific car make.
- **Model** — Further narrow to model.
- **Car Condition** — Target New, Used, or both.

### Popup Images

Each popup campaign has two images:
- **Desktop Image** — Larger format for the full popup.
- **Mobile Image** — Optimized for smaller screens.

Both are stored in S3 under `global/global_images/PopupCampaign/`.

---

## 3. Online Campaigns (Fee Waiver Campaigns)

Online campaigns offer **fee-based promotions** — specifically waiving registration fees and/or shipping fees for a defined period. These are the "Free Registration" and "Free Shipping" promotions customers see at checkout.

### Campaign Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Campaign Name** | Text | ✅ Yes | Internal name (max 255 characters). |
| **Free Registration** | Checkbox | At least one | Waives the government registration fee for orders during the campaign period. |
| **Free Shipping** | Checkbox | At least one | Waives the shipping fee for orders during the campaign period. At least one of Free Registration or Free Shipping must be selected. |
| **Car Condition** | Dropdown | No | Limit the campaign to New cars only, Used cars only, or All. A blank value means the campaign applies to all conditions. |
| **Start Date** | Date | ✅ Yes | Campaign start date. Must be today or in the future for new campaigns. |
| **End Date** | Date | ✅ Yes | Campaign end date. Must be on or after the start date. |
| **Status** | Dropdown | ✅ Yes | Active, Inactive, or Deleted. |

### Conflict Detection

The system automatically checks for date conflicts. If the new campaign's dates overlap with an existing active campaign of the same car condition, a validation error is shown with the conflicting campaign's name and dates. This prevents two simultaneous fee waiver campaigns from stacking.

### Auto Status Management

The system manages campaign status automatically:
- If you set a campaign to Active but the start date is in the future or end date has passed, it is automatically switched to Inactive.
- If a campaign is Inactive but the current date falls within its start-end range, it is automatically switched to Active.

---

## 4. Deal Search Listings (Curated Collections)

Deal Search Listings are curated car collections that appear on the homepage and in dedicated deal pages. Think of them as "editorial picks" or "themed collections" — e.g., "Under 50K SAR," "Family SUVs," or "Ramadan Deals."

### Deal Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Name** | Text | ✅ Yes | The deal's internal name. |
| **Category** | Dropdown | ✅ Yes | The inventory source category (online cars, Syarah-owned, etc.). |
| **Status** | Dropdown | ✅ Yes | Active or Inactive. |
| **Deal Box Title (AR/EN)** | Text | ✅ Yes | The bilingual title shown on the deal card on the homepage. |
| **Image Alt Text (AR/EN)** | Text | Conditional | Alt text for accessibility. Required for Syarah-owned category deals. |
| **Set Time Frame** | Toggle | No | Enables scheduling with start/end dates. |
| **Is Displayed** | Toggle | No | Whether this deal appears in the homepage's filter bar. When enabled, a rank and title become required. |
| **Filter Rank** | Dropdown | Conditional | Position in the homepage filter bar (1, 2, or 3). Only 3 displayed slots exist. Required when "Is Displayed" is on. |
| **Title (AR/EN)** | Text | Conditional | Short filter tab titles (max 15 characters). Required when "Is Displayed" is on. |
| **Homepage Section 1** | Toggle | No | Assigns this deal to Homepage Section 1. Only one deal can occupy each section at a time. |
| **Homepage Section 2** | Toggle | No | Assigns this deal to Homepage Section 2. Same exclusivity rule. |
| **Section Title (AR/EN)** | Text | No | Optional bilingual title for the homepage section. |

### Car Selection — Two Methods

Each deal uses one of two methods to determine which cars appear:

1. **Search Filters** — Define filter criteria (make, model, year, price range, condition, city, etc.) and the system dynamically shows all matching active listings. The collection updates automatically as new cars are added or removed.

2. **Hand-Picked Posts** — Manually select specific car listing IDs. The collection is fixed until you edit it. Note: If you use hand-picked posts, all search filters except Category and Car Condition must be cleared.

### Deal Images (8 slots)

| Image | Purpose |
|-------|---------|
| Deal Box — Mobile (AR/EN) | Deal card image for the homepage on mobile. |
| Deal Box — Desktop (AR/EN) | Deal card image for the homepage on desktop. |
| Deal Banner — Mobile (AR/EN) | Large banner at the top of the deal page on mobile. |
| Deal Banner — Desktop (AR/EN) | Large banner at the top of the deal page on desktop. |

All images are bilingual (Arabic and English versions) and stored on S3.

---

## 5. USP Sliders (Value Proposition Banners)

USP (Unique Selling Proposition) Sliders are the small rotating banners that highlight Syarah's key benefits — e.g., "Free Shipping Nationwide," "30-Day Return Policy," "Official Warranty."

### Slider Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Slider Name** | Text | ✅ Yes | Internal name. |
| **Text (Arabic)** | Text | ✅ Yes | The benefit text shown in Arabic (max 40 characters — keep it short and impactful). |
| **Text (English)** | Text | ✅ Yes | English version (max 40 characters). |
| **Status** | Toggle | No | Active or Inactive. |
| **Slider Type** | Dropdown | No | Targets: Used cars only (0), New cars only (1), or All (2). |
| **Slider Rank** | Number | No | Display order. If deactivated, the rank auto-resets to 0. |

### USP Images

Each slider has supporting images organized by language (Arabic and English) and ranked for display order.

---

## 6. Referral Codes (Discount & Reward Codes)

Referral codes are configurable promotional codes that give customers incentives when they place an order. These are managed under the **Referral Code** section and are one of Ta7akum's most complex marketing tools.

### Referral Code Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Code** | Text | ✅ Yes | The actual code string customers enter at checkout (max 255 chars). Validated for uniqueness within the code expiry window. |
| **Alt Code (EN)** | Text | Conditional | English version of the code. Required when "Display on Checkout" is enabled. |
| **Campaign Name** | Text | ✅ Yes | Name of the promotional campaign this code belongs to. |
| **Reward Type** | Dropdown | ✅ Yes | The incentive type (see table below). |
| **Status** | Toggle | No | Active or Inactive. |
| **Allow Internal Use** | Toggle | No | Whether Syarah employees can use this code. |
| **Display on Checkout** | Toggle | No | Whether the code appears as a visible promotion on the checkout page. When enabled, description fields and alt code become required. |
| **Single Use** | Toggle | No | Whether the code can only be used once per customer. |
| **Is Personalized** | Toggle | No | Whether this is a personalized promo code tied to a specific customer. |

### Reward Types

| Type | What Customer Gets |
|------|-------------------|
| **Cash** | A fixed cash discount (amount specified in `cash_amount`). |
| **Cash (Car Condition)** | Different cash amounts for new vs. used cars (`cash_new_amount` / `cash_used_amount`). |
| **Free Shipping** | Shipping fee is waived. |
| **Free Registration** | Government registration fee is waived. |
| **Warranty** | A free warranty package (specific warranty ID selected). |
| **Bundle** | A combination of 2+ reward types above. Minimum 2 options must be selected. |

### Code Targeting — Which Cars Qualify

Each referral code specifies which car listings it applies to, using the same two methods as Deal Search:
1. **Search Filters** — Define criteria (make, model, condition, price range, etc.) and any matching active listing qualifies.
2. **Hand-Picked Posts** — Specific car listing IDs.

### Scheduling & Expiry
- **Duration**: Configurable start/end dates via the time frame toggle.
- **Expiry**: Codes have a system-wide expiry window (configured in Settings). Codes created within that window are checked for uniqueness.

### Checkout Display Fields (when enabled)

| Field | What It Shows |
|-------|-------------|
| **Description Line (AR/EN)** | Short text on the checkout summary (max 20 characters). |
| **Popup Description (AR/EN)** | Longer text in the promotional popup (max 60 characters). |

---

## 7. Personalized Promo Codes

Personalized promo codes are system-generated, one-time-use codes automatically created for individual customers based on their browsing behavior. Unlike referral codes, these are generated programmatically.

### How They Work
1. The system detects a customer browsing a specific car listing who has not yet ordered.
2. A unique code is generated with the prefix "PC" followed by 8 random characters.
3. The code is linked to the specific car listing (`post_id`) and customer (`user_id` or `device_id`).
4. The code has a 48-hour expiry by default.
5. Cooldown period: A customer can only receive a new code after 2 days since their last code.

### Promo Types

| Type | What It Gives |
|------|-------------|
| **Discount** | A fixed cash amount off the car price. Amount is either configured per-code or pulled from the global PersonalizedPromoCodeService configuration. |
| **Free Delivery** | Waives shipping fees (Phase 2 feature). |
| **Warranty** | Adds a 90-day warranty (Phase 2 feature). |

### Code Lifecycle

| State | What It Means |
|-------|-------------|
| **Active** | The code has been generated and is available for the customer to use. |
| **Viewed** | The customer has seen the code (banner displayed). Tracked via `viewed_at`. |
| **Used** | The customer applied the code to an order. Tracked via `used_at`. The code is then marked inactive. |
| **Closed** | The customer dismissed the promo banner. Tracked via `closed_at`. |
| **Expired** | The 48-hour window has passed without use. |

---

## 8. WhatsApp Offers

WhatsApp Offers are promotional messages delivered through WhatsApp to customers during or after the ordering process.

### WhatsApp Offer Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Arabic Title** | Text | ✅ Yes | The offer headline in Arabic. |
| **English Title** | Text | ✅ Yes | The offer headline in English. |
| **Arabic Description** | Text | ✅ Yes | Offer details in Arabic. |
| **English Description** | Text | ✅ Yes | Offer details in English. |
| **Arabic URL** | Text | ✅ Yes | Where the offer links to in Arabic. |
| **English URL** | Text | ✅ Yes | Where the offer links to in English. |
| **Car Condition** | Dropdown | ✅ Yes | New (1), Used (2), or Both (3). |
| **Order Type** | Dropdown | ✅ Yes | Cash (1), Finance (2), or Both (3). |
| **Status** | Dropdown | ✅ Yes | Active or Inactive. |

Each offer has bilingual images (Arabic and English) stored on S3 under `global/global_images/WhatsappOffer/`.

All field changes are logged in MongoDB (`MongoSpecifiedFinanceLog` and `MongoLog`) for audit trails.

---

## 9. URL Shortener

The URL shortener service (via the Shortener Service microservice) allows the marketing team to create branded short links for campaigns:

- Short URLs use the `syara.at` domain.
- Each short URL tracks click analytics (total clicks, unique visitors, referrer sources).
- Short links can redirect to any Syarah.com page — listings, deals, checkout pages, or external landing pages.
- Useful for: social media campaigns, print ads, SMS campaigns, QR codes.

---

## 10. Marketing Content Audit Trail

Every marketing module maintains full audit logging:

| What's Tracked | How |
|---------------|-----|
| **Who created it** | `created_by` field linked to Admin user. |
| **When created** | `created_at` timestamp. |
| **Who last updated** | `updated_by` field. |
| **When updated** | `updated_at` timestamp. |
| **WhatsApp Offer changes** | Logged in MongoDB with before/after values. |

This ensures that any marketing change can be traced back to a specific person, supporting marketing calendar management and accountability.

# Homepage

> **URL**: `syarah.com/` (Arabic) and `syarah.com/en/` (English)  
> **What the customer sees**: The **main landing page** — hero banners, search bar, category shortcuts, deals, recommendations, and trust signals.

---

## Page Sections (Top to Bottom)

### 1. Hero Banner Area
- **Source**: `heros_area_v2` from admin **Site Settings → Content → Hero Area Management**
- **Behavior**: Rotating carousel of hero banners from the admin panel
- **Mobile vs Desktop**: Separate images for each — admin uploads both versions
- **Performance**: First hero image is SSR-preloaded for fast initial render

### 2. Search Bar
- **Engine**: Powered by **Unbxd** (not Elasticsearch directly)
- **Desktop**: Full-width text search bar with autocomplete suggestions
- **Mobile**: Compact search bar with tap-to-expand
- **Analytics**: Fires `referral_location: "main_area"` when used from homepage

### 3. Search Categories
Horizontal scrollable chips for quick category access:
- "New Cars", "Used Cars", "SUVs", "Sedans", etc.
- Tapping a chip navigates to `/autos` with the corresponding filter pre-set

### 4. Search by Make
Grid of car brand logos (Toyota, Hyundai, etc.):
- **Source**: `makes` from API (fed by admin **Site Settings → Makers and Models Admin**)
- Tapping a logo navigates to `/autos/:make`

### 5. Search by Price Range (Mobile Only)
Appears only on mobile — quick filter sliders for:
- Price range
- Monthly installment range

### 6. Recently Viewed
- Shows cars the customer previously viewed (stored locally)
- Horizontal scrollable carousel
- Only appears if browsing history exists

### 7. Installment Section
Cars grouped by monthly installment range:
- "Under 1,000 SAR/mo", "1,000–2,000 SAR/mo", etc.
- **Source**: `installment_ranges` from API — configured via admin pricing settings
- Only shows if data is available

### 8. Personalized Recommendations
- **Feature Flag**: `FF_RECOMMENDATION_ENABLED` — can be toggled off
- AI-driven carousel of recommended cars based on browsing history
- Horizontal scrollable slider

### 9. USP (Unique Selling Propositions) Section
Trust signals displayed as icons + text:
- "150+ Point Inspection" | "10-Day Returns" | "Free Delivery" | "1 Year Warranty"
- **Source**: Admin **Site Settings → Content → USP Content**

### 10. Hot Deals (Position 1)
Curated promotional car carousel:
- **Source**: `hot_deals` with `position: 1` from API (admin **Site Settings → Deal Search Listing Management**)
- Orange-themed section with section title from admin
- CTA links to `/deal/{deal_id}`

### 11. Offer Cars
Promotional vehicles section with special offers

### 12. Hot Deals (Position 2)
Second deals carousel (same as Position 1 but different deal set):
- Purple-themed variant
- **Source**: `hot_deals` with `position: 2`

### 13. How to Buy
Step-by-step buying guide:
- Browse → Reserve → Pay → Delivered
- **Source**: Admin **Site Settings → Content → USPs and How to Buy**

### 14. Customer Reviews / Ratings
Social proof section showing customer testimonials:
- Star ratings and review text
- **Source**: `userFeedback` from API

### 15. FAQ Section
Common questions and answers:
- **Source**: `faqs` from API (admin **Online Cars Admin → FAQs**)
- Expandable accordion format

### 16. Contact / Any Questions
CTA section for customer support:
- Phone, WhatsApp, and contact form links

---

## SEO Implementation

| Element | Value |
|---------|-------|
| **Title (AR)** | سيارات للبيع في السعودية \| موقع سيارة |
| **Title (EN)** | Cars for Sale in Saudi Arabia \| Syarah |
| **Structured Data** | BreadcrumbList + WebSite (with SearchAction for Google sitelinks search) |
| **OG Image** | 10-day return guarantee promotional image |
| **SSR** | Full server-side rendering for SEO |

---

## Admin Connections

| Admin Setting | Homepage Effect |
|--------------|----------------|
| Hero Area Management | → Hero banner carousel |
| USP Content | → USP trust signals section |
| USPs and How to Buy | → How to Buy steps |
| Deal Search Listing | → Hot Deals carousels |
| Makers & Models Admin | → Search by Make grid |
| FAQs | → FAQ accordion |
| Feature Flag: FF_RECOMMENDATION_ENABLED | → Show/hide recommendations |

---

> **Parent**: [← Discovery](../README.md)

# SEO — Content Strategy

> **How Syarah.com uses content for organic search growth**.

---

## SEO Content Pages

### Car Prices Guide (`/car-prices`)
- **Purpose**: Rank for "[brand] [model] price Saudi Arabia" searches
- **Content**: Auto-generated price tables built at deployment time from inventory data
- **Hierarchy**: `/car-prices` → `/car-prices/:make` → `/car-prices/:make/:model`
- **Update frequency**: Refreshed with each deployment

### Search Brief Content
- Short descriptive text shown on search result pages
- Custom per search context (make, model, city combinations)
- Configured in admin → appears automatically on frontend

### Financing Page (`/financing`)
- Targets "car financing Saudi Arabia" keywords
- Educational content about the financing process

### FAQ Pages (`/faq`)
- Targets long-tail questions ("How to buy a car online in Saudi Arabia")
- Structured data: FAQ schema for rich results

### About Us (`/about-us`)
- Brand trust page
- Company information

---

## i18n SEO

- Every page has **Arabic and English versions**
- `alternateLanguages` hreflang tags tell Google about the relationship
- Arabic is primary (`.com/`) — English is secondary (`.com/en/`)
- Separate meta titles and descriptions per language

---

## Content from Admin

| Admin Source | SEO Content Effect |
|-------------|-------------------|
| Search Brief Content | → Contextual text on search pages |
| Meta Data | → Custom title/description per page |
| FAQs | → FAQ page content + FAQ structured data |
| Terms and Conditions | → Legal pages (low SEO value but trust signal) |

---

> **Parent**: [← SEO](../README.md)

# Admin-to-Frontend Configuration Map

> **What this is**: A complete mapping of how Ta7akum admin settings control the customer-facing website, plus SEO implementation details.

---

## Site Settings → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **Hero Area Management** | Homepage | Hero banner carousel content and scheduling |
| **USP Content** | Homepage | Trust signal blocks ("150+ Point Inspection", etc.) |
| **USPs and How to Buy** | Homepage, Car detail | Step-by-step buying guide |
| **Deal Search Listing** | Homepage | Hot deals carousels (positions 1 and 2) |
| **Makers & Models Admin** | Search filters, Homepage | Make/model filter options and "Search by Make" grid |
| **Colors Tool** | Search filters | Color filter swatches and names |
| **Car Shape Admin** | Search filters | Body type filter options |
| **Cities Admin** | Search filters, Checkout | City filter and delivery city options |
| **Search Brief Content** | Search results | Descriptive text above/below search results |
| **Footer Links** | All pages (footer) | Navigation links in footer |
| **Support Numbers** | Header, Footer, Contact | Customer support phone numbers |
| **Pop-up Campaigns** | All pages | Modal pop-ups for promotions |
| **SADDAD Setting** | Checkout | SADDAD payment option display and instructions |
| **Content → Trends Config** | Trends page | Trending algorithm (auto vs. manual) |
| **Content → Terms and Conditions** | Auth consent modal | Legal text in consent popup |
| **Content → Signup/Login Banner** | Auth pages | Banner on login/signup |
| **Meta Data** | All pages | Title tags, meta descriptions, OG tags |
| **Service Configurations** | Everywhere | Master config: deposit amounts, return days, photo counts |
| **Countries Admin** | Car detail, Filters | Car origin country display |

---

## Online Cars Admin → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **All Cars (post statuses)** | Search, Car detail | Only Published cars appear on frontend |
| **Price Configuration** | Car detail, Search, Checkout | Displayed prices, VAT calculation |
| **SADDAD Config** | Checkout | SADDAD bill generation and expiry |
| **Referral Codes** | Referral pages, Checkout | Code types and rewards |
| **Marketing → Landing Pages** | `/landingPages/*` | Dynamic campaign pages |
| **Marketing → Finance Campaigns** | Finance calculator | Special rates and promotions |
| **Marketing → Discount Campaigns** | Car detail, Search | Price drops, strikethrough pricing |
| **Marketing → Theme Campaigns** | Entire site | Seasonal visual themes |
| **FAQs** | Homepage, FAQ page | Customer FAQ content |
| **Pending Inventory** | Search (when approved) | Cars appear after content approval |
| **Video & 360° Review** | Car detail | 360°/video after review approval |
| **Auto-Assign Agents** | Post-purchase | Which agent contacts customer |

---

## Dashboard Admins → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **Customer Scoring** | Finance eligibility | Scoring factors for pre-qualification |
| **SIMAH Configuration** | Finance flow | Credit check and auto-cancellation rules |
| **Finance Eligibility** | Finance eligibility page | Pre-qualification rules and thresholds |
| **SLA Management** | Tracking page | Expected timelines for each order step |
| **VAS Configuration** | Car detail, Checkout | Warranty, insurance, add-on options and pricing |
| **Coupon Service** | Checkout | Promo code validation and discount application |
| **Feature Flags** | Everywhere | Toggle features on/off |

---

## Content Admin → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **Notification Configuration** | Post-checkout, Tracking | Which events trigger SMS/email/push |
| **Car Image Management** | Car detail gallery | Photo categories, ordering |
| **Background Removal** | Car detail photos | Clean background processing |
| **Reasons** | Rejection messages | Why a listing/order was rejected |

---

## SEO Implementation

### URL Architecture

| URL Pattern | SEO Target |
|-------------|-----------|
| `/autos` | "cars for sale Saudi Arabia" |
| `/autos/new-cars` | "new cars Saudi Arabia" |
| `/autos/:make` | "Toyota cars Saudi Arabia" |
| `/autos/:make/:model` | "Toyota Camry Saudi Arabia" |
| `/car-prices/:make/:model` | "Toyota Camry price" |
| `/financing` | "car financing Saudi Arabia" |

### Structured Data (Schema.org)

| Schema | Location | Purpose |
|--------|----------|---------|
| WebSite + SearchAction | Homepage | Google sitelinks search box |
| BreadcrumbList | All pages | Breadcrumb trail in search results |
| Product | Car detail | Price and availability in rich results |
| FAQ | FAQ pages | FAQ schema for rich results |

### Key SEO Features
- **Server-Side Rendering** — every page is fully rendered for crawlers
- **Bilingual SEO** — separate Arabic/English meta tags with hreflang tags
- **Hero preloading** — separate mobile/desktop images prevent layout shift
- **Per-page indexing control** — main pages are indexed, query-parameter pages get noindex

> **Key Takeaway**: Almost every visible element on the website is configurable via Ta7akum admin. The exceptions are core layout structure and hardcoded business logic.

> **Parent**: [← Analytics](./10-analytics-and-conversion-tracking.md)

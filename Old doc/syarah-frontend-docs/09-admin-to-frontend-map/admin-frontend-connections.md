# Admin → Frontend Map

> **What this document is**: A **complete mapping** of how every ta7akum admin configuration affects the customer-facing website.

---

## Site Settings → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **Structured Data** | All pages | Schema.org JSON-LD in `<head>` for SEO rich results |
| **Specs Template** | Car detail page | Which specs are displayed and in what order |
| **Colors Tool** | Search filters | Color filter swatches + names |
| **Client API Management** | N/A (backend) | Controls API access but no direct frontend effect |
| **Makers & Models Admin** | Search filters, Homepage | Make/Model filter options, "Search by Make" grid |
| **HP Instagram Feed** | Homepage (if enabled) | Instagram post grid widget |
| **Search Brief Content** | Search results page | Descriptive text above/below search results |
| **Cities Admin** | Search filters, Checkout | City filter options, delivery city selection |
| **Car Shape Admin** | Search filters | Body type filter (Sedan, SUV, etc.) |
| **Footer Links** | All pages (footer) | Navigation links in footer |
| **Phone Type** | Checkout, Auth | Phone number validation rules |
| **Support Numbers** | Header, Footer, Contact | Customer support phone numbers displayed |
| **Set iOS Version** | iOS app only | Force-update prompt in app |
| **Pop-up Campaigns** | All pages | Modal pop-ups for promotions |
| **SMS Priority Settings** | N/A (backend) | Affects SMS delivery speed, not frontend |
| **Finance Settings → Rejection Criteria** | Finance eligibility | Customer-facing rejection messages |
| **Edit Packages Prices** | Checkout (VAS add-ons) | Pricing for warranty, insurance, etc. |
| **Elastic Search** | N/A (search uses Unbxd) | Backend index — no direct frontend effect |
| **Content → USP Content** | Homepage | USP trust signal blocks |
| **Content → USPs and How to Buy** | Homepage, Car detail | "How to Buy" steps |
| **Content → Hero Area** | Homepage | Hero banner content |
| **Content → Hero Area Management** | Homepage | Hero banner rotation and scheduling |
| **Content → USP Sliders** | Homepage, Various | USP carousel components |
| **Content → Search Listing Banner** | Search results | Promotional banners in search grid |
| **Content → Signup/Login Banner** | Auth pages | Banner on login/signup |
| **Content → Trends Config** | Trends page | Trending algorithm (auto vs manual) |
| **Content → Terms and Conditions** | Auth consent modal | T&C text in consent popup |
| **Customer Care Working Hours** | Contact page | Working hours display |
| **Meta Data** | All pages `<head>` | Title tags, meta descriptions, OG tags |
| **Sell Syarah Scrape Leads** | N/A (backend) | Car sourcing — no frontend |
| **Deal Search Listing** | Homepage | Hot deals carousels (position 1 & 2) |
| **Messaging Config** | N/A (backend) | SMS/WhatsApp infrastructure |
| **Search Feed Management** | N/A (external feeds) | Google Vehicle Ads feed |
| **Wakalat Management** | Tracking page | Wakalat status in order tracking |
| **Set Android Version** | Android app only | Force-update prompt |
| **SADDAD Setting** | Checkout | SADDAD payment option display and instructions |
| **Countries Admin** | Car detail, Filters | Car origin country display |
| **Service Configurations** | Everywhere | Master config: deposit amounts, return days, photo counts |

---

## Online Cars Admin → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **All Cars (post statuses)** | Search, Car detail | Which cars appear (only Published show on frontend) |
| **Settings → Price Configuration** | Car detail, Search, Checkout | Displayed prices, VAT calculation |
| **Settings → SADDAD Config** | Checkout | SADDAD bill generation + expiry |
| **Referral Codes** | Referral pages, Checkout | Referral code types and rewards |
| **Marketing → Landing Pages** | `/landingPages/*` | Dynamic campaign pages |
| **Marketing → Finance Campaigns** | Finance calculator | Special finance rates and promotions |
| **Marketing → Discount Campaigns** | Car detail, Search | Price drops, strikethrough pricing |
| **Marketing → Theme Campaigns** | Entire site | Seasonal visual themes (banners, colors) |
| **Marketing → WhatsApp Offer** | N/A (outbound) | Sent to customers' WhatsApp |
| **FAQs** | Homepage, FAQ page | Customer FAQ content |
| **Pending Inventory** | Search (when approved) | Cars appear in search after content approval |
| **Video & 360° Review** | Car detail | 360°/video content after review approval |
| **Auto-Assign Agents** | N/A (backend) | Affects which agent contacts customer post-purchase |

---

## Dashboard Admins → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **Permissions (RBAC)** | N/A (admin only) | Controls who can change what in admin |
| **Customer Scoring** | Finance eligibility | Scoring factors used in pre-qualification |
| **SIMAH Configuration** | Finance flow | Auto-cancellation rules for bad credit |
| **Finance Eligibility** | Finance eligibility page | Pre-qualification rules and thresholds |
| **SLA Management** | Tracking page | Expected timelines for each order step |
| **VAS Configuration** | Car detail, Checkout | Warranty, insurance, add-on options and pricing |
| **Coupon Service** | Checkout | Promo code validation and discount application |
| **Feature Flags** | Everywhere | Toggle features on/off (recommendations, promos, etc.) |

---

## Content (Admin) → Frontend

| Admin Setting | Frontend Location | Effect |
|--------------|------------------|--------|
| **Notification Configuration** | Post-checkout, Tracking | Which events trigger SMS/email/push to customer |
| **Car Image Management** | Car detail gallery | Photo categories, ordering, sides |
| **Background Removal** | Car detail photos | Clean background processing for listing photos |
| **Reasons** | Rejection messages | Why a listing/order was rejected (shown to customer) |

---

> **Key Takeaway**: The admin panel is the "control room" — almost every visible element on the customer website is configurable via ta7akum. The exceptions are: core React components, layout structure, and hardcoded business logic.

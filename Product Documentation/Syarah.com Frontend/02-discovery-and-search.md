# Discovery & Search

> **What the customer experiences**: The entire journey from landing on Syarah.com to finding the right car — homepage browsing, text search, category filtering, and car listing exploration.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Homepage

**URL**: `/` (Arabic), `/en` (English)

The homepage is the most-visited page on the site and serves as the primary entry point into the car discovery funnel. Every section on the homepage is loaded via server-side rendering, meaning search engines see the full content and customers see it instantly without waiting for additional loading. The page pulls its data from a single API call to Ta7akum (`getHomePageData`) which returns all sections at once.

### Section-by-Section Layout (Top to Bottom)

#### 1. Hero Banner Carousel
A full-width rotating banner at the very top of the page, managed entirely from the Ta7akum admin panel under "Hero Area Management V2." Each banner slide can contain a background image (with separate mobile and desktop versions), a call-to-action button, and a link destination. The carousel rotates automatically but can be swiped manually.

The hero area contains a performance optimization for page speed: the system pre-loads the first hero image for both mobile and desktop at build time, and pre-loads the second and last images for mobile only. This prevents the largest element on the page from causing a visible loading delay.

Each hero banner can link to either a filtered search (`cta_filter`) or a specific URL path (`cta_url_path`). When a customer clicks a banner, a `browse_cars` analytics event is fired with `referral_location: "hero_area"`.

#### 2. Search Bar & Categories
Directly below the hero banner, a white card appears overlapping the bottom of the hero area. This contains:

- **Search Bar** — A text input field powered by the Unbxd autosuggest system. As the customer types, the system sends the query to Unbxd's autosuggest endpoint and returns matching car suggestions (grouped by make, model, and year). On desktop, the full search bar appears with advanced search options. On mobile, a simplified search input opens a full-screen search experience.

- **Search Categories** — A row of clickable category buttons (e.g., "New Cars", "Used Cars", "SUVs", etc.) that take the customer directly to a pre-filtered search page. Each category click fires a `browse_cars` event with `referral_location: "category"`.

- **Search by Make** — A grid of car manufacturer logos (Toyota, Hyundai, Nissan, etc.) that link directly to make-specific search results at `/autos/:make`. The make grid data comes from the `makes` array in the homepage API response. Clicking a make fires a `browse_cars` event with the make name.

#### 3. Search by Price Range (Mobile Only)
On mobile screens, an additional section appears below the search area showing price range buttons (e.g., "Under 50K", "50K–100K", "100K–200K"). Tapping a range takes the customer to a filtered search with the corresponding price bounds pre-set. This section does not appear on desktop.

#### 4. Recently Viewed Cars
If the customer has previously viewed any car listings, a horizontal carousel of those recently viewed cars appears. This data is stored locally in the browser (not on the server), so it's only available when the customer returns on the same device and browser. The recently viewed history uses the `RecentlyViewedContext` MiniApp.

#### 5. Installment Range Section
A section showing cars organized by monthly installment amounts (e.g., "As low as 700 SAR/month", "1,000–2,000 SAR/month"). Each range shows a small carousel of matching cars. This section only appears when the API returns `installment_ranges` data with at least one car.

#### 6. Personalized Recommendations
When the `FF_RECOMMENDATION_ENABLED` feature flag is turned on, a "Recommended for You" carousel appears showing personalized car suggestions based on the customer's browsing history and behavior patterns. This section is controlled entirely by the feature flag and can be toggled on/off without a code deployment.

#### 7. Trust Signals (USPs)
A row of trust badges highlighting Syarah's key value propositions. The content for these badges comes from the Ta7akum admin panel under "USP Content." Typical badges include inspection point counts (e.g., "150+ Point Inspection"), return guarantees ("10-Day Return"), and warranty coverage.

#### 8. Hot Deals Carousel — Position 1
The first of two promotional car carousels. These are admin-curated selections of cars with special pricing or promotions. The section includes a title (set in the admin), a carousel of car cards, and a "See All" button that links to the deal's dedicated page at `/deal/:dealId`. The visual style for Position 1 is orange-themed. This section only appears when the Admin has configured a deal for Position 1 and that deal has at least one car.

#### 9. How to Buy Guide
A step-by-step visual guide explaining the car buying process on Syarah. Content is managed from Ta7akum under "USPs and How to Buy." Typically shows steps like "Browse Cars → Choose Your Car → Pay Online → Get It Delivered."

#### 10. All Cars Section
A carousel titled "Cars for Sale in Saudi Arabia" showing a mix of all available car listings. This acts as a general-purpose browsing section for customers who haven't decided what type of car they want.

#### 11. Hot Deals Carousel — Position 2
The second promotional carousel, identical in structure to Position 1 but with a blue theme. This allows the marketing team to promote two different deal campaigns simultaneously on the homepage.

#### 12. Featured Categories (Deals)
A section titled "Featured Categories" showing clickable category cards that link to curated car collections, such as "Economy Cars," "Family Cars," or "Luxury Vehicles." Each category is an admin-configured deal with its own filtered search results.

#### 13. Customer Ratings & Reviews
A carousel of real customer testimonials and ratings. This data comes from the `userFeedback` array in the homepage API response. This section is lazy-loaded (only fetched when the customer scrolls near it) and is not rendered during server-side rendering, meaning it won't appear in search engine snapshots.

#### 14. FAQ Section
Frequently asked questions relevant to the homepage, pulled from the Ta7akum admin. The FAQ section uses accordion-style expandable items. This is the same FAQ component used on the dedicated FAQ page but filtered to homepage-relevant questions.

#### 15. "Any Questions?" Block (Desktop Only)
A contact/support block on desktop that provides quick links to reach customer support. Not shown on mobile screens.

---

## Search & Filters

The search system is powered by Unbxd, a product search platform that handles full-text search, faceted filtering, autocomplete suggestions, and relevance ranking. The frontend never queries the car database directly — all search queries go through the backend's `/search/index` endpoint, which forwards them to Unbxd and enriches the results with Syarah-specific data.

### How Search Works

When a customer performs a search — either by typing text, applying filters, clicking a category, or navigating to a filtered URL — the system constructs a search request with the following parameters:

| Parameter | What It Does |
|-----------|-------------|
| `filters` | All active filter criteria (make, model, year, price range, condition, etc.) |
| `sort` | Current sort option (relevance, price low-high, price high-low, newest) |
| `page` | Current pagination page (starts at 1) |
| `size` | Number of results per page (default: 15 cars per page) |
| `link` | The URL path — tells the backend whether this is an `/autos` structured path or a `/filters` query parameter path |
| `text` | Free-text search query (if the customer typed something) |
| `includes` | Additional data to include in the response (USPs, meta tags, SEO data, quality section) |

The system includes request deduplication: if the same search is fired multiple times (e.g., from rapid filter clicks), only the first request goes to the server. Additional requests wait for and share the response of the first request. This prevents redundant API calls and improves performance.

### Search Results Page

**URLs**: `/filters`, `/filters/*`, `/autos/*`, `/years/*`, `/deal/:dealId`

The search results page has two main sections side by side:

**Left Panel (Desktop) / Bottom Sheet (Mobile): Filters**

The filter panel shows all available facets returned by Unbxd. Filters are dynamic — the available options change based on the current search context. For example, if a customer selects "Toyota" as the make, the model filter updates to show only Toyota models.

Available filter types:
- **Make** (make_id) — Car manufacturer. Multi-select with logo icons.
- **Model** (model_id) — Car model. Grouped by make — selecting a make shows only that make's models.
- **Trim** (trim_id) — Specific trim level. Grouped by model — selecting a model shows only that model's trims.
- **Year** — Manufacturing year. Range slider or specific year selection.
- **Price** — Price range. Minimum and maximum SAR inputs.
- **Condition** — New vs. Used toggle (`is_new` filter: 1 = new, 0 = used).
- **Mileage (Odometer)** — Odometer range. From/to kilometer inputs, with comma separator formatting automatically stripped.
- **Body Type** — Category selection (Sedan, SUV, Truck, etc.). Configured from "Car Shape Admin" in Ta7akum.
- **Color** — Color swatches with names. Configured from "Colors Tool" in Ta7akum.
- **City** — Car location, configured from "Cities Admin."
- **Origin Country** — Where the car was originally imported from.
- **Options List** — Car features/options, grouped by category (Safety, Comfort, Entertainment, etc.).

Each filter interaction fires a `filter_search` Mixpanel event (5.94M events/month); text searches fire a separate `search` event (2.66M events/month).

**Right Panel: Car Listings**

The main results area shows car listing cards in a grid (3 columns on desktop, 1–2 on mobile). Each card shows:
- Main car photo
- Make, model, year, trim
- Price (with strikethrough if discounted)
- Monthly installment estimate
- Location badge
- Condition badge (New/Used)
- Favorite (heart) button

The card design can be toggled between the "new" and "original" versions using the `FF_DISABLE_NEW_CAR_CARD` feature flag.

**A/B Test: Finance Eligibility Cards**

When the `AB_SHOW_FINANCE_ELIGIBILITY` flag is active, the search results inject promotional "Finance Eligibility" cards between regular car listings. These cards appear after position 3 and then every 12 positions after position 15. They encourage customers to check their finance eligibility before selecting a specific car. This is a conversion optimization test — the hypothesis is that showing eligibility early reduces drop-off in the later finance application flow.

### URL Architecture & SEO

The search system supports two URL formats, each designed for a different purpose:

**Structured SEO URLs** (Indexed by Google):
| Pattern | Example | Target Keyword |
|---------|---------|---------------|
| `/autos` | Cars for sale | "سيارات للبيع" |
| `/autos/new-cars` | New cars | "سيارات جديدة" |
| `/autos/used-cars` | Used cars | "سيارات مستعملة" |
| `/autos/:make` | `/autos/toyota` | "سيارات تويوتا" |
| `/autos/:make/:model` | `/autos/toyota/camry` | "تويوتا كامري" |
| `/autos/:make/:model/:year` | `/autos/toyota/camry/2024` | "تويوتا كامري 2024" |
| `/years` | All years | Combined year-based |
| `/years/:year` | `/years/2024` | "سيارات 2024" |
| `/years/:year/:make` | `/years/2024/toyota` | "تويوتا 2024" |

**Query-Based Filter URLs** (Not indexed):
| Pattern | Example |
|---------|---------|
| `/filters?text=...` | Free-text search |
| `/filters?make_id=...&model_id=...` | Multi-filter combinations |
| `/deal/:dealId` | Specific deal collections |

The structured URLs have full SSR support with server-side data loading, SEO metadata generation, and structured data (BreadcrumbList schema). Each structured page generates its own title, description, and Open Graph tags based on the make/model/year combination. Query-based pages receive `noindex` directives to prevent thin content from appearing in search results.

### Search Data Persistence

The search system preserves the customer's browsing context as they navigate:
- **Filter Preservation** — When a customer clicks on a car and then navigates back, their filter selections and scroll position are maintained. The system uses a data storage mechanism that survives page navigation.
- **URL Synchronization** — Active filters are encoded in the URL, so sharing a filter URL gives the recipient the same search experience.
- **Sort Persistence** — The selected sort order is preserved across pagination.

---

## Autosuggest (Search-As-You-Type)

When a customer begins typing in the search bar, the system calls the Unbxd autosuggest endpoint. The autosuggest URL is configured per environment and per language, with the endpoint pattern including both a language parameter and the API URL.

The suggestions are returned as product matches — essentially mini car listings that match the typed text. These appear as a dropdown below the search bar showing car names, prices, and photos. The search bar behavior differs between mobile and desktop: on desktop, suggestions appear as an inline dropdown; on mobile, tapping the search bar opens a full-screen search overlay with larger suggestion cards.

---

## Car Comparison

**URLs**: `/compare` (legacy), `/site/car-compare` (new)

The car comparison feature allows customers to select multiple cars and view their specifications side-by-side.

The comparison system runs as a MiniApp (`CarCompare`) and works as follows:
1. While browsing search results or car detail pages, customers can add cars to a comparison list by clicking a "Compare" button.
2. A comparison bar appears at the bottom of the screen showing selected cars. This bar occupies the same position as the mobile navigation bar — when it's visible, the navigation bar is hidden.
3. When the customer clicks "Compare Now," they're taken to the comparison page showing a side-by-side specifications table.
4. The new comparison page (`/site/car-compare`) requires authentication — the customer must be logged in to see their comparison.

---

## Saved Searches

**URL**: `/site/saved-search` (requires login)

Registered customers can save a set of search filters (make, model, price range, etc.) for re-use. The saved search feature stores the filter criteria on the server (via the `saved-search` API module) and allows customers to:
- Quickly re-apply saved filter combinations
- Optionally receive notifications when new cars matching their saved criteria are listed

Analytics tracking: saving a search fires `save_search_click` (585 events/month), and viewing the saved search list fires `save_search_list_view` (994 events/month).

---

## Recently Viewed Cars

**URL**: `/site/recently-viewed`

The "Recently Viewed" feature maintains a local history of cars the customer has previously viewed. This data is stored in the browser's localStorage (not on Syarah's servers), which means:
- The history is per-device and per-browser — it doesn't sync across devices.
- Clearing browser data clears the history.
- The history appears as a carousel on the homepage and as a dedicated full-page list at `/site/recently-viewed`.

---

## Trends

**URLs**: `/trend`, `/trend/:permalink`

The Trends feature shows trending searches, popular car models, and market insights. The feature has two tiers:

- **Trends Index** (`/trend`) — A listing page showing all available trend articles/analyses. Fully SSR with SEO metadata.
- **Single Trend** (`/trend/:permalink`) — An individual trend page with detailed content, charts, and car listings relevant to the trend. Each trend has its own SEO metadata and permalink URL.

The trends algorithm can be configured as either "automatic" (system-determined based on search volume and engagement) or "manual" (admin-curated) via the Ta7akum "Trends Config" setting.

---

## New Arrivals

**URL**: `/site/new-arrivals`

A page showing the most recently listed cars on the platform. The `NewArrivalsNotification` MiniApp can prompt customers to enable push notifications for new arrivals matching their interests.

---

## Car Prices Guide (SEO Pages)

**URLs**: `/car-prices`, `/car-prices/:make`, `/car-prices/:make/:model`

SEO-optimized pages targeting "car price" search queries (e.g., "Toyota Camry price Saudi Arabia"). These pages show price ranges, historical pricing trends, and links to available listings. Controlled by the `FF_CARS_PRICES_ENABLED` feature flag. When the flag is off, these pages return 404.

---

## Recommendation List

**URL**: `/site/recommendation-list`

A dedicated page showing all personalized car recommendations for the customer. This is an expansion of the homepage recommendation carousel — clicking "See All" on the homepage recommendations leads here. Only appears when the `FF_RECOMMENDATION_ENABLED` feature flag is active.

---

## Analytics Events — Discovery Stage

| Action | Mixpanel Event | Volume | Properties |
|--------|---------------|--------|------------|
| View homepage | `$mp_web_page_view` (auto) | 1.55M/mo | URL path |
| Click hero banner | `browse_cars` | — | `referral_location: "hero_area"` |
| Click search category | `browse_cars` | — | `referral_location: "category"` |
| Click make logo | `browse_cars` | — | `referral_location: "make"`, make name |
| Use text search | `search` | 2.66M/mo | Search term, results count |
| Apply any filter | `filter_search` | 5.94M/mo | Filter type, filter value |
| Apply finance filter | `finance_filter_search` | 11K/mo | Finance-specific filter values |
| Save a search | `save_search_click` | 585/mo | Filter criteria |
| View saved searches | `save_search_list_view` | 994/mo | Number of saved searches |
| Click recommended car | `recommendation_car_clicked` | 34.8K/mo | Car ID, position |
| Recommendation section loads | `recommendation_section_appeared` | 57K/mo | — |

---

## Admin Connections

| Admin Setting | Discovery Effect |
|--------------|-----------------|
| **Hero Area Management V2** | Homepage hero banners — images, CTAs, scheduling, link targets |
| **USP Content** | Trust signal badges on homepage |
| **USPs and How to Buy** | "How to Buy" step-by-step guide on homepage |
| **Deal Search Listing** | Hot deals carousels (Position 1 = orange, Position 2 = blue) |
| **Makers & Models Admin** | Make/model filter options and "Search by Make" grid |
| **Colors Tool** | Color filter swatches and names |
| **Car Shape Admin** | Body type filter options |
| **Cities Admin** | City filter options |
| **Countries Admin** | Origin country filter |
| **Search Brief Content** | Descriptive text above/below search results |
| **Content → Trends Config** | Trending algorithm (auto vs. manual) |
| **Meta Data** | SEO titles, descriptions, OG tags per page type |
| **FF_RECOMMENDATION_ENABLED** | Toggle for recommendation carousel |
| **FF_CARS_PRICES_ENABLED** | Toggle for Car Prices SEO pages |
| **FF_DISABLE_NEW_CAR_CARD** | Toggle car card design (new vs. original) |
| **AB_SHOW_FINANCE_ELIGIBILITY** | A/B test: finance eligibility cards in search results |

---

> **Previous**: [← Platform Overview](./01-platform-overview.md)  
> **Next**: [Car Detail & Evaluation →](./03-car-detail-and-evaluation.md)

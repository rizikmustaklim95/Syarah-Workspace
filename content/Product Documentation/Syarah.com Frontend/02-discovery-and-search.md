# Discovery & Search

> **What the customer experiences**: Finding the right car — browsing the homepage, searching with filters, comparing options, and discovering deals.

---

## Homepage

**URL**: `syarah.com/` (AR) · `syarah.com/en/` (EN)

The homepage is the primary entry point with these sections (top to bottom):

| Section | Description | Admin Control |
|---------|-------------|---------------|
| **Hero Banners** | Rotating carousel with separate mobile/desktop images | Hero Area Management |
| **Search Bar** | Full-text search powered by Unbxd with autocomplete | — |
| **Search Categories** | Horizontal chips: "New Cars", "Used Cars", "SUVs", etc. | — |
| **Search by Make** | Logo grid (Toyota, Hyundai, etc.) | Makers & Models Admin |
| **Price Range** (mobile only) | Quick price/installment sliders | — |
| **Recently Viewed** | Locally stored browsing history carousel | — (automatic) |
| **Installment Ranges** | Cars grouped by monthly installment | Price Configuration |
| **Personalized Recommendations** | AI-driven carousel based on browsing behavior | Feature Flag toggle |
| **USP Trust Signals** | "150+ Point Inspection", "10-Day Returns", "Free Delivery", "1 Year Warranty" | USP Content |
| **Hot Deals (×2)** | Curated promotional carousels (orange + purple themed) | Deal Search Listing |
| **How to Buy** | Step-by-step buying guide | USPs and How to Buy |
| **Customer Reviews** | Star ratings and testimonials | — (from API) |
| **FAQ** | Expandable accordion | FAQs Admin |

---

## Search & Filters

**URL**: `/autos`, `/autos/new-cars`, `/autos/used-cars`, `/autos/:make`, `/autos/:make/:model`

### Available Filters

| Filter | Type |
|--------|------|
| Condition | New / Used toggle |
| Make & Model | Multi-select (cascading) |
| Year | Range slider |
| Price | Range slider |
| Purchase Method | Cash / Finance toggle |
| City | Multi-select |
| Car Shape | Sedan, SUV, Truck, etc. |
| Exterior / Interior Color | Color swatches |
| Mileage | Range slider |
| Fuel Type, Transmission, Drivetrain | Multi-select each |
| Engine Size, Cylinders | Multi-select each |
| Car Origin | GCC, American, etc. |
| Trim/Extension | Multi-select |
| Features | Nested multi-select |
| Online / Marketplace | Toggle |
| Seller Type | Dealer / Individual |

### Sorting Options
Relevance (default), Price (low/high), Year (newest), Mileage (lowest), Recently Added

### Car Listing Card
Each card shows: main photo, make/model/year, price (with strikethrough if discounted), monthly installment, key specs, location, badges ("Hot Deal", "Price Drop"), wishlist heart, and compare checkbox.

### SEO-Friendly URLs
```
/autos                    → All cars
/autos/new-cars           → New cars only
/autos/toyota             → All Toyota
/autos/toyota/camry       → Toyota Camry
/autos/toyota/camry/2024  → Toyota Camry 2024
/years/2024               → All 2024 cars
```

---

## Car Comparison

**URL**: `/compare`

- Select 2–3 cars from search results via compare checkboxes
- Side-by-side table comparing: photos, price, installment, specs, features, inspection grade
- Cars stored in browser (not server-side) — refresh may clear selection

---

## Additional Discovery Pages

| Page | URL | Purpose |
|------|-----|---------|
| **New Arrivals** | `/new-arrivals` | Recently listed cars, sorted by date added |
| **Trends** | `/trends` | Popular cars and searches; admin can set automatic or manual curation |
| **Car Prices Guide** | `/car-prices` | SEO page with average prices by make/model — targets "Toyota Camry price in Saudi Arabia" searches |
| **Recommendation List** | `/recommendation-list` | Full page of personalized recommendations |
| **Recently Viewed** | — (homepage section) | Locally stored — appears only if browsing history exists |

---

## Analytics Events

| Action | Mixpanel Event |
|--------|---------------|
| Browse cars | `browse_cars` |
| Search query | `search` |
| Filter usage | `filter_search` |
| View car detail | `car_view` |
| Add to favorites | `add_favorite` |
| Start comparison | `comparison_start` |

---

## Admin Connections

| Admin Setting | Discovery Effect |
|--------------|-----------------|
| Hero Area Management | Hero banner carousel content and scheduling |
| USP Content | Trust signal blocks |
| Deal Search Listing | Hot deals carousels |
| Makers & Models Admin | Make/model filter options and logo grid |
| Colors Tool | Color filter swatches |
| Car Shape Admin | Body type filter |
| Cities Admin | City filter options |
| Search Brief Content | Descriptive text on search pages |
| Trends Config | Trending algorithm (auto vs. manual) |
| FAQs | FAQ accordion content |
| Feature Flags | Recommendation engine toggle |
| Posts Rank | Listing position ranking in search results |

> **Parent**: [← Platform Overview](./01-platform-overview.md)

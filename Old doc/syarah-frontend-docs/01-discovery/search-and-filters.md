# Search & Filters

> **URLs**: `/autos`, `/autos/new-cars`, `/autos/used-cars`, `/autos/:make`, `/autos/:make/:model`, `/autos/:make/:model/:year`, `/years`, `/years/:year`  
> **What the customer sees**: The **Search Results Page (SERP)** — browse, filter, sort, and paginate through car listings.

---

## Search Engine

The search is powered by **Unbxd** — a third-party product discovery platform. Unbxd handles:
- Full-text search with autocomplete
- Faceted filtering (sidebar filters)
- Result ranking and relevance scoring
- Analytics (clicks, impressions, conversions)

> **Not Elasticsearch directly** — the frontend talks to Unbxd, which indexes Syarah's car data.

---

## Available Filters

| Filter | Type | Search Param |
|--------|------|-------------|
| **Condition** | Toggle | `is_new` (New / Used) |
| **Make** | Multi-select | `make_id` |
| **Model** | Multi-select (depends on Make) | `model_id` |
| **Year** | Range slider | `year_from`, `year_to` |
| **Price** | Range slider | `price` |
| **Purchase Method** | Toggle | `payment_type` (Cash / Finance) |
| **City** | Multi-select | `city_id` |
| **Car Shape** | Multi-select | `car_shape` (Sedan, SUV, Truck, etc.) |
| **Exterior Color** | Color swatches | `color` |
| **Interior Color** | Color swatches | `interior_color` |
| **Mileage** | Range slider | `milage_range` |
| **Fuel Type** | Multi-select | `fuel_type` |
| **Transmission** | Multi-select | `transmission_type` |
| **Drivetrain** | Multi-select | `drivetrain_type` (FWD, AWD, RWD) |
| **Engine Size** | Multi-select | `engine_size` |
| **Cylinders** | Multi-select | `cylindars` |
| **Cabin Numbers** | Multi-select | `cabins_numbers` |
| **Car Origin** | Multi-select | `car_origin` (GCC, American, etc.) |
| **Trim/Extension** | Multi-select | `extension_id` |
| **Features** | Multi-select nested | `options_list` |
| **Online/Marketplace** | Toggle | `is_online` |
| **Seller Type** | Multi-select | `post_type` (Dealer / Individual) |

---

## Sorting Options

Default sorting is by Unbxd relevance. Available sort options typically include:
- **Relevance** (default)
- **Price: Low to High**
- **Price: High to Low**
- **Year: Newest First**
- **Mileage: Lowest First**
- **Recently Added**

---

## Search Result Card

Each car listing in the grid shows:
- **Main photo** with image count badge
- **Make, Model, Year** headline
- **Price** (with strikethrough if discounted)
- **Monthly installment** estimate
- **Key specs**: Mileage, Transmission, Fuel type
- **Location** (city)
- **Badges**: "New", "Used", "Hot Deal", "Price Drop", etc.
- **Wishlist heart** icon
- **Compare checkbox**

---

## URL Structure (SEO)

The search page uses **SEO-friendly URLs**:

```
/autos                          → All cars
/autos/new-cars                 → New cars only
/autos/used-cars                → Used cars only
/autos/toyota                   → All Toyota cars
/autos/toyota/camry             → Toyota Camry
/autos/toyota/camry/2024        → Toyota Camry 2024
/years/2024                     → All 2024 model year cars
```

This structure (vs. query parameters) helps Google index each combination as a unique page.

---

## Pagination

- **Context**: `SearchPaginationContext` manages page state, scroll position preservation
- Infinite scroll or "Load More" button (depending on configuration)
- URL updates with page number for shareable pagination state
- Scroll position is preserved when returning from a car detail page

---

## Analytics Events

Every filter interaction fires a GA4 event:

| Action | Event Data |
|--------|-----------|
| Apply any filter | `post_make`, `post_model`, `post_price`, `post_city`, etc. mapped from filter values |
| Search text query | Unbxd search analytics (separate from GA4) |
| Sort change | Sort type tracking |
| View listing | Impression tracking via Unbxd |

---

## Admin Connections

| Admin Setting | Search Effect |
|--------------|--------------|
| Makers & Models Admin | → Make/Model filter options |
| Colors Tool | → Color filter swatches |
| Car Shape Admin | → Body type filter options |
| Cities Admin | → City filter options |
| Search Brief Content | → Descriptive text above/below results |
| Structured Data | → Schema.org Product markup on listings |
| Posts Rank (Online Cars Admin) | → Listing position ranking |

---

> **Parent**: [← Discovery](../README.md)

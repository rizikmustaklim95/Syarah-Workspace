# Discovery & Search

> **What the user experiences**: Home screen, car search, filters, auto-suggestions, and personalized recommendations.

---

## Home Screen

The home screen is a rich, scrollable feed with these sections:

| Section | Description | Source |
|---------|-------------|--------|
| **Hero Banners** | Full-width auto-advancing carousel (~4s per slide) | Remote Config + API |
| **Browse Categories** | Quick-access category cards (by make, body type, price) | API |
| **Deals Section** | Current special deals and offers | API |
| **Recently Viewed** | Cars the user has previously viewed (up to 4) | Local (guests) / API (logged-in) |
| **Recommendations** | AI-powered personalized car suggestions | API (feature-flagged via Remote Config) |
| **Finance Cars** | Cars with finance options, filterable by price range | API with finance filter |
| **Offer Banners** | Promotional banners within the feed | API |
| **Sell/Trade CTA** | Banner linking to the sell flow | Remote Config URL |

### Home Actions

| Action | Result |
|--------|--------|
| Tap hero banner | Deep link to search, car detail, or external URL |
| Tap category | Search with pre-applied filter |
| Tap car card | Car detail page |
| Tap deal | Search with deal filter |
| Tap "Browse All Finance" | Search with finance filter |
| Tap sell/trade banner | Sell wizard (native or WebView) |
| Pull to refresh | Reload all home data |

---

## Search & Browse

The search screen (3rd bottom tab) provides:

| Feature | Description |
|---------|-------------|
| **Car grid/list** | Paginated car cards with photos, price, key specs |
| **Filter bar** | Horizontal scrollable chips showing active filters |
| **Sort options** | Price (low/high), date (newest), relevance |
| **Infinite scroll** | Page-based loading with bottom indicator |
| **Empty state** | Falls back to recommendation cards when no results |
| **Favorites** | Toggle heart (requires login) |
| **Pull to refresh** | Full reload |

### Filter Categories

| Category | Examples |
|----------|---------|
| Make/Model | Toyota, Hyundai, etc. (cascading selection) |
| Price Range | Min-max slider |
| Year | 2020-2025 range |
| Body Type | Sedan, SUV, Hatchback, etc. |
| Condition | New / Used |
| Finance | Finance-eligible only |
| Deal | Active deals |
| Free text | Keyword search |

Filter screen has **8 pages/tabs** — filters apply automatically on selection and can be cleared individually or by category.

---

## Auto-Suggestion (2nd Tab)

The auto-suggestion tab provides:
- **Search bar** — real-time suggestions as user types
- **Recent searches** — previously searched terms (stored locally)
- **Quick access** — tap a suggestion to jump to filtered search results

---

## Recommendations

Personalized car recommendations appear on:
- **Home screen** — always loaded (if enabled)
- **Empty search results** — shown when search returns no cars
- Controlled via Firebase Remote Config (`mobile_recommendation_enabled`)

---

## Recently Viewed

| User Type | Storage |
|-----------|---------|
| **Guest** | Local device storage |
| **Logged-in** | Server-synced via API |

Shows on home screen (max 4 cards) with "View All" linking to the full list.

---

## Cross-Team Dependencies

| Dependency | Impact on Discovery |
|------------|-------------------|
| Content Team | Car listings, images, specs data quality |
| ERP Team | Cars must be "posted" in ERP to appear in inventory |
| Backend API | Search, filter, and recommendation APIs |
| Firebase Remote Config | Feature flags, recommendation toggle, hero banner timing |

> **Parent**: [← Onboarding](./02-onboarding-and-lifecycle.md)

# Syarah KMP — Discovery (Home, Search, Filters)

> How users discover and browse cars in the Syarah mobile app.

## Home Screen

The home screen (`HomeFlow.Home`) is the main landing screen after onboarding. It's powered by `HomeViewModel` and presents a rich, scrollable feed of content sections.

### Home Screen Sections

| Section | Description | Data Source |
|---------|-------------|-------------|
| **Hero Banners** | Full-width image carousel (auto-advances every ~4 seconds) | `HomeRemoteDataSource` via Remote Config |
| **Browse Categories** | Quick-access category cards (e.g., by make, body type, price) | API |
| **Deals Section** | Special deals/offers | API |
| **Recently Viewed** | Cars the user has previously viewed (up to 4 cars) | `RecentlyViewedUseCase` (local for guests, API for logged-in) |
| **Recommendations** | AI-powered car recommendations | `RecommendationDataUseCase` |
| **Finance Cars** | Cars available with finance, filterable by price range | API with finance filter |
| **Offer Banners** | Promotional banners within the feed | API |
| **Sell/Trade CTA** | Link to the Sell Your Car flow | Remote Config URL |

### Home Screen User Actions

| Action | What Happens |
|--------|--------------|
| Tap a hero banner | Deep link to target (search, car detail, or external URL) |
| Tap "Browse All" on categories | Navigate to Search with pre-applied filters |
| Tap a car card | Navigate to Car Detail screen |
| Tap car image gallery | Navigate to gallery viewer |
| Tap a deal | Navigate to Search with deal filter |
| Tap "Browse All Finance" | Navigate to Search with finance filter pre-applied |
| Tap Sell/Trade banner | Open Sell Your Car WebView (URL from Remote Config) |
| Tap a recommendation | Navigate to Car Detail |
| Tap "View All" (recommendations) | Navigate to full recommendations list |
| Tap "View All" (recently viewed) | Navigate to full recently viewed list |
| Pull to refresh | Reload all home data |

### Browse Variants

When the user clicks category cards, the app navigates to search with specific browse variants:

| Variant | Example |
|---------|---------|
| `VIEW_ALL` | Browse all cars |
| `BROWSE_VARIANT` | Browse by body type, make, etc. |
| Finance filter | Browse all finance-eligible cars |

### Analytics Events (Home Screen)

- `RecommendationSectionAppearedEvent` — When recommendation section loads
- Screen view events automatically tracked via `NavigationObserver`

---

## Search & Browse

The search screen (`SearchFlow.Search`) is one of the five bottom navigation tabs. It's powered by `SearchViewModel` (31KB — the largest ViewModel in the app).

### Search Screen Features

| Feature | Description |
|---------|-------------|
| **Car Listing Grid** | Paginated grid/list of cars with images, price, specs |
| **Filter Bar** | Horizontal scrollable chips showing active filters |
| **Sort Options** | Sort by price, date, relevance, etc. |
| **Pagination** | Infinite scroll with page-based loading |
| **Empty State** | Custom empty state with recommendations fallback |
| **Favorites** | Toggle favorite on any car (requires login) |
| **Pull to Refresh** | Full data reload |

### Search Data Flow

```
User enters search / applies filters
  ↓
SearchViewModel builds SearchFilterBuilder
  ↓
SearchDataUseCase calls API with filter params
  ↓
Results mapped to SearchResult (posts, filters, total count)
  ↓
UI renders car grid with pagination
  ↓
If no results & recommendations enabled → Show recommendations
```

### Filter System

The filter screen (`FilterScreen`) provides comprehensive car filtering:

| Filter Category | Examples |
|-----------------|----------|
| **Make/Model** | Toyota, Hyundai, etc. |
| **Price Range** | Min-Max slider |
| **Year** | 2020-2025 |
| **Body Type** | Sedan, SUV, Hatchback, etc. |
| **Condition** | New, Used |
| **Finance** | Finance-eligible only |
| **Deal** | Active deals |
| **Search Text** | Free-text query |

### Filter Interaction

| Action | What Happens |
|--------|--------------|
| Add filter | `UIAction.AddFilter` → Results refresh automatically |
| Remove single filter | `UIAction.CancelFilter` → Filter chip removed, results refresh |
| Clear all of one type | `UIAction.ClearSelectedFilter` → All filters of that type cleared |
| Apply multiple | `UIAction.AddFilters` → Batch filter apply |
| Change sort | `UIAction.ChangeSort` → Results re-sorted |
| Apply deal filter | `UIAction.ApplyFilterDeal` → Filter by deal ID |

### Sort Options

Sorting is handled via the `Sort` enum and passed to the API. Available sorts include:
- Price (low → high, high → low)
- Date added (newest first)
- Relevance (default)

### Filter Screen Page Count

The filter screen is divided into multiple pages/tabs for different filter categories. The total page count is calculated dynamically based on available filter options (default: 8 pages).

### Loading States

| State | UI Behavior |
|-------|-------------|
| `REFRESH` | Full-screen loading indicator |
| `PAGING` | Bottom loading indicator (more results loading) |
| `NONE` | Content visible |

---

## Auto-Suggestion

The auto-suggestion screen (`AutoSuggestionFlow.AutoSuggestion`) is another bottom nav tab. It's powered by `AutoSuggestionViewModel`.

### Features

| Feature | Description |
|---------|-------------|
| **Search bar** | Text input for car search |
| **Auto-complete suggestions** | Real-time suggestions as user types |
| **Recent searches** | Previously searched terms |
| **Quick access** | Jump to search results for a suggestion |

### Data Sources

- `AutoSuggestionUseCase` — Fetches suggestions from the API
- `SearchRecentUseCase` — Manages recent search history
- `AppPref` — Stores recent searches locally

---

## Recommendations Engine

Across multiple screens, the app shows personalized car recommendations:

### Where Recommendations Appear

| Location | Trigger |
|----------|---------|
| Home screen | Always loaded on home |
| Search results | Shown when search returns empty results (if enabled via Remote Config) |
| Other contexts | Various screens can trigger recommendation loading |

### Configuration

- **Enabled/disabled** via Firebase Remote Config (`isRecommendationEnabled`)
- Uses `RecommendationDataUseCase` to fetch suggestions
- Track `RecommendationSectionAppearedEvent` for analytics

---

## Recently Viewed

| Feature | Description |
|---------|-------------|
| **Guest Users** | Stored locally on device |
| **Logged-in Users** | Synced from server API |
| **Display** | Shows on home screen (max 4 cards) |
| **Full List** | "View All" navigates to complete list |

---

## Cross-Team Dependencies

| Dependency | Impact on Discovery |
|------------|------------------|
| **Content Team** | Controls car listings, images, specs data quality |
| **ERP Team** | Cars must be "posted" in ERP to appear in inventory |
| **Backend API** | Search, filter, and recommendation APIs (`newapi`) |
| **Firebase Remote Config** | Controls feature flags (recommendations, finance URL, etc.) |

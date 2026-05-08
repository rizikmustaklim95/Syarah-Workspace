# Search, Filters & Auto-Suggestions

> **What this covers**: The complete search experience — auto-suggestions, full-text search, the 8-page filter system, sort options, pagination, and empty state handling.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## Overview

The search experience spans two of the five bottom tabs — Tab 2 (Auto-Suggestion) and Tab 3 (Search). Together, they form the primary way customers find specific cars. Unlike the website, which uses TypeSense/Unbxd as a search engine, the mobile app searches through the Syarah backend API directly.

---

## Auto-Suggestion Tab (Tab 2)

The Auto-Suggestion tab is the customer's first point of interaction with search. It presents a focused interface with three main elements.

**Search bar.** A prominent text input at the top. As the customer types, the app sends the query to the backend and displays real-time auto-suggestions below. These suggestions include car makes, models, and keyword matches. The query is passed to the `AutoSuggestionViewModel`, which debounces input and manages the suggestion results.

**Recent searches.** Below the search bar, the customer sees a list of their previously searched terms, stored locally on the device. These provide quick one-tap access to repeat a previous search without retyping. Recent searches persist across app sessions.

**Quick-access suggestions.** Tapping any suggestion — whether from auto-complete or recent searches — navigates the customer directly to the Search tab with the query pre-applied, showing filtered results immediately.

---

## Search Results (Tab 3)

The Search tab displays the car inventory in a paginated grid or list format. Each car card shows the car's primary photo, make/model/year, key specifications (mileage, fuel type, transmission), the cash price, and a monthly installment amount if the car is finance-eligible. A heart icon allows logged-in customers to toggle favorites directly from the results.

### Pagination and Infinite Scroll

Search results use page-based loading with infinite scroll. The app loads the first page of results and displays a loading indicator at the bottom of the list. As the customer scrolls down and approaches the bottom, the next page automatically loads and appends to the list. A page number counter tracks the current position.

### Sort Options

Customers can sort results using a sort selector that offers:
- **Relevance** — Default sort, ordered by the backend's ranking algorithm.
- **Price: Low to High** — Ascending price order.
- **Price: High to Low** — Descending price order.
- **Date: Newest** — Most recently listed cars first.

Changing the sort order triggers a new search with the selected sort applied, resetting pagination to page 1.

### Empty State

When a search returns zero results, the app does not show a blank screen. Instead, it falls back to displaying recommendation car cards — AI-powered suggestions that the customer might find relevant. This keeps the customer engaged even when their specific search criteria don't match any inventory.

### Pull to Refresh

Pulling down on the search results list triggers a full reload — the search is re-executed with the same filters and sort, and all results are refreshed from the backend.

---

## Filter System — 8 Filter Pages

The filter system is the most powerful tool for narrowing search results. It is accessed via a filter icon on the search results screen and opens a dedicated filter screen with 8 tabbed pages, each containing a different filter category.

### Filter Categories

**Make / Model.** A cascading selection system. The customer first picks a car make (Toyota, Hyundai, BMW, etc.), which loads the available models for that make. Selecting a model then loads available trims. This three-level cascade ensures the customer only sees valid combinations.

**Price Range.** A min-max range selector. The customer drags sliders or types values to define their budget range. Both endpoints are optional — a customer can set only a maximum without a minimum, or vice versa.

**Year.** A year range selector allowing the customer to filter by manufacturing year (e.g., 2020 to 2025).

**Body Type.** A multi-select list of body types — Sedan, SUV, Hatchback, Pickup, Van, Coupe, and others. The customer can select one or multiple body types.

**Condition.** A simple toggle between New and Used cars, or both.

**Finance.** A toggle to show only finance-eligible cars — those that can be purchased through bank financing or installment plans.

**Deal.** A filter for cars that are part of active promotional deals or special offers.

**Free Text / Keyword.** A manual keyword search that filters listings by any matching text in the car's title, description, or specifications.

### Filter Behavior

Filters apply immediately upon selection — the customer does not need to press an "Apply" button. Each active filter appears as a chip in the horizontal scrollable filter bar on the search results screen. Filters can be cleared individually by tapping the "X" on a chip, or all filters in a category can be cleared at once.

When a specific filter option needs a deeper selection (like choosing a specific model after picking a make), a dedicated `FilterOptionScreen` opens as a drill-down. This screen supports search within the filter values — useful when browsing through a long list of models or trims.

---

## Recently Viewed Cars

The recently viewed system works across the app, not just in search.

| User Type | How It Works |
|-----------|-------------|
| **Guest** | Recently viewed cars are stored locally on the device only. Limited to the most recent entries. Data does not sync. |
| **Logged-in** | Recently viewed data is synced with the Syarah backend via API. History follows the customer across devices and sessions. |

Recently viewed cars appear on the home screen (limited to 4 cards with a "View All" link) and can be accessed from the account menu.

---

## What's Not Available on Mobile (Available on Web)

| Feature | Web Status | Mobile Status |
|---------|:----------:|:-------------:|
| Saved searches | ✅ Customers can save searches and get notified | ❌ Not built |
| Car comparison | ✅ Side-by-side comparison view | ❌ Not built |
| Search engine | TypeSense / Unbxd (advanced ranking) | Backend API (simpler ranking) |

---

> **Previous**: [← Home Screen & Discovery](./03-home-screen-and-discovery.md)  
> **Next**: [Car Detail Page →](./05-car-detail-page.md)

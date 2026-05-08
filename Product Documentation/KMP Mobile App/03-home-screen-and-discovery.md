# Home Screen & Discovery

> **What this covers**: Everything the customer sees on the home screen — every section, its data source, and how it drives discovery.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## Overview

The home screen is the app's primary discovery surface. It is a vertically scrollable feed composed of multiple content sections, each designed to help the customer find their next car through a different lens — browsing by brand, exploring deals, revisiting previously viewed cars, or discovering personalized recommendations. The home screen supports pull-to-refresh, which reloads all sections simultaneously.

The home screen renders its sections from a combination of backend API responses, Firebase Remote Config settings, and local device data. The section order and visibility are partially dynamic — some sections only appear when specific feature flags are enabled, and most sections only render if their underlying data is non-empty.

---

## Section-by-Section Breakdown

### Hero Banners

A full-width, auto-advancing image carousel sits at the top of the home screen. The banners cycle automatically on a timer — the interval between slides is configurable from Firebase Remote Config. Each banner is a tappable promotional card that can deep-link to a search results page (with pre-applied filters), a specific car detail page, or an external URL opened in the in-app WebView. The banners are loaded from the backend API, and each contains an image URL, a title, and a destination link. If there are no banners configured, this section is hidden entirely.

### Home Search Bar

A search composable appears below the hero banners, providing a quick entry point to the auto-suggestion and search flow. Tapping it navigates the customer to the Auto-Suggestion tab (Tab 2) where they can type their query.

### Browse by Make

A horizontal scrollable row of car manufacturer logos arranged in a grid pattern. Each logo represents a major car brand (Toyota, Hyundai, BMW, etc.). Tapping a brand navigates the customer to the search results with that make pre-selected as a filter. This section enables one-tap browsing for customers who already have a brand preference.

### Browse by Price & Mileage

A similar browsable section that lets customers explore inventory by price range or mileage brackets. Tapping a price range card (e.g., "Under 50,000 SAR" or "50,000–80,000 SAR") navigates to search results with the corresponding price filter applied. This helps customers who are shopping by budget rather than by brand.

### Deals & Hot Deals

Two deal-related sections appear on the home screen. The **Deals** section shows currently active promotional offers — these are curated from the backend and may include seasonal sales, clearance pricing, or special financing offers. The **Hot Deals** section highlights high-value deals with more visual prominence, potentially including countdown timers or urgency indicators. Tapping any deal card navigates to a filtered search showing the relevant cars.

### Offers Banners

Promotional banner cards that appear within the home feed. These are distinct from the hero banners — they are smaller, inline cards placed between other sections. Each offer banner links to a specific campaign page, search filter, or marketing landing page. Content is loaded from the backend API.

### Car Recommendations (AI-Powered)

A horizontally scrollable section showing personalized car suggestions tailored to the customer's browsing history and preferences. This section is controlled by a Firebase Remote Config flag (`mobile_recommendation_enabled`) — when disabled, the section is hidden entirely.

When enabled, the recommendation engine returns a list of car cards that the customer is most likely to be interested in, based on their previous searches, viewed cars, and behavioral patterns. Tapping any car card navigates to its detail page.

Recommendations also appear as a fallback on the search results page when a search returns zero results — providing the customer with alternative options rather than a dead-end empty screen.

### Finance-Eligible Cars

A dedicated section showcasing cars that are available with financing options. This section includes a price range filter — the customer can adjust the range to see financed cars within their budget. Each car card shows the monthly installment amount prominently alongside the cash price. Tapping a car navigates to its detail page with finance information highlighted.

A separate **Finance Options** view and **Supported Payment** view provide educational content about the available financing methods (bank finance, Tamara, Tabby, Amwal), helping customers understand their payment options.

### Storyly Stories

When enabled via Firebase Remote Config (`mobile_enable_storyly_in_home_screen`), an interactive stories carousel appears on the home screen. These stories function like Instagram Stories — tappable circular avatars that open full-screen, swipeable content. The stories are managed externally through the Storyly dashboard and can contain images, videos, and interactive elements. Stories can deep-link to specific screens within the app, including car detail pages and search results.

### Recently Viewed Cars

A horizontally scrollable row showing cars the customer has previously viewed, limited to the most recent 4 entries. For guest users, this data is stored locally on the device. For logged-in users, recently viewed data syncs with the server via API, meaning their history follows them across devices. A "View All" link navigates to the full recently viewed list.

### Trust Banner & USPs

The trust banner section displays Syarah's key value propositions — quality guarantees, inspection standards, return policies, and warranty information. These USP (Unique Selling Point) cards build customer confidence. The "Why Buy From Syarah" and "We Maintain It" views provide additional educational content about Syarah's quality assurance process.

### How to Buy Guide

An educational section explaining the car buying process step-by-step. This helps first-time buyers understand what to expect when purchasing through Syarah.

### User Reviews

Customer testimonials and ratings loaded from the backend API, providing social proof. These are displayed in a scrollable format with review text and ratings.

---

## Home Screen Actions

| Customer Action | What Happens |
|----------------|-------------|
| Tap hero banner | Deep links to search, car detail, or external URL |
| Tap car brand logo | Search with make filter pre-applied |
| Tap price range card | Search with price filter pre-applied |
| Tap deal card | Search with deal filter applied |
| Tap car recommendation | Car detail page |
| Tap finance car card | Car detail page with finance info highlighted |
| Tap Storyly story | Full-screen story → may deep link to in-app screen |
| Tap recently viewed car | Car detail page |
| Tap "View All" (recently viewed) | Full recently viewed list |
| Pull to refresh | Reload all home sections |

---

> **Previous**: [← Onboarding & App Lifecycle](./02-onboarding-and-lifecycle.md)  
> **Next**: [Search, Filters & Auto-Suggestions →](./04-search-and-filters.md)

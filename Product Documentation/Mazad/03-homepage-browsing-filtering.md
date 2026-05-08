# Mazad — Homepage, Browsing & Filtering

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

The Mazad homepage is the primary entry point for all users — anonymous visitors, registered users, and active bidders alike. It combines a hero carousel, a powerful filter system, a live auction car grid, promotional banners, and an upcoming auctions section into a single scrollable page. The page uses server-side rendering for the initial load, meaning auction car data is pre-rendered before the page reaches the user's browser, improving both performance and search engine visibility.

---

## Homepage Layout

The homepage is organized into distinct vertical sections, each serving a specific purpose in the browsing journey.

### Hero Carousel

The very top of the page features a full-width banner carousel that showcases the current or upcoming auction. On mobile devices, a prominent "Start Bidding" (ابدأ المزايدة) button appears directly below the carousel. Tapping this button initiates the authentication check: if the user is not logged in, the login modal appears; if logged in but without a deposit, the deposit payment modal appears; if fully qualified, the page scrolls smoothly down to the auction car listings.

This hero CTA generates a `hero_cta_clicked` analytics event, and the entire login/deposit flow is tracked with `referral_location: hero_cta` to measure how many registrations and deposits originate from this entry point.

While the auction status is loading, the CTA button displays a pulsing gray skeleton placeholder to avoid layout jumps.

### Filter Bar

Directly below the hero section sits a filter bar that allows users to narrow down the auction car listings. The filter system is built on Zustand state management and syncs bidirectionally with the URL — meaning filter selections are reflected as URL query parameters (`?make_id=1&model_id=5&year=2023`), and sharing a filtered URL will reproduce the exact same view for anyone who opens it.

| Filter | Type | Behavior |
|--------|------|----------|
| **Make (الماركة)** | Searchable dropdown | Dynamically populated from backend. Selecting a make resets the model dropdown |
| **Model (الفئة)** | Dependent dropdown | Only shows models belonging to the selected make |
| **Year (الموديل)** | Dropdown | Available manufacturing years |
| **Accidents (حوادث)** | Three-state toggle | Cycles through: All → Has Accidents → No Accidents → All. Triggers an immediate API search on each toggle |

When a filter is changed, the system fires a `filter_search` analytics event with the selected filter parameters. The "Clear All" button resets all filters, clears URL parameters, and fetches the unfiltered listing.

### Auction Car Grid

The main content area displays auction car cards in a responsive grid layout. On desktop screens, cards display in a 3-column grid (auto-fit, minimum 320px per card). On mobile, they stack vertically in a single column.

While data is loading (and no SSR data is available), the grid shows 8 skeleton loading cards that match the exact dimensions of real car cards, preventing layout shifts.

### Promotional Banners

Two promotional banners are interspersed within the car grid to build trust and engagement:

- **"Cars Are Inspected"** (سيارات مفحوصة) — Emphasizes that all auction cars have been professionally inspected
- **"Check It"** — Encourages users to explore car details and inspection reports

These banners appear at different positions depending on screen size:
- **Mobile**: After the 2nd card and after the 4th card
- **Desktop**: After the 1st row (3 cards) and after the 2nd row (6 cards)

### Empty State

When the filter results return no matching cars, a dedicated "No Data" component is displayed. This component appears in its own full-width section outside the main grid container to ensure proper visual centering and spacing.

### Upcoming Auctions Section

Below the main listing, if there is an upcoming auction that has not yet started, a dark-themed section displays a preview of cars in that auction. This section includes:

- A title "مزادات قادمة" (Upcoming Auctions)
- A real-time countdown timer showing time until the auction starts
- A horizontal carousel of car cards from the upcoming auction (limited to 6 cars)
- A "عرض الكل" (View All) button that links to a dedicated upcoming auctions page

---

## Car Cards

Each car in the listing appears as a card component. Car cards are the primary visual unit throughout Mazad and appear on the homepage, upcoming auctions section, favorites list, and recommended cars at the bottom of detail pages.

| Element | Description |
|---------|-------------|
| **Main image** | Primary car photo, with placeholder if no images available |
| **Title** | Bilingual car title — shown in Arabic or English based on the user's current locale |
| **Year** | Manufacturing year |
| **Condition badge** | "New" or "Used" indicator |
| **Accident badge** | Red "Damaged" badge shown if the car has accident history |
| **Current bid** | Highest bid amount, updated in real-time via WebSocket |
| **Bid count** | Total number of bids placed |
| **Starting price** | Shown when no bids have been placed yet |
| **Auction status** | Live / Upcoming / Ended badge |
| **Favorite icon** | Heart toggle — adds/removes from watchlist. Triggers login if anonymous |
| **Countdown timer** | Time remaining until the auction ends, updated in real-time |

When a WebSocket event is received (e.g., a new bid on a car), the card updates its current bid, bid count, and countdown in real-time without requiring a page refresh. This creates a living, dynamic listing where users can watch bidding activity unfold across multiple cars simultaneously.

---

## Access Control

Browsing is completely open — no registration is required to view the homepage, filter cars, or browse car details. The platform silently issues a guest token to allow API access for unauthenticated users.

| User Type | Can Browse Listings | Can View Car Details | Can Favorite | Can Bid |
|-----------|:-------------------:|:-------------------:|:------------:|:-------:|
| **Anonymous** | ✅ | ✅ | ❌ (login prompt) | ❌ |
| **Registered (no deposit)** | ✅ | ✅ | ✅ | ❌ (deposit prompt) |
| **Registered (deposit paid)** | ✅ | ✅ | ✅ | ✅ |

---

## Navigation & Routing

| Route | Page | Auth Required |
|-------|------|:-------------:|
| `/` or `/ar` or `/en` | Homepage | ❌ |
| `/ar/auction-car/[id]` or `/en/auction-car/[id]` | Car detail page | ❌ |
| `/ar/user/profile` | User profile | ✅ |
| `/ar/user/favorites` | Favorites list | ✅ |
| `/ar/user/bidding-history` | Bid history | ✅ |
| `/ar/authentication/login` | Login page | ❌ |

All routes support locale prefixes (`/ar/` or `/en/`), and the middleware automatically handles locale detection and redirection for paths without a locale prefix.

---

## Real-Time Data Updates

The homepage maintains live connections for real-time updates through two mechanisms:

**WebSocket broadcasts** push bid updates to all connected clients. When someone places a bid on any car in the current listing, all users viewing the homepage see the updated bid amount and count on that car's card — no page refresh needed.

**Auction status polling** checks whether there are active auctions. This status determines whether the "Start Bidding" CTA is shown on mobile and whether the main listing section is visible.

---

## Support Access

The navigation bar includes a "Support (الدعم)" button available to all users regardless of authentication state. This connects users to the customer support team via phone and WhatsApp.

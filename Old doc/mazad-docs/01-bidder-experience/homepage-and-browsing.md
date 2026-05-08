# Homepage & Browsing

> Documentation of the mazad.syarah.com homepage, auction listings, and car browsing experience.
>
> **Frontend**: `frontend/src/features/auctionListing/` — `HomeScreen.tsx`, `Filters.tsx`
> **Backend**: `AuctionCarController` — `filter()`, `getFilters()`, `predefinedFilter()`, `search()`

## Authentication & Access

The homepage works for **both anonymous and logged-in users** using a dual auth system:

| User State | Auth Token | Can Browse | Can Bid |
|------------|-----------|------------|---------|
| Anonymous | Guest JWT (`POST /api/guest-token`) | ✅ | ❌ |
| Logged in (no deposit) | User JWT | ✅ | ❌ |
| Logged in (deposit paid) | User JWT | ✅ | ✅ |

On first visit, the frontend automatically requests a **guest token** so anonymous users can call browse/filter APIs.

## Navigation Bar

The top navigation bar includes:

| Element | Position | Behavior |
|---------|----------|----------|
| **Syarah Mazad Logo** | Right (RTL) | Links to homepage |
| **Home (الرئيسية)** | Center | Active page indicator |
| **My Bids (مزايداتي)** | Center | Requires auth → protected route |
| **Favorites (المفضلة)** | Center | Requires auth → protected route |
| **Support (الدعم)** | Center | Opens support modal (phone + WhatsApp) |
| **Login/Profile icon** | Left (RTL) | Login modal or profile page |
| **Language toggle** | Left (RTL) | Toggles Arabic/English |

> **Implementation**: `frontend/src/components/layout/` — wraps all routes.

## Hero Section

A carousel banner at the top of the homepage with CTAs.

| Element | Details |
|---------|---------|
| **Banners** | Managed from admin, stored in `frontend/src/features/auctionListing/components/banners/` |
| **Primary CTA** | "ابدأ الآن" (Start Now) — triggers login → deposit flow |
| **Background** | Dark gradient with car imagery |

### CTA Behavior Chain

```
User taps "Start Now"
    ↓
Is logged in? ──No──→ Open Login Modal → OTP verification
    ↓ Yes
Has deposit? ──No──→ Open Deposit Status Modal → Generate invoice
    ↓ Yes
Scroll to active auction cars
```

> **Implementation**: `useLoginModal` hook + `useDepositStatusModals` hook in `frontend/src/pages/index.tsx`

## Browsing & Filtering

### Filter Bar

Located below the hero. Filters are fetched dynamically from the API.

| Filter | Type | API Source |
|--------|------|-----------|
| **Make (الماركة)** | Searchable dropdown | `GET /api/auctions-cars/get-filters` |
| **Type (الفئة)** | Dropdown (based on selected make) | Same endpoint |
| **Year (الموديل)** | Range or dropdown | Same endpoint |
| **Condition (الحالة)** | Toggle: New / Used / Damaged | Same endpoint |

> **Implementation**: `frontend/src/features/auctionListing/components/Filters.tsx` (20KB component)

### Car Listing API

| | |
|---|---|
| **Endpoint** | `GET /api/auctions-cars/filter` |
| **Key Params** | `active_only`, `has_accidents`, `make_id`, `model_id`, `year`, `sort`, `limit`, `page` |
| **Middleware** | `auth.api_or_guest` (guest token OR JWT) |
| **Rate Limit** | 30 req/min |

### Predefined Filters (Homepage Sections)

The homepage uses **predefined filter routes** to populate different sections:

| Endpoint | Section | Description |
|----------|---------|-------------|
| `GET /api/auctions-cars/predefined-filter/recommended-auctions` | Recommended | Curated recommendations |
| `GET /api/auctions-cars/predefined-filter/upcoming-auctions` | Coming Soon | Cars in upcoming auctions |
| `GET /api/auctions-cars/predefined-filter/finishing-soon` | Ending Soon | Cars in auctions closing within 24h |
| `GET /api/auctions-cars/predefined-filter/highest-bids` | Highest Bids | Cars with the most bidding activity |
| `GET /api/auctions-cars/predefined-filter/my-bids-auctions` | My Bids | Cars the logged-in user has bid on |
| `GET /api/auctions-cars/predefined-filter/my-won-auctions` | Won | Cars the user has won |

## Car Card

Each car appears as a card showing:

| Element | Source |
|---------|--------|
| **Main image** | S3: `{env}/cars/{external_id}/{filename}` — primary image first |
| **Car title** | `title_ar` or `title_en` based on language |
| **Year** | `car.year` |
| **Condition badge** | `condition` field: `new` / `used` |
| **Accident badge** | `has_accidents` boolean — red "damaged" badge if true |
| **Current bid** | `auction_car.current_bid` (real-time updated via WebSocket) |
| **Bid count** | `auction_car.bid_count` |
| **Starting price** | `auction_car.starting_bid` (if no bids yet) |
| **Auction status** | Live / Upcoming / Ended badge |
| **Favorite icon** | Heart toggle (`POST /api/site-user/toggle-favorite`) |
| **Countdown timer** | Time remaining until auction ends |

## Empty State

When no auctions are active, the homepage shows:
- Illustration or placeholder
- "لا يوجد مزادات حالياً" (No auctions currently)
- The `GET /api/has-auctions` endpoint determines whether to show upcoming section

## Search

| | |
|---|---|
| **Endpoint** | `GET /api/auctions-cars/search` |
| **Behavior** | Text search across car titles (Arabic + English) |
| **Rate Limit** | 30 req/min |

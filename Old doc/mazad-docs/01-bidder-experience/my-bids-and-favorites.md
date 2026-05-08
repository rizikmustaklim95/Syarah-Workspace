# My Bids & Favorites

> Documentation of the bid tracking, bid history, and favorites/watchlist features.
>
> **Frontend**: `frontend/src/features/user/MyBidsScreen.tsx`, `MyFavoritesScreen.tsx`
> **Backend**: `BiddingService`, `FavoriteService`, `FavoriteController`, `AuctionCarController.predefinedFilter()`

## My Bids Screen

| | |
|---|---|
| **URL** | `mazad.syarah.com/bidding-history` |
| **Route** | `ROUTES.USER.BIDDING_HISTORY` — protected (requires auth) |
| **Default Limit** | 100 bids |

### Data Source

Two APIs power the bid history:

| API | Endpoint | Description |
|-----|----------|-------------|
| **All bids** | `BiddingService.getBidsForUser(user)` | All bids placed by user, sorted by `bid_time` DESC |
| **Active bids** | `BiddingService.getActiveBidsForUser(user)` | Only bids with `status = 'active'` (currently winning) |
| **Predefined filter** | `GET /api/auctions-cars/predefined-filter/my-bids-auctions` | Cars the user has bid on |
| **Won predefined** | `GET /api/auctions-cars/predefined-filter/my-won-auctions` | Cars the user has won |

### Bid Display Fields

Each bid shows:

| Field | Source |
|-------|--------|
| Car image | `car.images` (primary image) |
| Car title | `car.title_ar/en` based on locale |
| Make / Model | `car.make.name`, `car.model.name` |
| Year | `car.year` |
| City | `car.city.name` |
| Bid amount | `bid.amount` |
| Bid time | `bid.bid_time` |
| Bid status | `active` (winning) or `outbid` |

### Bid Status Indicators

| Status | Visual | Meaning |
|--------|--------|---------|
| `active` | ✅ Green | User is currently the highest bidder |
| `outbid` | 🔴 Red | Another user has placed a higher bid |

### Eager-Loaded Relations

Bids are loaded with optimized relationships to prevent N+1 queries:
- `bid.auction`
- `bid.car` + `car.images`, `car.make`, `car.model`, `car.city`

---

## Favorites (Watchlist)

| | |
|---|---|
| **URL** | `mazad.syarah.com/favorites` |
| **Route** | `ROUTES.USER.FAVORITES` — protected (requires auth) |

### Toggle Favorite API

| | |
|---|---|
| **Endpoint** | `POST /api/site-user/toggle-favorite` |
| **Body** | `{ auction_car_id: 123 }` |
| **Behavior** | Adds if not favorited, removes if already favorited |
| **Response** | `true` (added) or `false` (removed) |

### List Favorites API

| | |
|---|---|
| **Endpoint** | `GET /api/site-user/list-favorites` |
| **Response** | Array of favorited auction car IDs |

### Caching Strategy

Favorites are cached aggressively for performance:

| Parameter | Value |
|-----------|-------|
| **Cache TTL** | 3 days (259,200 seconds) |
| **Cache Key** | `user_favorites_{userId}` |
| **Cache Tags** | `['user_favorites', 'user_favorites_{userId}']` |
| **Invalidation** | On toggle (add/remove), cache is flushed and rebuilt |

> **Implementation**: `FavoriteService` uses `Cache::tags()` with automatic rebuild on `getFavoriteAuctionCarIds()`.

### Scope Filtering

Favorites only return cars that are in **active or upcoming** auctions:

```php
Favorite::where('site_user_id', $userId)
    ->whereHas('auctionCar.auction', function ($query) {
        $query->whereIn('status', ['active', 'upcoming']);
    })
    ->orderBy('updated_at', 'desc')
    ->pluck('auction_car_id');
```

Cars in ended/cancelled auctions are automatically excluded from the favorites list.

### Favorite UI

- **Heart icon** on car cards (homepage + detail page)
- Toggles on tap — requires authentication
- Icon state reflects server-side favorite status (not local-only)

---

## Winner Flow

When a user wins an auction car:

1. Admin selects winner from Filament admin panel
2. `BiddingService.selectWinner()` is called:
   - Validates auction has ended
   - Validates bids exist
   - Sets `winner_user_id`, `win_date`, `status = 'winner_selected'`
   - Notifies ERP via `ErpService.notifyWinnerSelection()`
3. Winning user sees their car in the `my-won-auctions` predefined filter

> **Note**: The winner does **not** have to be the highest bidder. Admin has full discretion. The reserve price check is also commented out in code — admin can select any bidder.

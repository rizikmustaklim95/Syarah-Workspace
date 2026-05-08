# Bidding Flow

> Documentation of the real-time bidding mechanics, soft-close anti-sniping, WebSocket updates, and bid lifecycle.
>
> **Frontend**: `frontend/src/features/auctionDetails/components/BiddingInterface.tsx`, `AmountCounter.tsx`
> **Backend**: `BiddingService`, `BiddingController`, `Auction` model (soft-close), `NewBidAdded` event

## Bidding Prerequisites

Before a user can place a bid, all of these must be true:

| Check | Validated By | Error If Failed |
|-------|-------------|-----------------|
| User is authenticated | JWT middleware (`auth:api`) | Redirect to login |
| User has active deposit | `SiteUser.doUserHaveDeposit()` → `deposit_status === 'paid'` | Show deposit modal |
| User is not suspended | `status !== 'suspended'` | Blocked |
| Auction is active | `Auction.status === 'active'` | "Auction not currently active" |
| Auction time window is valid | `start_date ≤ now < end_date` | "Auction hasn't started" / "already ended" |
| Bid amount valid | `amount ≥ current_bid + step_amount` | "Bid too low" |
| Not duplicate amount | Unique constraint `(auction_car_id, amount)` | "Bid amount already exists" |

## Place Bid API

| | |
|---|---|
| **Endpoint** | `POST /api/bidding/place-bid` |
| **Auth** | Bearer JWT |
| **Rate Limit** | 10 requests/minute |
| **Body** | `{ auction_car_id: 123, amount: 15000 }` |

### Backend Processing (BiddingService.placeBid)

The bidding process uses **database-level pessimistic locking** for concurrency safety:

```
1. DB::transaction begins
    ↓
2. Lock auction_car row: SELECT ... FOR UPDATE
    ↓
3. Validate: auction running? user has deposit? bid amount valid?
    ↓
4. Check soft-close: if within 5 min of end_date → extend auction
    ↓
5. Create Bid record (amount, user, timestamp)
    ↓
6. Update AuctionCar: current_bid, bid_count++, last_bidder_user_id
    ↓
7. Flush cache: Cache::tags(["auction_car_{id}"])->flush()
    ↓
8. Mark all previous bids as 'outbid'
    ↓
9. Dispatch event: NewBidAdded(bid_id, user_id, auction_car_id)
    ↓
10. If soft-close extended → dispatch AuctionGotExtended event
    ↓
11. Transaction commits
```

### Concurrency Protection

| Mechanism | Purpose |
|-----------|---------|
| `SELECT ... FOR UPDATE` | DB-level row lock prevents race conditions |
| Unique constraint `(auction_car_id, amount)` | Prevents duplicate bid amounts |
| `ConcurrentBiddingException` | Caught if duplicate bid amount detected |
| Rate limit `10 req/min` | Prevents bid flooding |

---

## Soft-Close (Anti-Sniping)

The soft-close mechanism prevents last-second sniping by automatically extending an auction when a bid is placed near the end.

### How It Works

| Parameter | Value | Configurable? |
|-----------|-------|--------------|
| **Trigger window** | Last 5 minutes before `end_date` | Hardcoded |
| **Extension per trigger** | 5 minutes | Method parameter (default: 5) |
| **Max total extension** | Configurable in `soft_close_max_extension_minutes` | ✅ Per auction |

### Soft-Close Logic (Auction model)

```
Bid placed → Auction.shouldTriggerSoftClose()
    ↓
Is minutes until end ≤ 5 AND end_date still in future?
    ↓ Yes
Can extend? → soft_close_extension_minutes < soft_close_max_extension_minutes?
    ↓ Yes
Auction.extendSoftClose(5 minutes)
    ↓
1. If first extension → save original_end_date
2. end_date += min(5, remaining_extension_capacity)
3. soft_close_extension_minutes += actual_extension
4. Save auction
5. Dispatch AuctionGotExtended event → broadcast new end time
```

### Soft-Close State Tracking

| Field | Description |
|-------|-------------|
| `original_end_date` | Original scheduled end time (set on first extension) |
| `end_date` | Current end time (extended) |
| `soft_close_extension_minutes` | Total minutes extended so far |
| `soft_close_max_extension_minutes` | Maximum allowed extension |

### Helper Methods

| Method | Returns |
|--------|---------|
| `hasReachedSoftCloseLimit()` | `true` if max extension reached |
| `canExtendSoftClose()` | `true` if more extensions possible |
| `getRemainingExtensionTime()` | Minutes left for extensions |
| `hasBeenExtended()` | `true` if any extension has occurred |
| `getOriginalEndDate()` | Original end time before extensions |

---

## Real-Time WebSocket Updates

Every bid triggers a **real-time broadcast** to all users watching the same car.

### Architecture

```
BiddingService.placeBid()
    ↓ dispatches
NewBidAdded event
    ↓ listener
AuctionCarDataUpdatedBroadcast → broadcast on channel
    ↓
Channel: auction-car-room-{auctionCarId}
Event: .auction-car-data-updated
    ↓
All connected browsers receive updated data via Laravel Echo
```

### Frontend Integration

```javascript
// frontend/src/features/auctionDetails/
Echo.channel(`auction-car-room-${auctionCarId}`)
    .listen('.auction-car-data-updated', (data) => {
        // Updates: current_bid, bid_count, last_bidder, countdown
    });
```

When soft-close extends the auction, the `AuctionGotExtended` event broadcasts the new `end_date` so all clients update their countdown timers.

---

## Bid Statuses

| Status | Description | Set When |
|--------|-------------|----------|
| `active` | This is the current winning bid | Bid placed |
| `outbid` | A higher bid has been placed | New bid supersedes |

When a new bid is placed, **all previous bids** for that auction car are marked `outbid`:

```php
Bid::where('auction_car_id', $auctionCar->id)
    ->where('id', '!=', $newBid->id)
    ->where('status', 'active')
    ->update(['status' => 'outbid']);
```

---

## Bid Amount Rules

### Step Amount (Increment)

Each auction car has a fixed `step_amount` — the minimum increment between consecutive bids.

| Field | Description |
|-------|-------------|
| `starting_bid` | Minimum first bid |
| `step_amount` | Fixed increment per bid (e.g., 500 SAR) |
| `current_bid` | Current highest bid |
| `reserve_price` | Admin's target/desired price — bids at or above are highlighted |

**Next valid bid** = `current_bid + step_amount`

### Frontend Bid Counter

The `AmountCounter` component shows:
- Current bid amount
- +/- buttons to adjust by `step_amount` increments
- Minimum is `current_bid + step_amount`
- Users can bid higher than the minimum

---

## Locked Fields During Bidding

Once bids exist on an auction car, these fields are **locked** (admin cannot edit):

| Locked Field | Reason |
|-------------|--------|
| `starting_bid` | Would invalidate existing bids |
| `bid_increment` | Would change valid amounts |
| `min_bid_value` | Would affect minimum |
| `reserve_price` | Integrity |

> **Implementation**: `AuctionCar.isLockedForEditing()` / `getLockedFields()`

## Testing Bids

The `is_testing_bid` column on bids allows QA bids to be flagged and excluded from production analytics. Cars with "QA" or "testing" in their title are automatically detected via `AuctionCar.isTesting()`.

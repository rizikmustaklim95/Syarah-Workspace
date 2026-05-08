# Admin Panel

> Documentation of the Mazad admin panel — built with **Filament v4** on Laravel 12. Manages auctions, cars, users, bids, and system audit trails.
>
> **URL**: `auction-api.syarah.com/admin`
> **Backend**: `backend/app/Filament/` — Resources, Pages, RelationManagers
> **Source**: [Confluence — Syarah Auction - Admin Panel](https://syarah.atlassian.net/wiki/x/DgCJzw)

## Technology

| | |
|---|---|
| **Framework** | Filament v4 (PHP admin panel for Laravel) |
| **Auth** | Filament session-based login (`users` table, separate from site users) |
| **Default Admin** | `admin@admin.com` / `123123` |
| **Monitoring** | Laravel Telescope at `/telescope` |

---

## Filament Resources

The admin panel has **4 main resources** + 1 relation manager:

| Resource | File | Size | Purpose |
|----------|------|------|---------|
| `AuctionResource` | `AuctionResource.php` | 6.2KB | Auction CRUD, wizard, lifecycle |
| `CarResource` | `CarResource.php` | 23KB | Car management, images, inspection |
| `SiteUserResource` | `SiteUserResource.php` | 24.8KB | User management, deposits, suspension |
| `AuditResource` | `AuditResource.php` | 1.7KB | Audit trail viewer |
| `PaymentRequests` | `PaymentRequests/` | — | Payment request management |

---

## Auction Management

### Auction CRUD

Admins can create, edit, and manage auctions. The creation flow follows the same wizard pattern from the PRD:

### Auction Fields

| Field | Required | Description |
|-------|----------|-------------|
| `title_en` / `title_ar` | ✅ | Bilingual auction title |
| `start_date` | ✅ | When bidding opens |
| `end_date` | ✅ | When bidding closes |
| `location_name_en` / `location_name_ar` | ✅ | Viewing location |
| `location_lat` / `location_lng` | Optional | GPS coordinates (Google Maps) |
| `agent_name` | ✅ | Sales agent name |
| `agent_phone` | ✅ | Sales agent phone number |
| `inspection_days` | Optional | JSON array of viewing days |
| `inspection_start_time` / `inspection_end_time` | Optional | Viewing hours |
| `soft_close_max_extension_minutes` | Optional | Max anti-sniping extension (minutes) |

### Auction Statuses

| Status | Constant | Transition | Description |
|--------|----------|-----------|-------------|
| `upcoming` | `STATUS_UPCOMING` | On publish | Visible on frontend, not yet open |
| `active` | `STATUS_ACTIVE` | Auto (when `start_date` reached) | Bidding is open |
| `ended` | `STATUS_ENDED` | Auto (when `end_date` passed) | Bidding closed |
| `cancelled` | `STATUS_CANCELLED` | Manual | Admin cancelled |

### Auto Status Transitions

Status transitions are managed by **scheduled artisan commands** running every minute:

| Command | Schedule | Transition |
|---------|----------|-----------|
| `auction:update-upcoming-to-active` | Every minute | `upcoming` → `active` (when `start_date ≤ now`) |
| `auction:update-active-to-ended` | Every minute | `active` → `ended` (when `end_date ≤ now`) |
| `auction:update-active-to-upcoming` | Every minute | `active` → `upcoming` (if `start_date > now`, safety revert) |

> These run with `withoutOverlapping()->runInBackground()->onOneServer()` to prevent race conditions.

---

## Car Management

### Car Source

Cars are **synced from ERP** via the `CarSyncService`:

| Command | Schedule | What It Does |
|---------|----------|-------------|
| `fetch:cars` | Hourly | Fetch eligible cars from ERP, sync images to S3 |
| `fetch:cars --recheck-without-posts` | Hourly | Re-check cars missing Ta7akum post IDs |

### Car Resource (23KB)

The `CarResource` is the largest Filament resource, managing:

| Feature | Details |
|---------|---------|
| **Car list** | Filterable table with make, model, year, condition, status |
| **Car detail form** | All bilingual fields (title, color, transmission, etc.) |
| **Image management** | Upload/reorder images, mark primary, stored on S3 |
| **Inspection report** | PDF upload, stored on S3 |
| **Auction assignment** | Assign cars to auctions with per-car config |

### Per-Car Auction Configuration

When assigning a car to an auction (via `auction_cars` pivot):

| Field | Required | Description |
|-------|----------|-------------|
| `starting_bid` | ✅ | Minimum first bid |
| `step_amount` | ✅ | Fixed increment per bid |
| `reserve_price` | ✅ | Target/desired price (bids at/above highlighted) |
| `lot_number` | Optional | Lot number within auction |
| `has_accidents` | ✅ | Override accident flag |

### Field Locking

Once bids exist on an auction car, critical fields become **read-only**:

| Locked Field | Reason |
|-------------|--------|
| `starting_bid` | Would invalidate existing bids |
| `bid_increment` | Would change valid bid amounts |
| `min_bid_value` | Would affect minimum |
| `reserve_price` | Auction integrity |

> **Implementation**: `AuctionCar.isLockedForEditing()` checks `$this->bids()->exists()`

---

## User Management

### SiteUser Resource (24.8KB)

| Feature | Details |
|---------|---------|
| **User list** | Phone, name, status, deposit status, registration date |
| **User detail** | Full profile + deposit history |
| **Generate invoice** | Admin can create Sadad invoice for a user |
| **Suspension** | Suspend/unsuspend user accounts |

### Admin Actions by Status

| User Status | Available Actions |
|-------------|-------------------|
| `active` | View, edit, generate invoice, suspend |
| `suspended` | View, unsuspend |
| `pending_verification` | View |

### Account Suspension Flow

```
Admin clicks "Suspend" in Filament
    ↓
user.status → 'suspended'
    ↓
JWTBlacklistService invalidates all tokens
    ↓
User is force-logged out on all devices
    ↓
User cannot log back in while suspended
```

### Deposit Management

| Deposit Status | Admin Can |
|----------------|-----------|
| `draft` | Generate Sadad invoice → status becomes `pending_payment` |
| `pending_payment` | View invoice (cannot create another) |
| `paid` | No deposit actions |
| `refund_requested` | Process refund (via ERP) |

---

## Winner Selection

After an auction ends, admin selects winners per car:

### Process

```
1. Admin opens ended auction in Filament
    ↓
2. Views bid list per car (sorted by amount DESC)
    ↓
3. Bids at/above reserve_price are highlighted
    ↓
4. Admin selects winner (any bidder, not just highest)
    ↓
5. BiddingService.selectWinner() validates:
   - Auction has ended
   - Bids exist on the car
   - Transaction wraps all updates
    ↓
6. AuctionCar updated:
   - winner_user_id = selected user
   - win_date = now
   - status = 'winner_selected'
    ↓
7. ErpService.notifyWinnerSelection() → webhook to ERP:
   POST erp/webhook/auction/set-winner
   { mobile_phone_number, post_id, last_bid_price, currency: "SAR" }
    ↓
8. BidWinNotification WhatsApp sent to winner
```

> **Important**: The winner is **not** automatically the highest bidder. Admin has full discretion. The reserve price check is commented out in code — admin can select any bidder regardless of reserve price.

---

## Audit Trail

The `AuditResource` provides a read-only view of all model changes:

| Feature | Details |
|---------|---------|
| **Library** | `owen-it/laravel-auditing` |
| **Audited Models** | `Auction`, `AuctionCar`, `SiteUser` (all use `AuditableTrait`) |
| **Logged Data** | Old values, new values, user who made change, timestamp |

---

## Monitoring

### Laravel Telescope

| | |
|---|---|
| **URL** | `auction-api.syarah.com/telescope` |
| **Auto-prune** | Hourly (`telescope:prune` scheduled command) |
| **Tracks** | Requests, exceptions, queries, jobs, events, mail, notifications |

# Technical Architecture

> Technical architecture of the Mazad auction platform (mazad.syarah.com), derived from the `auction-system` codebase.

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Backend Framework** | Laravel | 12 | PHP framework, API server |
| **Admin Panel** | Filament | v4 | Admin dashboard (CRUD, wizards, actions) |
| **Frontend Framework** | React | 19 | User-facing SPA |
| **Build Tool** | Vite | — | Frontend bundling & dev server |
| **Styling** | Tailwind CSS | v4 | Utility-first CSS |
| **Real-Time** | Laravel Reverb | — | WebSocket server for live bid updates |
| **WebSocket Client** | Laravel Echo | — | Frontend WebSocket consumer |
| **Auth** | JWT (tymon/jwt-auth) | — | API authentication for site users |
| **Database** | SQLite (dev) / MySQL (prod) | — | Primary data store |
| **File Storage** | Amazon S3 | — | Car images, inspection reports |
| **OTP Service** | Syarah Notifications Service | — | External OTP send/verify API |
| **WhatsApp** | Infobip | — | WhatsApp template messages |
| **Analytics** | Microsoft Clarity | — | Session recording and heatmaps |
| **Payment** | Moyasar + Checkout.com | — | Credit card deposit payments |
| **Monitoring** | Laravel Telescope | — | Request/job/query debugging |
| **Testing** | Pest | — | PHP testing framework |
| **Audit Trail** | owen-it/laravel-auditing | — | Model change auditing |

## Repository Structure

```
auction-system/
├── backend/                    # Laravel 12 application
│   ├── app/
│   │   ├── Console/           # Artisan commands (car fetch, auction status, notifications)
│   │   ├── Events/            # 9 event classes (bids, auctions, broadcasts)
│   │   ├── Filament/          # Admin panel resources (Auction, Car, SiteUser, Audit)
│   │   ├── Http/Controllers/
│   │   │   ├── Api/           # API controllers (Auth, Bidding, AuctionCar, Webhooks)
│   │   │   └── Admin/         # Admin controllers
│   │   ├── Jobs/              # Queue jobs
│   │   ├── Listeners/         # Event listeners
│   │   ├── Models/            # 14 Eloquent models
│   │   ├── Notifications/     # Infobip WhatsApp notification classes
│   │   ├── Services/          # 13 business logic services
│   │   └── Policies/          # Authorization policies
│   ├── database/
│   │   ├── migrations/        # 28 migration files
│   │   └── seeders/           # Test data seeders
│   ├── routes/
│   │   ├── api.php            # All API routes
│   │   ├── channels.php       # WebSocket channel auth
│   │   ├── console.php        # Scheduled tasks
│   │   └── web.php            # Admin/web routes
│   └── tests/                 # Pest test suites
├── frontend/                   # React/Vite SPA (current production)
│   └── src/
│       ├── components/        # Shared UI components (analytics, layout, customUi)
│       ├── core/              # Contexts, hooks, API layer, utils
│       ├── features/          # Feature modules
│       │   ├── auctionListing/   # Home page, filters, car cards
│       │   ├── auctionDetails/   # Car detail page, bidding UI, gallery
│       │   ├── auth/             # Login, OTP, auth context
│       │   ├── deposit/          # Invoice, pending payment, refund modals
│       │   ├── user/             # Profile, favorites, bid history
│       │   ├── privacyPolicy/
│       │   ├── termsAndConditions/
│       │   └── syarahLabs/
│       └── pages/             # Route definitions
└── frontend-nextjs/            # Next.js migration (in progress)
```

## Database Schema

### Core Tables

#### `auctions`
| Column | Type | Description |
|--------|------|-------------|
| `id` | bigint | Primary key |
| `title_en` | string | English title |
| `title_ar` | string | Arabic title |
| `start_date` | datetime | Bidding open time |
| `end_date` | datetime | Bidding close time (extended by soft-close) |
| `original_end_date` | datetime | Original end time before extensions |
| `status` | enum | `upcoming`, `active`, `ended`, `cancelled` |
| `location_name_en/ar` | string | Viewing location |
| `location_lat/lng` | decimal | GPS coordinates |
| `agent_name` | string | Sales agent name |
| `agent_phone` | string | Sales agent phone |
| `inspection_days` | json | Array of days for on-site viewing |
| `inspection_start_time` | string | Viewing start time |
| `inspection_end_time` | string | Viewing end time |
| `soft_close_extension_minutes` | integer | Total minutes extended so far |
| `soft_close_max_extension_minutes` | integer | Max allowed extension minutes |

#### `cars`
| Column | Type | Description |
|--------|------|-------------|
| `id` | bigint | Primary key |
| `external_id` | string | ERP external identifier |
| `post_id` | string | Ta7akum post ID |
| `make_id` / `model_id` | foreign | Car make/model references |
| `year` | integer | Manufacturing year |
| `mileage` | integer | Odometer reading |
| `color_en/ar` | string | Car color |
| `condition` | enum | `new`, `used` |
| `has_accidents` | boolean | Accident history flag |
| `original_price` | integer | ERP price |
| `vin` | string | Vehicle identification number |
| `plate_number_en/ar` | string | License plate |
| `transmission_en/ar` | string | Transmission type |
| `fuel_type_en/ar` | string | Fuel type |
| `engine_size` | string | Engine displacement |
| `drivetrain_en/ar` | string | Drivetrain type |
| `car_options` | json | Array of feature options |
| `inspection_notes` | string | S3 path to inspection PDF |
| `status` | enum | `available`, `sold`, etc. |

#### `auction_cars` (pivot)
| Column | Type | Description |
|--------|------|-------------|
| `auction_id` | foreign | Parent auction |
| `car_id` | foreign | Car reference |
| `lot_number` | integer | Lot number in auction |
| `starting_bid` | integer | Minimum first bid |
| `step_amount` | integer | Fixed bid increment |
| `reserve_price` | integer | Desired/target price |
| `current_bid` | integer | Current highest bid |
| `bid_count` | integer | Total bids placed |
| `status` | enum | `active`, `inactive`, `winner_selected` |
| `winner_user_id` | foreign | Winning bidder |
| `winner_bid_id` | foreign | Winning bid reference |
| `last_bidder_user_id` | foreign | Most recent bidder |
| `has_accidents` | boolean | Override accident flag |
| `start_date` / `end_date` | datetime | Per-car timing (inherits from auction) |

#### `bids`
| Column | Type | Description |
|--------|------|-------------|
| `auction_car_id` | foreign | Auction-car reference |
| `auction_id` | foreign | Auction reference |
| `car_id` | foreign | Car reference |
| `user_id` | foreign | Bidder |
| `amount` | integer | Bid amount |
| `bid_time` | datetime | When bid was placed |
| `status` | enum | `active`, `outbid` |
| `is_testing_bid` | boolean | QA/testing flag |

**Unique constraint**: `(auction_car_id, amount)` — prevents duplicate bid amounts.

#### `site_users`
| Column | Type | Description |
|--------|------|-------------|
| `name` | string | User display name |
| `phone` | string | Saudi mobile number |
| `email` | string | Optional email |
| `status` | enum | `active`, `inactive`, `suspended`, `pending_verification` |
| `deposit_amount` | integer | Deposit amount paid |
| `deposit_status` | enum | `draft`, `paid`, `pending_payment`, `refund_requested`, `cancelled`, `expired`, `refunded` |
| `deposit_payment_method` | enum | `payment_service`, `erp_service` |
| `deposit_transaction_id` | string | Payment reference |
| `deposit_paid_at` | datetime | When deposit was confirmed |
| `deposit_expires_at` | date | Deposit expiry date |
| `language` | string | `ar` or `en` |
| `whatsapp_notifications` | boolean | Opt-in for WhatsApp |
| `push_notifications` | boolean | Opt-in for push |

#### `favorites`
| Column | Type | Description |
|--------|------|-------------|
| `site_user_id` | foreign | User reference |
| `auction_car_id` | foreign | Favorited car |

#### `payment_requests`
| Column | Type | Description |
|--------|------|-------------|
| `site_user_id` | foreign | User reference |
| `invoice_id` | string | Sadad / payment gateway reference |
| `amount` | integer | Payment amount |
| `status` | enum | Payment status |
| `payment_method` | string | `payment_service` or `erp_service` |

---

## Real-Time Architecture

### WebSocket (Laravel Reverb)

The system uses **Laravel Reverb** as a self-hosted WebSocket server for real-time bid updates.

```
┌───────────┐     Place bid     ┌────────────┐     Event dispatched     ┌──────────────┐
│  Bidder   │ ───────────────→ │  Laravel   │ ────────────────────────→│  Reverb WS   │
│  Browser  │                  │  Backend   │                          │  Server      │
└───────────┘                  └────────────┘                          └──────┬───────┘
                                                                             │
                                                                     Broadcast to channel
                                                                             │
                                                                  ┌──────────┴──────────┐
                                                                  ↓                     ↓
                                                          ┌────────────┐        ┌────────────┐
                                                          │  Watcher 1 │        │  Watcher N │
                                                          │  (Echo)    │        │  (Echo)    │
                                                          └────────────┘        └────────────┘
```

**Channel**: `auction-car-room-{auctionCarId}`
**Event**: `.auction-car-data-updated`

When a bid is placed, `NewBidAdded` event fires → listener broadcasts `AuctionCarDataUpdatedBroadcast` to all connected clients watching that car.

### WebSocket Events

| Event Class | Channel | Trigger |
|-------------|---------|---------|
| `AuctionCarDataUpdatedBroadcast` | `auction-car-room-{id}` | Bid placed, data changed |
| `UserDataUpdatedBroadcast` | `private-user-{id}` | Deposit status changed |
| `AuctionGotExtended` | Internal | Soft-close extension triggered |
| `NewBidAdded` | Internal | New bid placed |
| `WinnerSelected` | Internal | Admin selects winner |
| `AuctionCarStarted` | Internal | Car bidding opens |
| `AuctionCarEnded` | Internal | Car bidding closes |
| `AuctionStatusChanged` | Internal | Auction transitions state |

---

## Scheduled Tasks (Artisan Commands)

| Command | Schedule | Purpose |
|---------|----------|---------|
| `fetch:cars` | Hourly | Sync eligible cars from ERP |
| `fetch:cars --recheck-without-posts` | Hourly | Re-check cars missing Ta7akum post IDs |
| `auction:update-upcoming-to-active` | Every minute | Transition auctions to `active` when `start_date` reached |
| `auction:update-active-to-ended` | Every minute | Transition auctions to `ended` when `end_date` passed |
| `auction:update-active-to-upcoming` | Every minute | Revert incorrectly active auctions |
| `notifications:one-day-reminder-before-mazad-starts` | Daily 10:00 AM | WhatsApp reminder 1 day before auction |
| `notifications:one-day-before-mazad-closing-reminder` | Daily 10:00 AM | WhatsApp reminder 1 day before closing |
| `telescope:prune` | Hourly | Clean up Telescope debug data |

---

## Service Layer

| Service | Responsibility |
|---------|---------------|
| `BiddingService` | Place bids with DB locking, outbid previous, trigger soft-close, select winner |
| `AuctionService` | Auction lifecycle queries, start/extend, find upcoming/ending |
| `AuctionCarService` | Car listing, filtering, predefined filters, detail responses |
| `CarSyncService` | Fetch cars from ERP, sync images to S3, match Ta7akum posts |
| `CarSelectionService` | Admin car selection for auction wizard |
| `ErpService` | All ERP integration (55KB) — car fetch, Sadad, winner notification |
| `PaymentService` | Credit card payments via Moyasar/Checkout.com (create session, refund) |
| `OtpService` | OTP send/verify via Syarah Notifications Service |
| `SiteUsersService` | User CRUD, phone normalization, deposit management |
| `FavoriteService` | Toggle favorites with cache (3-day TTL) |
| `SyarahNotificationsService` | WhatsApp messaging via Infobip templates |
| `SyarahService` | Syarah.com API integration |
| `JWTBlacklistService` | Token invalidation on logout/suspension |

---

## Authentication Architecture

### Dual Auth System

| User Type | Auth Method | Guard |
|-----------|-------------|-------|
| **Admin Users** (`users` table) | Filament session auth | `web` |
| **Site Users** (`site_users` table) | JWT token (tymon/jwt-auth) | `api` |
| **Guest Users** | Guest JWT token | `api_or_guest` |

### Guest Token Flow

Anonymous users receive a **guest JWT token** (`POST /api/guest-token`) to browse cars without registering. This token:
- Has `is_guest: true` in claims
- Allows access to `auth.api_or_guest` middleware routes (browse, filter, details)
- Cannot access authenticated routes (bid, favorite, profile)

### Site User Auth Flow

```
1. POST /api/auth/login-or-signup  →  Send OTP (creates user if needed)
                 ↓
2. POST /api/auth/verify-otp       →  Returns JWT token
                 ↓
3. All subsequent requests use Authorization: Bearer <jwt>
```

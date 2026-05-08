# API Reference

> Complete API endpoint catalog for the Mazad auction system, extracted from `backend/routes/api.php`.

## Base URL

| Environment | URL |
|-------------|-----|
| Production | `https://auction-api.syarah.com/api` |
| Local Dev | `http://localhost:9001/api` |

## Authentication

| Method | Header | Usage |
|--------|--------|-------|
| JWT Bearer | `Authorization: Bearer <token>` | Site user authenticated routes |
| Guest Token | `Authorization: Bearer <guest_token>` | Browse-only routes |

---

## Public Routes

### Health Check

| | |
|---|---|
| **Endpoint** | `GET /api/health-check` |
| **Auth** | None |
| **Response** | `{ status: "ok", timestamp: "...", database: "connected" }` |

### Auction Availability

| Endpoint | Auth | Description |
|----------|------|-------------|
| `GET /api/has-active-auctions` | None | Check if any active auctions exist |
| `GET /api/has-auctions` | None | Check if any active OR upcoming auctions exist |

---

## Authentication Routes

### Guest Token

| | |
|---|---|
| **Endpoint** | `POST /api/guest-token` |
| **Auth** | None |
| **Response** | JWT token with `is_guest: true` |

### Login / Register

| | |
|---|---|
| **Endpoint** | `POST /api/auth/login-or-signup` |
| **Auth** | None |
| **Rate Limit** | 20 requests/minute |
| **Body** | `{ phone: "05XXXXXXXX" }` |
| **Behavior** | Sends OTP via notification service. Creates user if phone not found. |

### Verify OTP

| | |
|---|---|
| **Endpoint** | `POST /api/auth/verify-otp` |
| **Auth** | None |
| **Rate Limit** | 20 requests/minute |
| **Body** | `{ phone: "05XXXXXXXX", otp: "123456" }` |
| **Response** | JWT token + user object |

### Broadcast Auth

| | |
|---|---|
| **Endpoint** | `POST /api/auth/broadcast-auth` |
| **Auth** | Bearer JWT |
| **Purpose** | Authenticate WebSocket private channels |

---

## Site User Routes (Authenticated)

### Profile

| Endpoint | Method | Description |
|----------|--------|-------------|
| `GET /api/site-user/me` | GET | Get current user profile |
| `PUT /api/site-user/profile` | PUT | Update user profile |
| `POST /api/site-user/logout` | POST | Logout (invalidate JWT) |
| `POST /api/site-user/refresh` | POST | Refresh JWT token |

### Payment & Deposit

| Endpoint | Method | Description |
|----------|--------|-------------|
| `POST /api/site-user/request-payment` | POST | Request Sadad payment via ERP |
| `POST /api/site-user/create-payment-session` | POST | Create credit card payment session (Moyasar/Checkout.com) |
| `POST /api/site-user/refund-payment` | POST | Request deposit refund |
| `GET /api/site-user/check-deposit-status` | GET | Check current deposit status |

### Favorites

| Endpoint | Method | Description |
|----------|--------|-------------|
| `POST /api/site-user/toggle-favorite` | POST | Add/remove car from favorites (toggle) |
| `GET /api/site-user/list-favorites` | GET | List user's favorite auction cars |

---

## Bidding Routes (Authenticated)

### Place Bid

| | |
|---|---|
| **Endpoint** | `POST /api/bidding/place-bid` |
| **Auth** | Bearer JWT |
| **Rate Limit** | 10 requests/minute |
| **Body** | `{ auction_car_id: 123, amount: 15000 }` |
| **Validations** | User has deposit, auction is active, bid ≥ current + step_amount, not consecutive self-bid |
| **Side Effects** | WebSocket broadcast, outbid marking, soft-close extension check |

---

## Auction Cars Routes (Guest or Authenticated)

All routes require `auth.api_or_guest` middleware (guest token OR JWT). Rate limited to 30 req/min.

### Get Filters

| | |
|---|---|
| **Endpoint** | `GET /api/auctions-cars/get-filters` |
| **Response** | Available filter options (makes, models, years, conditions) |

### Filter Cars

| | |
|---|---|
| **Endpoint** | `GET /api/auctions-cars/filter` |
| **Query Params** | See below |

| Param | Type | Description |
|-------|------|-------------|
| `active_only` | boolean | Only show active auction cars |
| `has_accidents` | boolean | Filter by accident history |
| `make_id` | integer | Filter by car make |
| `model_id` | integer | Filter by car model |
| `year` | integer | Filter by manufacturing year |
| `sort` | string | Sort order |
| `limit` | integer | Results per page |
| `page` | integer | Page number |

### Search Cars

| | |
|---|---|
| **Endpoint** | `GET /api/auctions-cars/search` |
| **Query** | Text search across car titles |

### Car Details

| | |
|---|---|
| **Endpoint** | `GET /api/auctions-cars/details` |
| **Query** | `?id=123` (auction_car_id) |
| **Response** | Full car info, auction details, bid history, images |

### Predefined Filters (Homepage Sections)

| | |
|---|---|
| **Endpoint** | `GET /api/auctions-cars/predefined-filter/{filter}` |

| Filter Value | Description |
|--------------|-------------|
| `recommended-auctions` | Recommended cars for homepage |
| `upcoming-auctions` | Cars in upcoming auctions |
| `finishing-soon` | Cars in auctions ending within 24h |
| `my-bids-auctions` | Cars the user has bid on (auth required) |
| `my-won-auctions` | Cars the user has won (auth required) |
| `highest-bids` | Cars with the most bids |

---

## Webhook Routes

### ERP Webhooks (Inbound)

| Endpoint | Method | Source | Description |
|----------|--------|--------|-------------|
| `POST /api/webhooks/erp/update-deposit-status` | POST | ERP → Auction | Update user deposit after Sadad payment |
| `POST /api/webhooks/erp/car-sold` | POST | ERP → Auction | Delist car that was sold on Syarah.com |

#### Update Deposit Status Payload

```json
{
  "mobile_number": "05XXXXXXXX",
  "status": "payed" | "refunded" | "consumed"
}
```

#### Car Sold Payload

```json
{
  "post_id": "12345",
  "status": "purchased"
}
```

### Payment Webhooks (Inbound)

| Endpoint | Method | Source | Description |
|----------|--------|--------|-------------|
| `POST /api/webhooks/payment/update-payment-status` | POST | Payment Service → Auction | Credit card payment status callback |

---

## Developer Admin Routes

> Internal routes protected by `developer-admin` middleware. Not exposed in production.

| Endpoint | Method | Description |
|----------|--------|-------------|
| `POST /api/dev-admin/delete-user` | POST | Delete a test user |
| `POST /api/dev-admin/select-winner` | POST | Manually select auction winner |
| `POST /api/dev-admin/start-auction` | POST | Force-start an auction |
| `POST /api/dev-admin/extend-auction-time` | POST | Extend auction duration |
| `POST /api/dev-admin/run-scheduled-task/{task_id}` | POST | Trigger a scheduled task manually |

**Available task IDs for manual trigger:**
- `notifications:todays-started-actions`
- `notifications:one-day-before-mazad-closing-reminder`
- `notifications:one-day-reminder-before-mazad-starts`
- `auction:update-upcoming-to-active`
- `auction:update-active-to-ended`

---

## WebSocket Channels

| Channel | Type | Event | Usage |
|---------|------|-------|-------|
| `auction-car-room-{auctionCarId}` | Public | `.auction-car-data-updated` | Live bid updates for all watchers |
| `private-user-{userId}` | Private | `.user-data-updated` | User-specific updates (deposit, etc.) |

### Frontend Integration

```javascript
import Echo from 'laravel-echo';

// Listen for bid updates on a car
Echo.channel(`auction-car-room-${auctionCarId}`)
    .listen('.auction-car-data-updated', (data) => {
        // Update current bid, bid count, etc.
    });

// Listen for user-specific updates (private)
Echo.private(`user-${userId}`)
    .listen('.user-data-updated', (data) => {
        // Update deposit status, etc.
    });
```

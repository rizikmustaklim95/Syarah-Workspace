# Notifications & Events

> Documentation of WhatsApp notification templates (via Infobip), WebSocket real-time events, scheduled notification jobs, and analytics tracking (Microsoft Clarity).
>
> **Backend**: `SyarahNotificationsService`, `app/Notifications/InfobipWhatsappNotifications/`, `routes/console.php`
> **Frontend**: `frontend/src/components/analytics/ClarityTracker`

## Notification Channel: WhatsApp (Infobip)

All user notifications are sent via **WhatsApp** using **Infobip** template messages. The system does NOT use SMS or push notifications — WhatsApp is the sole channel.

### Notification Service Architecture

```
Backend dispatches notification
    ↓
SyarahNotificationsService.sendWhatsappTemplate()
    ↓
Normalizes phone to international format (966XXXXXXXX)
    ↓
POST to Syarah Notifications Service endpoint
    ↓
Notifications Service → Infobip API → WhatsApp delivery
```

> **Implementation**: `SyarahNotificationsService` sends via a centralized Syarah Notifications microservice, which proxies to Infobip. Each notification is a template with dynamic placeholders.

---

## WhatsApp Notification Templates

8 Infobip WhatsApp notification classes exist:

| # | Notification Class | Trigger | Template Placeholders |
|---|-------------------|---------|----------------------|
| 1 | `UserSignupNotification` | User completes OTP verification | User phone |
| 2 | `DepositSuccessNotification` | Deposit payment confirmed (CC or Sadad) | User phone, deposit amount |
| 3 | `MazadStartedNotification` | Auction goes live (status → `active`) | Auction title, start time |
| 4 | `OneDayReminderBeforeMazadStartsNotification` | 1 day before auction start | Auction title, start date |
| 5 | `MazadClosingReminderNotification` | 1 day before auction ends | Auction title, end date |
| 6 | `HigherBidUpdateNotification` | User is outbid by another bidder | Car title, new bid amount, auction URL |
| 7 | `MazadExtendedNotification` | Auction extended via soft-close | New end time |
| 8 | `BidWinNotification` | User wins an auction car | Car title, winning bid amount |

### Template Structure

Each notification extends `BaseInfobipWhatsappNotification` and specifies:
- Infobip template name
- Language (`ar` by default)
- Dynamic placeholders (array)
- Optional header image (car photo)

---

## Notification Opt-In/Opt-Out

| Setting | Model Field | Default |
|---------|------------|---------|
| WhatsApp notifications | `site_user.whatsapp_notifications` | `true` |
| Push notifications | `site_user.push_notifications` | `true` |

- Users can toggle these in their profile
- If WhatsApp is disabled, no WhatsApp templates are sent

---

## Scheduled Notification Jobs

Notifications tied to auction lifecycle are run via Laravel scheduled commands:

| Command | Schedule | What It Does |
|---------|----------|-------------|
| `notifications:one-day-reminder-before-mazad-starts` | Daily at 10:00 AM | Sends WhatsApp to all opted-in users about auctions starting tomorrow |
| `notifications:one-day-before-mazad-closing-reminder` | Daily at 10:00 AM | Sends WhatsApp to users with bids/favorites in auctions ending tomorrow |
| `notifications:todays-started-actions` | On demand (dev-admin) | Sends notifications for auctions that started today |

### Recipients

- **Pre-auction reminders**: All registered users with `whatsapp_notifications = true`
- **Closing reminders**: Users with active bids or favorites in the ending auction
- **Outbid alerts**: Only the specific outbid user

---

## Real-Time WebSocket Events

In addition to WhatsApp, the system uses **WebSocket events** for instant in-app updates:

| Event Class | Channel | Trigger | Data |
|-------------|---------|---------|------|
| `AuctionCarDataUpdatedBroadcast` | `auction-car-room-{id}` | New bid placed | Updated car data (current_bid, bid_count, etc.) |
| `UserDataUpdatedBroadcast` | `private-user-{id}` | Deposit status change | Updated user profile data |
| `AuctionGotExtended` | Internal → broadcast | Soft-close triggered | New end_date |
| `AuctionStatusChanged` | Internal | Status transition | New status |

> **Note**: `WinnerSelected` event exists but is **disabled** ("turned off to avoid event storming" per code comment).

---

## Analytics: Microsoft Clarity

The platform uses **Microsoft Clarity** for analytics — not Mixpanel or Google Analytics.

### Implementation

| Component | File | Purpose |
|-----------|------|---------|
| `ClarityTracker` | `frontend/src/components/analytics/ClarityTracker` | Injects Clarity script |
| Test utils | `frontend/src/core/utils/clarityTestUtils` | Dev-only Clarity debugging |

### What Clarity Tracks

| Feature | Description |
|---------|-------------|
| **Session recordings** | Full user session replay |
| **Heatmaps** | Click/scroll heatmaps |
| **Dead clicks** | Clicks that don't lead to action |
| **Rage clicks** | Repeated frustration clicks |
| **JavaScript errors** | Frontend error tracking |

### Page View Tracking

The frontend tracks page views on route changes:

```javascript
// frontend/src/pages/index.tsx
useEffect(() => {
    trackPageView(location.pathname);
}, [location.pathname]);
```

### Custom Tracking Events

The `useTracking` hook provides:

| Hook Method | Usage |
|-------------|-------|
| `trackPageView(pathname)` | Automatic on route change |
| `trackingEvent(name, properties)` | Custom events (e.g., payment response) |

### Tracked Custom Events

| Event Name | Trigger | Properties |
|------------|---------|------------|
| `cc_payment_response` | Credit card payment callback | `payment_gateway` (checkout.com/moyasar), `payment_amount`, `status` (success/fail), `failure_reason`, `referral_location` |

---

## Notification Configuration

### Syarah Notifications Service

| Config | Env Variable | Description |
|--------|-------------|-------------|
| Endpoint | `SYARAH_NOTIFICATIONS_URL` | Notifications service base URL |
| Token | `SYARAH_NOTIFICATIONS_TOKEN` | Authentication token |
| Enabled | `SYARAH_NOTIFICATIONS_ENABLED` | Feature flag to disable all notifications |
| From Number | `SYARAH_NOTIFICATIONS_FROM_NUMBER` | WhatsApp sender number |

### Infobip Configuration

| Config | Description |
|--------|-------------|
| Template names | Configured per notification class |
| Language | `ar` (Arabic) by default |
| Image headers | Optional car image in WhatsApp message |

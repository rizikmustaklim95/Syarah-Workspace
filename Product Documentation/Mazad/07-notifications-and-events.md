# Mazad — Notifications & Real-Time Events

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

Mazad uses two primary communication channels to keep users informed: WhatsApp messages (via the Infobip integration through Syarah's shared Notifications Service) and real-time WebSocket broadcasts (for instant in-app updates). WhatsApp handles asynchronous, offline-friendly notifications like bid updates and auction reminders, while WebSocket handles the live, in-session experience of watching bids unfold in real time.

Users can opt in or out of WhatsApp notifications through a toggle on their profile page.

---

## WhatsApp Notification Templates

Mazad uses 8 pre-defined WhatsApp message templates, each mapped to a specific moment in the auction lifecycle. All templates are delivered through the Infobip WhatsApp Business API via Syarah's shared Notifications Service. Each template has a unique Infobip template name and ID, and uses placeholder fields that are dynamically filled with auction-specific data.

### Complete Template Catalog

| # | Template | When It's Sent | Who Receives It | Key Placeholders |
|---|---------|---------------|----------------|-----------------|
| 1 | **UserSignupNotification** | User completes OTP verification for the first time | The new user only | — |
| 2 | **DepositSuccessNotification** | Deposit payment is confirmed (CC or Sadad) | The depositor only | — |
| 3 | **MazadStartedNotification** | Auction transitions from "Upcoming" to "Active" | All active registered users | Auction title, platform link |
| 4 | **OneDayReminderBeforeMazadStartsNotification** | 1 day before the auction start date | All active registered users | Start date, platform link |
| 5 | **MazadClosingReminderNotification** | 1 day before the auction end date | All active registered users | End time (formatted AM/PM), platform link |
| 6 | **HigherBidUpdateNotification** | A new bid is placed on a car | All other bidders on that car (not the new bidder) | Car image, car details |
| 7 | **MazadExtendedNotification** | Soft-close triggers an auction time extension | All active registered users | Auction details |
| 8 | **BidWinNotification** | Admin selects a winner for a car | The winning user only | Car image, car details |

### Template Details

#### 1. User Signup — `user_signup`
- **Trigger**: First-time OTP verification
- **Audience**: Individual (the new user)
- **Queue**: Yes (processed asynchronously)
- **Purpose**: Welcome message confirming successful registration

#### 2. Deposit Success — `deposit_success`
- **Trigger**: Deposit payment confirmed via Payment Service webhook or ERPNext Sadad confirmation
- **Audience**: Individual (the depositor)
- **Queue**: Yes
- **Purpose**: Confirms deposit was received and the user can now bid

#### 3. Mazad Started — `mazad_started`
- **Trigger**: The `UpdateUpcomingToActive` scheduled command transitions an auction to "Active"
- **Audience**: All active registered users (bulk send)
- **Queue**: Yes
- **Purpose**: Announces that bidding is now open
- **Approach**: Listener catches the `AuctionCarStarted` event and sends in bulk

#### 4. One-Day Reminder Before Start — `1_day_reminder_start`
- **Trigger**: Scheduled command `notifications:one-day-reminder-before-mazad-starts` finds auctions starting tomorrow
- **Audience**: All active registered users (bulk send)
- **Queue**: Yes
- **Placeholders**: Start date, direct link to platform with `?ref=view_cars`
- **Purpose**: Builds anticipation before an upcoming auction

#### 5. One-Day Closing Reminder — `1_day_reminder_close`
- **Trigger**: Scheduled command `notifications:one-day-before-mazad-closing-reminder` finds auctions ending tomorrow
- **Audience**: All active registered users (bulk send)
- **Queue**: Yes
- **Placeholders**: End time (formatted as `g:i A`, e.g., `3:00 PM`), direct link to platform
- **Purpose**: Creates urgency — last chance to bid before auction closes

#### 6. Higher Bid Update — `higher_bid_update`
- **Trigger**: `ProcessNewBidAdded` listener handles the `NewBidAdded` event
- **Audience**: All other bidders on the specific car (not the person who just bid)
- **Queue**: Yes
- **Placeholders**: Car image (header image), car make, model, and auction details
- **Purpose**: Alerts users they've been outbid, encouraging competitive re-bidding
- **Image**: Includes the car's main photo as a WhatsApp header image

#### 7. Mazad Extended — `mazad_extended`
- **Trigger**: `ProcessAuctionGotExtended` listener handles the `AuctionGotExtended` event (soft-close)
- **Audience**: All active registered users (bulk send)
- **Queue**: Yes
- **Purpose**: Announces extra time has been added — opportunity to place more bids

#### 8. Bid Win — `bid_win`
- **Trigger**: `ProcessWinnerSelected` listener handles the `WinnerSelected` event
- **Audience**: Individual (the winning user only)
- **Queue**: Yes
- **Placeholders**: Car image (header image), car make, model, and auction details
- **Purpose**: Congratulates the winner and begins the post-auction handoff process
- **Image**: Includes the car's main photo as a WhatsApp header image

---

## When Each Notification Is Sent

```mermaid
graph TD
    subgraph "Registration & Deposit"
        R1["User registers"] -->|"Immediate"| N1["1. Signup Welcome"]
        R2["Deposit confirmed"] -->|"Immediate"| N2["2. Deposit Success"]
    end

    subgraph "Pre-Auction"
        S1["1 day before start"] -->|"Scheduled job"| N4["4. One-Day Start Reminder"]
    end

    subgraph "During Auction"
        S2["Auction goes live"] -->|"Auto-transition"| N3["3. Mazad Started"]
        S3["New bid placed"] -->|"Event listener"| N6["6. Higher Bid Update"]
        S4["Soft-close triggered"] -->|"Event listener"| N7["7. Mazad Extended"]
        S5["1 day before end"] -->|"Scheduled job"| N5["5. Closing Reminder"]
    end

    subgraph "Post-Auction"
        S6["Winner selected"] -->|"Admin action"| N8["8. Bid Win"]
    end
```

---

## Scheduled Jobs

Two of the WhatsApp notifications are triggered by scheduled console commands that run on a cron schedule, not by real-time events:

| Command | Schedule | What It Does |
|---------|----------|-------------|
| `notifications:one-day-reminder-before-mazad-starts` | Daily | Finds auctions starting tomorrow and sends reminder to all active users |
| `notifications:one-day-before-mazad-closing-reminder` | Daily | Finds auctions ending tomorrow and sends closing reminder to all active users |

These commands use the `SiteUsersService` to get all active (non-suspended) registered users and the `AuctionService` to find matching auctions. Notifications are sent in bulk using Laravel's `Notification::send()` for better performance rather than individual notifications.

---

## Real-Time WebSocket Events

In addition to WhatsApp, Mazad pushes real-time updates to all users who have the platform open in their browser. These updates happen instantly — within milliseconds of a bid being placed.

### WebSocket Channel Structure

Each auction car has its own WebSocket channel: `auction-car-room-{id}`. When a user views a car detail page, they automatically subscribe to that car's channel. When viewing the homepage, they receive broadcasts for all listed cars.

### Event Catalog

| Event | Channel | Trigger | Frontend Effect |
|-------|---------|---------|----------------|
| **AuctionCarDataUpdatedBroadcast** | `auction-car-room-{id}` | New bid placed | Refreshes bid amount, count, and timer on car cards and detail pages |
| **UserDataUpdatedBroadcast** | User-specific | Deposit status changes | Updates deposit status in header/profile |
| **AuctionCarStarted** | Global | Auction transitions to Active | Listing refreshes, status badges update |
| **AuctionCarEnded** | Global | Auction end time passes | Bidding disabled, status changes to "Ended" |
| **AuctionGotExtended** | All car rooms in auction | Soft-close triggers | Countdown timers update across all cars |
| **AuctionStatusChanged** | Global | Any status transition | Status badges refresh |
| **AuctionStatusUpdateCompleted** | Global | Batch transition finishes | Full listing data refresh |

### Broadcast Behavior

When a broadcast is received on the car detail page, the frontend:
1. Checks if the current user is the one who placed the bid (self-exclusion: if yes, skip — the page already updated via direct API response)
2. Fetches fresh auction details from the API
3. Updates all visual elements: current bid, bid count, countdown, bid history
4. Shows a toast notification with the broadcast message (e.g., "تم استلام مزايدة أعلى بمبلغ 15,500" — "A higher bid of 15,500 was received")

---

## Notification Delivery Architecture

All WhatsApp notifications flow through Syarah's shared Notifications Service — they do not connect directly to Infobip. The flow is:

```mermaid
graph LR
    A["Mazad Backend<br/>(Laravel)"] -->|"Template name + ID<br/>+ placeholders<br/>+ phone number"| B["Syarah Notifications<br/>Service<br/>(Laravel microservice)"]
    B -->|"WhatsApp Business API<br/>request"| C["Infobip<br/>(WhatsApp gateway)"]
    C -->|"WhatsApp message"| D["User's Phone<br/>(WhatsApp)"]
```

Each notification is queued (using Laravel's `ShouldQueue` interface) so that sending notifications doesn't block the main bid processing flow. This is critical for performance — when a bid is placed, the response is returned immediately to the user while WhatsApp notifications to other bidders are processed asynchronously in the background.

---

## Notification Opt-Out

Users can disable WhatsApp notifications from their profile page by unchecking the "WhatsApp Notifications" checkbox. When disabled, the user will not receive any of the 8 WhatsApp templates listed above. However, SMS-based OTP codes for authentication are not affected by this preference — those always send regardless of the setting.

The opt-out preference is stored as `whatsapp_notifications` (boolean) on the user record and is checked before any notification dispatch.

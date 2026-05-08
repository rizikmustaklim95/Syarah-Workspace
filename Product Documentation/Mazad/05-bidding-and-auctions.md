# Mazad — Bidding & Auction Mechanics

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

The bidding system is the core of Mazad — a real-time auction mechanism where users compete for cars through time-limited bidding events. The system uses WebSocket-powered instant updates so all watchers see bids as they happen, database-level locking to prevent race conditions when multiple people bid simultaneously, and an anti-sniping "soft-close" mechanism that extends auctions when last-second bids are placed. After an auction ends, the admin manually selects winners — this is intentionally not automated.

---

## Prerequisites for Bidding

Before a user can place any bid, every one of the following conditions must be true. If any condition is not met, the system blocks the bid and shows the appropriate prompt or error.

| Requirement | What Happens If Not Met |
|-------------|------------------------|
| User is logged in | Login modal appears |
| Deposit is paid (2,000 SAR) | Deposit payment modal appears |
| Account is not suspended | Blocked entirely — force-logged out |
| Auction status is "running" or "ending_soon" | Bid button is disabled |
| Bid amount ≥ current bid + step amount | "Bid too low" — must meet minimum |
| Bid amount is unique | "Bid amount already exists" — no duplicate amounts per car |
| User is not already the winning bidder | Bid button disabled (can't outbid yourself) |

---

## How Bids Work

### Bid Amount Rules

Each auction car has a set of admin-configured bidding parameters that control how bids work:

| Concept | Description | Example |
|---------|-------------|---------|
| **Starting bid** | Minimum first bid. Only relevant when no bids exist | 10,000 SAR |
| **Step amount** | Fixed increment between bids | 500 SAR |
| **Current bid** | Highest bid placed so far | 15,500 SAR |
| **Next valid bid** | = Current bid + Step amount | 16,000 SAR |
| **Reserve price** | Admin's target/desired price — bids meeting or exceeding it are highlighted in the admin panel | 20,000 SAR |

Users can bid higher than the minimum next valid bid by using the increment/decrement buttons in the bidding interface. Each press adds or removes one step amount. However, a user cannot bid below the next valid bid amount.

### What Happens When a Bid Is Placed

When a user taps "Place Bid," the following chain of events occurs:

```mermaid
graph TD
    A["User places bid"] --> B["Backend validates<br/>all prerequisites"]
    B --> C["Database row-level lock<br/>acquired on auction car"]
    C --> D["Bid recorded in database"]
    D --> E["All previous bids<br/>marked as 'Outbid'"]
    E --> F{"Is bid within<br/>last 5 minutes?"}
    F -->|"Yes"| G["Soft-close triggered<br/>→ Auction extended"]
    F -->|"No"| H["No time extension"]
    G --> I["WebSocket broadcast<br/>to all watchers"]
    H --> I
    I --> J["WhatsApp 'Outbid'<br/>sent to all other<br/>bidders on this car"]
    J --> K["Bid response<br/>returned to user"]
```

### Concurrency Protection

Since multiple users can attempt to bid on the same car at the exact same moment, the system uses several layers of protection:

| Protection | How It Works |
|-----------|-------------|
| **Database row lock** | When processing a bid, the system locks the auction car row using a database-level `FOR UPDATE` lock. This ensures only one bid can be processed at a time for any given car |
| **Unique amount constraint** | A database-level unique constraint prevents two bids with the identical amount on the same car, even if they arrive simultaneously |
| **Rate limiting** | Each user is limited to 10 bids per minute to prevent abuse |
| **ConcurrentBiddingException** | If two bids collide despite the lock, a specific exception is thrown and the user sees a warning toast asking them to retry |

---

## Bid Statuses

Every bid on Mazad has one of two statuses:

| Status | Visual | Meaning |
|--------|--------|---------|
| **Active** | ✅ Green | This is currently the highest bid — the bidder is winning |
| **Outbid** | 🔴 Red | A higher bid has been placed — this bid is no longer winning |

When a new bid is placed, the system automatically marks all previous "active" bids for that car as "outbid." There is exactly one "active" bid per car at any time.

---

## Soft-Close (Anti-Sniping Protection)

The soft-close mechanism prevents a common auction problem: users waiting until the very last second to place a bid, leaving no time for others to respond. When a bid is placed within the final minutes of an auction, the system automatically extends the auction to give other bidders a fair chance to respond.

### How It Works

| Parameter | Value |
|-----------|-------|
| **Trigger window** | Last 5 minutes before auction end |
| **Extension per trigger** | 5 minutes added to the end time |
| **Maximum total extension** | Configurable per auction (set by admin) |

### Extension Flow

```mermaid
graph TD
    A["Bid placed within<br/>last 5 minutes"] --> B{"Total extensions<br/>within max limit?"}
    B -->|"Yes"| C["Extend auction<br/>by 5 minutes"]
    B -->|"Max reached"| D["No extension —<br/>auction ends on time"]
    C --> E["Original end time<br/>preserved for reference"]
    E --> F["WebSocket: all car cards<br/>update their countdowns"]
    F --> G["WhatsApp: 'Auction<br/>Extended' sent to<br/>all active users"]
```

### What Gets Tracked During Extension

| Field | Purpose |
|-------|---------|
| **Original end time** | Preserved when the first extension occurs, used for reference |
| **Current end time** | Updated with each extension — this is the effective end time |
| **Total minutes extended** | Running total of all extensions applied |
| **Max extension allowed** | Admin-configured ceiling on total extensions |

When an auction is extended, the system broadcasts an update to every car card in that auction — all connected users see their countdown timers update in real time. A WhatsApp notification ("Auction Extended") is also sent in bulk to all active registered users.

---

## Real-Time Updates (WebSocket Broadcasts)

Mazad uses WebSocket channels to push instant updates to all users viewing auction content. Each auction car has its own channel: `auction-car-room-{id}`. The system fires 9 distinct broadcast events:

| Event | Trigger | What Users See |
|-------|---------|---------------|
| **AuctionCarDataUpdatedBroadcast** | New bid placed | Updated current bid, bid count, countdown on car cards and detail pages |
| **UserDataUpdatedBroadcast** | Deposit status changes | Updated deposit status in profile |
| **AuctionCarStarted** | Auction begins | Status badge changes to "Active" |
| **AuctionCarEnded** | Auction ends | Status badge changes to "Ended," bidding disabled |
| **AuctionGotExtended** | Soft-close triggered | Updated countdown timers across all auction cars |
| **AuctionStatusChanged** | Any auction status transition | Updated status badges |
| **AuctionStatusUpdateCompleted** | Batch status update finishes | Refreshes listing data |
| **NewBidAdded** | Internal event for listeners | Triggers WhatsApp notifications and broadcasts |
| **WinnerSelected** | Admin selects winner | Triggers "You Won" WhatsApp notification |

The `WinnerSelected` broadcast event exists in the codebase but is currently used only for backend notification processing, not for frontend display — to prevent event overload for connected users.

---

## Auction Lifecycle

Every auction goes through a well-defined lifecycle with automatic status transitions managed by scheduled console commands that run every minute.

### Auction Statuses

| Status | Description | Bidding Allowed | How It's Set |
|--------|-------------|:---------------:|-------------|
| **Upcoming** | Published, visible on site, not yet open for bidding | ❌ | Admin publishes auction |
| **Active** | Start time reached — bidding is open | ✅ | Automatic (every minute) |
| **Ended** | End time passed — bidding closed, winner selection available | ❌ | Automatic (every minute) |
| **Cancelled** | Admin manually cancelled the auction | ❌ | Manual admin action |

### Automatic Transitions

Three scheduled commands run every minute to manage status transitions:

| Command | Transition | When |
|---------|-----------|------|
| `UpdateUpcomingToActive` | Upcoming → Active | Start time has been reached |
| `UpdateActiveToEnded` | Active → Ended | End time has passed |
| `UpdateActiveToUpcoming` | Active → Upcoming | Safety revert — if an auction's start time is moved to the future |

```mermaid
stateDiagram-v2
    [*] --> Upcoming : Admin publishes
    Upcoming --> Active : Start time reached (auto, every minute)
    Active --> Ended : End time passed (auto, every minute)
    Active --> Upcoming : Safety revert (auto, every minute)
    Upcoming --> Cancelled : Admin cancels
    Active --> Cancelled : Admin cancels
```

When a status transition occurs, the system fires `AuctionStatusChanged` and `AuctionStatusUpdateCompleted` events, which broadcast updates to all connected clients so status badges update in real time.

---

## Locked Fields During Bidding

Once at least one bid exists on an auction car, the following fields are permanently locked and cannot be changed by the admin. This protects the integrity of existing bids.

| Locked Field | Why It Can't Change |
|-------------|-------------------|
| **Starting bid** | Would invalidate the meaning of the first bid |
| **Step amount** | Would change what constitutes a valid increment |
| **Minimum bid value** | Would affect minimum bid requirements |
| **Reserve price** | Would change the admin's target threshold retroactively |

---

## Winner Selection

After an auction ends, winner selection is a **manual process** — the admin reviews all bids and selects winners for each car individually. This is intentionally not automated to give the operations team full discretion.

### Winner Selection Process

| Step | What Happens |
|------|-------------|
| 1 | Admin opens the ended auction in the admin panel |
| 2 | Views the bid list for each car, sorted from highest to lowest |
| 3 | Bids at or above the reserve price are **visually highlighted** |
| 4 | Admin selects a winner (can be **any bidder**, not necessarily the highest) |
| 5 | System records the winner, winning price, and win date |
| 6 | `WinnerSelected` event fires → triggers listener chain |
| 7 | ERPNext receives webhook with winner phone, post ID, and final price |
| 8 | Winner receives "You Won!" WhatsApp notification with car details |

> **Important**: The admin has **full discretion** on winner selection. The reserve price is a guideline only — the admin can select a bidder below the reserve price if they choose. The highest bidder does not automatically win.

---

## Testing Bids

QA and testing bids are flagged to exclude them from production analytics and reporting. Cars with "QA" or "testing" in their title are automatically detected as test cars, and bids on these cars are marked with an `is_testing_bid` flag in the database.

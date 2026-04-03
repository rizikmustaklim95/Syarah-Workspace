# Mazad — Bidding & Auctions

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

The bidding system is the core of Mazad — a real-time auction mechanism where users place bids on cars, compete with other bidders, and the admin ultimately selects a winner. The system uses WebSocket technology for instant updates and includes anti-sniping protection.

---

## Bidding Prerequisites

Before placing a bid, all of these must be true:

| Requirement | What Happens If Not Met |
|-------------|------------------------|
| User is logged in | Redirected to login modal |
| Deposit is paid | Shown deposit payment modal |
| Account is not suspended | Blocked entirely |
| Auction is currently active | "Auction not currently active" |
| Auction time window is open | "Auction hasn't started" or "Auction ended" |
| Bid amount is valid | "Bid too low" — must be ≥ current bid + step amount |
| Bid amount is unique | "Bid amount already exists" — no duplicate amounts |

---

## Placing a Bid

### Bid Amount Rules

| Concept | Description |
|---------|-------------|
| **Starting bid** | Minimum first bid for the car |
| **Step amount** | Fixed increment between bids (e.g., 500 SAR) |
| **Current bid** | Highest bid so far |
| **Next valid bid** | = Current bid + Step amount |
| **Reserve price** | Admin's target price — bids at or above are highlighted |

Users can bid **higher** than the minimum next valid bid by adjusting the amount counter in increments of the step amount.

### What Happens When a Bid Is Placed

```mermaid
graph TD
    A["User places bid"] --> B["System validates<br/>all prerequisites"]
    B --> C["Row-level database lock<br/>(prevents race conditions)"]
    C --> D["Bid recorded"]
    D --> E["All previous bids<br/>marked as 'Outbid'"]
    E --> F{"Is bid within<br/>last 5 minutes?"}
    F -->|"Yes"| G["Soft-close triggered<br/>→ Auction extended 5 min"]
    F -->|"No"| H["No extension"]
    G --> I["All watchers notified<br/>via WebSocket"]
    H --> I
    I --> J["Outbid user notified<br/>via WhatsApp"]
```

### Concurrency Protection

The system uses database-level locking to handle simultaneous bids:

| Protection | Purpose |
|-----------|---------|
| **Database row lock** | Prevents two bids from being processed simultaneously |
| **Unique amount constraint** | Prevents identical bid amounts on the same car |
| **Rate limit** | 10 bids per minute per user |

---

## Bid Statuses

| Status | Visual | Meaning |
|--------|--------|---------|
| **Active** | ✅ Green | This is the current winning bid |
| **Outbid** | 🔴 Red | A higher bid has been placed |

When a new bid is placed, all previous "active" bids for that car are automatically marked "outbid".

---

## Soft-Close (Anti-Sniping)

Prevents last-second bidding by automatically extending auctions:

### How It Works

| Parameter | Value |
|-----------|-------|
| **Trigger window** | Last 5 minutes before auction end |
| **Extension per trigger** | 5 minutes |
| **Maximum extension** | Configurable per auction (set by admin) |

### Soft-Close Flow

```mermaid
graph TD
    A["Bid placed within<br/>last 5 minutes"] --> B{"Can extend?"}
    B -->|"Yes"| C["Extend auction<br/>by 5 minutes"]
    B -->|"Max reached"| D["No extension —<br/>auction ends on time"]
    C --> E["All watchers see<br/>updated countdown"]
    C --> F["WhatsApp: 'Auction<br/>has been extended'"]
```

### State Tracking

| Field | Purpose |
|-------|---------|
| **Original end time** | Saved on first extension for reference |
| **Current end time** | Updated with each extension |
| **Total minutes extended** | Running total of all extensions |
| **Max extension allowed** | Limit set by admin per auction |

---

## Real-Time Updates (WebSocket)

Every bid triggers instant updates to all users viewing the same car:

```mermaid
graph LR
    A["Bidder places bid"] --> B["Server processes<br/>& validates"]
    B --> C["Broadcast to<br/>all watchers"]
    C --> D["Watcher 1<br/>sees new bid"]
    C --> E["Watcher 2<br/>sees new bid"]
    C --> F["Watcher N<br/>sees new bid"]
```

| What Updates | Description |
|-------------|-------------|
| **Current bid** | New highest bid amount |
| **Bid count** | Incremented total |
| **Countdown** | Updated if soft-close extended |
| **Bid status** | Previous bidder sees "Outbid" |

---

## Locked Fields During Bidding

Once bids exist on an auction car, these fields cannot be changed by admin:

| Locked Field | Reason |
|-------------|--------|
| **Starting bid** | Would invalidate existing bids |
| **Step amount** | Would change valid bid increments |
| **Minimum bid value** | Would affect minimum requirements |
| **Reserve price** | Auction integrity |

---

## Auction Lifecycle

### Auction Statuses

| Status | Description | Bidding Allowed |
|--------|-------------|----------------|
| **Upcoming** | Published, visible on site, not yet open | ❌ |
| **Active** | Start time reached — bidding is open | ✅ |
| **Ended** | End time passed — bidding closed | ❌ |
| **Cancelled** | Admin manually cancelled | ❌ |

### Automatic Status Transitions

Status transitions run automatically every minute:

| Transition | When |
|-----------|------|
| Upcoming → Active | When start time is reached |
| Active → Ended | When end time has passed |
| Active → Upcoming | Safety revert if start time is in the future |

---

## Winner Selection

After an auction ends, the admin selects winners — **this is NOT automatic**.

```mermaid
graph TD
    A["Auction ends"] --> B["Admin opens<br/>ended auction"]
    B --> C["Views all bids<br/>per car (highest first)"]
    C --> D["Bids at/above<br/>reserve price highlighted"]
    D --> E["Admin selects<br/>winner"]
    E --> F["System records<br/>winner + win date"]
    F --> G["ERPNext notified<br/>(winner + price)"]
    F --> H["WhatsApp sent:<br/>'You won the auction!'"]
```

> **Important**: The winner does **not** have to be the highest bidder. Admin has full discretion to select any bidder as the winner.

---

## Testing Bids

QA/testing bids are flagged and excluded from production analytics. Cars with "QA" or "testing" in their title are automatically detected as test cars.

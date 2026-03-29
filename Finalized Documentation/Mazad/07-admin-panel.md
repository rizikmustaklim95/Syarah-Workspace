# Mazad — Admin Panel

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP — Filament framework, 5 resources, 13 services)

---

## Overview

The Mazad admin panel is built on **Laravel Filament** — a full-featured admin framework with CRUD resources, custom pages, and interactive wizard components. It is used by the operations team to create and manage auctions, assign cars via visual selection wizards, manage users, select auction winners, and monitor system activity.

| Attribute | Details |
|-----------|---------|
| **Access** | Separate admin login (not connected to bidder accounts) |
| **Default Admin** | Pre-configured admin account |

---

## Auction Management

### Creating an Auction

Admins create auctions with the following fields:

| Field | Required | Description |
|-------|----------|-------------|
| **Title (Arabic/English)** | ✅ | Bilingual auction name |
| **Start date** | ✅ | When bidding opens |
| **End date** | ✅ | When bidding closes |
| **Location name (Arabic/English)** | ✅ | Where cars can be viewed in person |
| **Map coordinates** | Optional | GPS for map display |
| **Agent name** | ✅ | Sales agent for this auction |
| **Agent phone** | ✅ | Agent contact number |
| **Viewing days** | Optional | Days when physical viewing is available |
| **Viewing hours** | Optional | Start and end times for viewing |
| **Max soft-close extension** | Optional | Maximum anti-sniping extension (minutes) |

### Auction Status Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Upcoming : Admin publishes
    Upcoming --> Active : Start time reached (auto)
    Active --> Ended : End time passed (auto)
    Active --> Upcoming : Safety revert (auto)
    Upcoming --> Cancelled : Admin cancels
    Active --> Cancelled : Admin cancels
```

| Status | How It's Set | Description |
|--------|-------------|-------------|
| **Upcoming** | Admin publishes | Visible on site, bidding not yet open |
| **Active** | Automatic (every minute) | Bidding is open |
| **Ended** | Automatic (every minute) | Bidding closed, winner selection available |
| **Cancelled** | Manual by admin | Auction removed |

---

## Car Management

### Car Source
Cars are **synced hourly from ERPNext** — they are not manually added. The sync targets aged inventory. Admin then manually selects cars for specific auctions using an **interactive car selection wizard** (`CarSelectionService`) with a visual card-based UI.

### What Admin Can Do with Cars

| Feature | Description |
|---------|-------------|
| **View car list** | Filterable table: make, model, year, condition, status |
| **View/edit car details** | All bilingual fields (title, specs, color, etc.) |
| **Manage images** | Upload, reorder, set primary photo (stored in cloud) |
| **Upload inspection report** | PDF report for buyers to download |
| **Assign to auction** | Configure per-car bidding parameters |

### Per-Car Auction Configuration

When assigning a car to an auction:

| Setting | Required | Description |
|---------|----------|-------------|
| **Starting bid** | ✅ | Minimum first bid amount |
| **Step amount** | ✅ | Fixed increment between bids (e.g., 500 SAR) |
| **Reserve price** | ✅ | Target/desired price — bids at or above are highlighted |
| **Lot number** | Optional | Ordering within the auction |
| **Has accidents** | ✅ | Override flag for accident history display |

### Field Locking

Once bids exist on an auction car, these settings are **locked** and cannot be changed:
- Starting bid
- Step amount
- Minimum bid value
- Reserve price

This prevents changes that would invalidate existing bids.

---

## User Management

### What Admin Can Do with Users

| Feature | Description |
|---------|-------------|
| **View user list** | Phone, name, status, deposit status, registration date |
| **View user detail** | Full profile + deposit history |
| **Generate Sadad invoice** | Create a payment invoice for a user's deposit |
| **Suspend account** | Block user — force-logout from all devices |
| **Unsuspend account** | Restore user access |

### Admin Actions by User Status

| User Status | Available Admin Actions |
|-------------|------------------------|
| **Active** | View, edit, generate invoice, suspend |
| **Suspended** | View, unsuspend |
| **Pending Verification** | View only |

### Deposit Management from Admin

| Deposit Status | What Admin Can Do |
|----------------|------------------|
| **Draft** | Generate Sadad invoice → moves to "Pending Payment" |
| **Pending Payment** | View invoice details (cannot create another) |
| **Paid** | No deposit actions needed |
| **Refund Requested** | Process refund via ERP |

---

## Winner Selection

After an auction ends, the admin manually selects winners for each car.

### Winner Selection Process

| Step | Description |
|------|-------------|
| 1 | Admin opens ended auction |
| 2 | Views bid list per car (sorted highest to lowest) |
| 3 | Bids at or above reserve price are **highlighted** |
| 4 | Admin selects winner (can be **any bidder**, not just highest) |
| 5 | System records winner, date, and updates car status |
| 6 | ERPNext notified with winner details and final price |
| 7 | Winner receives "You Won!" WhatsApp notification |

> **Important**: Admin has **full discretion** on winner selection. The reserve price serves as a guideline only — the admin can select a bidder below reserve price.

---

## Audit Trail

All changes to key records are automatically logged:

| What's Tracked | Details |
|---------------|---------|
| **Auctions** | All field changes, status transitions |
| **Auction Cars** | Bid-related updates, configuration changes |
| **Users** | Status changes, deposit updates, suspensions |
| **Logged Data** | Old values, new values, who made the change, timestamp |

---

## System Monitoring

A built-in monitoring dashboard tracks:

| What | Description |
|------|-------------|
| **API requests** | All incoming requests with response times |
| **Exceptions** | Error tracking and stack traces |
| **Database queries** | Query performance analysis |
| **Jobs** | Background job execution and failures |
| **Events** | Event dispatch and listener execution |

Data is automatically cleaned up hourly to maintain performance.

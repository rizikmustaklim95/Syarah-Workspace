# Mazad — My Bids, Favorites & Profile

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## My Bids

The My Bids screen shows all bids the user has placed, with real-time status indicators.

### Bid Display

Each bid entry shows:

| Information | Description |
|-------------|-------------|
| **Car image** | Primary photo |
| **Car title** | Bilingual (Arabic/English) |
| **Make / Model / Year** | Car identification |
| **City** | Car location |
| **Bid amount** | How much the user bid |
| **Bid time** | When the bid was placed |
| **Bid status** | Active (winning) or Outbid |

### Bid Status Indicators

| Status | Visual | Meaning |
|--------|--------|---------|
| **Active** | ✅ Green | User is currently the highest bidder |
| **Outbid** | 🔴 Red | Another user placed a higher bid |

### Views Available

| View | What It Shows |
|------|--------------|
| **All Bids** | Complete bid history, sorted by most recent |
| **Active Bids** | Only bids with "Active" (currently winning) status |
| **My Bids Cars** | Cars the user has bid on |
| **Won Cars** | Cars the user has won |

---

## Favorites (Watchlist)

Users can save cars to a watchlist using the heart icon on car cards.

### How It Works

| Action | Behavior |
|--------|----------|
| **Tap heart** | Toggles: adds if not saved, removes if already saved |
| **Requires login** | Heart icon triggers login for anonymous users |
| **Scope** | Only shows cars in active or upcoming auctions |
| **Auto-cleanup** | Cars from ended/cancelled auctions automatically removed from list |

### Where Hearts Appear
- Homepage car cards
- Car detail page
- Favorites page

---

## Profile

### Profile Information

| Field | Editable? | Notes |
|-------|----------|-------|
| **Phone number** | ❌ Read-only | Set during registration |
| **Name** | ✅ | Display name |
| **Email** | ✅ | Optional |
| **Language** | ✅ | Arabic or English |
| **Deposit status** | ❌ System-managed | See below |
| **Deposit amount** | ❌ System-managed | Amount paid |
| **WhatsApp notifications** | ✅ Toggle | Controls all WhatsApp alerts |
| **Push notifications** | ✅ Toggle | Controls browser push |

### Deposit Status on Profile

| Status | Display | Action Available |
|--------|---------|-----------------|
| **Draft** | No payment initiated | "Pay Deposit" button |
| **Pending Payment** | Awaiting payment | Payment instructions |
| **Paid** | "مؤهل للمزايدة" (Eligible to bid) | "Request Refund" button |
| **Refund Requested** | Refund in progress | No actions available |
| **Refunded** | Deposit returned | "Pay Deposit" again |
| **Cancelled** | Payment cancelled | "Pay Deposit" again |
| **Expired** | Invoice expired | "Pay Deposit" again |

---

## Refund Flow

Users with a paid deposit can request a refund.

```mermaid
graph TD
    A["User taps<br/>'Request Refund'"] --> B["Confirmation dialog:<br/>'Are you sure?'"]
    B --> C["User confirms"]
    C --> D{"Original<br/>payment method"}
    D -->|"Credit Card"| E["Automatic refund<br/>to card"]
    D -->|"Sadad"| F["ERP processes<br/>Sadad refund"]
    E --> G["Status: Refund Requested"]
    F --> G
    G --> H["Refund confirmed"]
    H --> I["Status: Refunded"]
```

### Refund Rules
- While refund is being processed, user **cannot** place any bids
- Refund method matches original payment method (credit card → card refund, Sadad → Sadad refund)
- After refund, user can pay a new deposit to bid again

---

## Account States

| Status | Description | Access |
|--------|-------------|--------|
| **Active** | Normal account | Full access |
| **Inactive** | Deactivated (soft delete) | No access |
| **Suspended** | Admin-blocked | Force-logged out, cannot log back in |
| **Pending Verification** | OTP not yet verified | Limited access |

### Account Suspension

When an admin suspends a user:
1. All active sessions are immediately invalidated
2. User is force-logged out on all devices
3. User cannot log back in while suspended
4. User data is preserved (soft delete)

> **Note**: No notification is sent to the user about suspension.

---

## Support Channels

| Channel | Access Point | Connects To |
|---------|-------------|------------|
| **General Support** | Navbar "Support (الدعم)" button | Customer support team — phone + WhatsApp |
| **Car-Specific Agent** | Car detail page CTA | Per-auction sales agent — direct call |

### Key Distinction
- **General support** = platform help, account issues, deposit questions
- **Car agent** = specific car questions, viewing appointments, condition details

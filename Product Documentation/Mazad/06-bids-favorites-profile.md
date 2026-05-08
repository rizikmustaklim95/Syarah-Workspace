# Mazad — My Bids, Favorites & Profile

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

Once registered, users have access to three personal areas: their bidding history, their favorites watchlist, and their profile page. The profile page acts as a personal dashboard that consolidates all three — showing won cars, active bids, and favorites in carousel previews — alongside account settings and deposit management. All three areas require authentication; accessing them while logged out redirects to the login page with a "return to" parameter.

---

## Profile Page (`/user/profile`)

The profile page is the user's central hub on Mazad. It combines account settings with a summary view of all auction activity in a single, scrollable page split into two visual zones: a dark-themed header for account details and a white-themed body for auction data.

### Account Details (Dark Section)

The top section has a dark background and contains:

| Field | Details | Editable? |
|-------|---------|:---------:|
| **Name** | Display name used in bid history. Includes "Save Changes" button inline | ✅ |
| **Phone** | Saudi phone number (displayed in `05XXXXXXXX` format). Auto-formatted from `966` prefix | ❌ (read-only) |
| **Deposit** | Current deposit amount in SAR with a currency icon | ❌ (read-only) |
| **Deposit Refund** | "Refund" button shown only when deposit is "paid" | ✅ (action) |
| **WhatsApp Notifications** | Checkbox with WhatsApp icon to opt in/out of notifications | ✅ |
| **Invoice Notice** | Sadad payment information, shown if applicable | — |
| **Logout** | Button in the top-right corner to sign out | ✅ (action) |

The profile header also responds to the Syarah Labs "Show Full User Info" flag — when enabled, a debug panel appears showing the complete user JSON object.

### Name Editing

The user's display name can be edited inline. The "Save Changes" link appears next to the input field and is disabled unless the name has actually changed and is not empty. Saving calls the backend API and updates the local state on success. If the API call fails, the name reverts to its original value.

### WhatsApp Notifications Toggle

A checkbox allows the user to opt in or out of WhatsApp notifications. Changes are saved immediately to the backend — there is no separate "Save" button. A success toast confirms the change: "تم تفعيل إشعارات الواتساب بنجاح" (enabled) or "تم إيقاف إشعارات الواتساب بنجاح" (disabled).

### Deposit Refund

When the deposit status is "paid," a "Refund" (استرداد المبلغ) link appears next to the deposit field. Tapping it opens a confirmation dialog (RefundConfirmationDialog) that asks the user to verify they want their deposit back. If confirmed:

1. A `deposit_refund_requested` analytics event is tracked
2. The refund request is sent to the backend API
3. The deposit status changes to "refund_requested"
4. The "Refund" button disappears (no actions available while processing)
5. A success toast confirms the request

---

## Auction Activity Sections (White Section)

Below the dark header, the profile page shows up to three horizontal carousels of car cards, each representing a different relationship the user has with auction cars. If the user has no data in any of these categories, a "No Data — Go Bid" empty state component is shown instead.

### Won Cars (سياراتي الفائزة)

Displayed first and only when the user has won at least one auction. Shows car cards for all cars where this user was selected as the winner by the admin. Provides visual confirmation of successful auction wins.

### My Bids (مزايداتي)

Displays car cards for all cars the user has placed bids on. Limited to the 10 most recent. Includes a "View All" (عرض الكل) link in orange that navigates to the full bidding history page at `/user/bidding-history`.

### Favorites (المفضلة)

Displays car cards for all favorited cars. Limited to the 10 most recent. Includes a "View All" link to the full favorites page at `/user/favorites`. The favorites list updates in real time through a listener hook — when a user adds or removes a favorite from anywhere on the platform (e.g., toggling the heart on a car card in the homepage), the profile page's favorites carousel immediately reflects the change.

---

## My Bids Page (`/user/bidding-history`)

This is a dedicated full-page view showing all cars the user has bid on. It uses the same car card grid layout as the homepage but filtered to only show cars where the user has an active bid history.

Each car card in this view shows the same information as on the homepage — current bid, bid count, status badge, countdown timer — but the user can use the bid status context (winning/outbid) to quickly identify which cars need attention.

| Route | `/[locale]/user/bidding-history` |
|-------|----------------------------------|
| **Auth required** | ✅ — redirects to login if unauthenticated |
| **Data source** | `fetchMyBids()` API |
| **Card format** | Standard auction car cards |

---

## Favorites Page (`/user/favorites`)

A dedicated full-page view showing all cars the user has favorited. Like the bidding history page, it uses the standard car card grid layout.

| Route | `/[locale]/user/favorites` |
|-------|---------------------------|
| **Auth required** | ✅ — redirects to login if unauthenticated |
| **Data source** | `fetchFavoritesAuctions()` API |
| **Card format** | Standard auction car cards |

### How Favorites Work

The favorite (heart) interaction is available on every car card throughout the platform. Its behavior depends on the user's authentication state:

| User State | What Happens When Heart Is Tapped |
|-----------|----------------------------------|
| **Anonymous** | Login modal opens with `referral_location: favorite` |
| **Logged in** | Heart toggles filled/unfilled; API call adds/removes from favorites |

Favorite changes propagate in real-time across all open screens through a listener hook. If a user unfavorites a car from the car detail page, the favorites carousel on the profile page immediately removes that card without needing a page refresh.

---

## Account States & Restrictions

The user's account can be in several states that affect their experience across the entire platform:

| State | Browsing | Bidding | Profile | How It Happens |
|-------|:--------:|:-------:|:-------:|---------------|
| **Active (no deposit)** | ✅ | ❌ Deposit prompt | ✅ | Registration complete, deposit not paid |
| **Active (deposit paid)** | ✅ | ✅ | ✅ | Full access |
| **Active (refund requested)** | ✅ | ❌ | ✅ (limited) | Refund in processing |
| **Active (refunded)** | ✅ | ❌ Deposit prompt | ✅ | Deposit returned, must re-deposit |
| **Suspended** | ❌ | ❌ | ❌ | Admin action — force-logged out |

---

## Loading States

The profile page shows a detailed skeleton placeholder while data is loading. This skeleton precisely mirrors the final layout — including placeholder blocks for the name field, phone field, deposit field, and auction carousels — to prevent layout shifts when data arrives.

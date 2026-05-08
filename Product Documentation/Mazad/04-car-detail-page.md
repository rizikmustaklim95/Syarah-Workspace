# Mazad — Car Detail Page

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

The car detail page is where the actual bidding happens. It is accessed by tapping any car card from the homepage, upcoming auctions, or favorites list. The page URL follows the pattern `/[locale]/auction-car/[id]` (e.g., `/ar/auction-car/42`). It presents comprehensive car information, a photo gallery, an inspection card, auction statistics, and a real-time bidding interface — all organized in a responsive layout that adapts between mobile and desktop screens.

---

## Page Layout

The car detail page uses two completely different layouts depending on screen size:

### Mobile Layout (Single Column)

On mobile, the content stacks vertically in a single column:

1. **Sticky header** — Car title and back button, stays pinned at the top while scrolling
2. **Image gallery** — Full-width photo carousel with swipe navigation
3. **Car title + accident badge** — Large title with red "Damaged" badge if applicable
4. **Inspection info card** — On-site viewing details and sales agent contact
5. **Car specifications** — Full spec table
6. **Inspection report card** — Downloadable PDF inspection report
7. **Auction stats + bidding interface** — Current bid, countdown, bid input
8. **Bid history accordion** — Expandable list of all bids on this car
9. **Mobile CTA** — Fixed-bottom action bar for quick bid access

### Desktop Layout (Two Columns)

On desktop, the page splits into a 8-column / 4-column (2:1) grid:

**Left column (8/12):**
- Image gallery (with thumbnail strip)
- Car specifications
- Bid history accordion

**Right column (4/12):**
- Car title + accident badge
- Inspection info card
- Inspection report card
- Auction stats + bidding interface

---

## Sticky Header

The car detail page has a sticky header that remains fixed at the top of the screen as the user scrolls. This header contains the car title and a back navigation button. The sticky behavior ensures the user always knows which car they're viewing, especially important on long pages with extensive specification lists.

---

## Image Gallery

The gallery displays all photos of the auction car in a carousel format. It shows the primary/main image first, followed by remaining images in the order configured by the admin.

| Feature | Behavior |
|---------|----------|
| **Primary image** | Always shown first, set by admin in the car management panel |
| **Navigation** | Swipe on mobile, arrows on desktop |
| **Thumbnails** | Only shown on desktop layout (hidden on mobile for space) |
| **Missing images** | A placeholder image is displayed when no photos are available |
| **Alt text** | Uses the car title (Arabic or English) for accessibility |

---

## Car Specifications

A comprehensive specification table displays all available details about the car. All specifications are bilingual — the system automatically displays the Arabic or English version based on the user's current language preference.

| Specification | Examples |
|--------------|---------|
| **Make / Model** | Toyota Camry (تويوتا كامري) |
| **Year** | 2023 |
| **Mileage** | 45,000 km |
| **Color** | White (أبيض) |
| **Condition** | New / Used |
| **Accident History** | Yes / No — shown as a prominent red badge when "Yes" |
| **Transmission** | Automatic (أوتوماتيك) |
| **Fuel Type** | Gasoline (بنزين) |
| **Engine Size** | 2.5L |
| **Horsepower** | 203 HP |
| **Drivetrain** | FWD (دفع أمامي) |
| **Seats / Doors** | 5 / 4 |
| **VIN** | Vehicle Identification Number |
| **Plate Number** | License plate |
| **Origin** | Country of manufacture |
| **Car Options** | Panoramic roof, leather seats, navigation, etc. |

---

## Inspection Info Card

This card provides physical viewing information for users who want to see the car in person before bidding. The data is configured per-auction by the admin.

| Field | Example | Action |
|-------|---------|--------|
| **Location** | Warehouse name + GPS coordinates | Opens Google Maps |
| **Viewing days** | Saturday to Thursday | — |
| **Viewing hours** | 9:00 AM – 5:00 PM | — |
| **Agent name** | Sales agent for this auction | — |
| **Agent phone** | Direct phone number | Tap to call CTA |

Tapping the agent phone number triggers a `contact_agent_clicked` analytics event. Tapping the location triggers an `onsite_location_viewed` event. Both events include the full auction car context for attribution.

---

## Inspection Report Card

When an inspection report is available for a car, this card displays a download button. The report is a PDF document stored in cloud storage, linked from the car record. When the user taps to view it, the PDF opens in a new browser tab, and an `inspection_report_viewed` analytics event is tracked.

If no inspection report is available for a car, this card is hidden entirely — there is no empty placeholder.

---

## Auction Statistics Card

This card displays the current state of bidding for the car:

| Stat | Description |
|------|-------------|
| **Current bid** | The highest bid placed so far. Updated in real-time via WebSocket |
| **Starting price** | The minimum first bid amount, shown when no bids have been placed yet |
| **Bid count** | Total number of bids placed on this car |
| **Step amount** | The fixed increment between bids (e.g., 500 SAR) |
| **Reserve price indicator** | Visually highlighted when the current bid reaches or exceeds the admin-set target price |
| **Countdown timer** | Live countdown to auction end. Adjusts automatically when soft-close extends the auction |
| **Status badge** | "Running" / "Ending Soon" / "Upcoming" / "Ended" |

---

## Current Bid Status

For logged-in users, a status indicator shows whether the user's last bid on this car is currently winning or has been outbid:

| Status | Visual | Meaning |
|--------|--------|---------|
| **Winning** | ✅ Green | The user's bid is the current highest — they are winning |
| **Outbid** | 🔴 Red | Someone else has placed a higher bid |

This indicator only appears for authenticated users who have placed at least one bid on this car.

---

## Bidding Interface

The bidding interface is the most critical interactive element on the page. It consists of an amount counter and a "Place Bid" button.

### Amount Counter

The bid amount starts at the next valid bid (current bid + step amount). Users can increase the amount using increment/decrement buttons, which adjust the value in steps of the step amount. Users can bid higher than the minimum, but they cannot bid lower.

### Bid Eligibility Rules

The "Place Bid" button is enabled only when ALL of the following conditions are true:

| Condition | What Happens If Not Met |
|-----------|------------------------|
| Auction status is "running" or "ending_soon" | Button is disabled |
| User is not already the winning bidder | Button is disabled (you can't outbid yourself) |
| Bid amount ≥ current bid | Button is disabled |
| A bid is not currently being processed | Button is disabled (prevents double-submission) |

### What Happens When a Bid Is Placed

When the user taps "Place Bid":

1. A `bid_submit` event is tracked with the bid amount, auction car details, and time remaining
2. The bid is sent to the backend API
3. **On success**: A `bid_successful` event fires, a success toast appears, and the page refreshes auction details to show the updated bid
4. **On failure**: A `bid_failed` event fires with the failure reason. The system handles three specific error types:
   - **ConcurrentBiddingException** — Another bid was processed at the exact same moment (warning toast)
   - **Validation422Exception** — Invalid bid amount, duplicate amount, or other validation failure (error toast)
   - **General errors** — Unexpected failures (generic error toast)

---

## Bid History Accordion

An expandable accordion section shows the complete list of bids placed on this car, sorted from most recent to oldest. Each bid entry displays:

| Field | Description |
|-------|-------------|
| **Price** | Bid amount, formatted with locale-appropriate number formatting |
| **Date** | Human-readable timestamp (e.g., "منذ 5 دقائق" / "5 minutes ago") |
| **User** | Bidder's display name, or "Anonymous Bidder" if no name is set |
| **Status** | "Active" (winning) or "Outbid" |

---

## Real-Time Updates (WebSocket)

The car detail page maintains a real-time WebSocket connection to channel `auction-car-room-{id}`. When any other user places a bid on the same car, the system broadcasts an `auction-car-data-updated` event. Upon receiving this event:

1. The page fetches fresh auction details from the API
2. All statistics (current bid, bid count, countdown, bid history) are updated
3. A success toast notification appears showing the update message
4. The bidding interface adjusts the minimum next bid amount

If the currently logged-in user is the one who placed the bid, the broadcast is ignored (since the page already updated from the direct API response).

---

## Mobile CTA (Fixed Bottom Bar)

On mobile screens, a fixed-position call-to-action bar sits at the bottom of the screen. This bar provides quick access to the bid action without scrolling back to the bidding interface. The behavior adapts based on the user's authentication and deposit status, triggering the appropriate modal flow (login, deposit, or direct bid) when tapped.

---

## Recommended Cars

At the bottom of every car detail page, a "Suggested Cars" section displays other auction cars that might interest the user. This section includes:

- A title: "سيارات مقترحة" (Suggested Cars)
- A subtitle: "تصفح المزيد من السيارات" (Browse more cars)
- A carousel of car cards from the same or related auctions
- A "View All" link back to the homepage

---

## Error Handling

| Scenario | User Experience |
|----------|----------------|
| **Car not found** | 404 Not Found page |
| **Unauthorized auction** | 403 — redirected to Not Found |
| **Loading** | Full-page skeleton matching the exact layout of the detail page |
| **API error on load** | Error toast notification with retry option |

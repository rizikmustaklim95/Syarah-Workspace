# Mazad — Browsing & Car Details

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Homepage & Browsing

### Access Control

| User Type | Can Browse | Can Bid | How |
|-----------|-----------|---------|-----|
| **Anonymous** | ✅ | ❌ | Automatic guest access — no registration needed |
| **Logged in (no deposit)** | ✅ | ❌ | Full browsing, prompted to pay deposit to bid |
| **Logged in (deposit paid)** | ✅ | ✅ | Full access |

### Navigation

| Element | Description |
|---------|-------------|
| **Home (الرئيسية)** | Main auction listings page |
| **My Bids (مزايداتي)** | Bid history (requires login) |
| **Favorites (المفضلة)** | Saved cars watchlist (requires login) |
| **Support (الدعم)** | Phone + WhatsApp support contact |
| **Login / Profile** | Registration or profile access |
| **Language toggle** | Switch between Arabic and English |

### Hero Section

A banner carousel at the top of the homepage with a primary CTA:

```mermaid
graph TD
    A["User taps<br/>'Start Now'"] --> B{"Logged in?"}
    B -->|"No"| C["Show login modal<br/>→ OTP verification"]
    B -->|"Yes"| D{"Has deposit?"}
    D -->|"No"| E["Show deposit modal<br/>→ Payment flow"]
    D -->|"Yes"| F["Scroll to<br/>active auction cars"]
```

---

## Filtering & Search

### Filter Bar

Filters are displayed below the hero banner and populated dynamically from the backend:

| Filter | Type | Description |
|--------|------|-------------|
| **Make (الماركة)** | Searchable dropdown | Toyota, Hyundai, etc. |
| **Type (الفئة)** | Dropdown (depends on Make) | Camry, Elantra, etc. |
| **Year (الموديل)** | Range or dropdown | 2020, 2021, etc. |
| **Condition (الحالة)** | Toggle | New / Used / Damaged |

### Homepage Sections (Predefined Filters)

| Section | What It Shows |
|---------|--------------|
| **Recommended** | Curated auction recommendations |
| **Coming Soon** | Cars in upcoming auctions |
| **Ending Soon** | Cars in auctions closing within 24 hours |
| **Highest Bids** | Cars with the most bidding activity |
| **My Bids** | Cars the logged-in user has bid on |
| **Won** | Cars the user has won |

### Search

Text search across car titles in both Arabic and English.

### Empty State

When no auctions are active, the homepage shows a "No auctions currently" message with upcoming auction information if available.

---

## Car Card

Each car appears as a card on listing pages:

| Element | Description |
|---------|-------------|
| **Main image** | Primary car photo |
| **Title** | Bilingual car title (Arabic or English based on user locale) |
| **Year** | Manufacturing year |
| **Condition badge** | "New" or "Used" |
| **Accident badge** | Red "Damaged" badge if the car has accident history |
| **Current bid** | Highest bid amount (real-time WebSocket updates) |
| **Bid count** | Total number of bids placed |
| **Starting price** | Shown if no bids yet |
| **Auction status** | Live / Upcoming / Ended badge |
| **Favorite icon** | Heart toggle to add/remove from watchlist |
| **Countdown timer** | Time remaining until auction ends |

---

## Car Detail Page

Accessed by tapping a car card. Shows full car information and bidding interface.

### Car Specifications

| Spec | Examples |
|------|---------|
| **Make / Model** | Toyota Camry (تويوتا كامري) |
| **Year** | 2023 |
| **Mileage** | 45,000 km |
| **Color** | White (أبيض) |
| **Condition** | New / Used |
| **Accident History** | Yes / No |
| **Transmission** | Automatic (أوتوماتيك) |
| **Fuel Type** | Gasoline (بنزين) |
| **Engine Size** | 2.5L |
| **Horsepower** | 203 HP |
| **Drivetrain** | FWD (دفع أمامي) |
| **Seats / Doors** | 5 / 4 |
| **VIN** | Vehicle Identification Number |
| **Plate Number** | License plate |
| **Origin** | Country of manufacture |
| **Car Options** | Panoramic roof, leather seats, etc. |

All specifications are bilingual (Arabic/English) with automatic locale-based display.

### Image Gallery

- Full photo carousel with zoom and lightbox
- Primary photo shown first, remaining in configured order
- Placeholder shown when no images are available

### Inspection Report

- Downloadable PDF inspection report (when available)
- Stored in cloud storage, linked from the car record
- Hidden when no report exists

### Auction Stats

| Stat | Description |
|------|-------------|
| **Current bid** | Highest bid so far |
| **Starting price** | Minimum first bid (shown if no bids yet) |
| **Bid count** | Total bids placed |
| **Step amount** | Fixed increment per bid |
| **Reserve price indicator** | Highlighted when current bid reaches the target price |
| **Countdown timer** | Updates in real-time (adjusts with soft-close extensions) |
| **Status badge** | Active / Upcoming / Ended |

### Physical Viewing Information

Admin-configured on-site viewing details:

| Field | Example |
|-------|---------|
| **Location** | Warehouse name + map coordinates |
| **Viewing days** | Saturday to Thursday |
| **Viewing hours** | 9:00 AM – 5:00 PM |
| **Agent name** | Contact person for the auction |
| **Agent phone** | Direct call CTA |

---

## Support Channels

| Channel | Where | Connects To |
|---------|-------|------------|
| **Support (الدعم)** | Navigation bar | General customer support (phone + WhatsApp) |
| **Call Agent** | Car detail page | Per-auction sales agent for car-specific questions |

---

## Recommended Cars

At the bottom of the car detail page, a list of similar/recommended auction cars is displayed based on the "recommended auctions" filter.

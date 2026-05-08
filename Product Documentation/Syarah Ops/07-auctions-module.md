# Doc 07 — Auctions Module

> **Audience**: Auction Inspectors, Auction Operations, Operations Managers  
> **Last verified against**: `syarahops` codebase — `auctions/` (3 sub-packages: auctionslist, carinfodetails, inspectionslist), `core/data/network/ApiErp.kt` (GET_AUCTIONS, RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2)

---

## What This Document Covers

This document explains the Auctions module in Syarah Ops — how the app connects to Syarah's auction operations, displaying auction car listings, showing car details, and managing auction-specific inspections. The auctions module bridges Syarah Ops with auction activities that may feed into the **Mazad** platform, with all data sourced from **ERPNext** via `syarahconnector` endpoints.

---

## 1. Module Overview

The Auctions module provides three core capabilities:

| Screen | Purpose |
|--------|---------|
| **Auctions List** | Browse active auctions and their cars |
| **Car Info Details** | View complete car information and inspection eligibility |
| **Inspections List** | Track auction-specific inspections and their results |

The module is accessed from the **More** tab on the home screen. It uses the ERPNext backend via `GET_AUCTIONS` (`retrieve_auctions_information_v2`) to load auction data.

---

## 2. Auctions List — Browsing Active Auctions (11 KB Screen, 10 KB ViewModel)

### What You See

The **Auctions Screen** displays a list of active auctions, each showing:

| Field | Description |
|-------|------------|
| **Auction name/title** | Identifier for the auction event |
| **Number of cars** | How many cars are in this auction |
| **Status** | Active, upcoming, or closed |
| **Date/time** | When the auction takes place |

### Auction Item Cards (5 KB)

Each auction card (`AuctionItem.kt` — 5 KB) renders a compact view showing key auction details at a glance. Tapping a card navigates to that auction's car listings.

### Content Section (10 KB)

The **Content Section** manages the layout and rendering of the auction list, handling:
- Empty state when no auctions are available.
- Loading state during data fetch.
- Error state with retry capability.

### Filtering (6 KB)

The **Filters Bottom Sheet** provides advanced filtering:

| Filter | Description |
|--------|------------|
| **Auction status** | Active, upcoming, closed |
| **Date range** | Filter by auction date |
| **Car count range** | Filter by number of cars |

### Navigation Effects (1 KB)

`HandleScreenEffects.kt` manages navigation after user actions:
- Opening a specific auction.
- Handling errors from the ERPNext API.
- Managing state transitions (loading → success/error).

---

## 3. Car Info Details — Viewing Auction Cars (8 KB Screen, 10 KB ViewModel)

### What You See

The **Car Info Details Screen** shows complete information about a specific car within an auction:

### Car Info Table (4 KB)

A structured table presenting:

| Data | Description |
|------|------------|
| **Make, Model, Year** | Car identification |
| **VIN** | Vehicle identification number |
| **Color** | Exterior color |
| **Mileage** | Odometer reading |
| **Condition** | Current assessed condition |
| **Location** | Where the car is physically located |
| **Auction reference** | Which auction this car belongs to |
| **Inspection status** | Whether the car has been inspected |

### Content Section (3 KB)

Manages the layout, loading states, and content rendering for the car details view.

### Inspection Eligibility Check

When opening a car's details, the system checks whether the car is **eligible for inspection**. This check is critical because not all auction cars can be inspected at any time.

#### The "Cannot Inspect" Flow (4 KB)

If the car cannot be inspected, the **CanNotInspect Bottom Sheet** appears, requiring:

1. **A reason must be selected**: The inspector must choose from a predefined list why inspection is not possible. Examples:
   - Car not physically available at the location.
   - Car already inspected recently (within a defined window).
   - Car has an active inspection in progress by another inspector.
   - Special conditions or holds on the car.

2. **Submission**: The selected reason is submitted to ERPNext, recording why the inspection was skipped. This prevents cars from being silently skipped without accountability.

#### When Inspection IS Eligible

If the car passes eligibility checks, a **"Start Inspection"** button appears. Tapping it opens the **ERP Inspection Flow** (Doc 03) with all car data pre-loaded from the auction context. This means:
- The ERP Inspection Flow receives the car's information and auction reference.
- The inspection follows the same process as any ERP inspection.
- Results are linked back to the auction car record.

### Purchase Opportunities

The `RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2` endpoint manages purchase opportunity data associated with auction cars. This connects the inspection results to business decisions:
- Inspection → determines car condition and grade.
- Condition + grade → informs purchase pricing.
- Purchase decision → feeds into ERPNext's procurement workflow.

---

## 4. Inspections List — Tracking Auction Inspections (8 KB Screen, 10 KB ViewModel)

### What You See

The **Inspections List Screen** shows all inspections associated with a specific auction, loaded from ERPNext.

### Inspection Item Cards (9 KB)

Each inspection card (`InspectionItem.kt` — 9 KB) is the most detailed card in the auctions module, showing:

| Field | Description |
|-------|------------|
| **Car details** | Make, model, year — which car was inspected |
| **Inspector** | Who performed the inspection |
| **Inspection date/time** | When the inspection was conducted |
| **Inspection status** | Draft, submitted, reviewed, etc. |
| **Grade/Category** | If categorized — A, B, C, D |
| **Eligibility flags** | Whether the car met auction eligibility criteria |

### Search & Filter Bar (4 KB)

A dedicated search and filter bar at the top of the screen allows:
- Text search: Find inspections by car name, VIN, or inspector.
- Quick filters: Show only specific statuses.

### Filters Bottom Sheet (5 KB)

The **Inspections Filters Bottom Sheet** provides:

| Filter | Description |
|--------|------------|
| **Inspection status** | Draft, submitted, reviewed |
| **Category/Grade** | A, B, C, D |
| **Inspector** | Filter by who performed the inspection |
| **Date range** | When the inspection was conducted |

### Content Section (4 KB)

Manages list rendering, empty/loading/error states, and pagination for the inspections list.

---

## 5. Relationship to Mazad

While the Auctions module in Syarah Ops covers the **operational side** of auctions (inspecting cars, assessing condition, recording eligibility), the **Mazad** platform handles the **buyer-facing** auction experience. The connection flow is:

```
Syarah Ops (Auctions Module)      →    ERPNext             →    Mazad Platform
─────────────────────────────           ──────────                ─────────────
Inspector inspects auction car    →    Stores inspection    →    Listing shows
Inspector grades car (A/B/C/D)   →    Updates condition    →    condition grade
Inspector submits photos          →    Archives results     →    Photos available
"Cannot inspect" reason logged    →    Track skip reasons   →    Car excluded
```

Syarah Ops is the **data entry point** — inspectors create the quality data that eventually influences how auction cars appear to buyers on Mazad.

---

## 6. ERPNext API Endpoints — Auctions Module

| Endpoint | API Method | Purpose |
|----------|-----------|---------|
| `GET_AUCTIONS` | `retrieve_auctions_information_v2` | Load active auctions and their cars |
| `RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2` | `retrieve_and_update_purchase_opportunity_information_v2` | Manage purchase opportunity data |
| ERP Inspection endpoints | See Doc 03 | All inspection-related API calls |

All routed through `erp.ta7akum.com` (production) via `syarahconnector.api_helper.mobile_api.*`.

---

## 7. Auctions Flow Map

```
Auctions (from More tab)
  │
  ├─→ Auctions List (11KB)
  │     ├─→ Filter by status/date (6KB bottom sheet)
  │     └─→ Tap auction → Car listing for that auction
  │
  ├─→ Car Info Details (8KB)
  │     ├─→ Car Info Table (4KB) — all car data
  │     ├─→ Eligibility Check
  │     │     ├─→ ✅ Eligible → "Start Inspection" → ERP Inspection Flow (Doc 03)
  │     │     └─→ ❌ Not Eligible → "Cannot Inspect" Bottom Sheet (4KB)
  │     │           ├─→ Select reason from list
  │     │           └─→ Submit reason to ERPNext
  │     └─→ Purchase Opportunities
  │           └─→ RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2
  │
  └─→ Inspections List (8KB)
        ├─→ Search & Filter Bar (4KB)
        ├─→ Filters Bottom Sheet (5KB)
        └─→ Inspection Item Cards (9KB each)
              ├─→ Car, inspector, date, status, grade
              └─→ Tap → Full inspection details
```

---

## 8. Key Business Rules

| Rule | Detail |
|------|--------|
| **ERPNext data source** | All auction data comes from ERPNext via `GET_AUCTIONS`. Auctions are managed in ERPNext. |
| **Eligibility enforcement** | Not all auction cars can be inspected at all times. The CanNotInspect bottom sheet (4 KB) requires a reason when inspection is blocked. |
| **Reason tracking** | Every skipped inspection is logged with a reason, creating an audit trail for operational accountability. |
| **Bridges to ERP Inspection** | Auction inspections use the full ERP Inspection Flow (Doc 03). There's no separate "auction inspection" — it's the same system with auction context pre-loaded. |
| **Purchase opportunity link** | Inspection results feed into purchase opportunity decisions via `RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2`. |
| **Data feeds Mazad** | Inspection data, grades, and photos ultimately appear on the Mazad buyer-facing platform through ERPNext. |
| **Cannot inspect ≠ skip** | "Cannot Inspect" is a structured action with accountability — different from simply skipping a car. |

---

*Verified against: `syarahops` repository feature packages — `auctions/auctionslist/` (AuctionsScreen.kt 11KB, AuctionsViewModel.kt 10KB, ContentSection.kt 10KB, AuctionItem.kt 5KB, FiltersBottomSheet.kt 6KB, HandleScreenEffects.kt 1KB), `auctions/carinfodetails/` (CarInfoDetailsScreen.kt 8KB, CarInfoDetailsViewModel.kt 10KB, ContentSection.kt 3KB, CarInfoTable.kt 4KB, CanNotInspectBottomSheet.kt 4KB), `auctions/inspectionslist/` (InspectionsListScreen.kt 8KB, InspectionsListViewModel.kt 10KB, InspectionItem.kt 9KB, FiltersBottomSheet.kt 5KB, SearchAndFilterBar.kt 4KB, ContentSection.kt 4KB), `core/data/network/ApiErp.kt` (GET_AUCTIONS, RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2).*

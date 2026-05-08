# Car Details Page

> Documentation of the car detail page on mazad.syarah.com — gallery, specifications, inspection report, bidding interface, and support.
>
> **Frontend**: `frontend/src/features/auctionDetails/` — `index.tsx` (13.9KB) + 14 components
> **Backend**: `AuctionCarController.details()`, `AuctionCarService`

## Route & API

| | |
|---|---|
| **URL Pattern** | `mazad.syarah.com/c/{auction_car_id}` |
| **Frontend Route** | `ROUTES.AUCTIONS.AUCTION_CAR_DETAILS` |
| **API Endpoint** | `GET /api/auctions-cars/details?id={auction_car_id}` |
| **Auth** | `auth.api_or_guest` (guest token OR JWT) |

## Page Layout (Components)

The detail page is composed of 14 specialized components:

| Component | Purpose |
|-----------|---------|
| `Gallery` | Image carousel with zoom/lightbox (14.6KB) |
| `AuctionDetailsHeader` | Auction title, countdown, status badges |
| `CarInfo` | Full car specs table (9KB) |
| `AuctionStatsCard` | Bid count, current price, auction timing |
| `BiddingInterface` | Place bid UI with amount counter |
| `CurrentBidStatus` | Current bid display with real-time updates |
| `AmountCounter` | +/- bid increment selector |
| `BidHistoryAccordion` | Expandable list of all bids |
| `CarAccidentStatusBadge` | Damaged/clean title badge |
| `InspectionInfoCard` | Location, agent info, inspection days/times |
| `InspectionReportCard` | PDF inspection report download link |
| `SupportModal` | Contact agent/support popup |
| `MobileCTA` | Sticky bottom CTA on mobile |
| `RecommendedList` | Related/similar cars section |

---

## Image Gallery

| Feature | Implementation |
|---------|---------------|
| **Source** | Amazon S3: `{env}/cars/{car.external_id}/{filename}` |
| **Primary image** | `CarImage.is_primary = true` shown first |
| **Sort order** | Primary → then by `order` ASC |
| **Placeholder** | If no images, shows `CarImage.getImagePlaceholder()` |
| **Formats** | `getImagesUrls()` returns array of full S3 URLs |

> **Implementation**: `Car.getImagesUrls()` and `Car.getMainImageUrl()` build S3 paths using `Storage::disk('s3')->url()`.

---

## Car Specifications

Data comes from the `cars` table, all bilingual (Arabic/English):

| Spec | Fields | Example |
|------|--------|---------|
| **Make** | `make.name_ar` / `make.name_en` | تويوتا / Toyota |
| **Model** | `model.name_ar` / `model.name_en` | كامري / Camry |
| **Year** | `year` | 2023 |
| **Mileage** | `mileage` | 45,000 km |
| **Color** | `color_ar` / `color_en` | أبيض / White |
| **Condition** | `condition` | `new` or `used` |
| **Accident History** | `has_accidents` (boolean) | Yes / No |
| **Transmission** | `transmission_ar` / `transmission_en` | أوتوماتيك / Automatic |
| **Fuel Type** | `fuel_type_ar` / `fuel_type_en` | بنزين / Gasoline |
| **Engine Size** | `engine_size` | 2.5L |
| **Horsepower** | `power_hp` | 203 HP |
| **Drivetrain** | `drivetrain_ar` / `drivetrain_en` | دفع أمامي / FWD |
| **Seats / Doors** | `seats`, `doors` | 5 / 4 |
| **VIN** | `vin` | Vehicle identification number |
| **Plate Number** | `plate_number_ar` / `plate_number_en` | License plate |
| **Origin** | `origin_ar` / `origin_en` | Country of manufacture |
| **Car Options** | `car_options` (JSON array) | Panoramic roof, leather seats, etc. |

### Title Display

Cars have bilingual titles (`title_ar`, `title_en`). The `Car.getTitle(locale)` method returns the appropriate one with fallback:
- Arabic locale → `title_ar` (fallback to `title_en`)
- English locale → `title_en` (fallback to `title_ar`)

---

## Inspection Report

| | |
|---|---|
| **Storage** | S3: `{env}/inspections/{car.external_id}/{filename}` |
| **Field** | `car.inspection_notes` (stores just the filename) |
| **URL** | Built via `Car.getInspectionUrl()` using `Storage::disk('s3')->url()` |
| **Component** | `InspectionReportCard` — download link to PDF |

If no inspection report exists, the card is hidden.

---

## Auction Stats Card

Displays real-time auction info:

| Stat | Source |
|------|--------|
| **Current bid** | `auction_car.current_bid` |
| **Starting price** | `auction_car.starting_bid` (shown if no bids) |
| **Bid count** | `auction_car.bid_count` |
| **Step amount** | `auction_car.step_amount` |
| **Reserve price indicator** | Highlighted when `current_bid ≥ reserve_price` |
| **Countdown timer** | Calculated from `auction.end_date` (updates with soft-close) |
| **Status badge** | Active / Upcoming / Ended |

---

## Inspection Info Card

Shows on-site viewing details configured by admin:

| Field | Source |
|-------|--------|
| **Location name** | `auction.location_name_ar/en` |
| **Map coordinates** | `auction.location_lat`, `auction.location_lng` |
| **Viewing days** | `auction.inspection_days` (JSON array of day names) |
| **Viewing times** | `auction.inspection_start_time` — `auction.inspection_end_time` |
| **Agent name** | `auction.agent_name` |
| **Agent phone** | `auction.agent_phone` → "Call Agent" CTA |

### Day Range Formatting

The `Auction.getInspectionDaysFormatted()` method intelligently formats day ranges:
- `["saturday", "sunday", "monday", "tuesday", "wednesday", "thursday"]` → "من السبت إلى الخميس"
- `["sunday", "monday"]` → "الأحد والإثنين"
- `["wednesday"]` → "الأربعاء"

---

## Support Modal

The `SupportModal` component (4.4KB) provides two support channels:

| Channel | Contact | Purpose |
|---------|---------|---------|
| **Phone** | Agent's phone number | Direct call to auction agent |
| **WhatsApp** | Opens WhatsApp chat | Chat with customer support |

> This is the **per-car agent** contact (from auction config), different from the navbar customer support.

---

## Recommended Cars

The `RecommendedList` component shows related auction cars at the bottom of the page, using the `recommended-auctions` predefined filter.

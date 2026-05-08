# Syarah KMP — Car Detail Page (VDP)

> What the user sees when they tap on a car listing — the Vehicle Detail Page.

## Screen Overview

The car detail page (`DetailsFlow.Details`) is powered by `DetailsViewModel` (35KB) and renders a rich, scrollable list of content sections. It's one of the most feature-rich screens in the app.

---

## Content Sections (in scroll order)

The detail page is built as a dynamic list of `DetailsItem` entries, assembled based on what data is available for each car:

| # | Section | Key | What it Shows |
|---|---------|-----|--------------|
| 1 | **Image Slider** | `key_image_slider` | Full-width photo carousel with swipe (via `DetailsImageSliderView`) |
| 2 | **Title** | `key_title` | Car make, model, year, trim |
| 3 | **Price** | `key_price` | Cash price, finance installment preview |
| 4 | **BNPL Options** | `key_bnpl_options` | Buy Now Pay Later (Tamara widget integration) |
| 5 | **Mini Features** | `key_car_mini_features` | Quick spec chips (mileage, fuel, transmission, etc.) |
| 6 | **Checked Trust** | `key_check_trust` | Syarah trust/quality verification badges |
| 7 | **Sticky Header** | `key_car_info_sticky_header` | Tabbed header (Info / Specs) — sticks to top on scroll |
| 8 | **Car Specs Title** | Dynamic | Section title for specifications |
| 9 | **Car Specs** | Dynamic per category | Grouped feature lists (safety, comfort, technology, etc.) |
| 10 | **Warranty** | `key_warranty` | Warranty information cards |
| 11 | **Inspection** | `key_car_inspection` | Inspection report summary |
| 12 | **Similar Cars** | `key_car_similar_posts` | Horizontally scrollable similar car cards |
| 13 | **Recently Viewed** | `key_car_recently_viewed_posts` | User's recently viewed cars |
| 14 | **Why Buy From Us** | `key_why_buy_from_us` | Syarah value propositions |
| 15 | **FAQs** | `key_faqs` | Expandable Q&A section |
| 16 | **Ad Number** | `key_ad_number` | Listing/ad ID reference |

---

## Image Gallery

The image slider provides a rich media experience:

| Feature | Description |
|---------|-------------|
| **Photo carousel** | Swipeable full-width images |
| **360° view** | Interactive 360° car view (if available) |
| **Video** | Car walkthrough video (if available) |
| **Gallery mode** | Full-screen gallery with pinch-to-zoom (`ImageSliderViewModel`) |
| **Limited quantity badge** | Shows "Limited Quantity" overlay if applicable |

---

## Sticky Header Tabs

When the user scrolls past the price section, a sticky header appears with two tabs:

| Tab | Content |
|-----|---------|
| **INFO** (default) | Car details — make, model, year, color, mileage, features |
| **SPECS** | Technical specifications grouped by category (safety, comfort, etc.) |

---

## Car Specifications

Specs are organized into two data groups:

### Car Info Details
Basic car attributes from `detailsCard.carOptionsList`:
- Each item has: **label**, **name**, **icon**, and optional **color code**
- Example: `Make: Toyota`, `Year: 2024`, `Color: White`

### Car Spec Options
Technical features from `carSpecOptionSection.options`:
- Grouped by category (e.g., "Safety", "Technology", "Comfort")
- Each category is a separate section in the list
- Rendered as feature name checkmarks

---

## BNPL (Buy Now Pay Later)

The Tamara BNPL widget shows installment options:
- Integrated via `DetailsTamaraWidgetView` (18KB)
- Shows payment split (e.g., 4 installments)
- Tapping opens the Tamara terms/details view
- Data includes `amount` and `BnplOptionsTypeData`

---

## Inspection Report

If the car has been inspected, users see:
- Inspection summary from `InspectionSectionData`
- Tap to view the full inspection report (`GoToReport` effect)
- A `null` ID navigates to the full inspection report

---

## Footer & Call-to-Action

At the bottom of the detail page, the footer provides:
- **Buy/Order button** — Initiates the checkout flow
- **Contact us** — Call or WhatsApp Syarah
- **Working hours check** — Validates if Syarah is currently available
- **Favorite toggle** — Add/remove from favorites (requires login)

---

## User Actions on Detail Page

| Action | What Happens |
|--------|--------------|
| Swipe images | Navigate through car photos |
| Tap image | Open full-screen gallery |
| Tap 360° | Open 360° viewer |
| Tap video | Play car video |
| Tap "Show Report" | Open inspection report |
| Tap finance calculator | Open finance calculator bottom sheet |
| Tap BNPL/Tamara | View installment details |
| Tap similar car | Navigate to that car's detail page |
| Tap "Buy" | Navigate to payment method selection |
| Tap sticky tab | Switch between Info and Specs views |
| Pull to refresh | Reload all car data |
| Tap search icon | Navigate to search |

### Finance Calculator Bottom Sheet

A built-in calculator (`FinanceCalculatorBottomSheetViewModel`) lets users:
- Input down payment amount
- Select installment period
- See estimated monthly payments
- Results pass `FinancePriceData` to the checkout flow

---

## Data Loading

When the detail page opens:
1. Loads car data from the API (by post ID)
2. Checks if user is logged in (for favorites, auth gating)
3. Checks current working hours (for contact/order buttons)
4. Generates car spec data structure
5. Builds the dynamic `DetailsItem` list
6. Tracks recently viewed (adds current car)
7. Loads similar cars
8. Loads recently viewed section

---

## Error Handling

| Scenario | Behavior |
|----------|----------|
| Car sold or deleted | `isSoldOrDeleted` flag → shows appropriate message |
| Network error | Error state with retry |
| Auth required | Opens login dialog (`OpenAuthDialog` effect) |
| Force close | `OnForceClose` action → navigates back |

---

## Analytics Events

- Screen view (enter/leave) — automatic via `NavigationObserver`
- Recommendation section appeared — tracked when similar/recently viewed load
- Product listing type and position tracked for attribution

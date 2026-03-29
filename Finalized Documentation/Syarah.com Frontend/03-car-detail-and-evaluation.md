# Car Detail & Evaluation

> **URL**: `/car/:id`  
> **What the customer sees**: Everything about a specific car — photos, specs, pricing, inspection, financing options, and purchase CTAs.

---

## Page Sections (Top to Bottom)

### 1. Image Gallery & 360° Viewer
- Main photo slider with swipe/arrow navigation
- 360° interactive spinning view
- Video player (if video content exists)
- Full-screen gallery mode

### 2. Car Title & Quick Info
- Headline: Make, Model, Year, Trim (e.g., "Toyota Camry 2024 LE")
- Badges: "New", "Used", "Online Only", "Hot Deal"
- City/Location and Listing ID

### 3. Price & Payment Box
The primary conversion area:

| Element | Description |
|---------|-------------|
| **Cash Price** | Full price (strikethrough if discounted) |
| **Monthly Installment** | Starting from X SAR/month |
| **Down Payment** | Minimum required deposit |
| **"Buy Cash" CTA** | Starts cash checkout flow |
| **"Finance It" CTA** | Opens finance calculator/application |
| **Price Tracking** | Customers can subscribe to price change notifications |

### 4. Urgency & Promotions
- **Limited Availability**: "Only X left!" scarcity message
- **Campaign Banner**: Promotional banner from active marketing campaigns
- **Color Variations**: Color swatches linking to same model in other colors

### 5. Full Specifications Table
Categories: General (year, make, model), Engine (size, cylinders, HP, fuel), Transmission, Drivetrain, Performance (fuel economy), Dimensions (seating, cargo), and Features checklist.

### 6. Inspection Report (Used Cars)

> [!WARNING]
> **NAAA Grading is currently not displayed on the frontend.** The grading system exists in the backend but is not visible to customers.

- ~~**NAAA Grade**: A (Excellent) → D (Poor) with color-coded badge~~ *(not shown)*
- **Damage Visualization**: Interactive car diagram with clickable damage points showing photos, type, and severity
- **Inspection Checklist**: Exterior, Interior, Mechanical, Tires, Electrical — each item: ✅ Pass / ⚠️ Minor Issue / ❌ Fail
- Full report available at `/car/:id/inspection`

### 7. Mojaz Report

> [!WARNING]
> **Mojaz Report is currently not displayed on the frontend.** The integration exists in the codebase but is not visible to customers.

~~Government-sourced vehicle history: previous accidents, ownership count, registration status.~~ *(not shown)*

### 8. Warranty & Dealer Info
- Warranty coverage details
- Dealer information (if dealer car)
- ~~**Dhamen extended warranty** upsell — Basic (powertrain), Standard (major), or Premium (comprehensive) tiers~~ *(not shown)*

### 9. Similar Cars
Carousel of similar listings based on: same make/model (highest priority), similar price (±20%), same year range (±2 years), same body type, same condition.

---

## Analytics Events

| Action | GA4 Event | Mixpanel Event |
|--------|-----------|---------------|
| View car page | Product detail view | `car_view` |
| Click "Buy Cash" | `cash_checkout_1` | `checkout` (cash) |
| Click "Finance It" | `finance_checkout_1` | `checkout` (finance) |
| View inspection | — | `inspection_view` |
| View images | — | `image_view` |
| View 360° | — | `car_360_view` |
| Share listing | — | `car_share` |
| View Mojaz report | `mojaz_report` | — |

---

## Admin Connections

| Admin Setting | Car Detail Effect |
|--------------|------------------|
| Online Cars → All Cars | Car data, photos, specs, pricing |
| Price Configuration | How price is calculated and displayed |
| Inspection → Car Grading | NAAA grade, categories, damage definitions |
| Content → Video & 360° Review | 360°/video approval and display |
| Marketing Campaigns | Campaign banners on listings |
| VAS Configuration | Warranty/Dhamen options and pricing |

> **Parent**: [← Discovery & Search](./02-discovery-and-search.md)

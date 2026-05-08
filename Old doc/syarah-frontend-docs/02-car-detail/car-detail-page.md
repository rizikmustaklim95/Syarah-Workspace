# Car Detail Page (Post View)

> **URL**: `/car/:id` or `/cardetail/:id`  
> **What the customer sees**: The **full car listing page** — everything about a specific car: photos, specs, pricing, inspection, financing, and action buttons.

---

## Page Sections (Top to Bottom)

### 1. Image Gallery & 360° Viewer
- **Main photo slider** with swipe/arrow navigation
- **360° interactive view** (`camera360New` component) — spin the car around
- **Video player** if video content exists
- Image counter badge showing total photos
- Full-screen gallery mode

### 2. Car Title & Quick Info
- **Headline**: Make, Model, Year, Trim (e.g., "Toyota Camry 2024 LE")
- **Badges**: "New", "Used", "Online Only", "Hot Deal"
- **City/Location**
- **Listing ID** for reference

### 3. Price & Payment Box (`CarMoneyInfoBox`)
The primary conversion area:

| Element | Description |
|---------|-------------|
| **Cash Price** | Full vehicle price (with strikethrough if discounted) |
| **Monthly Installment** | Starting from X SAR/month |
| **Down Payment** | Minimum required deposit |
| **CTA: "Buy Cash"** | Starts cash checkout flow |
| **CTA: "Finance It"** | Opens finance calculator/application |
| **Price Tracking** | `postViewTrackingPrice` — customers can track price changes |

### 4. Limited Availability Notice (`LimitedAvaInfoBox`)
If the car has few views or limited stock:
- "Only X left!" urgency message
- Drives conversion through scarcity

### 5. Campaign Banner (`PostViewCampaign`)
If a marketing campaign applies to this car:
- Promotional banner from admin **Marketing → Theme/Discount Campaigns**
- Special pricing or offers

### 6. Car Color Variations (`CarColorVariation`)
If same model is available in other colors:
- Color swatch circles
- Clicking a color navigates to that listing

### 7. Car Details & Specs (`carDetailsSection`)
Full specification table:

| Category | Examples |
|----------|---------|
| **General** | Year, Make, Model, Trim, Body Type |
| **Engine** | Size, Cylinders, Horsepower, Fuel Type |
| **Transmission** | Automatic/Manual, Number of gears |
| **Drivetrain** | FWD/RWD/AWD |
| **Performance** | Fuel economy, Top speed |
| **Dimensions** | Seating capacity, cargo space |
| **Features** | Equipped options checklist |

### 8. Inspection Report Section (`InspectionView`)
For used cars — shows the inspection results:
- **NAAA Grade** (A, B, C, D)
- **Damage points** visualization on a car diagram
- Link to full inspection report page (`/car/:id/inspection`)
- **Source**: Inspection data from admin **Inspection → Car Grading**

### 9. Mojaz Report (`MojazSection`)
Government-sourced vehicle history report:
- Previous accidents, ownership count, registration status
- **Analytics**: Fires `mojaz_report` GA4 event when viewed
- May require payment to view full report

### 10. Warranty & Dealer Info (`WarrantyAndDealerSection`)
- Warranty coverage details
- Dealer information (if dealer car)
- **Dhamen warranty program** (`dmanProgram`) — extended warranty upsell

### 11. Car Report Section (`carReportSection`)
Consolidated vehicle report combining inspection + Mojaz data

### 12. How to Buy Story (`HowToBuyStory`)
Visual step-by-step guide specific to this car's purchase flow

### 13. Similar Cars (`SimilarPosts`)
Carousel of similar listings:
- Same make/model in different trims or years
- Similar price range alternatives
- Links to `/car/similar-cars/:postId`

### 14. Ad Section
Promotional space — may show cross-sell opportunities or partner ads

---

## Analytics Events

| Action | Event |
|--------|-------|
| View car page | Product detail view impression |
| Click "Buy Cash" | `cash_checkout_1` with lead_type and car data |
| Click "Finance It" | `finance_checkout_1` + ecommerce `addToCart` event |
| View Mojaz report | `mojaz_report` event |
| Track price | Price tracking event |

---

## Admin Connections

| Admin Setting | Car Detail Effect |
|--------------|------------------|
| Online Cars Admin → All Cars | → Car data, photos, specs, pricing |
| Online Cars Admin → Settings → Price Configuration | → How price is calculated and displayed |
| Inspection → Car Grading | → NAAA grade and inspection data |
| Content → Video & 360° Review | → Whether 360°/video is approved and shown |
| Marketing Campaigns | → Campaign banner on listing |
| Dashboard Admins → VAS Configuration | → Warranty/Dhamen options offered |

---

> **Parent**: [← Car Detail](../README.md)

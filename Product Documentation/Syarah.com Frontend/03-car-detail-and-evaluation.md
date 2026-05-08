# Car Detail & Evaluation

> **URL**: `/car/:id` (primary), `/cardetail/:id` (legacy)  
> **What the customer sees**: Everything about a specific car — photos, videos, pricing, inspection results, financing options, purchase buttons, and similar alternatives.  
> **Last Verified**: April 2026 (verified against codebase)

---

## What Happens When a Customer Opens This Page

When a customer arrives on a car detail page, several things happen simultaneously behind the scenes:

1. **Data Loading** — The page data is fully loaded on the server before the customer sees anything (server-side rendering). A single API call fetches the complete car package: details, gallery images, quality/inspection data, car options, video, fuel data, FAQs, and similar car IDs.
2. **Recently Viewed** — The car ID is immediately added to the customer's locally-stored browsing history (via the `RecentlyViewedContext` MiniApp). This means the car will appear in the "Recently Viewed" carousel on the homepage during future visits.
3. **Analytics Fire** — A `view_post` event fires with complete car data (make, model, year, trim, price, inventory type, URL) and any tracking referral parameters that tell the analytics system where the customer came from (search results, recommendation carousel, hero banner, etc.).
4. **Chat Bot Activation** — The chat bot widget is activated for this page via the `useChatBot` hook (if the `FF_CHAT_BOT` feature flag is enabled).

---

## Page Layout — Section by Section

The car detail page has two columns on desktop (main content + sidebar) and a single scrollable column on mobile. Here is every section from top to bottom:

### Breadcrumb Navigation (Desktop: Top / Mobile: Below Gallery)
A navigation trail showing the car's position in the catalog hierarchy, for example: "Home → Toyota → Camry → 2024 LE". Each breadcrumb level is clickable and takes the customer to the corresponding filtered search results. The breadcrumb follows the Make → Model → Year → Trim hierarchy.

On mobile, the breadcrumb appears below the image gallery rather than above it.

### Image Gallery & Media Viewer
The main image gallery is a full-width slider occupying the top section of the page. It supports multiple media types in a single carousel:

**Photo Slider:**
- All car photos are displayed in a swipeable carousel with arrow navigation.
- The first image uses progressive loading: a tiny blurred thumbnail (99px height on mobile, 300px on desktop) appears instantly while the full-resolution image loads. This prevents the jarring visual of a blank space during loading.
- Full-resolution images are served at different sizes based on device: 426px height on mobile, 683px height on desktop.
- Clicking any photo opens a full-screen gallery mode with pinch-to-zoom capability.
- Campaign images (promotional overlays) are marked with a special data attribute and display differently from standard car photos.

**360° Spin Viewer:**
- If the car has a 360° spin code (`gallery.spin_code`), an interactive rotating viewer appears as one of the gallery tabs.
- Customers can drag or swipe to rotate the car view.
- A `has_spin` flag determines whether the 360° option appears.

**Video Player:**
- Cars with approved video content show a video tab in the gallery. The video player is rendered by the global `VideoRenderer` MiniApp.
- Video links can be direct video files or YouTube embeds.

**Deep-Link Gallery Opening:**
When a customer arrives from a link that includes a `bigGallView` parameter, the full-screen gallery automatically opens. This is used for links shared via WhatsApp or SMS where the sender wants the recipient to see the full photo experience immediately.

### Car Title & Labels (Mobile)
On mobile, directly below the gallery:
- **H1 Title** — The full car title: Make, Model, Year, Trim (e.g., "Toyota Camry 2024 LE").
- **Low Mileage Badge** — If the car's mileage is significantly below market average, a "Low Mileage" indicator appears.
- **Category Labels** — Tags like "New," "Used," "Hot Deal," "Online Only" appear as colored badges.

### Price & Payment Box
This is the primary conversion area — the most important element on the page from a business perspective.

**On Desktop:** The price box appears in the right column (sidebar) and remains sticky as the customer scrolls. It contains:

| Element | Description |
|---------|-------------|
| **Cash Price** | Full price in SAR. If discounted, the original price appears with a strikethrough and the discounted price is prominent. |
| **Monthly Installment** | "Starting from X SAR/month" estimate based on default finance parameters. |
| **Down Payment** | Minimum required deposit amount. |
| **"Buy Cash" CTA** | Primary action button — starts the cash checkout flow at `/pre-checkout/:postId`. |
| **"Finance It" CTA** | Secondary action button — opens the finance calculator or starts the finance application. |
| **BNPL Widgets** | Tamara (and other enabled BNPL providers) show installment plan widgets with their branding. Controlled by the `FF_ENABLE_TAMRA_WIDGET` feature flag. |
| **Favorite Button** | Heart icon to save the car to the customer's wishlist. |
| **Share Button** | Share the listing via WhatsApp, SMS, link copy, or native share sheet. |
| **Ad Number** | The internal listing ID for reference. |

**On Mobile:** The price and CTAs appear in a fixed strip at the bottom of the screen (the `MobilePayment` component). This ensures the "Buy" buttons are always visible regardless of scroll position.

### Campaign Banner
If the car is part of an active marketing campaign (configured in Ta7akum under "Marketing → Discount Campaigns" or "Theme Campaigns"), a promotional banner appears directly below the image gallery. The campaign data comes from the `details.campaigns.campaigns` object and can include custom messaging, countdown timers, and promotional pricing.

### Dhamen Extended Warranty Program
If the car qualifies for the Dhamen extended warranty program, a warranty section appears showing available coverage tiers. This section is controlled by the `helpers.hasDamanProgram()` check and renders the `DmanProgram` component with the car's quality section data. On mobile, this section is lazy-loaded (only rendered when scrolled into view).

### Details vs. Report Navigation (Used Cars Only)
For used cars, a tab-style navigation header appears with two options: "Details" and "Report." Clicking "Details" scrolls to the car specifications; clicking "Report" scrolls to the inspection section. This navigation only appears for used cars (`helpers.isCarUsed()`) since new cars don't have inspection reports.

### Car Specifications
A structured table of all car specifications organized into categories. The data comes from `options.options` in the API response. Categories include:

| Category | Example Fields |
|----------|---------------|
| **General** | Year, Make, Model, Trim, Body Type, Origin |
| **Engine** | Engine size (L), Cylinders, Horsepower, Fuel type |
| **Transmission** | Automatic/Manual, Gear count |
| **Drivetrain** | FWD/RWD/AWD |
| **Fuel Economy** | City/Highway consumption (L/100km) — from the `fuel` data object |
| **Mojaz Data** | Government-sourced vehicle history data from the `mojaz_report` field |

The specifications section includes fuel economy data when available — this is a separate data object (`postDetails.fuel`) that contains official consumption figures.

### Warranty & Dealer Information
A section showing warranty coverage details and, for dealer-sourced cars, the dealer's information. This includes:
- Warranty coverage period and what's covered
- Dealer name, location, and contact information (if applicable)
- This section is lazy-loaded for performance.

### Inspection Report (Used Cars Only)
The inspection section is one of the most detailed parts of the car detail page, appearing only for used cars that have undergone Syarah's inspection process.

**Interactive Inspection Viewer:**
When the customer clicks to view the inspection report, a full-screen `InspectionView` component opens. This viewer has:
- **Tab Navigation** — Scrollable tabs for each inspection category (Exterior, Interior, Mechanical, Tires, Electrical). The tab system auto-scrolls horizontally to keep the active tab visible on mobile.
- **Category Checklists** — Each category shows individual inspection items with pass/fail/minor issue indicators.
- **External Body Map** — An interactive car diagram (`inspection.external_body`) where the customer can see highlighted damage points. Each point can be tapped to see photos, damage type, and severity.
- **Full Inspection Data** — The complete inspection data is passed as `car_report` plus `external_body`, combined into a single dataset for the viewer.

**Dedicated Inspection Page:**
The inspection report is also available as a standalone page at `/report/:id` (requires login). This page pre-loads its data via server-side rendering and has its own SEO metadata.

### Similar Cars
A carousel of similar car listings displayed below the main content. The `SimilarPosts` component renders cars based on the current car's attributes. Matching criteria (in priority order):
1. Same Make + Model
2. Similar Price (±20% range)  
3. Same Year Range (±2 years)
4. Same Body Type
5. Same Condition (New/Used)

### Recently Viewed Cars
Below similar cars, the customer's browsing history carousel appears (same as the homepage version).

### Advertisement Section (Used Cars Only)
For used cars, an additional promotional section may appear, typically for value-added services like extended warranties.

### FAQ Section
Frequently asked questions relevant to this specific car type or category, using the same FAQ component as the homepage but filtered to car-detail-relevant questions.

### Limited Availability Notice (Mobile)
On mobile, if the car has limited quantity (`details.limited_quantity`), an informational box appears at the bottom explaining that only a few units remain.

### How to Buy Story
A full-screen overlay story (Instagram-style slides) explaining the buying process. This is triggered from the sidebar and walks the customer through the steps: Choose → Pay Deposit → Get Delivered.

---

## Car Info Webview Page

**URL**: `/car-info/:id`

A separate, simplified version of the car detail page designed specifically for viewing inside the Syarah mobile app. This page has its own SSR data loading (`postCarInfoFullPageData`) and strips out the website header/footer since the mobile app provides its own native navigation. It's marked as `webViewSupported: true` in the route configuration.

---

## Color Variations

When a car model is available in multiple colors, color swatches appear on the car detail page. Each swatch links to the same model in a different color. This allows customers to quickly browse the same car in their preferred color without going back to search results.

---

## Price Tracking Subscription

Registered customers can subscribe to price change notifications for a specific car. When the car's price changes (via the Ta7akum Price Configuration), the system sends a notification to subscribed customers. The `PostViewTrackingPrice` component handles the subscription UI.

---

## Analytics Events

| Action | Mixpanel Event | Volume | Key Properties |
|--------|---------------|--------|---------------|
| View car page | `view_post` | 5.76M/mo | make, model, year, trim, price, inventory_type, referral_location, post_url |
| Click "Buy Cash" | `checkout` | 193K/mo | `booking_type: "cash"`, car details |
| Click "Finance It" | `checkout` | (counted above) | `booking_type: "finance"`, car details |
| View inspection | `inspection_view` | 855K/mo | Post ID |
| View images | `image_view` | 40.5K/mo | Image type (photo/video) |
| View 360° | `car_360_view` / `360_view` | 6.9K/mo | Post ID |
| Add to favorites | `add_favorite` | 126K/mo | Post ID, car data |
| Share listing | `car_share` | 43.8K/mo | Post ID, share method |
| Click similar car | `recommendation_car_clicked` | 34.8K/mo | Clicked car ID, position |
| Similar section loads | `recommendation_section_appeared` | 57K/mo | — |
| Browse from breadcrumb | `browse_cars` | — | `referral_location`, breadcrumb level |

---

## Admin Connections

| Admin Setting | Car Detail Effect |
|--------------|------------------|
| **Online Cars → All Cars** | Car data, photos, specs, pricing — the complete listing |
| **Price Configuration** | How the price is calculated and displayed (base price, VAT, discount, strikethrough) |
| **Inspection → Car Grading** | Inspection categories, checklist items, damage definitions |
| **Content → Video & 360° Review** | 360° and video content approval and display |
| **Marketing → Discount Campaigns** | Campaign banners, promotional pricing on listings |
| **Marketing → Theme Campaigns** | Seasonal visual theming |
| **VAS Configuration** | Extended warranty (Dhamen) options and pricing |
| **FAQ Admin** | FAQ questions displayed on the car detail page |
| **FF_RECOMMENDATION_ENABLED** | Whether similar cars / recommendations appear |
| **FF_ENABLE_TAMRA_WIDGET** | Whether the Tamara BNPL widget appears |
| **FF_CHAT_BOT** | Whether the chat bot widget appears |

---

> **Previous**: [← Discovery & Search](./02-discovery-and-search.md)  
> **Next**: [Cash Purchase Journey →](./04-cash-purchase-journey.md)

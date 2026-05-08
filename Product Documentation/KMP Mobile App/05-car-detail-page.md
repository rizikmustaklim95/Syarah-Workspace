# Car Detail Page

> **What this covers**: The full car detail experience — every content section from gallery to footer, the finance calculator, inspection report, and the path to purchase.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## Overview

The car detail page is the most content-dense screen in the app. It is where the customer evaluates a specific car before deciding to buy. The page is a long vertical scroll that presents images, pricing, specifications, trust signals, financing options, similar cars, and ultimately a sticky footer with purchase actions. The page is accessed by tapping any car card — from search results, home screen recommendations, recently viewed, favorites, or deep links.

---

## Image Gallery & Media

The image gallery sits at the top of the page and takes the full width of the screen. It is a horizontally swipeable carousel displaying all available photos of the car. A page indicator shows the current image position.

The gallery supports:
- **Pinch-to-zoom** for inspecting details of the car in photos.
- **360° panoramic view** — if available for the listing, a 360° icon opens an interactive viewer that allows the customer to rotate around the car by swiping or dragging. This uses a dedicated 360° image viewer component.
- **Video content** — if the listing includes video, it is playable directly from the gallery.

The gallery also includes a top bar with a back button and a set of quick-action buttons: share (opens the native share sheet with the car's listing URL), favorite toggle (heart icon), and a post/ad number reference.

---

## Title, Price & Discount

Below the gallery, the car's primary identification appears:
- **Title** — Make, model, year, and trim (e.g., "Toyota Camry 2024 SE").
- **Cash price** — The full purchase price in SAR.
- **Discount display** — If the car is discounted, the original price appears struck through with the new price highlighted.
- **Monthly installment** — If the car is finance-eligible, the monthly installment amount appears below the cash price with a "Starting from" label.

---

## Buy-Now-Pay-Later (BNPL) Options

The BNPL section appears below the price and shows available installment providers for this specific car.

**Tamara widget.** Tamara has the deepest native integration. The `DetailsTamaraWidgetView` displays an interactive installment breakdown showing how the total price splits across Tamara's installment periods (e.g., 4 payments of X SAR). The widget includes:
- The Tamara logo and "Split into installments" messaging
- An installment breakdown table showing each payment amount
- A "Learn more" expandable section
- Direct integration with Tamara's order preview API

Tapping the Tamara option from the checkout flow navigates to the Tamara checkout form.

**Tabby.** Displayed as an eligible BNPL option if the car passes Tabby's eligibility check (performed via API). The actual payment is processed in a WebView.

**Amwal.** Shown as a BNPL option. The entire Amwal flow happens in a WebView loaded from a URL configured in Firebase Remote Config.

---

## Mini Feature Chips

A horizontal row of compact feature indicators showing the car's key attributes at a glance — fuel type, transmission type, mileage, drive type, and similar. These chips use small icons and concise labels, providing a quick snapshot before the customer scrolls into the full specifications.

---

## Checked Trust & Quality Indicators

The `DetailsCheckedTrustView` section displays Syarah's quality assurance badges and trust signals. This includes:
- Inspection status indicators
- Quality guarantee badges
- Return policy information

These trust signals are designed to build confidence, especially for customers who are hesitant about buying a car online.

---

## Specifications — Tabbed View (Info vs. Specs)

The specifications section uses a sticky header with two tabs that the customer can switch between.

**Info tab.** General information about the car — year, make, model, trim, body type, color, origin country, and any dealer-specific notes. This tab provides context about the car's background.

**Specs tab.** Detailed technical specifications organized by categories. Each category is an expandable section:
- **Engine** — Displacement, horsepower, torque, cylinders
- **Transmission** — Type (automatic/manual), gears
- **Performance** — Top speed, acceleration
- **Dimensions** — Length, width, height, wheelbase, weight
- **Fuel** — Type, tank capacity, fuel economy
- **Safety** — Airbags, ABS, stability control, cameras
- **Features** — Sunroof, leather seats, navigation, sensors

The sticky header remains visible as the customer scrolls through the long specification list, allowing easy tab switching without scrolling back up.

---

## Warranty Cards

If the car includes warranty coverage, the `DetailsWarrantyView` displays warranty information — coverage duration, what's included, and terms. This gives the customer clarity on post-purchase protection.

---

## Why Buy From Syarah

The `DetailsWhyBuyView` section presents Syarah's value propositions specific to this car — quality inspection, return guarantee, maintenance coverage, and similar selling points. This mirrors the home screen USPs but is contextualized for the specific listing.

---

## Inspection Report

When available, an inspection summary section shows highlights from the car's professional inspection. Tapping it opens the full inspection report in a dedicated `DetailsCarInspectView` screen that includes:
- An overall condition score
- Category-by-category inspection results
- Photos of inspected areas
- Inspector notes

The report screen supports image viewing for inspection photos and sharing the report.

---

## Finance Calculator (Bottom Sheet)

The finance calculator is accessible via a "Calculate Finance" or the monthly installment display on the car detail page. It opens as a bottom sheet (`DetailsFinanceBottomSheet`) that slides up from the bottom of the screen.

The calculator allows the customer to:
- Adjust the loan duration (months)
- Set a down payment percentage
- See the resulting monthly installment
- View the total cost including interest/markup

The calculator uses financing rates from the backend and updates in real-time as the customer adjusts parameters. The bottom sheet can be dismissed by swiping down or tapping outside it.

---

## Limited Quantity Indicator

The `DetailsLimitedQuantityView` displays an urgency indicator when a car's stock is low. This appears as a small badge or text near the price, encouraging the customer to act quickly.

---

## Similar Cars Section

Below the main content, a horizontally scrollable section shows cars similar to the one being viewed — same make, similar price range, or same body type. Each similar car is a tappable card that navigates to its own detail page. This section keeps customers engaged if the current car doesn't fully meet their needs.

---

## Recently Viewed Section

A "Recently Viewed" section appears below similar cars, showing the customer's most recently viewed listings (excluding the current one). This allows easy navigation back to previously explored options without returning to the home screen.

---

## Sticky Footer — Purchase Actions

The car detail page has a persistent footer that remains visible at the bottom of the screen regardless of scroll position. The footer content changes based on the car's status and the current working hours.

**During working hours**, the footer presents up to three actions:
- **"Buy Now"** button — Navigates to the payment method selection screen.
- **"Contact Us"** button — Opens phone or WhatsApp contact.
- **"Favorite"** toggle — Adds or removes the car from favorites.

**Outside working hours**, the "Buy Now" button is replaced with a **"Leave Your Number"** callback form. The customer enters their phone number, and Syarah's team calls them when business hours resume. This uses the `DetailsOnlineCallFooterView` component.

**Footer variants** — The codebase includes multiple footer layouts:
- `DetailsOnlineCallFooterView` — Standard footer with buy + contact buttons
- `DetailsOnlineLimitedFooterView` — Limited stock footer with urgency messaging
- `DetailsOnlineReversedFooterView` — Reversed layout variant for A/B testing or specific car types

---

## Storyly Stories (In Detail Page)

The Storyly integration extends beyond the home screen. The car detail page can display Storyly stories in context — specifically in the payment selection area. Story types like `"finance"` and `"cash"` educate customers about payment methods within the purchase flow, not just on the home screen.

---

## Ad Number & Reference

The `DetailsPostWithIDView` component displays the car's internal ad/post number. This is useful for customer support — when a customer calls Syarah about a specific car, they can reference this number.

---

## FAQ Section

A car-detail specific FAQ section (`faq/` directory) displays frequently asked questions relevant to the purchase process. Content is loaded from the backend.

---

> **Previous**: [← Search, Filters & Auto-Suggestions](./04-search-and-filters.md)  
> **Next**: [Purchase & Payment Journeys →](./06-purchase-and-payment.md)

# Sell Your Car

> **What this covers**: The full sell-your-car experience — landing page, the 6-step native wizard, the WebView fallback, success/failure screens, and appointment management.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## Overview

The "Sell Your Car" journey allows customers to submit their car for sale or trade-in through Syarah. Unlike the website's web-form approach, the mobile app uses a native 6-step wizard with Google Maps integration and an interactive calendar — features that take full advantage of the mobile platform's capabilities.

The sell feature is accessible from three locations in the app:
1. **Bottom navigation Tab 4** — The Sell/Trade tab.
2. **Home screen** — A sell/trade promotional banner.
3. **Deep links** — Direct links to the sell flow from push notifications or marketing campaigns.

---

## Native vs. WebView Toggle

The sell flow has two modes controlled by a Firebase Remote Config flag:

- **`mobile_enable_native_sell_your_car` = true** → The customer sees the native 6-step wizard built with Kotlin Multiplatform. This is the preferred experience.
- **`mobile_enable_native_sell_your_car` = false** → The customer is redirected to the Syarah.com sell flow in an in-app WebView. This serves as a fallback for gradual rollout or if issues are found in the native wizard.

The `LandingSellYourCarViewModel` checks this flag when the tab loads and determines which experience to show. This toggle allows the product team to control the rollout without requiring an app update.

---

## Access Points & Referrals

Each entry point to the sell flow carries a referral tag for analytics tracking:

| Entry Point | Referral Value | Behavior |
|------------|---------------|----------|
| Bottom navigation tab | `NAVIGATION_BOTTOM` | Shows bottom tab bar, hides back button |
| Home screen banner | `LANDING_PAGE` | Shows back button, hides bottom tab |
| More screen menu item | `LANDING_PAGE` | Shows back button |
| Deep link | `DEEP_LINK` | Shows back button |

The referral determines the UI configuration — whether the bottom navigation bar remains visible and whether a back button appears in the header.

---

## Landing Page

Before the wizard begins, the customer sees a landing page that explains the sell-your-car service. This page contains:

- **Hero banner** — A visually prominent image explaining the service.
- **"How It Works" section** — A step-by-step visual overview showing what the customer can expect: submit details → receive valuation → schedule inspection → complete sale.
- **Benefits list** — Key selling points like free inspection, competitive pricing, fast payment.
- **"Start Selling" CTA** — A prominent button that opens the 6-step wizard.

The landing page content is loaded from the backend CMS, allowing the marketing team to update messaging without an app release.

---

## The 6-Step Wizard

The wizard is managed by `SellYourCarViewModel` and progresses through six sequential steps. Each step must be completed before the customer can advance to the next. A progress indicator at the top shows the current position.

### Step 1 — Car Information

The customer enters their car's basic details using a cascading selection system:

| Field | How It Works |
|-------|-------------|
| **Make** | Select from a list of all car manufacturers. Loading the model list depends on this selection. |
| **Model** | Populated dynamically after make is selected. Only models available for the chosen make appear. |
| **Year** | Manufacturing year selection. |
| **Variant/Trim** | Loaded after model is selected. Shows only valid trims for the selected make + model + year combination. |
| **Mileage** | Numeric input for kilometers driven. |
| **Condition** | Details about the car's current condition — exterior, interior, mechanical. |

The cascading selection is identical in concept to the search filter system — each choice narrows the next. If the customer changes their make selection, the model, variant, and trim fields reset.

If the flow is resumed (via a stored `requestId`), previous selections can be pre-populated, and the customer can optionally skip to a specific make (via `selectedMakeId`).

### Step 2 — Market Price Estimation

After entering car details, the app shows an estimated market value:

- **Price range** — A minimum and maximum price based on the car's make, model, year, mileage, and condition.
- **Market comparison** — How this car's price compares to similar listings.
- **Desired price** — The customer sets their asking price. This can be within, above, or below the suggested range.

The estimation is calculated by the backend based on historical transaction data and current market listings.

### Step 3 — User Information

The customer provides their personal details:

- **Full name**
- **Phone number** — Pre-filled if logged in. Can be edited.
- **National ID** — Saudi National ID or resident ID for verification.
- **Additional contact information**

### Step 4 — Location (Google Maps Integration)

This is the most technically complex step and is unique to the mobile app (the website uses a text-based address form).

The customer selects the location where Syarah should pick up the car for inspection:

- **Interactive Google Map** — A native Google Maps view with a draggable pin. The customer can pan, zoom, and position the pin exactly at their location.
- **Search by address** — A text input that geocodes an address and moves the map to that location.
- **City selection** — A dropdown to select the city. Only supported cities are shown.
- **Current location** — A "Use My Location" button that centers the map on the customer's GPS position.
- **Previously saved addresses** — If the customer has used the service before, their previous addresses are available for quick re-selection.

**Unsupported cities**: If the customer's location falls outside Syarah's service area, the app shows a message and fires a `sell_car_cities_far` analytics event. This data helps the operations team understand demand in uncovered areas.

### Step 5 — Calendar (Appointment Scheduling)

The customer selects when they want Syarah to inspect the car:

- **Date picker** — Shows available inspection dates. Unavailable dates (weekends, holidays, fully booked) are grayed out.
- **Time slot selection** — After selecting a date, available time slots for that day appear. Each slot shows the time range (e.g., "10:00 AM – 12:00 PM").
- **Slot availability** — Available slots are clearly distinguished from booked or unavailable ones.

The available dates and time slots come from the backend, which manages the inspection team's schedule.

### Step 6 — Payment Details

The final step collects the customer's payment information for receiving the sale proceeds:

- **IBAN** — International Bank Account Number for direct deposit.
- **Bank name** — Auto-detected from the IBAN or manually selected.
- **Payment method preference** — How the customer wants to receive payment.

IBAN validation is performed in real-time — the app checks the IBAN format and country code before allowing submission.

---

## Post-Submission Outcomes

### Success Screen

After successful submission, the customer sees the `SellYourCarSuccess` screen displaying:
- The car name (make + model + year)
- The confirmed appointment date and time
- The inspection location address
- A confirmation message

### Failure Screen

If the submission fails (API error, network issue), the `SellYourCarFail` screen appears with an error message and a retry option.

### Rejection Screen

If the request is rejected by the backend (e.g., car not eligible, service area restriction), the `SellYourCarRejection` screen shows a custom title and message explaining the rejection reason. The title and message come from the backend response, allowing the operations team to provide specific rejection reasons.

---

## Contact Us — Sell Context

A `SellTradeContactUsBottomSheet` is available throughout the sell flow. When triggered from a sell context (`isSellYourCarFlow = true`), it shows contact options specific to the sell service — potentially different phone numbers or WhatsApp contacts than the general customer support.

---

## Analytics Events

| Event | When It Fires |
|-------|--------------|
| `sell_car_form_landing` | Landing page viewed |
| `sell_car_started` | Wizard opened (tapped "Start Selling") |
| `sell_car_details_submit` | Step 1 car information submitted |
| `sell_car_contact_submit` | Step 3 contact information submitted |
| `sell_car_location_pick` | Step 4 location selected on map |
| `sell_car_cities_far` | Customer in unsupported city |
| `sell_car_appointment_select` | Step 5 time slot selected |
| `sell_car_appointment_book` | Appointment confirmed |
| `sell_car_request_cancel` | Request cancelled (with reason) |
| `sell_car_track_edit_appointment` | Appointment edited |
| `how_to_sell_click` | "How to sell" section tapped |

---

> **Previous**: [← Purchase & Payment](./06-purchase-and-payment.md)  
> **Next**: [Account, Authentication & Profile →](./08-account-and-authentication.md)

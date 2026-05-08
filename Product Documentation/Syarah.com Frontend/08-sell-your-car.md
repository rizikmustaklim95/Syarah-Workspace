# Sell Your Car & Price Offer

> **What the customer experiences**: The complete journey for selling a used car to Syarah — from landing on the sell page, entering car details, receiving a price estimate, scheduling an inspection, to completing the sale.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Journey Overview

Syarah doesn't just sell cars — it also buys them from individual owners. The "Sell Your Car" feature allows customers to submit their car details, receive an estimated purchase price, and if they accept, schedule a physical inspection at a Syarah facility. After inspection, Syarah makes a final offer. If the customer accepts the final offer, ownership transfers and payment is processed.

There are two distinct parts to this journey:

```
Part 1: Sell Your Car (Customer Submission)
─────────────────────────────────────────────
Sell/Trade Landing Page → Car Selection Wizard → Estimated Price → Inspection Booking

Part 2: Price Offer (Syarah's Response)
─────────────────────────────────────────────
Agent Review → Price Offer Sent → Customer Accepts/Rejects → Inspection Scheduled
```

---

## Part 1: Sell Your Car Submission

### Landing Page

**URL**: `/sell-trade` or `/site/sell-my-car-landing`

The Sell/Trade landing page is a marketing-style page designed to convince car owners that selling to Syarah is faster, safer, and more convenient than selling privately. The page content is dynamically loaded from the backend (via the Strapi CMS) with a JSON fallback for performance.

#### Page Sections

The landing page is composed of modular sections, each mapped to a CMS component. In order:

| Section | What It Shows |
|---------|-------------|
| **Hero Section** | Large banner with headline like "Sell your car in 30 minutes" and a primary CTA button. Logged-in users see a personalized hero (`CarSaleHeroSection`) that may show their previous requests and an option to resume. Non-logged-in users see a standard hero. |
| **Car Makes Grid** | A visual grid showing popular car brand logos (Toyota, Hyundai, etc.) — helps the customer quickly identify their brand and start the flow. |
| **How It Works** | Three to four steps with icons explaining the selling process: Submit car details → Get estimated price → Schedule inspection → Get paid. |
| **Indicators/Stats Cards** | Trust-building numbers like "5,000+ cars purchased" or "Average sale time: 30 minutes." |
| **Flat Banner** | A promotional banner image (full-width, responsive). |
| **Benefits Comparison** | A table comparing "Sell to Syarah" vs. "Sell Privately" — highlighting advantages like no showroom visits, instant payment, and hassle-free ownership transfer. |
| **FAQ Section** | Frequently asked questions about the selling process, pricing, payment timeline, and required documents. |
| **Final CTA Section** | Bottom of page CTA with car selection dropdowns (Make, Trim, Year) allowing the customer to start the process immediately. Also includes a "Start Process" button. |

#### A/B Testing

The `AB_SELL_MY_CAR_V3` flag controls which version of the landing page experience is shown.

#### Analytics

When the landing page loads, the system fires `enhanced_sell_trade_landing_view`. When the customer clicks any CTA, `sell_car_form_landing` fires with `referral_location: "bottom_cta"` and the experiment version.

---

### Car Selection Wizard (The Form)

**URL**: `/site/sell-my-car` or `/site/sell-trade-form`

After clicking "Start" on the landing page, the customer enters a multi-step wizard that collects information about their car. The wizard uses a `ScreenNavigationProvider` with URL sync (`?step=car-make`) so the current step is reflected in the URL, and the browser back button works correctly.

The wizard is a 9-step flow (reduced to fewer visible progress points). Each step has a progress bar, a clear title, and a back/cancel option.

#### Step-by-Step Flow

| Step | Screen | What It Collects | Notes |
|:---:|--------|-----------------|-------|
| 1 | **Car Make** | Brand (Toyota, Hyundai, etc.) | Visual grid of brand logos. Can be pre-filled from the landing page CTA. |
| 2 | **Car Model** | Model within the brand (Camry, Sonata, etc.) | Filtered based on selected make. |
| 3 | **Car Trim/Extension** | Specific trim level (GLE, SE, etc.) | Filtered based on selected model. |
| 4 | **Car Year** | Manufacturing year | Range dynamically calculated — newer models start from 2018, older ones from 2016. Goes up to next year (current+1). |
| 5 | **Odometer** | Mileage range | Predefined ranges (e.g., 0–10K, 10K–30K, 30K–60K, etc.) |
| 6 | **Ownership** | Number of previous owners | Options like "First owner," "Second owner," "Third owner or more." |
| 7 | **Contact Info** | Name, phone, city, National ID | Requires authentication — if not logged in, customer is redirected to login/signup first, then returned to this step. |
| 8 | **Estimated Price** | Syarah's algorithmic price estimate | Displayed after backend calculation. Customer can Accept or Reject. |
| 9 | **Inspection Location** | Where the car will be inspected | Customer selects city and inspection center. |

#### Authentication Requirement

The form requires the customer to be logged in before the Contact Info step. If a `request_id` exists in the URL (indicating the form has been submitted and is in progress), and the customer is not logged in, the system automatically redirects to the signup page with a `returnTo` parameter to bring them back after authentication.

#### Make Pre-Selection from Landing Page

If the customer selects a make on the landing page CTA and clicks "Start," the `make_id` is passed as a URL parameter. The wizard detects this, auto-selects the make, and jumps directly to Step 2 (Car Model), saving one step.

#### Browser Back Button Handling

When a `request_id` exists (post-submission state), the browser's back button is blocked using `pushState` to prevent the customer from accidentally navigating away from a resumable flow. When navigating backwards within the wizard, the system clears "forward" data — meaning if the customer goes from Step 4 back to Step 2 and picks a different model, Steps 3–4 data is cleared.

#### Cancel Confirmation

At any step, clicking "Cancel" shows a confirmation popup: "Are you sure you want to cancel? Your data will not be saved" with "Continue Submission" and "Cancel Submission" options. If the customer confirms cancellation and a `request_id` exists, the `cancelSellTrade` API is called to clean up the backend record. The `sell_car_request_cancel` event fires with the cancellation stage.

---

### Estimated Price Screen

After submitting the car details and contact info, the backend calculates an estimated purchase price. The `EstimatedPriceScreen` displays:

- **Your Estimated Price** — A prominent price figure in SAR.
- **Price Justification** — Brief explanation of how the price was derived (car age, brand, mileage, condition factors).
- **Accept Button** — Customer agrees with the price and wants to proceed to inspection.
- **Reject Button** — Customer disagrees and exits the flow.

If the price is accepted, the wizard continues to the inspection booking steps. If rejected, the customer is shown the `CarRejectedScreen` with options to return to browsing or submit a different car.

---

### Inspection Booking Flow

Once the customer accepts the estimated price, they need to schedule a physical inspection:

#### Location Selection

**Screen**: `CarLocationPickedScreen`

The customer selects which city they're in and which Syarah inspection center they want to visit. The available centers depend on the customer's city — not all cities have inspection facilities.

#### Not Approved for Inspection

**Screen**: `CarLocationNotApprovedForInspectionScreen`

If the customer's city doesn't have an inspection center, this screen explains that inspection is not currently available in their area and offers alternatives (e.g., travel to the nearest supported city, or receive a home inspection if available).

#### Date & Time Selection

**Screen**: `CarBookingDateTime`

The customer picks an inspection date and time slot from available appointments. Shows a calendar-style date picker and available time windows for the selected date.

#### Fees Payment

**Screen**: `CarPaymentScreen`

Some inspection bookings require a small reservation fee. This step collects payment using the same payment infrastructure as the car purchase flow (Moyasar integration). Payment callback handling uses:
- **Success**: `/payment_success` screen.
- **Failure**: `/site/sell-my-car/payment-failed/:request_id` — shows error with retry option.

#### Booking Confirmation

**Screen**: `CarBookingSuccessScreen`

After successful booking, a confirmation page shows:
- Inspection center address.
- Date and time of appointment.
- Required documents to bring.
- What to expect during the inspection.
- Contact information for questions.

---

## Part 2: Price Offer (Post-Inspection)

After the physical inspection, a Syarah purchasing agent sends a formal price offer to the customer. This is handled through a separate flow.

### Price Offer Flow

**URL**: `/site/price-offer/:request_id`

The Price Offer page is a multi-step flow managed by the `PriceOfferContextProvider`. The page layout hides the standard header on mobile, hides the footer, and hides the app download banner — creating an immersive, focused experience.

#### Offer States

The flow has multiple states, each rendering a different page component:

| State | Page | What the Customer Sees |
|-------|------|----------------------|
| **offer** | `PriceOfferOfferPage` | The formal price offer with car details, offered price, and Accept/Reject buttons. |
| **submitted** | `PriceOfferSubmittedPage` | Confirmation that the customer has already responded to this offer. |
| **success** | `PriceOfferSuccessPage` | The customer accepted — next steps for ownership transfer and payment. |
| **rejected** | `PriceOfferRejectedPage` | Syarah cannot purchase this car (after inspection revealed issues). |
| **reject** | `PriceOfferRejectPage` | The customer rejected the offer — feedback collection and alternatives. |
| **expired** | `PriceOfferExpiredPage` | The offer has expired (not responded within the validity period). |

#### Expiry & Already-Processed Checks

When the page loads, it automatically checks:
1. **Has the offer expired?** If yes, redirects to the expired page.
2. **Has the customer already responded?** If yes, redirects to the submitted page.

These checks prevent double-submissions and stale interactions.

#### Inspection Scheduling from Price Offer

If the offer includes an inspection requirement (e.g., a home inspection or additional check), the flow supports scheduling directly:

| State | Page | Purpose |
|-------|------|---------|
| **inspection_location** | `PriceOfferInspectionLocationPage` | Choose inspection center (multiple options). |
| **inspection_location_single** | `PriceOfferInspectionLocationSinglePage` | Only one center available — simplified view. |
| **inspection_user_location** | `PriceOfferInspectionUserLocation` | Customer provides their location for a mobile/home inspection. |
| **inspection_date** | `PriceOfferInspectionDatePage` | Select date and time for the inspection. |
| **inspection_success** | `PriceOfferInspectionSuccessPage` | Inspection appointment confirmed. |

The mobile header's back button behavior is context-aware: during inspection scheduling steps, it navigates back to the offer page rather than using browser history.

### Price Offer Progress Bar

During the Price Offer flow, a progress bar shows where the customer is in the process. The progress bar is hidden for terminal states (success, submitted, rejected, expired) since there are no further steps.

---

## Terms & Conditions

**URL**: `/site/sell-trade-terms`

A dedicated page showing the full legal terms and conditions for selling a car through Syarah. This includes:
- Pricing validity periods.
- Inspection fee policies.
- Ownership transfer procedures.
- Payment timelines.
- Liability limitations.

---

## Webview Support

The sell/trade flow is designed to work inside the Syarah mobile app. When accessed via webview:
- The flow header (`FLowHeader`) and cancel button are hidden — the mobile app provides native navigation.
- The layout adjusts for the app's native chrome.
- Payment callbacks work within the app's webview context.

---

## Analytics Events

| Action | Mixpanel Event | Properties |
|--------|---------------|------------|
| View landing page | `enhanced_sell_trade_landing_view` | platform |
| Click CTA on landing | `sell_car_form_landing` | referral_location, version |
| Select car make | `sell_car_make_selected` | make_name |
| Submit contact info | `sell_car_contact_submitted` | city, make, model, year |
| View estimated price | `sell_car_estimated_price_view` | estimated_price, car_details |
| Accept estimated price | `sell_car_price_accepted` | estimated_price |
| Reject estimated price | `sell_car_price_rejected` | estimated_price |
| Cancel flow | `sell_car_request_cancel` | platform, request_id, cancel_stage |
| Book inspection | `sell_car_inspection_booked` | inspection_center, date, time_slot |
| Accept price offer | `price_offer_accepted` | request_id, offer_amount |
| Reject price offer | `price_offer_rejected` | request_id, offer_amount, reason |
| Inspection scheduled | `price_offer_inspection_scheduled` | request_id, location, date |

---

## Admin Connections

| Admin Setting | Sell/Trade Effect |
|--------------|------------------|
| **Sell/Trade Configuration** | Pricing algorithm parameters, eligible makes/models/years |
| **Inspection Centers** | Available inspection locations (cities, addresses, capacity) |
| **Inspection Availability** | Time slot configuration per center per day |
| **AB_SELL_MY_CAR_V3** | Landing page version A/B test |
| **Pricing Service** | Estimated price calculation — considers make/model/year/mileage/ownership |
| **City Admin** | Which cities support sell/trade and have inspection facilities |
| **CMS (Strapi)** | Landing page content — hero text, stats, FAQs, comparison table |

---

> **Previous**: [← Post-Purchase Experience](./07-post-purchase-experience.md)  
> **Next**: [Account, Authentication & User Pages →](./09-account-and-authentication.md)

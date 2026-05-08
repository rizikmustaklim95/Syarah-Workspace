# Ta7akum — Inventory Management

> **Audience**: Operations Teams, Content Teams, Product Managers  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — CPostOnline model, OnlineController, ReviewController, Constants.php)

---

## Overview

Inventory management in Ta7akum covers the complete lifecycle of every car listing on Syarah.com — from the moment a car is created or imported into the system, through content review and publication, to its eventual sale, return, or removal. This is the operational core of Ta7akum, managed through the **Online Cars Admin** and **Pending Inventory** sections.

This document details every field, status, automation rule, and workflow an operations team member needs to know.

---

## 1. Car Listing Statuses

Every car listing in the system has a **status** that controls whether it is visible to customers, and what actions can be taken on it. There are 9 verified statuses:

| Status | Label | What It Means |
|--------|-------|--------------|
| **New Post** | New Post | The car listing has just been created but has not yet been submitted for content review. It exists only internally. |
| **Pending** | Pending | The listing has been submitted for review. The content team must approve photos, specs, and pricing before the car can go live. |
| **Active** | Active | The listing is approved and **live on Syarah.com**. Customers can see and order this car. |
| **Inactive** | In-Active | The listing exists but is **hidden from customers**. Used when a car needs temporary removal — for example, a pricing update, maintenance, or dealer request. Can be reactivated. |
| **Sold** | Sold | A customer has purchased this car. The listing is no longer available for new orders. This status is typically set automatically when an order completes. |
| **Deleted** | Deleted | The listing has been permanently removed from the platform. A deletion reason is mandatory (see Section 8). |
| **Drafted** | Drafted | The listing was saved as a draft and has not been submitted for review yet. The operations user can return to it later to complete and submit. |
| **External Car** | External Car | The car was sourced from outside the Syarah ecosystem (e.g., a partner or external feed) and may follow different operational rules. |
| **Deactivated by Subscription** | Deactivated by Subscription | The dealer's subscription plan expired, and this listing was automatically hidden. It will reappear only when the dealer renews their subscription. |

### Reserved Status (Used Cars)

Used car listings have an additional layer called **reserved status**, which tracks whether the car is currently held for a buyer:

| Reserved Status | Arabic Label | What It Means |
|----------------|-------------|--------------|
| **Available** | إحجزها الآن (Reserve it now) | The car is open for purchase — any customer can order it. |
| **Reserved** | هذه السيارة محجوزة (This car is reserved) | The car is held for a specific buyer. A deposit has been paid or an order is actively in progress. No other customer can order this car. |
| **Sold** | هذه السيارة مباعة (This car is sold) | The car has been sold and is no longer available on the platform. |

The reserved status is tied to the order lifecycle — when a cash order moves to "Reserve Car" status or a finance order moves to "Car Confirmation," the listing's reserved status automatically changes to "Reserved."

---

## 2. How Cars Enter the System

Cars arrive in Ta7akum through three pathways:

### 2.1 Manual Entry (Add Car Form)

The operations team manually creates a listing by filling in the **Add Car** form. This is the most common method for individually sourced cars. The form contains 100+ fields organized into sections (see Section 3).

### 2.2 ERPNext Sync (SingleView API)

Cars that are processed through the Syarah operations pipeline — inspected, photographed, and priced in ERPNext — are synced to Ta7akum automatically via the **SingleView API**. Each car in ERPNext has a sync flag (`Sync With Thkm`) that controls whether it is to be published on Ta7akum. When synced, the car enters as a new listing with all sourcing details, inspection results, and photos already attached.

### 2.3 Automated Feed (Cars Feeding Rules)

For high-volume dealer partnerships, cars can be automatically imported into Ta7akum through **Cars Feeding Rules** (see Section 7). These rules define which cars qualify based on make, model, price range, and condition. Listings created by the feed are flagged with `active_by_feed = true` and can follow a streamlined review process.

---

## 3. The Car Listing Form — All Fields

When creating or editing a car listing, the operations team sees a comprehensive form organized into sections. Below is every field available, what it does, and what rules govern it.

### 3.1 Car Identity

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Make** | Dropdown | ✅ Yes | The car manufacturer (e.g., Toyota, BMW). Must be selected before Model and Extension. |
| **Model** | Dropdown | ✅ Yes | The specific car model (e.g., Camry, X5). Options are filtered based on the selected Make. |
| **Extension / Trim** | Dropdown | Conditional | The specific trim level (e.g., SE, Limited, GLE 450). Required when extensions exist for the selected Make+Model+Year combination. |
| **Year** | Dropdown | ✅ Yes | The model year. Validated against status — certain year restrictions may apply for new vs. used car rules. |
| **Condition** | Radio | ✅ Yes | Either **New** (straight from dealer, zero owner) or **Used** (pre-owned). This single field drives dozens of downstream behaviors — mileage requirements, customs/plate fields, finance eligibility, pricing rules, and inspection workflows. |
| **Title (Arabic)** | Text | Auto-generated | The listing's Arabic display title. Typically auto-generated from Make + Model + Year + Extension, but can be manually overridden. |
| **Title (English)** | Text | Auto-generated | Same as above, in English. |

### 3.2 Pricing

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Base Price** | Number | ✅ Yes | The actual selling price of the car in SAR. Must be at least 1 SAR. This is what the customer pays (before fees and add-ons). When the dealer is "Owned by Syarah," the base price must be greater than the cost. |
| **Original Price (Drop Price)** | Number | No | The "was" price — shown as a strikethrough on the website to indicate a price reduction. If set, it must be higher than the base price; otherwise the system ignores it. |
| **Cost** | Number | Conditional | The purchase cost (what Syarah paid for the car). Required only for Syarah-owned cars. Used to calculate profit margins and validate that the selling price covers costs. Maximum 10 digits. |
| **Profit Margin** | Number | No | The profit amount (in SAR, not percentage). Cannot be negative. Automatically calculated during the review approval process. |
| **Price Excludes VAT** | Number | No | The pre-VAT price if the listing needs to display the price without tax separately. |
| **Discount** | Number | No | Any active discount applied to the listing. |
| **Maintenance Cost** | Number | No | The cost of any maintenance performed on the car before sale. Tracked for Syarah-owned inventory. |

### 3.3 Specifications

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Transmission** | Dropdown | ✅ Yes | Manual (عادي), Automatic (اوتوماتيك), or CVT. |
| **Car Origin** | Dropdown | ✅ Yes | **Saudi** (سعودي), **GCC** (خليجي), or **Other** (اخرى). Car origin affects finance eligibility — new Saudi-origin cars with finance-enabled dealers can have finance equations calculated. Non-Saudi new cars are excluded from financing. |
| **Car Options** | Dropdown | ✅ Yes | The options tier: **Standard**, **Full Options**, or **Half Options**. Displayed on the listing to show the equipment level. |
| **Fuel Type** | Dropdown | Conditional | Petrol (بنزين), Diesel (ديزل), Hybrid (هايبرد/هجين), or Electric (كهرباء). Required when the car is from an external source. |
| **Cylinders** | Dropdown | Conditional | Number of engine cylinders. Required when the car's body shape requires it (e.g., sedans and SUVs, but not electric vehicles). |
| **Cabin Numbers** | Dropdown | Conditional | Number of cabin rows. Required for photographer submissions when the body shape has cabin variations (e.g., pickup trucks). |
| **Body Shape** | Dropdown | No | Car body type — sedan, SUV, hatchback, pickup, van, coupe, convertible, etc. |
| **Drivetrain** | Dropdown | No | Front-wheel drive (FWD), rear-wheel drive (RWD), all-wheel drive (AWD), or four-wheel drive (4WD). |
| **Engine Size** | Number | Conditional | Engine displacement. Required for new cars on the public API. Also required for photographer app submissions when applicable. |
| **Engine Type** | Dropdown | No | Additional engine classification. |
| **Engine Ability** | Number | No | Engine power output (kW for electric). |
| **Battery Capacity** | Number | No | Battery size in kWh (for electric/hybrid vehicles). |
| **Doors** | Number | No | Number of doors. |
| **Seats** | Number | Conditional | Number of seats. Required when the car's body shape typically specifies seating (e.g., SUVs, vans). |
| **Gear Speed** | Number | No | Number of gear speeds (e.g., 6-speed, 8-speed). |
| **Horse Power** | Number | No | Engine horsepower rating. |
| **Fuel Tank** | Number | No | Fuel tank capacity in liters. |
| **Fuel Economy** | Number | No | Fuel efficiency rating (km/L or L/100km). |
| **Payload** | Number | No | Cargo capacity in kg (primarily for trucks and commercial vehicles). |

### 3.4 Appearance

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Exterior Color** | Dropdown | Conditional | The car's exterior color chosen from the system's color palette. Required when the color field is present. |
| **Interior Color** | Dropdown | Conditional | The car's interior color. Required when the interior color field is present. |
| **Other Color Text 1/2/3** | Text | No | Free-text fields for describing color details not covered by the standard dropdown (e.g., "two-tone pearl white with black roof"). |

### 3.5 Identification & Plate

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Chassis Number (VIN)** | Text | Conditional | The 17-character Vehicle Identification Number. Required for **used cars** only. The system validates it is exactly 17 characters and checks for duplicates across existing listings. If a matching VIN already exists, the system warns the operator. |
| **Serial Number** | Text | No | An additional identifier, separate from the VIN. |
| **Plate Number** | Text | Conditional | The vehicle registration plate number. Required when a used car has customs clearance and is not marked as "without plates." |
| **Plate Letters** | 3 × Dropdown | Conditional | The three Arabic letters on the Saudi license plate (e.g., أ ب ج). Each letter is selected from the official Saudi plate character set. |
| **Without Plates** | Checkbox | Conditional | Indicates the car does not have Saudi license plates (e.g., imported and not yet registered). Required when the car has customs clearance. Appears only for used cars. |
| **Has Customs** | Checkbox | Conditional | Indicates the car has cleared customs (imported vehicle). Required for used cars when submitted from the photographer app or created via Ta7akum. Choosing this reveals the "Without Plates" field. |

### 3.6 Location & Dealer

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Dealer** | Dropdown | ✅ Yes | The dealer or showroom that owns this car. Drives many downstream behaviors: pricing rules, finance eligibility, image requirements, and whether the car is classified as "Syarah-owned." Required unless the car is from an external source. |
| **City** | Dropdown | ✅ Yes | The city where the car is physically located. Required on public API submissions; auto-detected from dealer in the dashboard. |
| **Intermediary Dealer** | Dropdown | No | If the car is being sold through one dealer but physically held by another, this tracks the original intermediary. |
| **Owned by Syarah** | Checkbox | No | Flags the car as part of Syarah's own inventory (not a consignment from an external dealer). When set, cost tracking becomes mandatory and profit margin calculations apply. |

### 3.7 Used Car–Specific Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Mileage** | Number | ✅ Yes | The odometer reading in kilometers. Cannot exceed 999,999 km. The system validates sensible mileage ranges. |
| **Is Mile** | Checkbox | No | If checked, the mileage reading is in miles rather than kilometers (for imported US-spec vehicles). |
| **Number of Keys** | Number | No | How many keys are provided with the car. Maximum of 3; defaults to 1 if left empty. |
| **No Accident** | Checkbox | No | Indicates the car has no accident history. Displayed on the listing as a selling point. |
| **Is Top Condition** | Checkbox | No | Flags the car as being in exceptional condition. Used for marketing differentiation on the website. |
| **Pre-owned** | Checkbox | No | CPO (Certified Pre-Owned) indicator. |

### 3.8 Warranty & Services

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Have Warranty** | Dropdown | No | Whether a warranty package is attached. When set to "Yes," the warranty package dropdown becomes required. |
| **Warranty Package** | Dropdown | Conditional | The specific warranty plan selected from configured warranty packages. Required when "Have Warranty" is enabled. |
| **Have Road Service** | Dropdown | No | Whether roadside assistance is included. When enabled, the road service package dropdown becomes required. |
| **Road Service Package** | Dropdown | Conditional | The specific roadside assistance plan. Required when "Have Road Service" is enabled. |
| **Free Shipping** | Checkbox | No | Indicates the car ships free to the customer. |

### 3.9 Finance & Installments

When a car's dealer has **finance enabled** and the car meets eligibility criteria (used cars, or new Saudi-origin cars), the system automatically calculates installment parameters during the review approval step. These fields are auto-populated:

| Field | Calculated? | What It Stores |
|-------|------------|---------------|
| **Monthly Installment** | ✅ Auto | The monthly payment amount, calculated from the finance equation configured in Price Configurations. |
| **First Payment** | ✅ Auto | The down payment amount. |
| **Last Payment** | ✅ Auto | The balloon/final payment (if applicable). |
| **Installment Period** | ✅ Auto | The financing duration in months. |

If all four installment fields are partially filled, all four become required to maintain data integrity.

### 3.10 Content & Media Flags

| Field | Type | What It Does |
|-------|------|-------------|
| **Specs Template** | Dropdown | Links to a pre-configured specifications template (matched by Make + Model + Year). Applying a template auto-fills structured spec data (features, comfort, safety, technical specs). Required for review approval when specs templates exist for this car. |
| **Description (Arabic)** | Text Area | Free-text description for the listing. Must not contain unsupported Unicode characters (emoji, etc.). |
| **Description (English)** | Text Area | English version of the description. |
| **Video Link** | URL | Link to a YouTube or other hosted video walkthrough of the car. |
| **Inspection Only** | Checkbox | The car is being listed solely for inspection, not for immediate sale. |
| **Without Photography** | Checkbox | Skips the photography step in the listing pipeline. |

### 3.11 Structured Data — Car Features

The car listing can include detailed structured data for features, organized into four mandatory groups. During review approval, at least one selection from **each** group is required:

| Group | Examples |
|-------|---------|
| **Comfort** | Leather seats, climate control, sunroof, heated seats |
| **Safety** | ABS, airbags, blind spot detection, parking sensors |
| **External Fittings** | Alloy wheels, roof rack, running boards, tinted windows |
| **Technical** | Cruise control, push-button start, navigation, 360° camera |

These structured options are displayed on the listing page to help customers compare cars by available features.

---

## 4. Image Management

Images are the single most important element of a car listing — they are what customers see first. Ta7akum has a sophisticated image pipeline that includes uploading, categorizing, ordering, AI processing, and quality review.

### 4.1 Image Categories

Every image uploaded to a listing is classified into one of these types:

| Image Type | What It Covers |
|-----------|---------------|
| **Exterior** | The outside of the car — front, rear, sides, wheels, badges. |
| **Interior** | Inside the cabin — dashboard, seats, steering wheel, touchscreen, trunk. |
| **Video** | A walkaround or detail video. Only one video per listing. |

### 4.2 Image Tags

Each image can be assigned a **tag** that identifies exactly what part of the car it shows. Tags are organized by image category and differ based on whether the car is Syarah-owned or dealer-supplied:

- **Syarah-owned cars** have a more extensive tag set (owned_status tags), because Syarah controls the photography process.
- **Dealer-supplied cars** have a different tag set (dealer_status tags), accommodating the variety of dealer-provided photos.

Some tags are **required** — meaning the content reviewer cannot approve the listing unless photos with those tags are present. This ensures listing quality standards are maintained.

### 4.3 Image Processing — Background Removal

Ta7akum integrates with an AI background removal service (Car Cutter) to produce clean, professional-looking car images:

1. The reviewer selects exterior images to process.
2. Each image is sent to the Car Cutter API.
3. The service removes the background and returns a processed version.
4. The reviewer can choose to show the original or processed version.
5. Processing status is tracked per image: **Pending**, **Processing**, **Done**, **Failed**.

Both the **original** and **edited** (cropped/adjusted) versions of an image can be independently processed for background removal.

### 4.4 Image Ordering

Images can be reordered using drag-and-drop. The position (rank) determines the order in which photos appear on the listing page, with the first exterior image becoming the **featured image** shown in search results.

### 4.5 VIN Image & Plate Image

Separate from the regular photo set, listings can have:
- A **VIN image** — photo of the chassis number stamped on the car, for verification.
- A **Plate image** — photo of the license plate, for registration reference.

These are stored as private media (not shown to customers) and used for internal verification.

### 4.6 360° Spin & Video

- **Spins (360°)**: Multi-image spin views that let customers rotate the car on-screen. Managed through the Instavid360 integration.
- **Video**: A single walkaround video per listing. Videos have their own review status and are categorized separately.

---

## 5. Content Review & Approval Workflow

Before a car listing goes live on Syarah.com, it must pass through the **Pending Inventory** review process. This is managed by the content team with the **Content Approval** role.

### 5.1 Review Queue

The pending inventory queue shows all listings awaiting review. It provides:

| Information | What It Shows |
|------------|--------------|
| **Queue count** | Total pending online listings, pending return requests, and pending post updates — shown as notification badges. |
| **Photographer filter** | Filter by which photographer or admin captured the photos. |
| **Dealer filter** | Filter by dealer (all active + inactive dealers). |
| **Review status** | Pending, Approved, Rejected, Deleted. |
| **Disabled feature toggle** | A system-wide setting (`disable_review_logic`) can bypass the review requirement when needed. |

### 5.2 Review Actions

When a reviewer opens a listing, they can take one of four actions:

#### Approve

The reviewer clicks **Approve Review** after verifying:
- All required image tags are present (system enforces this).
- All four structured data groups have at least one selection.
- VIN is exactly 17 characters (for used cars).
- Cost is filled (for Syarah-owned cars).
- Specs template is applied (when templates exist for this Make+Model+Year).

Upon approval, the system automatically:
1. Sets the listing status to **Active** (published on Syarah.com).
2. Reorders images based on the reviewer's final sort order.
3. **Calculates finance parameters** if the dealer has finance enabled and the car qualifies — monthly installment, first payment, last payment, and period are computed from the finance equation in Price Configurations. If the car doesn't qualify for finance (e.g., non-Saudi new car), these fields are reset to zero.
4. Logs the approval with the reviewer's identity and timestamp.
5. Notifies the photographer app if applicable.

#### Reject

The reviewer clicks **Reject Review** when the listing needs corrections. This requires:
- Selecting a **rejection reason** from a configured list.
- Optionally adding free-text explanation.

The rejection:
1. Sets the review status to **Rejected**.
2. Sends a rejection email to the photographer who submitted the listing.
3. Sends a push notification to the photographer app.
4. The listing remains in its current post status (does not go to Active).

#### Delete

The reviewer clicks **Delete Review** to permanently remove the listing. This requires:
- Selecting a **deletion reason** from a configured list.
- Optionally adding free-text explanation.

The deletion:
1. Sets the review status to **Deleted**.
2. Changes the post status to **Deleted**.
3. Sends a deletion notification.
4. Deactivates any pending inspections for this car.
5. Logs who deleted it and when.

#### Apply Changes (Save Without Approving)

The reviewer can modify listing details (specs, features, pricing) and save without changing the review status. This allows iterative corrections before final approval.

### 5.3 Matched Cars Detection

During review, the system automatically searches for existing listings that match the car being reviewed (same make, model, year, and potentially VIN). This helps prevent duplicate listings from being approved.

### 5.4 Apply Specs Template

If specs templates exist for the listing's Make + Model + Year combination, the reviewer can apply a template with one click. This auto-fills:
- All structured feature data (comfort, safety, external fittings, technical specs).
- Template ID linkage for future reference.

---

## 6. Deletion & Rejection Reasons

When a used car listing is deleted, a reason must be provided. There are four verified deletion reasons:

| # | Reason (English) | Reason (Arabic) | When Used |
|---|-----------------|-----------------|-----------|
| 1 | Not suitable for sale | حالة السيارة غير مناسبة للبيع | The car's condition doesn't meet Syarah's quality standards. |
| 2 | Wrong specifications | خطأ في مواصفات السيارة | The listing's specs are incorrect and cannot be corrected. |
| 3 | It is sold | السيارة تم بيعها | The car was sold through another channel before it could go live. |
| 4 | Other reason | سبب آخر | Any other reason. When "Other" is selected, the free-text "delete reason text" field becomes mandatory. |

> **Automation**: When a listing is deleted, any pending inspections associated with that car are automatically deactivated via the inspections service. This prevents inspection teams from visiting a car that no longer exists in the system.

---

## 7. Cars Feeding Rules (Automated Import)

For high-volume dealer partnerships, cars can be automatically imported into Ta7akum through configurable feeding rules. This section is managed under **Cars Feeding Rules** in the admin panel.

### How Feeding Works

- **Rules define** eligibility criteria: which makes, models, conditions (new/used), and price ranges qualify.
- **Data syncs** from dealer inventory systems at regular intervals.
- **Listings are created** with `active_by_feed = true`, distinguishing them from manually created listings.
- **Availability and pricing auto-update** to keep listings fresh without manual intervention.
- **Reduces manual workload** — no need to create each listing by hand for partner dealers.

Listings created by the feed go through the same review pipeline as manual listings, unless the review bypass setting is enabled.

---

## 8. Inventory Operations

### 8.1 Car Search & Filtering

Operations teams can locate any car in the system using 20+ filters:

| Filter Category | Specific Filters |
|----------------|-----------------|
| **Vehicle Identity** | Make, Model, Year, Extension/Trim, Condition (new/used) |
| **Pricing** | Price range (min–max), With/without discount |
| **Mileage** | Mileage range (used cars only) |
| **Location** | City, Dealer, Branch |
| **Appearance** | Exterior color, Interior color, Body type |
| **Status** | Active, Inactive, Sold, Pending, New, Drafted, Deleted, External, Subscription-deactivated |
| **Reserved Status** | Available, Reserved, Sold |
| **Content** | Has specs template, Has video, Photo count, Structured data completion |
| **Source** | Manual, Feed, ERPNext, External |
| **flags** | Owned by Syarah, Free shipping, Has warranty, Has road service, Top condition, No accident |

### 8.2 Bulk Operations

| Operation | What It Does |
|-----------|-------------|
| **Bulk inventory update** | Update pricing, availability, or status for multiple new car listings at once. |
| **Data export (Excel)** | Export any filtered set of car listings to an Excel file for offline analysis and reporting. |
| **New cars inventory refresh** | Batch update stock levels across dealer, make, model, and city combinations. Useful for end-of-quarter inventory reconciliation. |

### 8.3 Mileage Update Tracking

Every mileage update is tracked with three fields:
- **Who** updated it (`updated_milage_by`)
- **When** it was updated (`updated_milage_at`)
- **How** the update was sourced (`updated_milage_source`) — e.g., from ERP, the dashboard, or the photographer app.

### 8.4 Dealer Change Tracking

Similarly, when a car's dealer assignment changes, the system tracks:
- **Who** changed it (`updated_dealer_by`)
- **When** (`updated_dealer_at`)
- **Source** (`updated_dealer_source`)

---

## 9. Car Detail View

Each car listing has a detail page that consolidates all information into organized sections:

| Section | What's Included |
|---------|----------------|
| **Header** | Car title, current status, make/model/year, extension. Quick status badge (Active, Pending, etc.). |
| **Pricing** | Base price, original (drop) price, cost (Syarah-owned), profit margin, discount, maintenance cost. Who last updated pricing and when. |
| **Orders** | All cash orders and finance applications associated with this car. Shows order status, customer name, agent. |
| **Inspection** | Link to any inspection requests or completed inspection reports. Shows inspection status. |
| **Sourcing** | Where the car was sourced from — dealer info, ERPNext item code, purchase date. |
| **Images** | All photos organized by category (exterior/interior), with tags, position, and processing status. |
| **Specifications** | Full technical specs grid — engine, transmission, fuel, drivetrain, dimensions, seating, features. |
| **VIN & Plate** | Chassis number, plate details, customs status. |
| **Warranty & Road Service** | Attached warranty and roadside assistance packages. |
| **History / Audit Trail** | Complete log of every status change, field update, and image operation, with who/when/before/after. |

### Quick Actions from Detail View

| Action | What It Does |
|--------|-------------|
| **Edit** | Opens the full edit form for this listing. |
| **Delete** | Removes the listing. Requires selecting a reason. If the car has active orders, the system prevents deletion. |
| **Request Inspection** | Triggers an inspection task for this car (sent to the inspections service). Requires selecting the inspection city. |
| **View Inspection Report** | Opens the completed inspection report, if available. |
| **View on Website** | Opens the live Syarah.com listing in a new tab, showing exactly what customers see. |

---

## 10. Status Change Rules & Automations

Several critical automations fire when a listing's status changes:

### When a listing is deleted:
- Any **pending inspections** are automatically deactivated via the inspections service.
- The status change is logged in the `post_history` table with the admin ID, timestamp, old status, and new status.

### When a listing is activated (approved):
- Finance parameters are calculated or cleared (see Section 5.2).
- The listing becomes visible on Syarah.com immediately.

### When a listing is sold:
- The reserved status updates to "Sold."
- The listing is hidden from customer search results.
- Active order statuses control this transition.

### Year validation:
- The system validates the listing year against status rules — certain status transitions may be blocked for very old or very new model years.

### VIN duplicate check:
- When a chassis number is entered, the system checks whether any other listing already has the same VIN. If a duplicate is found, the operator is warned (but not blocked).

---

## 11. Cross-Platform Connections

### Ta7akum → Syarah.com
- Active listings are displayed on the website and mobile app.
- All car details — photos, specs, pricing, warranty, and road service — flow directly from Ta7akum data.
- Making a listing inactive or deleting it in Ta7akum immediately removes it from the customer-facing platforms.

### Ta7akum ↔ ERPNext
- Inventory data syncs bidirectionally via the **SingleView API**.
- Each car has an optional `erpnext_item_code` that links it to the ERPNext Item record.
- ERPNext provides sourcing details (dealer info, purchase price, workshop status, inspection results).
- When a car's status or data changes, the `should_update_erp_with_post_data` flag controls whether the update is pushed back to ERPNext.

### Ta7akum ← Syarah Ops (Photographer App)
- Inspection reports and professional photos flow from the photographer app through ERPNext into Ta7akum.
- Photos submitted from the photographer app include metadata about who took them, when, and with which device.
- The content team reviews these photos as part of the pending inventory workflow.

### Ta7akum ← Mojaz
- Mojaz inspection reports can be linked to listings via the `mojaz_appointment_id` field.
- The Mojaz report provides an independent third-party vehicle history and condition assessment.

---

## 12. Activity Logging & Audit Trail

Every significant action on a car listing is logged in multiple systems:

| What's Tracked | Where It's Stored | Details |
|---------------|------------------|---------|
| **Status changes** | `post_history` table | Old status, new status, admin who changed it, timestamp, action type. |
| **Field updates** | MongoDB (mongolog) | Before/after values for all changed fields, with admin identity and timestamp. |
| **Image operations** | Image activity log | Upload, tag assignment, reordering, background removal — all logged with who/when. |
| **Review decisions** | `sol_cars_review` / `sol_cars_reject_review` | Approval/rejection/deletion records with reviewer ID, timestamp, and reason. |

This provides full accountability. Any change to any listing can be traced back to a specific person and time, supporting operational audits and dispute resolution.

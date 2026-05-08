# Inventory, Pricing & Car Pipeline

> **Audience**: Inventory Operations, Pricing Team, Warehouse & Logistics, Photography Coordinators  
> **Last verified against**: `syarahconnector` — `overrides/item.py` (480 lines), `doctype/car_publishing_tracking/car_publishing_tracking.py` (214 lines), `doctype/item_location_entry/item_location_entry.py` (874 lines), `doctype/shipping_order/shipping_order.py` (1061 lines), `doctype/inventory_taking/inventory_taking.py` (120 lines), `doctype/car_pricing_evaluator_bulk_adjustment/car_pricing_evaluator_bulk_adjustment.py` (233 lines)

---

## Overview

Once a car is purchased through any sourcing channel (individual, fleet, or auction), it enters a multi-stage pipeline that takes it from "just purchased" to "listed and live on Syarah.com." This document covers three interconnected systems:

1. **Inventory (Item)** — How each car is represented as a stock item in ERPNext, including auto-configuration, tax setup, and company assignment
2. **Car Publishing Pipeline** — The step-by-step workflow a car follows from purchase through shipping, refurbishment, photography, and final listing
3. **Pricing Engine** — How car market values are established, maintained, and bulk-adjusted
4. **Physical Location Tracking** — How the system tracks each car's real-world location as it moves between facilities

---

## The Car as an Inventory Item

Every car in Syarah's system is an ERPNext **Item** record with `item_group = "Cars"`. While ERPNext's standard Item is designed for generic products, Syarah heavily customizes it with car-specific fields and automation.

### Auto-Configuration on Creation

When a new car Item is inserted into the system, the following happens automatically:

**Origin validation**: The system checks if the car's origin is one of the three accepted Arabic values ("خلیجي" for Gulf, "سعودي" for Saudi, or "اخری" for Other). If the origin doesn't match any of these, it defaults to "اخری" (Other). This ensures consistent categorization.

**Master data cross-referencing**: The system validates that:
- The car's make ID exists in the `Car Make` master list — if not, it's cleared
- The car's model ID exists in the `Car Model` master list — if not, it's cleared
- The car's trim ID exists in the `Car Trim` master list — if not, it's cleared
- The car's color ID exists in the `Car Color` master list — if not, it's cleared

This prevents orphaned references if a car is imported with IDs that don't match Syarah's master data.

### Automatic Company and Account Assignment

The most important automation on the Item is the **Syarah Config-driven company assignment**. Every time a car Item is validated or saved, the system determines which ERPNext company the car belongs to and assigns the correct financial accounts.

This works through a rule-based configuration stored in the **Syarah Config** settings:

1. The system looks up the car's attributes: `purchased_from`, `owned` (yes/no), `purchased_with_a_taxable_invoice` (yes/no), `dealer_returned_car` (yes/no), and `condition` (New/Used)
2. It matches these five attributes against the **Car Params** table in Syarah Config
3. The matching row points to a **Car Settings** entry, which specifies:
   - Which company the car belongs to (e.g., "Syarah" or "Syarah Makhzoon")
   - Which warehouse is the default receiving warehouse
   - The discount account, expense account, and income account
   - Whether the car is a stock item (tracked in inventory) or a non-stock item (consignment)

4. The system supports **dual-company assignment** — a single car can have default settings for two companies simultaneously (Car Settings 1 and Car Settings 2). Both are stored as Item Defaults.

**Example**: A used car purchased from an individual seller, that Syarah owns, without a taxable invoice, and that is not a dealer return — these five attributes match a specific row in Car Params. That row says "use Company Setting A," which maps to company "Syarah Makhzoon" with warehouse "Used Cars - SM" and specific financial accounts.

### Automatic VAT Tax Template

Every car Item automatically receives the **KSA VAT 15%** tax template for both Syarah and Syarah Makhzoon companies. This happens on both validation and save, ensuring cars always have the correct Saudi VAT configuration.

### Plate Display Formatting

If the car has plate details (plate_text_1, plate_text_2, plate_text_3, and plate_number), the system auto-formats the `plate_display` field as: `"أ ب ج - 1234"` (three Arabic characters separated by spaces, a dash, then the number).

### Ta7akum Order Link Generation

When a car has an associated order (from Ta7akum), the system automatically generates the correct Ta7akum admin panel link based on the order type:
- **Cash orders**: `{ta7akum_base_url}/online-order/update?id={order_id}`
- **Finance orders**: `{ta7akum_base_url}/new-online-finance-order/update?id={order_id}`

### Listing Status Logging

Every time a car's `reservation_status_id` or `post` (Ta7akum Post linkage) changes, the system automatically creates a **Listing Status Log** entry. This captures:
- The post ID and its current status
- The car's reservation status
- The order type and order ID (if any)
- The exact timestamp

This creates a complete audit trail of how a car's listing status evolved over time.

### E-Workshop Integration

Cars can be sent to the **E-Workshop** system (an external vehicle maintenance management platform). The system sends car details (make, model, trim, year, VIN, color, plate information) to the E-Workshop API. This sync is flagged per-car (`custom_synced_with_eworkshop`) so each car is only sent once. If the API token expires, the system auto-refreshes it and retries.

### Sales Maintenance Cross-Update

If a car has an associated **Sales Maintenance Request**, any update to the car's periodic inspection expiry date is automatically synchronized to the maintenance request.

---

## The Car Publishing Pipeline

The **Car Publishing Tracking** record is the operational heartbeat of each owned car's journey from purchase to online listing. It acts as a workflow tracker that follows the car through every physical and administrative step.

### Pipeline States

| State | What It Means | Timestamp Recorded |
|-------|--------------|-------------------|
| **Purchased** | Car has been bought — Purchase Receipt submitted | (set at creation) |
| **Ready For Shipping** | Car is at the supplier's location and ready for transport to Syarah | `ready_for_shipping` |
| **Pending Receival** | Car is in transit to Syarah's facility | `shipped` |
| **Pending Polish** | Car has arrived and is awaiting cleaning/refurbishment | `received` |
| **Pending Photography** | Car is clean and ready for professional photography | `ready_for_photography` |
| **Post In Review** | Photos are done, the listing is under review in Ta7akum | `photography_done` |
| **Post Is Online** | Listing is approved and now live on Syarah.com | `post_approved` |
| **Sold** | Car has been sold | `sold` |
| **Returned To Supplier** | Purchase was reversed — car returned to seller | `returned_to_supplier` |

Each state transition is timestamped automatically, creating a complete timeline of the car's journey.

### Key Automated Actions

**When a car enters "Pending Photography":**
- The system records the `ready_for_photography` timestamp
- It automatically creates a **photography task** by calling the Ta7akum API. The API receives the car's full specification (make, model, trim, year, color, odometer, VIN, plate details), both the selling price and purchase price, and returns a Post ID
- If the car was purchased from a non-individual source, both selling and purchase prices include 15% VAT in the communication to Ta7akum. Individual purchases use the raw price.
- A **Ta7akum Post** record is automatically created (or updated) in ERPNext with status ID 8 (Pending Photography)
- The Post ID is linked to both the Car Publishing Tracking record and the Item record

**When a car enters "Post In Review":**
- The `photography_done` timestamp is recorded
- All car registration documents (Istimaras) associated with this car are automatically sent to Ta7akum for review. The system finds all uploaded documents of type "Car Registration" linked to this Item and queues them for transmission.

### Pipeline State Transitions (What Triggers Each Change)

| From | To | Who/What Triggers It |
|------|------|---------------------|
| (new record) | Purchased | Purchase Receipt submission auto-creates the record |
| Purchased | Ready For Shipping | Shipping Order creation or manual status change |
| Ready For Shipping | Pending Receival | Item Location Entry of type "Initial Entry" is submitted |
| Pending Receival | Pending Polish | Item Location Entry of type "Check In" is submitted |
| Pending Polish | Pending Photography | Manual (user confirms car is cleaned/polished) |
| Pending Photography | Post In Review | Automatic — triggered immediately when photography state is set |
| Post In Review | Post Is Online | Ta7akum listing is approved |
| Any state | Returned To Supplier | Purchase Receipt return is submitted |

---

## Physical Location Tracking

Syarah tracks the real-world location of every car using a dual-entry ledger system, similar to how financial accounting uses double-entry bookkeeping.

### Item Location Entry

An **Item Location Entry** is the main document for recording car movements. Each entry specifies:
- **Entry type**: Defines the purpose and behavior of the move (e.g., "Ship From Supplier", "Check In", "Check Out", "Internal Transfer")
- **Source location**: Where the car currently is (or was)
- **Target location**: Where the car is going
- **Cars**: A table of car items being moved in this entry

**Entry types** are configured through the **Item Location Entry Type** doctype:

| Entry Type | Purpose | What It Tracks |
|-----------|---------|---------------|
| **Ship From Supplier** | Initial entry when car leaves seller | Creates first location record for the car |
| **First Check In** | Car arrives at a Syarah facility for the first time | Triggers E-Workshop sync |
| **Check In** | Car arrives at any facility | Updates pipeline to "Pending Polish" |
| **Check Out** | Car leaves a facility | Records shipping date on Shipping Order |
| **Internal Transfer** | Car moves between Syarah locations | Updates both source and target |
| **Shipping Entry** | Used with carrier/logistics information | Records driver and truck details |
| **Check In Returned Car** | Returned car arrives back | Updates Return Order status |

### The Item Location Ledger Entry

Every Item Location Entry submission creates **Item Location Ledger Entry** records — one for the source (with movement = -1) and one for the target (with movement = +1). This ledger is the system of record for physical car locations and includes:
- Posting date and time
- Car item code
- Location
- Movement direction (+1 or -1)
- Quantity after the movement
- Odometer reading (if the entry type requires it)
- Carrier/driver information (if the entry type requires it)

The ledger supports reverse entries (is_return = 1) for corrections and returns.

### Validation and Conflict Prevention

Before submitting an Item Location Entry, the system performs extensive validation:

1. **Future transaction check**: If any of the cars have future ledger entries (entries with a later posting date/time) at the source or target location, the submission is blocked. This prevents backdated entries from corrupting location history.

2. **Duplicate location check**: If a car would end up with a quantity > 1 at the target location (meaning it's already there), the submission is blocked with an error identifying the duplicate cars.

3. **Missing car check**: If a car has a quantity < 0 at the source location (meaning it's not actually there), the submission is blocked.

### Odometer Tracking

Some entry types require odometer readings. When `requires_odometer_reading` is enabled on the entry type:
- The submitted odometer reading is validated against the car's known mileage
- If the reading differs, a **Car Data Update** record is created to track the discrepancy
- The car's Item record is updated with the new odometer reading

### QR Code Mapping

Entry types can require **QR code mapping** (configured via `requires_qr_code_mapping`). When enabled:
- Each car in the entry can be linked to a `Tracking QR Code` record
- The system ensures one-to-one mapping — when a new QR code is mapped to a car, any previous QR code assignments for that car are cleared
- This enables physical QR code-based tracking in Syarah's facilities

### Car Detail Updates

Some entry types update the car's master data when submitted (`requires_car_information_update`). This covers plate details, VIN, and odometer — useful when the physical inspection at check-in reveals corrections to the originally recorded data.

---

## Shipping Orders

The **Shipping Order** manages the logistics of moving cars between locations. It's tightly integrated with both the location tracking system and the car publishing pipeline.

### Shipping Order Types

| Type | Direction | Example |
|------|----------|---------|
| **Inbound** | Supplier → Syarah | Fleet cars arriving from a dealer |
| **Outbound** | Syarah → Customer | Delivering sold car to buyer |
| **Internal** | Syarah → Syarah | Transferring between warehouses |

### Key Fields

- **Cars table**: Lists all cars in the shipment, each with plate, VIN, shipping date, receival date, driver, truck, and transport mode
- **Transport mode**: Either "Truck/Driver" (Syarah's own fleet) or "3PL" (third-party logistics)
- **Shipping/Receival percentage**: Auto-calculated as cars are checked out/in
- **Ta7akum Shipping Document**: Can be generated via API to produce an official shipping document

### Workflow States

| State | What It Means |
|-------|-------------|
| **Draft** | Shipping order created but not yet started |
| **Requested** | Shipping request has been made — triggers pipeline update to "Ready For Shipping" |
| **In Progress** | Shipping is underway |
| **Partially Shipped** | Some cars have shipped, others haven't |
| **Shipped** | All cars have been shipped (shipping % = 100) |
| **Completed** | All cars shipped AND received (both shipping and receival % = 100) |
| **Cancelled** | Shipping was cancelled |

### Auto-Completion

The system automatically transitions a Shipping Order to "Completed" when:
- Both shipping and receival percentages reach 100%
- For outbound type, every car must also have a delivery document, shipment policy, shipping date, and receival date

### Ta7akum Shipping Document Integration

Shipping Orders can issue official shipping documents through the Ta7akum API. This process:
1. Sends location details, customer info, delivery city, and car information to Ta7akum
2. Handles various response statuses:
   - **SUCCESS**: Document is generated and attached to the Shipping Order
   - **PAYMENT_REQUIRED**: Customer has pending payments — order proceeds but with "Pending" payment status
   - **CITY_NOT_AVAILABLE**: Selected delivery city isn't supported
   - **SHIPPING_NOT_AVAILABLE**: Selected shipping method isn't available for that city
3. Downloaded shipping documents are saved as file attachments on the Shipping Order

### Validation Rules

For internal transfers, the system validates:
- No car can be in "In Transit" status (must be checked in first)
- No car can already be at the destination location type
- Both checks prevent illogical transfers

---

## The Car Pricing Engine

Syarah uses a dedicated **Car Pricing Evaluator** system to maintain market values for different car configurations. This is independent from individual car prices and serves as a reference pricing database.

### Car Pricing Evaluator

Each **Car Pricing Evaluator** record represents a single make/model/trim combination and stores:
- **Car specification**: Make, model, trim (with IDs and names)
- **Price by year**: A child table (`Car Pricing Evaluator Prices`) with market values for each production year
- **Criteria-based adjustments**: A child table (`Car Pricing Evaluator Criteria`) with percentage and amount adjustments based on configurable criteria types (e.g., color, condition, mileage range)
- **Last update date**: Tracks when the pricing was last refreshed

### Adjustment Reasons

All price changes are tracked with an **Adjustment Reason** (from the `Car Pricing Evaluator Adjustment Reason` doctype). Common reasons might include:
- Market correction
- Seasonal demand shift
- Competitor price change
- New model year release

### Bulk Price Adjustments

The **Car Pricing Evaluator Bulk Adjustment** allows pricing team members to update market values for multiple cars at once:

**How it works:**

1. **Set filters**: The user specifies make, model (optional), trim (optional), year, or criteria type
2. **Fetch matching records**: When the workflow transitions from "Draft" to "Fetched", the system queries all matching Car Pricing Evaluator records and populates a preview table
3. **Apply adjustment**: The user sets either:
   - A **fixed amount** adjustment (adds/subtracts a flat SAR value to each car's market value)
   - A **percentage** adjustment (adjusts by a percentage of the current value)
4. **Review and select**: Each matched record shows the previous price and the calculated new price. Users can select/deselect individual entries
5. **Submit**: Only selected entries are updated. For each update:
   - The `Car Pricing Evaluator Prices` or `Car Pricing Evaluator Criteria` table is directly updated
   - The parent Car Pricing Evaluator's `last_update_date` is refreshed
   - A **Car Pricing Evaluator Log** entry is created recording the old price, new price, who made the change, and the adjustment reason

**Validation rules:**
- If a trim ID is specified, both model ID and make ID are required
- If a model ID is specified, make ID is required
- Year and criteria type cannot be used simultaneously (they're different filtering dimensions)
- If the user resets to "Draft", all preview data is cleared

### Pricing Configuration

The **Car Pricing Evaluator Configurations** doctype stores global settings for the pricing engine, and **Car Pricing Evaluator Criteria Types** defines the available criteria dimensions (e.g., mileage range, color, interior type).

---

## Inventory Auditing

The **Inventory Taking** system provides a snapshot-based approach to physical inventory audits.

### How It Works

1. **Create a new audit**: Only one Inventory Taking record can be active at a time (in states "Draft", "Creating Report", or "In Progress"). The system enforces this single-active-audit rule.

2. **Generate snapshot**: When the workflow transitions to "Creating Report":
   - A background job is queued to avoid blocking the interface
   - The job queries every `Bin` record (ERPNext's real-time stock tracker) that has positive stock quantity for a car item
   - For each car with stock, an **Inventory Taking Item** record is created capturing:
     - Item code
     - Current location (from the Item Location Ledger — the car's last known physical position)
     - Company stock (which company's warehouse the car sits in)
     - Quantity (always 1 for cars)
     - Inventory cost (the car's valuation rate from the Bin)
   - The audit is renamed to the current day and date (e.g., "Monday - 07/04/2026")

3. **Physical count**: The operations team physically verifies each car against the generated snapshot, marking discrepancies.

4. **Resolution**: Differences between the system snapshot and physical reality are investigated and resolved.

### Key Rule

The system strictly enforces **one audit at a time** — creating a new audit while one is already in Draft, Creating Report, or In Progress will return an error. This prevents concurrent audits from conflicting.

---

## Key Background Automations

| Job | Schedule | What It Does |
|-----|---------|-------------|
| **E-Workshop Sync** | On "First Check In" entry | Sends car to E-Workshop when first checked into a Syarah facility |
| **Location Ledger Updates** | On every Item Location Entry submit | Creates double-entry ledger records tracking car movements |
| **Pipeline State Updates** | On various triggers | Automatically advances Car Publishing Tracking through its states |
| **QR Code Mapping** | On configured entry types | Links physical QR codes to car records |
| **Shipping Order Completion** | On receival date set | Auto-completes Shipping Orders when all cars are received |
| **Item Price Suggestions** | Daily at 7:00 AM | Generates pricing recommendations for cars needing evaluation |

---

## Configuration Touchpoints

| Setting | Location | What It Controls |
|---------|---------|-----------------|
| **Car Params** | Syarah Config → Car Params table | Rules that map car attributes to company/warehouse/account settings |
| **Car Settings 1 & 2** | Syarah Config → Car Settings tables | The actual company, warehouse, and account values for each rule |
| **Item Location Types** | Item Location Type doctype | Defines facility categories (e.g., Showroom, Warehouse, In Transit) |
| **Item Location Entry Types** | Item Location Entry Type doctype | Configures behavior for each movement type (default locations, required fields, next entry type) |
| **Shipping Order Types** | Shipping Order Type doctype | Defines type classification and linked Item Location Entry Type |
| **E-Workshop Settings** | E-Workshop Settings doctype | API endpoint, token, and integration toggle for the external workshop system |
| **Car Pricing Evaluator Configurations** | Dedicated doctype | Global pricing engine settings |
| **PFG Thresholds** | Syarah Config (odometer / price fields) | Maximum odometer (default 185,000 km) and maximum price (default 131,250 SAR) for PFG eligibility |

---

*Verified against: `syarahconnector` repository — `overrides/item.py` (480 lines: auto-configuration, company assignment via Syarah Config, VAT template setup, E-Workshop integration, listing status logging), `doctype/car_publishing_tracking/car_publishing_tracking.py` (214 lines: full pipeline state machine with timestamps, Ta7akum photography task creation, Istimara sync), `doctype/item_location_entry/item_location_entry.py` (874 lines: double-entry location ledger, future transaction validation, QR code mapping, odometer tracking, pipeline state updates, Shipping Order date sync, E-Workshop trigger on First Check In, return handling), `doctype/shipping_order/shipping_order.py` (1061 lines: Ta7akum shipping document API with PAYMENT_REQUIRED/CITY_NOT_AVAILABLE handling, auto-completion logic, initial location validation), `doctype/inventory_taking/inventory_taking.py` (120 lines: single-audit enforcement, background snapshot generation, Bin-based stock query), `doctype/car_pricing_evaluator_bulk_adjustment/car_pricing_evaluator_bulk_adjustment.py` (233 lines: filter-based fetch, fixed/percentage adjustments, audit logging). Doctypes referenced: `Item`, `Car Publishing Tracking`, `Item Location Entry`, `Item Location Entry Type`, `Item Location`, `Item Location Type`, `Item Location Ledger Entry`, `Shipping Order`, `Shipping Order Type`, `Shipping Order Cars`, `Inventory Taking`, `Inventory Taking Item`, `Car Pricing Evaluator`, `Car Pricing Evaluator Prices`, `Car Pricing Evaluator Criteria`, `Car Pricing Evaluator Bulk Adjustment`, `Car Pricing Evaluator Log`, `Car Pricing Evaluator Configurations`, `Car Pricing Evaluator Criteria Types`, `Car Pricing Evaluator Adjustment Reason`, `Syarah Config`, `Syarah Config Params`, `Listing Status Log`, `E-Workshop Settings`, `Tracking QR Code`, `Car Data Update`, `Ta7akum Post`.*

# Car Sourcing & Procurement

> **Audience**: Procurement Team, Inspection Scheduling, Fleet Sourcing, Finance  
> **Last verified against**: `syarahconnector` — `inspection_appointment.py` (1100+ lines), `sell_trade.py` (129 KB), `final_appointment_apis.py` (29 KB), `mojaz_api.py` (28 KB), `purchase_order.py` (15 KB override), `purchase_receipt.py` (19 KB override), `purchase_invoice.py` (48 KB override)

---

## Overview

Sourcing is how cars enter Syarah's inventory. There are three distinct channels, each with its own workflow, record types, and business rules:

1. **Individual Sourcing** — A private car owner submits a "Sell My Car" request through Syarah.com or Mazad. The car is inspected, priced, and either purchased outright or listed on consignment.
2. **Fleet Sourcing** — A fleet dealer (rental companies, corporate fleets) offers a batch of cars. These are evaluated, negotiated, and purchased through a structured approval process.
3. **Auction Sourcing** — Cars that fail individual sourcing criteria may be redirected to the Mazad auction platform.

All three channels ultimately feed into the same procurement chain: **Purchase Requisition → Purchase Order → Purchase Receipt → Purchase Invoice**, at which point the car enters Syarah's inventory.

---

## Channel 1: Individual Sourcing ("Sell My Car")

### How It Starts: The Request

When a private car owner wants to sell their vehicle, they submit a request through Syarah.com, Mazad, or customer service. This creates a **Requests List** record in ERPNext, which is the master record for the entire individual sourcing journey.

The Requests List captures:
- **Seller details**: Name, mobile number, and national ID
- **Car specification**: Make, model, trim, color, year (all stored as linked reference IDs to the master car data tables)
- **Odometer range**: Mileage bracket of the vehicle
- **Posting type**: Either "Owned" (Syarah buys the car outright) or "Consignment" (car is listed on behalf of the seller, who retains ownership until sold)
- **Lead source**: Where the request originated (Syarah.com, agent referral, etc.)
- **VIN number**: Vehicle Identification Number — entered after inspection
- **Current step status**: Tracks where in the pipeline this request sits (e.g., "Under Inspection", "Under Purchase Request", "Pending Booking")

### Mojaz VIN Verification

Before or during the inspection process, the system performs a **Mojaz check** — a government vehicle history report using the car's VIN number. Mojaz provides:
- Vehicle accident history
- Registration and ownership records
- Insurance claims
- Damage records

The Mojaz integration works through a dedicated API module that sends the VIN to Mojaz, receives the report, and stores the status back on the Inspection Appointment record. If the request came via Mojaz directly (source_id = "1"), the system sends status updates back to Mojaz (e.g., "INSPECTED") to keep both platforms synchronized.

### Inspection Appointment Scheduling

Once a request is approved for inspection, an **Inspection Appointment** is created. This is one of the most complex records in the system, with rich scheduling, assignment, and automation logic.

**Creating an Appointment:**

When a new appointment is created, several things happen automatically:

1. **Slot validation**: The system checks whether there's actually an available time slot at the selected date and location. If the customer chose "Customer Location" (inspector goes to the seller), the system validates against the daily inspector slots. If "Company Location" (seller brings the car to a Syarah center), it validates against company location capacity. If no slot is free, the system blocks creation with the message: "There is no available Slot/Inspector at that time, choose another time."

2. **Auto-assignment of inspector**: If the customer chose their location, the system automatically finds the best available inspector. It does this by:
   - Looking up the seller's geographic area (city → area → section) 
   - Finding all enabled inspectors whose zone coverage matches that section
   - Cross-referencing the appointment day of the week with each inspector's working schedule
   - If multiple inspectors qualify, choosing the one with the fewest appointments that day (load balancing)
   - If using the daily slots system (configurable), it checks the pre-computed slot table for that date and section

3. **Google Calendar sync**: For customer-location appointments, the system creates a Google Calendar event linked to the assigned inspector. The event's duration is pulled from the "Individual Cars Process Setting" configuration (default inspection duration in minutes). If the inspector has a Google Calendar connected, the event syncs automatically.

4. **Payment link auto-generation**: If the request has an inspection fee and no payment link has been generated yet, the system automatically creates a payment link with a 1-day expiry. This link is stored on the Requests List record, and the payment link URL is flagged as "auto-generated" to distinguish it from manually created links.

5. **Previous appointment handling**: If this request previously had a cancelled appointment, that old appointment is automatically updated to "Rescheduled" status. This creates a clean audit trail of rescheduled inspections.

6. **Date validation**: The system enforces that appointments cannot be created for past dates.

**Appointment Workflow States:**

| State | What It Means |
|-------|--------------|
| **Pending** | Created but not yet assigned to an inspector |
| **Assigned** | Inspector has been assigned — appointment is confirmed |
| **Inspected** | Inspector has completed the physical inspection |
| **Approved** | Inspection results have been reviewed and approved (only by Inspector or Inspection Manager roles) |
| **Rejected** | Car failed inspection — request is closed with a rejection reason |
| **Cancelled** | Appointment was cancelled before inspection |
| **Rescheduled** | Replaced by a newer appointment for the same request |

**Key Automated Actions on State Changes:**

- **Assigned**: If it's a customer-location appointment, a Google Calendar event is created for the inspector. The appointment data is also sent to the Syarah Ops mobile app (the inspection app used by inspectors in the field).

- **Inspected**: An "Individual Opportunity" record is automatically created, capturing the seller contact, car specification, and inspection results. If the car is a Consignment posting, a post review is triggered. If the inspection was from Mojaz, the Mojaz platform is notified that the car has been inspected. Additionally, if the inspection recommendation is "Not Recommended," the related Request is automatically closed with rejection reason "1005" — no manual intervention required. Similarly, if a minimum inspection grade threshold is configured and the car's grade falls below it, the request is auto-closed with rejection reason "1010."

- **Rejected**: The Mojaz platform is notified of the rejection, and if the appointment was previously in an assigned state, the inspection app is also notified to cancel on that end.

- **Cancelled/Rescheduled**: The linked Google Calendar event is cancelled.

**Inspector Reassignment:**

An appointment's inspector can be reassigned after creation. The system performs extensive conflict checking before allowing this:
- It checks for overlapping one-time events on the new inspector's Google Calendar
- It checks for overlapping repeating events (daily, weekly, monthly, yearly patterns)
- It validates against the configurable maximum number of inspections per day per inspector
- If any conflict is found, the reassignment is blocked with an "Inspector not available" error

**Inspection Location Types:**

| Type | Behavior |
|------|---------|
| **Customer Location** | Inspector travels to the seller. Always classified as "Initial Inspection." Inspector is auto-assigned. Google Calendar event created. |
| **Company Location** | Seller brings car to a Syarah facility. Always classified as "Final Inspection." Dealer is auto-assigned based on the city. |

**Location-Specific Logic:**

- When "Company Location" is selected, the appointment auto-transitions to "Assigned" immediately (no inspector assignment needed — the facility handles it).
- The location's dealer is looked up by cross-referencing the seller's city with the `City` record's `consignment_dealer_id` field.
- Some locations have a "need shipping" flag, which means the car at that location needs to be shipped to a different facility for inspection. In that case, the `shipped_to` destination is auto-filled from the location configuration.

### From Inspection to Purchase Request

Once an inspection appointment reaches "Inspected" status and the inspector recommends the car, the appointment can be converted to an **Individual Purchase Request**. This is done through a mapped document creation:

1. The system checks if a Ta7akum Post exists for the car's Post ID. If not, it creates one (a Ta7akum Post is the admin panel's representation of this car).
2. Car specification fields (make, model, trim, color, year, odometer, VIN) are carried over from the Requests List through the Inspection Appointment to the Purchase Request.
3. If the car was already "Posted" (review status), the post ID and review status are also carried over.

### What Does the Individual Purchase Request Contain?

The Individual Purchase Request captures:
- The linked Inspection Appointment
- Car details (make, model, trim, color, year, VIN) from the sourcing request
- Offer price and pricing details
- Seller bank information for payment
- Approval workflow fields

---

## Channel 2: Fleet Sourcing

Fleet sourcing handles bulk car purchases from fleet dealers (rental companies, corporate fleets, government agencies). The flow is more structured and negotiation-heavy.

### The Fleet Sourcing Tool

ERPNext includes a dedicated **Fleet Used Cars Sourcing** dashboard page for the procurement team. This provides a centralized view of active fleet opportunities and in-progress negotiations.

### Used Cars Purchase Requisition

Fleet deals start with a **Used Cars Purchase Requisition**. This is different from the Individual Purchase Request and serves as the master shopping list for a bulk fleet purchase.

Key fields:
- **Supplier**: The fleet dealer (from the Supplier master)
- **Requisition items**: A table of cars to be purchased, each with car specification fields (make, model, trim, color, year, VIN, plate details)
- **Added costs**: Additional expenses per car (transport, repair estimates, documentation fees)
- **Pricing**: Negotiated prices for each car in the batch
- **Approval workflow**: Goes through internal review before becoming a Purchase Order

### Buying Recommendation Review

Before a fleet deal is finalized, it can go through a **Buying Recommendation Review** process. This is a structured evaluation where designated reviewers assess the deal:
- Is the price in line with market value?
- Is the car's condition acceptable for Syarah's standards?
- Does the car fit current inventory needs?

The Buying Review process is controlled by a **Buying Review Config** settings doctype, which defines the review criteria and who can participate. Each review captures the reviewer's recommendation and details about the assessment.

### Rejection Criteria

Both individual and fleet sourcing use configurable **Rejection Criteria** — a set of auto-screening rules. The **Individual Sourcing Rejection Criteria** doctype stores the reasons that would automatically disqualify a car from purchase. These are managed centrally and referenced when closing requests.

Common rejection reasons include:
- Vehicle too old for Syarah's standards
- Mileage exceeds threshold
- Inspection grade below minimum
- History of significant accidents (from Mojaz report)
- Inspector recommendation: "Not Recommended"

---

## Channel 3: Auction Redirect

Not every car that comes through individual sourcing gets purchased by Syarah. Cars that don't meet purchase criteria but are still marketable can be redirected to **Mazad** (Syarah's auction platform).

The **Auction** doctype in ERPNext stores the linkage between a sourcing request and its Mazad listing. When a car is redirected, the Mazad configuration (`Mazad Config`) controls how data flows between ERPNext and the auction platform.

---

## The Procurement Chain

Once a car is approved for purchase (from any channel), it enters the standardized procurement chain.

### Step 1: Purchase Order

The **Purchase Order** is the formal commitment to buy the car. Syarah uses a heavily customized Purchase Order with car-specific logic:

**Car-specific validations:**
- When saving a Purchase Order, the system automatically syncs plate display information and VIN numbers from the Item master. If the plate or VIN has been updated on the Item record since the PO was created, the PO item rows are refreshed to match.
- The PO stores plate details at the line-item level: plate text (3 separate fields for Arabic plate characters), plate number, plate display (formatted representation), and VIN number.

**Company transfer capability:**
- Purchase Orders can transfer their company assignment after creation. For example, if a car was initially assigned to "Syarah Makhzoon" but should be under "Syarah," the PO company can be changed. This operation:
  - Runs in the background (queued for processing)
  - Clears and re-adds all items with the new company's warehouse, tax templates, expense accounts, and cost centers
  - Preserves all car-specific data (plate numbers, VIN, pricing)
  - Recalculates taxes (applying the new company's default 15% VAT account)
  - If there's a linked Outward Payment Request, that is also updated to the new company

**VAT handling:**
- Purchase Orders automatically apply 15% VAT based on the company's default tax account.

**Linked documents:**
- The PO references its source: either a `Used Cars Purchase Requisition` (fleet channel) or an `Individual Purchase Request` (individual channel)
- Outward Payment Requests can be linked for vendor payment processing

### Step 2: Purchase Receipt

The **Purchase Receipt** confirms that Syarah has actually received the cars. This triggers several critical automations:

**Duplicate stock protection:**
- Before saving, the system checks if any car in the receipt already has positive stock quantity in the company's warehouses. If a car is already in inventory, the save is blocked with a clear error listing every duplicate car. This prevents double-counting.

**PFG eligibility assessment (for Syarah Makhzoon):**
- When a car is received into Syarah Makhzoon, the system checks whether it's eligible for PFG (a specific financing program). The check compares:
  - The car's odometer reading against the configured threshold (default: 185,000 km)
  - The car's purchase price against the configured threshold (default: 131,250 SAR)
  - If either exceeds the limit, the car is marked as "Not Eligible" for PFG. Both values are configurable in the Syarah Config settings.

**Automatic Shipping Order creation:**
- When a Purchase Receipt is submitted, the system automatically creates an inbound **Shipping Order** of type "Ship From Supplier." This happens for both fleet and individual sourcing:
  - For fleet purchases, the Shipping Order is linked to the Used Cars Purchase Requisition
  - For individual purchases, the Shipping Order is linked to the Individual Purchase Request and the individual sourcing owner is recorded
  - Each car in the receipt that also has a "Purchased" status in the Car Publishing Tracking system is added to the Shipping Order
  - If the car already exists in another Shipping Order, it's skipped (prevents duplicates)

**Car Publishing Tracking update:**
- When a Purchase Receipt is submitted for a return (supplier return), the system handles the car's pipeline status:
  - If the car was in "Purchased" or "Ready For Shipping" state, its Shipping Order entry is removed, and its documents are cleaned up
  - If the car was in "Pending Receival" state, a reverse Item Location Entry is created to undo the location tracking
  - In all return cases, the Car Publishing Tracking status is set to "Returned To Supplier"

**Purchase Order linkage:**
- When a Purchase Receipt is created from a Purchase Order, the PO's `custom_has_purchase_receipt` flag is automatically set to 1. this lets the system know the PO has been fulfilled.

### Step 3: Purchase Invoice

The **Purchase Invoice** is the largest customized document in the entire system (48 KB of override logic). It handles:

- **Financial posting**: When submitted, it triggers the same stock-status update as the Purchase Receipt (marking the car as officially in Syarah's inventory)
- **Audit logging**: Before submission, it creates a detailed purchase/sales log entry for tracking
- **ZATCA compliance**: Purchase invoices are part of the ZATCA e-invoicing pipeline
- **Cost allocation**: Each invoice can carry additional costs (maintenance, transport, documentation) that are allocated to the car's total cost basis

---

## Supplier Management

### Suppliers

Each seller or dealer is registered as a **Supplier** in ERPNext. Syarah organizes suppliers by group (fleet dealers, individual sellers, auction platforms) and tracks performance through supplier scorecards.

Supplier records carry:
- Company information and contact details
- Tax ID and registration numbers
- Bank account details (for payment processing)
- Supplier group classification
- Payment terms and currency settings

### Dealers

The **Dealers** doctype is a Syarah-specific extension of the supplier concept. It represents consignment/inspection dealer partners who operate physical locations where cars are inspected or stored. Each Dealer has:
- Dealer name (English and Arabic)
- Subscription settings (linked to `Dealer Subscription Order` and `Dealers Subscriptions`)
- City linkage — each City in the system can be mapped to a default consignment dealer

---

## Key Automated Background Jobs

| Job | Schedule | What It Does |
|-----|---------|-------------|
| **Appointment auto-cancellation** | Every 15 minutes | Checks for appointments that should be auto-cancelled (e.g., no-shows, expired unpaid fees) |
| **Appointment SMS confirmations** | Daily at 7:05 AM | Sends SMS/WhatsApp confirmation messages to sellers who have appointments scheduled for the day |
| **Test appointment cancellation** | Daily at 8:30 AM | Cancels test/mock appointments created for system testing purposes |
| **IBAN extraction retry** | Every 15 minutes | Retries failed AI-based IBAN extraction from uploaded bank documents |
| **Inspector slot creation** | Daily at midnight | Pre-generates the next day's inspector availability slots based on shift schedules, holidays, and capacity settings |
| **Company slot creation** | Daily at midnight | Pre-generates the next day's company location slots |
| **Item price suggestions** | Daily at 7:00 AM | Generates pricing suggestions for cars that need price evaluation |
| **Expired offer conversion** | Daily | Converts expired consignment offers to the appropriate next state |

---

## Configuration Settings

The **Individual Cars Process Setting** is the master configuration for individual sourcing. Key configurable fields:

| Setting | What It Controls |
|---------|-----------------|
| **apply_daily_slots** | Whether to use the advanced daily slot system (vs. basic availability) |
| **inspection_durationmin** | Default inspection duration in minutes |
| **allowed_count_of_the_inspections_per_day** | Maximum number of inspections a single inspector can perform per day |
| **minimum_allowed_inspection_grade** | Below this grade, the car is automatically rejected |
| **activate_validation** | Whether grade-based auto-rejection is enabled |
| **number_of_days_for_availability** | How many days forward to show appointment availability |

The **Fleet Used Cars Sourcing Settings** doctype controls fleet-specific parameters.

---

## Sourcing CRM

The **Syarah Sourcing** app provides a dedicated CRM (Customer Relationship Management) interface specifically for the procurement team. This is a separate Frappe CRM instance — distinct from the sales team's CRM — focused on managing sourcing relationships:

- **Sourcing leads**: Potential car sellers who haven't yet submitted a formal request
- **Sourcing deals**: Active negotiations and procurement opportunities
- **Sourcing contacts**: Dealer and seller contact information
- **Sourcing tasks**: Follow-up items and to-dos for the sourcing team

---

*Verified against: `syarahconnector` repository — `syarahconnector/doctype/inspection_appointment/inspection_appointment.py` (1101 lines covering full lifecycle: slot validation, auto-assignment, Google Calendar sync, payment link generation, grade-based auto-rejection, Mojaz sync), `overrides/purchase_order.py` (364 lines: company transfer capability, VAT auto-application, plate/VIN sync), `overrides/purchase_receipt.py` (451 lines: duplicate stock protection, PFG eligibility, auto-shipping order creation, return handling), `overrides/purchase_invoice.py` (48 KB), `api_helper/mojaz_api.py` (28 KB), `api_helper/sell_trade.py` (129 KB), `api_helper/final_appointment_apis.py` (29 KB), `api_helper/slots_api.py` (12 KB), `cron_jop/cancel_appointment.py`, `cron_jop/cancel_test_appointments.py`, `cron_jop/appointments_confirmation_message.py`. Doctypes: `Individual Opportunity`, `Individual Purchase Request`, `Requests List`, `Inspection Appointment`, `Used Cars Purchase Requisition`, `Auction`, `Dealers`, `Car Inspection Type`, `Inspection Slots Configuration`, `Daily Inspector Slots`, `Daily Company Slot`, `Inspectors`, `Buying Recommendation Review`, `Buying Review Config`, `Individual Sourcing Rejection Criteria`, `Fleet Used Cars Sourcing Settings`, `Individual Cars Process Setting`. `syarah_sourcing` repository — `fcrm_sourcing/` (sourcing CRM frontend), `hooks.py`. All scheduling logic verified via `hooks.py` scheduler_events.*

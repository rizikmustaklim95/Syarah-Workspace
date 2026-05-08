# 04 — Sales & Order Management

> **Audience**: Sales Operations, Finance, Customer Service, Logistics, and Management teams  
> **System**: Syarah ERPNext — `syarah-sales` app + `syarahconnector` integrations  
> **Last Verified**: April 2026 (verified against codebase)

---

## Overview

This document covers the complete sales lifecycle in Syarah's ERPNext system — from the moment a customer places an order online through Ta7akum, all the way through to final invoicing, car delivery, and post-sale returns. The system manages two distinct sales channels: **online orders** from Ta7akum and **business-to-business orders** created directly in ERPNext. Every step involves automated validations, background processing, and integration with external platforms to ensure accuracy and compliance.

The core document that drives the entire process is the **Syarah Sales Order**, a custom record type with its own dedicated workflow engine. This is separate from ERPNext's standard Sales Order — it was purpose-built for the automotive sales model, incorporating multi-car orders, outsource purchasing, ownership transfer documentation, and integration with ZATCA e-invoicing.

---

## 1. The Syarah Sales Order

### 1.1 What Is It?

The Syarah Sales Order is the central record that tracks every aspect of a car sale. Unlike a simple invoice, it follows a multi-stage workflow that can take days or even weeks to complete — from initial order creation, through payment collection, car procurement (if outsourced), documentation, invoicing, maintenance (if needed), and finally delivery.

Each record belongs to the dedicated **`syarah-sales`** app and lives under the `Syarah Sales Order` doctype. It is not related to ERPNext's standard Sales Order. The system creates ERPNext Sales Orders and Sales Invoices *behind the scenes* as part of its automated processing, but the operational team primarily works with the Syarah Sales Order itself.

### 1.2 Order Types

The system supports two order types, each with different processing paths:

**Cash Orders**: The customer pays the full amount upfront. These are the simpler transaction type. Once payment is collected, the system proceeds through ownership transfer and invoicing without any financing-related delays.

**Finance Orders**: The customer uses a financing arrangement. These orders involve additional steps related to financing approval, and the payment handling may involve interactions with finance companies. The workflow adapts its behavior depending on the order type — for example, the scheduled task that marks a car as "sold" on Ta7akum uses different status codes for cash versus finance orders.

### 1.3 Car Sourcing Within an Order

Every Syarah Sales Order contains a **Car Items** table — one row per car in the order. Each car has a **source** type that determines how it will be procured:

**Stock Cars**: These are cars already in Syarah's inventory. The system validates availability in real-time by checking the car's condition (New, Used), whether it's already reserved for another order, and its current reservation status. If the car is a used or pre-owned vehicle, the system additionally calls the Ta7akum API to perform the reservation there as well.

**Outsource Cars**: These are cars that Syarah does not currently own. The system requires that a **Syarah Purchase Request** is created and linked to the car before the order can proceed. This Purchase Request triggers the procurement chain (Purchase Order → Purchase Receipt) documented separately in Doc 02.

### 1.4 Value-Added Services (VAS)

Beyond the cars themselves, each order can include value-added service items — such as extended warranties, tinting, accessories, or delivery services. These are tracked in a separate **VAS Items** table within the order. The system automatically synchronizes VAS quantities with the number of cars: if a VAS item is configured to scale per car, the quantity adjusts when cars are added or removed from the order.

---

## 2. The Order Lifecycle (Workflow)

The Syarah Sales Order follows a strict, multi-stage workflow. Each stage has specific entry conditions, validations, and automated actions that fire when the order transitions between states. The system logs every workflow transition with the user who performed it and the exact timestamp, creating a complete audit trail in the **Status Log** table.

### 2.1 Stage 1: Cars Sourcing

**What happens**: The sales team selects the cars for the order and links them to the record. For stock cars, the system fetches car details directly from the Item doctype, including plate numbers, VIN, condition, and pricing. For outsource cars, the team specifies the car template and creates Purchase Requests.

**Proceed validation**: When the user clicks "Proceed" from this stage, the system runs a thorough pre-check:
- Every outsource car must have a linked Purchase Request. If any outsource car is missing one, the system blocks the transition and displays a clear error message: "All outsource cars need to have a purchase request added."
- Every stock car undergoes a real-time availability check. The system queries each car's condition and current reservation status. If the car is already reserved for this same order, it's still considered available. Otherwise, the system calls the `check_car_availability` function.
- If any car fails the availability check, the system displays a detailed list showing each unavailable car's name, plate, VIN, and status reason.

**Background reservation processing**: When "Proceed" is approved, the system kicks off a heavy background task to reserve all cars simultaneously:
- **New, non-preowned cars**: The item record is updated directly — setting the order type to "Business," linking the order ID and the specific car row, and changing the reservation status to "Reserved."
- **Used or preowned cars**: The system calls the Ta7akum API (`reserve-car` endpoint) to reserve the car on the marketplace. If the API fails or returns a non-"Reserved" status, the system rolls back ALL reservations made so far (including any stock item updates) and throws an error listing every car that failed.
- For each successfully reserved car, a **Car Reservation Log** entry is created, recording the reservation time and an expiry date calculated from the system settings (the "Reservation Allowed Business Days" value in Syarah Sales Settings).

### 2.2 Stage 2: Approval (Optional)

**What happens**: For certain orders, the system may require manual approval before proceeding. Whether an order needs approval is evaluated automatically during the `before_save` hook via the `evaluate_manual_approval_requirement` method, which checks the order against configurable criteria in the Syarah Sales Settings.

### 2.3 Stage 3: Money Collection

**What happens**: The finance or sales team collects the payment from the customer. The system tracks the outstanding amount on the order record.

**Proceed validation**: The system enforces a hard rule: the **Outstanding Amount must be zero or less** to proceed. If there is any remaining balance, the system blocks the transition with a message: "Outstanding Amount must be zero or less to proceed. Current outstanding: SAR [amount]."

**Automatic workflow skip**: This is a critical automation. When the order moves forward from Money Collection, the system checks whether the order contains any outsource cars:
- **If there are NO outsource cars**: The system automatically skips the "Purchasing" and "Supplier Payment" stages entirely and jumps directly to "Ownership Transfer." A blue notification appears: "No outsource cars detected. Skipping Purchasing and Supplier Payment steps."
- **If there ARE outsource cars**: The workflow proceeds normally to "Purchasing."

### 2.4 Stage 4: Purchasing (Outsource Cars Only)

**What happens**: This stage is active only when the order contains outsource cars. The linked Purchase Requests go through their procurement cycle — Purchase Order creation, supplier payment, and Purchase Receipt.

**Proceed validation**: Before the order can move to "Supplier Payment," the system checks ALL linked Purchase Requests. It queries each one and categorizes them:
- **In-progress**: Requests where the Purchase Order is still being created in the background. The system displays: "Purchase Request [ID] ([Supplier]) is being processed to create a purchase order. Once all the purchase requests are completed, the order will automatically move."
- **Earlier-stage**: Requests that haven't even reached the PO stage yet. The system shows: "Purchase Request [ID] ([Supplier]) is not completed yet, please complete the requirements and request the payment."

### 2.5 Stage 5: Supplier Payment (Outsource Cars Only)

**What happens**: The supplier invoices are paid. The system validates that ALL linked Purchase Requests have reached either "Paid - Pending Invoice" or "Completed" status before allowing the order to move forward. If any are in an earlier state, the system blocks the transition and displays the count of non-compliant requests.

### 2.6 Stage 6: Ownership Transfer

**What happens**: The legal and documentation step. The team uploads New Car Registration documents and ensures all customer and car information is complete for the ownership transfer process.

**Proceed validation (strict)**: This is one of the most rigorous validation gates in the system. When the user clicks "Proceed," the system checks:

*Car-related requirements:*
- Every car must have a VIN number. If missing: "[Row X (Car ID)]: VIN number is required."
- Every car must have a plate number. If missing: "[Row X (Car ID)]: Plate number is required."
- For outsource cars with a quantity greater than 1, the number of VINs and plates provided (one per line in a multi-line field) must exactly match the quantity.
- Every car must have a "New Car Registration" document uploaded in the Documents table. For outsource cars, the number of registration documents must match the quantity.

*Customer-related requirements:*
- The order must have a customer assigned.
- For **Company customers**: Tax ID, Commercial Registration Number, default Contact, and default Address are all mandatory.
- For **Individual customers**: A default Contact is mandatory.

### 2.7 Stage 7: Request Shipping

**What happens**: Shipping orders are created for cars that need delivery. Not all cars require shipping — only those where the "Ship From," "Ship To," and "Shipping Type" fields are all filled in.

**Validation**: Before shipping can be requested, the system validates:
- Each car that requires shipping must have both a **Shipping Contact** and **Shipping Address** set. These contacts and addresses must be linked to the order's customer (verified through ERPNext's Dynamic Link system).
- For outsource cars, the linked Purchase Request must also have its own Shipping Contact and Shipping Address populated.

**Automatic Shipping Order creation**: The system groups cars that share the same shipping parameters (origin, destination, shipping type, contact details) into a single Shipping Order. It builds groups based on 10 different parameters, then creates one Shipping Order per unique combination. Each Shipping Order is automatically moved to "Requested" status via the workflow.

If outsource cars are involved, the system resolves the origin address from the linked Purchase Request. For stock cars, the system sets the origin as "Syarah Warehouses."

**Rollback on failure**: If any Shipping Order creation fails, the system rolls back ALL created Shipping Orders for this batch, restores the order's previous workflow state, and logs a detailed error report.

### 2.8 Stage 8: Invoicing

**What happens**: This is the financial document creation stage. When the order reaches "Invoicing," the system automatically enqueues a heavy background job (`process_syarah_order_background`) to create all the necessary financial documents — ERPNext Sales Orders, Sales Invoices, and related records.

The background processing operates on a "long" queue with a 1-hour timeout to accommodate complex multi-car orders. During this time, the order's `processing_status` is set to "Processing," and the system blocks any manual workflow changes. If a user tries to change the workflow state while processing is running, they receive: "Cannot change workflow state while background processing is in progress."

**Invoicing flag**: The system sets an `invoicing_flag` to 1 when entering this state. This prevents the order from jumping to "Pending Maintenance" while invoices are still being created.

### 2.9 Stage 9: Pending Maintenance (Conditional)

**What happens**: After invoicing completes, the system checks whether any cars require pre-delivery maintenance — specifically, **used cars that are Syarah-owned**. The `create_maintenance_request` method iterates through all car items: if a car's condition is "Used" and it is marked as owned by Syarah, a **Sales Maintenance Request** is automatically created with the car's details (VIN, model, trim, make year, make).

Each Sales Maintenance Request follows its own workflow:
- It can trigger a **Car Work Order** for physical preparation work.
- Progress is synchronized back to the Syarah Sales Order — the maintenance workflow state and estimated delivery date are updated on the car row in real-time.
- When a maintenance request reaches "Done" status, the system checks if ALL maintenance requests for the order are complete. If the last one finishes, the system automatically transitions the order from "Pending Maintenance" to the next step via the "Maintenance Done" workflow action.

The system also syncs maintenance updates to Ta7akum via API, reporting status changes and estimated delivery dates to keep the online platform informed.

### 2.10 Stage 10: Completion and Car Sold Status

**Ta7akum Sold Status**: At a configurable workflow stage (set in Syarah Sales Settings as `ta7akum_sold_status_step`), the system marks each used/preowned car as "Sold" on Ta7akum by calling the `mark-car-as-sold` API endpoint. A reservation log entry is updated to record the sold status.

**Reservation Cancellation**: At another configurable stage (`reservation_cancel_status_step`), the system cancels all stock car reservations. This is used when an order is cancelled — the cars are released back to inventory by resetting their reservation status on the Item and, for Ta7akum-listed cars, calling the cancellation API.

---

## 3. Financial Document Creation

### 3.1 Sales Invoice Generation

When the Syarah Sales Order reaches the "Invoicing" stage, the system creates standard ERPNext Sales Invoices in the background. This process is handled by the `Create_sales_invoice_net_profit` function in the `syarahconnector` API helper.

The function accepts all financial inputs:
- **Customer**: The buyer, linked from the Syarah Sales Order.
- **Ta7akum Order ID**: A reference that ties the financial document back to the online order.
- **Car item code**: The specific inventory item being invoiced.
- **Selling Price**: The agreed sale price.
- **Discount**: Any discount applied.
- **Cost**: The procurement cost (used for net-profit-based tax calculations).
- **Cost Center and Department**: Determined by the order's accounting dimensions configuration.
- **PO Number and PO Date**: For orders linked to a Purchase Order.
- **Car Registration Date and Car Delivery Date**: Operational dates recorded on the invoice.

### 3.2 Net Profit Tax Calculation

Syarah uses a special VAT calculation method for certain transactions — **net-profit-based taxation**. Instead of applying 15% VAT on the full selling price, the system calculates VAT only on the profit margin (selling price minus cost). This is handled through the `net_profit_tax_calculation` flag on the Sales Invoice and the corresponding override in `sales_order.py`.

When net profit tax calculation is enabled:
- The system validates that the Item Group is "Cars" — this special tax treatment is only applicable for car sales, not VAS items.
- The tax amount is calculated as: `(Selling Price - Cost) × VAT Rate / (1 + VAT Rate)`.
- A specific tax row is added or updated on the ERPNext Sales Order with this calculated amount.

### 3.3 ZATCA E-Invoicing Integration

Every submitted Sales Invoice must be reported to Saudi Arabia's tax authority (ZATCA) for electronic invoicing compliance. The system handles this through an automated pipeline:

**On Invoice Submission**: When a Sales Invoice is submitted, the system checks if the invoice belongs to a naming series that is enabled for ZATCA integration (configured per company in the Company naming series settings).

If ZATCA is enabled, the system initiates a clearance request:
1. The invoice data is formatted according to ZATCA specifications.
2. The system sends a clearance request to the ZATCA API.
3. If the response includes XML information and a QR code, they are stored on the invoice (`xml_info` and `qr_code` fields). The status is updated to "Cleared."
4. If clearance fails (e.g., validation issues), the system logs the error and may enqueue a retry via the `check_syarah_order_completion` function.

**QR Code Generation**: After clearance, the system generates a visual QR code from the ZATCA-provided data using the `qrcode` library. This QR code is stored as an attached file (named `[InvoiceID]_qr_code.png`) and linked to the invoice.

**Advance Payment Invoices**: The system supports advance payment invoicing, where a customer pays in advance before the full order is processed. These are flagged with `is_advance_payment_invoice = 1`. When the final invoice is created, it automatically allocates the advance payment amounts. The system also has a utility (`check_cusomer`) that checks whether a customer has any unallocated advance payment invoices that should be linked.

### 3.4 Order Completion Check

After every Sales Invoice submission and ZATCA clearance, the system runs the `check_syarah_order_completion` function. This function determines whether all invoices for the order are complete:

1. It only runs for invoices linked to a Syarah Sales Order (via `thkm_order_id`) and only when the order is currently in the "Invoicing" state.
2. It checks if any remaining invoices still lack ZATCA clearance (missing XML or QR code).
3. It checks if any draft invoices remain for this order.
4. If all invoices are cleared and no drafts remain, it evaluates the maintenance requirement:
   - For each used car in the order, the system checks whether a Sales Maintenance Request exists and whether its status is "Done."
   - If any used car has a pending maintenance request → the order moves to "Pending Maintenance."
   - If all maintenance is done (or no maintenance was needed) → the order moves to "Invoicing Done."

---

## 4. Car Reservation System

### 4.1 How Reservation Works

The reservation system prevents the same car from being sold to multiple customers simultaneously. It operates on two levels:

**ERPNext Level**: For new, non-preowned cars, the Item record itself is updated with the order ID, reservation status ("Reserved"), and a link to the specific Syarah Sales Order row. This is a direct database-level lock.

**Ta7akum Level**: For used and preowned cars, the system also calls the Ta7akum marketplace API to place a reservation. This ensures the car is also locked on the customer-facing website and no other customer can attempt to purchase it.

### 4.2 Reservation Logging

Every reservation action creates a **Car Reservation Log** entry. This log records:
- The car item and its Ta7akum post ID.
- The sales document type and ID.
- The reservation time.
- The expiry date (calculated from settings: current date + reservation allowed business days).
- The reservation response message from Ta7akum (for API-reserved cars).

### 4.3 Reservation Release

When an order is cancelled, the system runs `_cancel_stock_reservations`. This method reverses all reservations by clearing the order information from Item records and calling the Ta7akum cancellation API for marketplace-listed cars. The corresponding reservation log entries are updated to reflect the cancellation.

---

## 5. Accounting Dimensions

### 5.1 Automatic Department and Cost Center Assignment

The system automatically assigns accounting dimensions (Department and Cost Center) to every car in the order based on a configurable matrix in Syarah Sales Settings. The assignment logic considers four factors:

1. **Car Source**: Stock or Outsource.
2. **Order Type**: Cash or Finance.
3. **Customer Type**: Individual or Company (pulled from the Customer doctype).
4. **Car Condition**: New or Used (read from the Item record for stock cars; always "New" for outsource cars).

The system iterates through the configured rules and finds the first match. If no match is found, it falls back to the default department and cost center defined in the settings.

### 5.2 Transaction-Level Dimensions

At the order level, the system sets a single department and cost center — but only if ALL cars in the order resolve to the same values. If different cars have different dimensions, the order-level values are set to the defaults. This prevents incorrect consolidated reporting.

---

## 6. The Return Order Process

### 6.1 Overview

When a customer returns a car after purchase, the process is managed through the **Return Order** doctype. This is a full lifecycle process with its own workflow, communication logging, document management, and integration with Ta7akum and the shipping system.

### 6.2 Return Order Creation

A Return Order is created by linking it to the original Sales Invoices. When the invoices are added to the order, the system automatically:
- Parses all invoice items and separates them into **Car Items** (items in the "Cars" item group) and **VAS Items** (everything else).
- For each car item, it captures the item code, name, quantity, amounts, ownership status, purchase source, VIN, and plate number.
- Calculates the **Grand Total** by summing all linked invoice totals.
- Determines the **Refundable Total** by subtracting the total of non-refundable items (item groups where the "Refundable" flag is unchecked). This ensures that certain services — like non-refundable VAS items — are properly excluded from the refund calculation.
- For Tamara orders (buy-now-pay-later), the refundable total is set to zero since the refund is processed through Tamara's platform instead.
- Pulls any existing **Journal Entries** for the customer that represent consignment dealer car transactions, adding their amounts to both the grand total and refundable total.

### 6.3 Communication and Call Logging

The Return Order has a built-in communication log where agents record every interaction with the customer. Each log entry captures: the time, channel type (Call), subject, call status, selected action, and free-text notes.

When the agent selects the **"Confirm Shipping Information"** action, additional logic runs:
- The customer's shipping city and location are recorded.
- If the customer cannot drop off the car themselves, the agent records the reason and customer location details, then triggers a "Request Shipping" workflow action.
- If the customer will deliver to a company-owned location (identified by matching the location type against configured shipping point types), the system transitions to "Customer Will Deliver The Car."
- If the location is NOT company-owned, the system issues an automated shipping request: it creates a PDF shipping document (in Arabic: "طلب شحن"), attaches it to the Return Order, and creates the shipping logistics.

### 6.4 Shipping Request Generation

The automated shipping request validates several fields before creation:
- Shipping location must be set.
- The shipping location must have a supplier assigned.
- The customer name must be present.
- Every car must have both a plate number and VIN.
- The "Shipping Request Valid For (Days)" setting must be configured.

Once valid, the system generates a PDF using the Return Order print format, sets the issue date, and calculates a "valid until" date. This calculated date accounts for business days only — weekends and holidays (from the company's default holiday list) are skipped.

### 6.5 Vehicle Inspection on Return

At a configurable workflow stage (set in Return Process Settings as `create_inspection_on`), the system automatically creates vehicle inspections for all returned cars. Each car's Ta7akum post ID is resolved, and a background job calls the Ta7akum API to create an inspection task. The inspection type is configured in Return Process Settings (`inspection_task_type`).

### 6.6 Ta7akum Status Synchronization

The Return Order integrates with Ta7akum at multiple workflow steps. A configuration table in **Return Process Settings** maps workflow actions to Ta7akum behaviors:

Each entry defines:
- **Workflow Action**: The ERPNext action that triggers the API call.
- **Return Status**: The status code sent to Ta7akum.
- **Activate Post**: Whether to reactivate the car listing ("active"), deactivate it ("inactive"), or decide based on the return reason ("Based On Reason" — each Return Reason record has its own activate/deactivate setting).
- **Dealer**: If set, also sends an update to the dealer API.
- **Odometer Update**: If enabled, sends the updated odometer reading and photo to Ta7akum.

### 6.7 Inventory Reversal

When a Return Order transitions to specific stages, the system handles inventory movements:
- **Item Location Entry Handler**: Creates or updates Item Location Entries to reflect the car's physical movement back into the Syarah system.
- **"Car Delivered To Shipping Point" stage**: The system submits any draft Shipping Orders associated with the return and creates Item Location Entry records to log the car's arrival at the shipping point.

### 6.8 Refund Processing

When the workflow reaches "Processing Refund," the system validates that a bank account is set (error: "Make sure to fill the bank account"). It then creates an **Outgoing Payment Request (OPR)** via the `create_opr_for_return_order` function to initiate the refund transfer.

When the workflow reaches "Processing Ownership Transfer," the system calls `process_return_approval` to handle the car's ownership documentation reversal.

### 6.9 National ID Validation

The Return Order validates the customer's National ID number before saving:
- Must be exactly 10 digits.
- Must be numeric only.
- Must start with 1, 2, or 7 (Saudi ID, Iqama, or visa number formats).
- If valid, the National ID is saved back to the Customer record for future use.

### 6.10 City and Location Validation

When a customer city is set, the system validates that the city has at least one active shipping location of the correct type. If no valid shipping location exists for that city, a note is set on the order: "Customer City Does not have a Shipping Location."

### 6.11 Return Order Impact on Sales Invoices

When a Sales Invoice linked to a Return Order is submitted (typically a Credit Note), the `update_return_order` function fires. It checks whether the invoice is referenced in any Return Order's Sales Invoice child table. If found, it re-saves the parent Return Order, which triggers all the recalculation logic (grand total, refundable total, etc.) to stay up to date.

---

## 7. Sales Maintenance Request

### 7.1 Purpose and Trigger

The Sales Maintenance Request is created automatically when used, Syarah-owned cars in a sales order need pre-delivery preparation. It tracks the maintenance lifecycle from initial request through work order execution to completion.

### 7.2 Work Order Integration

When maintenance begins, the system creates a **Car Work Order** via the `create_car_work_order` function:
- The work order is linked to the car ID and the Sales Maintenance Request.
- The maintenance request's status changes to "In Progress," and the work order creation time is recorded.
- A Ta7akum API call is made to report the maintenance status (status code 4, indicating "In Progress"), with the start date and order type.

The Work Order and Maintenance Request statuses stay synchronized. Any change to the maintenance request's workflow state or estimated delivery date is automatically reflected on the linked Work Order.

### 7.3 Check-In Checklist

Before a maintenance request is created, the system automatically fetches the car's check-in checklist to record the number of keys. This information is important for the preparation team and for the customer handover process.

### 7.4 Spare Key Handling

The system includes a dedicated **Spare Key Request** workflow. When the maintenance team marks a spare key as ready, the `mark_spare_key_ready` function transitions the linked Spare Key Request to "Key Ready" status.

### 7.5 Completion and Order Forwarding

When a Maintenance Request reaches "Done" status and is linked to a Syarah Sales Order:
1. The system counts remaining active maintenance requests for that order (excluding ones that are "Done" or "Order Cancelled").
2. If all maintenance requests are complete, it applies the "Maintenance Done" workflow action on the parent Syarah Sales Order, moving it forward automatically.
3. A Ta7akum API call is made with status code 5 (indicating completion), including the completion date.

### 7.6 Notes Synchronization

Agents can send maintenance notes to Ta7akum in real-time via the `send_notes_to_Ta7akum` function. This works from both the Sales Maintenance Request and the Car Work Order (the system resolves the parent maintenance request if called from a work order). Notes are sent to the `/erpnext_v1/en/erp-next/insert-maintenance-notes` endpoint with the order ID and order type.

---

## 8. Syarah Sales Settings

### 8.1 What It Controls

The **Syarah Sales Settings** singleton document is the central configuration for the entire sales operation. Key settings include:

**Reservation Settings**:
- **Reservation Allowed Business Days**: How many business days a car reservation remains valid before it expires.

**Workflow Behavior**:
- **Ta7akum Sold Status Step**: Which workflow stage triggers the "mark as sold" call to Ta7akum.
- **Reservation Cancel Status Step**: Which workflow stage triggers reservation cancellation (for order cancellation).
- **Sales Maintenance Request After**: Which workflow stage triggers automatic creation of maintenance requests for used cars.

**Shipping Configuration**: A child table that maps each Shipping Type to a corresponding Shipping Order Type, controlling how shipping logistics records are created.

**Accounting Dimensions Configuration**: A matrix of rules that maps car source, order type, customer type, and car condition to specific Departments and Cost Centers.

**Default Fallbacks**:
- **Default Department**: Used when no matching accounting dimensions rule is found.
- **Default Cost Center**: Used when no matching accounting dimensions rule is found.

---

## 9. Order Processing Summary (Quick Reference)

| Stage | What Must Be True to Proceed | What Happens Automatically |
|---|---|---|
| **Cars Sourcing** | All outsource cars have Purchase Requests; all stock cars pass availability check | Cars are reserved (Item update + Ta7akum API); reservation logs created |
| **Approval** | Manual approval (if required by settings) | — |
| **Money Collection** | Outstanding Amount = 0 | Skips to Ownership Transfer if no outsource cars |
| **Purchasing** | All Purchase Requests have completed Purchase Orders | — |
| **Supplier Payment** | All Purchase Requests are "Paid - Pending Invoice" or "Completed" | — |
| **Ownership Transfer** | VINs, plates, registration documents, and customer details are complete | — |
| **Request Shipping** | Shipping contacts and addresses set for all shippable cars | Shipping Orders created and submitted |
| **Invoicing** | Background processing not in progress | Sales Invoices created; ZATCA clearance initiated |
| **Pending Maintenance** | Triggered automatically for used owned cars | Maintenance Requests created; order auto-advances when all are "Done" |
| **Completed** | All invoices cleared; all maintenance done | Car marked as "Sold" on Ta7akum |

---

## 10. Key System Safeguards

### 10.1 Concurrent Processing Lock
While a Syarah Sales Order is undergoing background processing (reservation, invoicing), the `processing_status` field is set to "Processing." Any attempt to manually change the workflow state during this time is blocked with a clear error message. This prevents race conditions and data corruption.

### 10.2 Shipping Order Rollback
If Shipping Order creation fails for any car group, ALL previously created Shipping Orders in that batch are deleted, and the order is rolled back to its previous workflow state. This atomic approach ensures the system never ends up in a half-created state.

### 10.3 Invoice Customer Consistency
The Return Order validates that every Sales Invoice and Credit Note in the order belongs to the SAME customer. Any mismatch is immediately rejected.

### 10.4 Multi-Car Outsource Validation
For outsource orders with quantities greater than 1, the system validates exact count matches between VINs provided, plate numbers provided, and registration documents uploaded. This prevents incomplete documentation for fleet-style orders.

### 10.5 Status Log Audit Trail
Every workflow state transition is recorded in the Status Log child table with the user identity, the previous step, the new step, and the exact timestamp. This provides a complete, tamper-evident history of the order's journey through the system.

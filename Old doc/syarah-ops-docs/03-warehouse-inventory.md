# 03 — Warehouse & Inventory Operations

> The warehouse module enables operations staff to track car movements across physical locations — checking cars in and out, searching inventory, managing shipping orders, and conducting stock counts.

## Overview

Every car in Syarah's ecosystem has a physical location (showroom, warehouse, preparation center, etc.) that must be accurately tracked in ERPNext. Syarah Ops provides the mobile interface for warehouse workers to register car arrivals (check-in), departures (check-out), and movements between facilities.

---

## Requested Cars (Check-In / Check-Out)

The primary feature for warehouse staff. The "Requested Cars" screen shows a list of cars that need to be checked in or checked out.

### How It Works

```mermaid
flowchart TD
    A["Open Requested Cars"] --> B{"Filter"}
    B -->|"Check In"| C["Cars arriving<br/>at your location"]
    B -->|"Check Out"| D["Cars departing<br/>from your location"]
    C --> E["Tap car to view details"]
    D --> E
    E --> F["Verify car details<br/>(VIN, plate, condition)"]
    F --> G["Complete check-in/out"]
    G --> H["ERPNext Item Location<br/>Entry created"]
```

### Check-In
When a car **arrives** at a location:
1. The warehouse worker selects the "Check In" filter
2. They see all cars expected to arrive at their location
3. For each car, they verify:
   - VIN number
   - Plate number (Arabic text + number)
   - Physical condition
4. They complete the check-in, which creates an **Item Location Ledger Entry** in ERPNext
5. The car's location is updated to the current facility

### Check-Out
When a car **departs** from a location:
1. The warehouse worker selects the "Check Out" filter
2. They see all cars scheduled to leave their location
3. They verify the car details
4. They complete the check-out, which creates an outbound **Item Location Ledger Entry**
5. The car's location status is updated

### Screen Features
- **Filter chips**: Toggle between "Check In" and "Check Out" modes
- **Paginated list**: Auto-loads 20 items per page on scroll
- **Pull-to-refresh**: Manual data refresh
- **Car details**: Each card shows Item ID, VIN, plate, make, model, year, color
- **Shipping order info**: Shows entry type (e.g., "Inbound-Shipping1") and target location (e.g., "ALJ Showroom Riyadh") when available
- **Empty/error states**: Clear messaging with retry buttons

---

## Car Search

Warehouse staff can search for any car in the system by multiple criteria:

| Search Criteria | Description |
|----------------|-------------|
| **VIN** | Vehicle Identification Number (full or partial) |
| **Plate Number** | License plate number |
| **Item ID** | ERPNext Item ID |

Search results show the car's current location, status, and full details. The same search is used across check-in flows, bulk operations, and inventory taking.

---

## Shipping Orders

The app displays shipping order information for cars in transit:

### What's Shown
- **Entry Type**: The type of shipping order (e.g., "Inbound-Shipping1", "Internal Transfer")
- **Target Location**: Destination facility name

### Where It Appears
Shipping order details are visible on every car card that has active shipping data:
- Requested Cars screen (check-in and check-out)
- Search results
- Bulk check-in flow
- Inventory taking results

### Business Context
Shipping orders in ERPNext represent planned car movements between locations. The app surfaces this information so warehouse staff know:
- **Why** a car is arriving (inbound purchase, internal transfer)
- **Where** it's going (if outbound)
- **When** it's expected

> **Cross-reference**: See [ERPNext Docs — Shipping Management](../erpnext-docs/05-logistics/shipping.md) for the full Shipping Order doctype and its workflow states.

---

## Item Location Entry

Every check-in/check-out action creates an **Item Location Ledger Entry** in ERPNext, which is the atomic unit of car location tracking.

### Entry Data
| Field | Description |
|-------|-------------|
| `item_id` | The car (ERPNext Item) being moved |
| `item_location_entry_type` | Check-In, Check-Out, Transfer, etc. |
| `target_location` | The destination facility |
| `employee` | Who performed the action |
| `odometer` | Current odometer reading (when applicable) |
| `plate_text_1/2/3` | Arabic plate text components |
| `plate_number` | Numeric plate number |
| `vin_number` | Verified VIN |

### How It's Created
1. Warehouse worker selects the action type
2. The app calls `create_item_location_entry` in the ERPNext mobile API
3. ERPNext records the entry with timestamps and location data
4. The car's current location is updated in the Item master

---

## Inventory Taking

Periodic inventory checks to verify that physical car locations match ERPNext records.

### Process
1. Operations manager initiates an inventory taking session in ERPNext
2. Warehouse staff open the inventory screen in Syarah Ops
3. They systematically verify each car at their location
4. Discrepancies are flagged for review
5. Inventory status is updated in ERPNext

### Features
- Search for specific cars within the inventory session
- Mark cars as verified at location
- Flag missing cars
- Report cars found but not expected

---

## Shipped Orders Tracking

Warehouse staff can view **all shipped orders** relevant to their location:
- Cars currently in transit
- Expected arrival times
- Shipping order reference numbers
- Carrier/driver information

This integrates with `get_shipped_orders()` in the ERPNext mobile API.

---

## Drivers List

For outbound shipments, the app provides a **drivers list** from ERPNext:
- Available drivers for car pickup
- Driver contact information
- Assigned shipping orders

Used by warehouse staff to coordinate vehicle handoffs.

---

## Truck Driver Selection

For shipping operations, the app supports **truck driver selection**:
- Select the driver responsible for the shipment
- Assign cars to specific trucks
- Track which driver picked up which cars

---

## ERPNext Integration Points

| Feature | ERPNext Endpoint | Direction |
|---------|-----------------|-----------|
| Check-in/out | `mobile_api.create_check_in_entry` / `create_check_out_entry` | App → ERPNext |
| Requested cars list | `mobile_api.get_requested_cars_checkin_checkout_list` | ERPNext → App |
| Item location entry | `mobile_api.create_item_location_entry` | App → ERPNext |
| Item information | `mobile_api.get_item_information` | ERPNext → App |
| Item search | `mobile_api.search_item_records_inventory` | App ↔ ERPNext |
| Shipped orders | `mobile_api.get_shipped_orders` | ERPNext → App |
| Drivers list | `mobile_api.get_drivers_list` | ERPNext → App |
| Location entry details | `mobile_api.get_item_location_entry` | ERPNext → App |
| Required fields | `mobile_api.get_required_fields` | ERPNext → App |
| Action type | `mobile_api.get_action_type` | ERPNext → App |

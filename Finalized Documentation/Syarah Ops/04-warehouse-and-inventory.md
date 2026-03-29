# Syarah Ops — Warehouse & Inventory Operations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Every car in Syarah's ecosystem has a physical location — showroom, warehouse, preparation center — that must be accurately tracked. Syarah Ops provides the mobile interface for warehouse workers to register car arrivals (check-in), departures (check-out), movements between facilities, and conduct physical inventory counts.

---

## Check-In / Check-Out

The primary daily task for warehouse staff. The app shows a list of cars expected to arrive or depart from their location.

```mermaid
graph TD
    A["Open 'Requested Cars'<br/>screen"] --> B{"Select mode"}
    B -->|"Check In"| C["See cars arriving<br/>at your location"]
    B -->|"Check Out"| D["See cars departing<br/>from your location"]
    C --> E["Select a car"]
    D --> E
    E --> F["Verify car details<br/>(VIN, plate, condition)"]
    F --> G["Complete<br/>check-in/check-out"]
    G --> H["Car location updated<br/>in ERPNext"]
```

### Check-In (Car Arriving)

| Step | What Happens |
|------|-------------|
| 1 | Worker opens "Check In" tab |
| 2 | Sees all cars expected to arrive at their location |
| 3 | For each car, verifies: VIN number, plate number (Arabic + numeric), physical condition |
| 4 | Completes check-in action |
| 5 | Car's location is updated to the current facility in ERPNext |

### Check-Out (Car Departing)

| Step | What Happens |
|------|-------------|
| 1 | Worker opens "Check Out" tab |
| 2 | Sees all cars scheduled to leave their location |
| 3 | Verifies car details |
| 4 | Completes check-out action |
| 5 | Car's location status updated to "in transit" or destination facility |

### Screen Features
- **Toggle filters** — switch between Check In and Check Out modes
- **Auto-loading pagination** — 20 items per page, loads on scroll
- **Pull-to-refresh** — manual data refresh
- **Car card details** — Each card shows Item ID, VIN, plate, make, model, year, color
- **Shipping info** — Shows entry type (e.g., "Inbound Shipping") and target location (e.g., "Riyadh Showroom")
- **Error handling** — Clear empty/error states with retry buttons

---

## Car Search

Search for any car in the system by multiple criteria:

| Search By | Description |
|-----------|-------------|
| **VIN** | Full or partial Vehicle Identification Number |
| **Plate Number** | License plate number |
| **Item ID** | ERPNext system identifier |

Search results show the car's current location, status, and full details. Used across check-in flows, bulk operations, and inventory taking.

---

## Shipping Order Tracking

Warehouse staff see shipping order information for cars in transit:

| Information Shown | Purpose |
|-------------------|---------|
| **Entry Type** | Type of shipping (inbound, internal transfer, outbound) |
| **Target Location** | Destination facility name |
| **Reference Number** | Shipping order ID |
| **Carrier/Driver** | Who's transporting the car |

This appears on every car card that has active shipping data — on the Requested Cars screen, search results, bulk check-in flow, and inventory taking.

> **Business context**: Operations staff know *why* a car is arriving (inbound purchase, internal transfer), *where* it's going, and *when* it's expected.

---

## Inventory Taking

Periodic physical counts to verify that cars are where the system says they are.

### Process

```mermaid
graph TD
    A["Operations manager<br/>initiates inventory session<br/>(in ERPNext)"] --> B["Warehouse staff<br/>open inventory screen"]
    B --> C["Systematically<br/>verify each car"]
    C --> D{"Car found<br/>at location?"}
    D -->|"Yes"| E["Mark as verified"]
    D -->|"No"| F["Flag as missing"]
    C --> G["Report unexpected<br/>cars found"]
    E & F & G --> H["Discrepancies<br/>reviewed by manager"]
```

### Features
- Search for specific cars within the session
- Mark cars as verified at their expected location
- Flag missing cars for investigation
- Report cars found that weren't expected at the location

---

## Driver & Truck Management

For outbound shipments:

| Feature | Description |
|---------|-------------|
| **Drivers list** | Available drivers with contact information |
| **Driver assignment** | Assign cars to specific drivers |
| **Truck selection** | Select the truck responsible for a shipment |
| **Tracking** | Record which driver picked up which cars |

---

## Location Entry Records

Every check-in/check-out action creates a **Location Ledger Entry** — the atomic unit of car location tracking:

| Data Recorded | Description |
|--------------|-------------|
| **Car ID** | Which car moved |
| **Entry type** | Check-In, Check-Out, Transfer |
| **Target location** | Where the car went |
| **Employee** | Who performed the action |
| **Odometer** | Current mileage reading (when applicable) |
| **Plate details** | Arabic text + numeric plate number |
| **VIN** | Verified Vehicle Identification Number |
| **Timestamp** | When the action was performed |
| **GPS coordinates** | Where it was performed |

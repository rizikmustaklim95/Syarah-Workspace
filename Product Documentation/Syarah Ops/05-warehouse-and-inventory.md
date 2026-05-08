# Doc 05 — Warehouse & Car Stock Operations

> **Audience**: Warehouse Staff, Logistics Leads, Operations Managers  
> **Last verified against**: `syarahops` codebase — `carstock/` (7 sub-packages), `erp/qrscanner/`, `erp/vinscanner/`, `core/data/network/ApiErp.kt` (17 warehouse/stock endpoints)

---

## What This Document Covers

This document explains everything a warehouse team member does inside Syarah Ops: checking cars in and out of warehouses, scanning QR codes, processing shipping orders, conducting inventory audits, and searching for specific cars. All warehouse operations in Syarah Ops are synchronized with **ERPNext** via the `syarahconnector` API — the app acts as a mobile front-end for ERPNext's stock management system, accessible at `erp.ta7akum.com`.

---

## 1. The Warehouse Home Screen (21 KB Screen, 8 KB ViewModel)

The **Car Stock Home Screen** is the warehouse team's central hub, displaying an overview of the warehouse's current state and quick access to all operations.

### What You See

- **Warehouse summary**: High-level counts of cars currently in stock, recent movements, and pending operations.
- **Quick action buttons**: Shortcuts to the most common operations — Check In, Check Out, QR Scan, and Inventory Taking.
- **Recent activity**: A feed of the most recent check-in/check-out events.
- **Search bar**: Find any car by VIN, plate number, or reference ID.

### Navigation Options

From the warehouse home, you can access:

| Destination | Purpose |
|------------|---------|
| **Requested Cars** | Cars queued for check-in or check-out |
| **Single Car Check-In/Out** | Process one car at a time |
| **Bulk Check-In** | Process multiple cars from a shipping order |
| **QR Scanning** | Scan a car's QR code to identify and start processing it |
| **Inventory Taking** | Conduct a full warehouse inventory audit |
| **Search** | Search for any car across all warehouses |

---

## 2. Requested Cars (12 KB Screen, 9 KB ViewModel)

The **Requested Cars Screen** shows cars queued for warehouse operations — the team's primary task list, loaded via the `GET_REQUESTED_CARS_CHECKIN_CHECKOUT` API endpoint.

### What You See

Each car card displays:
- **Car details**: Make, model, year, color, VIN, plate number.
- **Request type**: Whether check-in (arriving) or check-out (departing).
- **Request status**: Pending, in progress, or completed.
- **Requester information**: Which department or system initiated the request.
- **Priority indicators**: Which cars should be processed first.

### Check-In vs. Check-Out

| Request Type | Meaning | Sources |
|-------------|---------|---------|
| **Check-In** | Car arriving at the warehouse, needs logging into inventory | Shipping orders, dealer transfers, customer returns |
| **Check-Out** | Car leaving the warehouse | Customer delivery, inter-warehouse transfer, workshop transfer |

Tapping a card opens the appropriate single-car check-in/out flow.

---

## 3. Single Car Check-In/Out Flow (32 KB ViewModel)

The **Single Car Check-In/Out Flow** is the most detailed warehouse operation. It's a multi-step process managed by a dedicated ViewModel (32 KB) with 6 sequential steps.

### Step 1: Action Types (7 KB Screen)

Select the type of movement:
- **Check-In**: Car arriving at this warehouse.
- **Check-Out**: Car leaving this warehouse.

The action type may be pre-selected if you came from a specific request card.

### Step 2: Car Identification

The home screen within the flow shows the car's current details:
- Current warehouse location.
- Car status in the system (retrieved via `GET_CAR_DETAILS_V2` endpoint).
- Any notes or flags on the car.

### Step 3: Driver & Truck Selection

For logistics tracking, the system captures who moved the car:

**Driver Selection**: Select the driver delivering or picking up the car. The driver list comes from ERPNext via the `GET_DRIVERS_LIST_V2` endpoint. You can:
- Search for a driver by name.
- Select from a list of recent/frequent drivers.

**Truck Selection**: Select the transport vehicle used. Similar to driver selection, pick from registered trucks.

**Driver/Truck Choice**: The `drivertruckchoice/` screen handles cases where you need to decide whether driver and truck information is required or can be skipped for this specific operation type.

### Step 4: Required Fields (30 KB Screen)

The **Required Fields Screen** is the largest screen in the warehouse flow (30 KB), collecting all mandatory information for the movement. Fields retrieved via `GET_REQUIRED_FIELDS_V2`:

| Field | Description |
|-------|------------|
| **Car condition assessment** | Quick condition check — note any visible damage |
| **Odometer reading** | Record current mileage |
| **Key status** | Confirm keys present and number of sets |
| **Document checklist** | Confirm which documents are present (registration, insurance, etc.) |
| **Photo evidence** | Capture photos of the car for condition records |
| **Location details** | Warehouse zone, row, or parking spot — where car is placed (check-in) or retrieved from (check-out) |
| **Notes** | Free-text field for additional observations |

### Step 5: Update Car Info

The `updatecarinfo/` screen allows corrections during the process. If anything is incorrect (wrong plate, wrong make/model), it can be corrected via the `UPDATE_CAR_DATA_V2` endpoint.

### Step 6: Success Confirmation

Confirms the operation:
- Summary of what was recorded.
- The check-in/out entry is created in ERPNext via `CREATE_CHECK_IN_ENTRY_V2`.
- Location entry is created via `CREATE_ITEM_LOCATION_ENTRY_V2`.
- Option to process another car or return to warehouse home.

### Screen Effects (6 KB)

Programmatic **screen effects** handle:
- Auto-navigation between steps when prerequisites are met.
- Error handling and retry logic for failed backend submissions.
- Status updates that propagate back to the car stock home.

---

## 4. Bulk Check-In Flow (30 KB ViewModel)

The **Bulk Check-In Flow** handles processing multiple cars at once from a shipping order, with its own multi-step navigation.

### When to Use

Bulk check-in is used when a transport truck arrives carrying multiple cars. Instead of processing each individually, the warehouse team:
1. Selects the shipping order.
2. Sees all cars on that order.
3. Processes them as a batch.

### Step 1: Shipping Orders Screen (7 KB + 7 KB Item)

The Shipping Orders screen lists incoming orders retrieved via `GET_SHIPPING_ORDERS`. Each order card (`ShippingOrderItem.kt`) shows:

| Field | Description |
|-------|------------|
| **Shipping order number** | Reference identifier |
| **Number of cars** | How many cars are expected |
| **Transport details** | Driver, truck, estimated arrival |
| **Status** | Pending receipt, partially received, or fully received |

### Step 2: Cars List

After selecting an order, see all included cars. Each card shows:
- Car make, model, year, color, VIN.
- **Received status**: Whether this car has already been checked in or is still pending.

### Step 3: Target Location

The `targetlocation/` screen specifies where in the warehouse the batch should go — zone, building, or parking area. Location entry created via `GET_ITEM_LOCATION_ENTRY_V2`.

### Step 4: Update Car Info

Same as single-car flow — opportunity to correct car data via `UPDATE_CAR_DATA_V2`.

### Step 5: Success Confirmation

Summary of all processed cars and their new warehouse locations.

---

## 5. QR Scanning Flow (12 KB Screen, 10 KB ViewModel, 9 KB Bottom Sheets)

The **QR Scanning Flow** provides the fastest way to identify and interact with cars.

### How It Works

1. **Open scanner**: From warehouse home, tap "QR Scan." Camera opens with QR overlay.
2. **Scan QR code**: Point at the QR label attached to the car.
3. **Car identified**: QR code decoded via `GET_CAR_ITEM_FROM_QR_CODE_V2` — maps to a specific car record.
4. **Quick actions**: A **bottom sheet** (9 KB) slides up with available actions:

| Action | When Available |
|--------|---------------|
| **Check In** | Car not yet in inventory |
| **Check Out** | Car currently in stock |
| **View Details** | Always available |
| **Start Inspection** | Navigate to inspection flow |
| **Other actions** | Context-specific based on car status |

### QR Code Assignment

In addition to reading QR codes, the app can **assign** QR codes to cars via `MAP_CAR_ITEM_TO_QR_CODE_V2`. This write operation is used when:
- A new car arrives without a QR label.
- A QR label is damaged and needs replacement.
- Linking a physical QR sticker to a car's digital record.

### QR vs. VIN Scanner

| Scanner | Module | Speed | Proximity | Use Case |
|---------|--------|:-----:|:---------:|----------|
| **QR Scanner** | `erp/qrscanner/` | Fast | Works at distance | Primary — structured data, instant lookup |
| **VIN Scanner** | `erp/vinscanner/` | Slower | Requires close-up | Fallback — OCR-based, when QR unavailable |

Both are available to warehouse staff. QR is preferred for speed; VIN scanner is the fallback when labels are damaged or missing.

---

## 6. Inventory Taking (19 KB Screen, 8 KB ViewModel)

The **Inventory Taking** module is a complete warehouse audit tool for verifying physical cars against system records.

### Inventory In-Progress Check

Before starting a new audit, the system checks `IS_INVENTORY_IN_PROGRESS` to see if another inventory session is already active at this location. This prevents concurrent audits that could cause data conflicts.

### Step 1: Select Location

The `selectlocation/` screen shows all available warehouse locations. Pick the one to audit.

### Step 2: The Audit Process

Once a location is selected, the session begins:

1. **System car list**: The app loads all cars expected at this location from ERPNext.
2. **Physical verification**: For each car, confirm whether physically present.
3. **Scanning**: Use QR or VIN scanner to quickly match physical cars to records.
4. **Search within audit**: The `searchresults/` sub-module (using `SEARCH_INVENTORY_TAKING` endpoint) lets you search within the current session.

### Step 3: Handling Discrepancies

| Discrepancy | Action |
|------------|--------|
| **Car found but not in system** | Flag as unregistered car |
| **Car in system but not found** | Flag as missing — escalated for investigation |
| **Car info incorrect** | Edit via `editcarinfo/` screen (e.g., wrong spot, wrong color, corrected plate) |

### Inventoried Cars List (10 KB Screen, 7 KB ViewModel)

Shows all verified cars in the current session (via `GET_INVENTORIED_CARS_V2`):
- Verification status per car — confirmed present, missing, or flagged.
- Filters for problematic cars only.
- Real-time updates as team members verify more cars.

### Completing the Inventory

The **Success Screen** shows:
- Total cars verified.
- Total confirmed present.
- Total flagged as missing.
- Total discrepancies found.
- Results submitted to ERPNext via `INVENTORY_TAKING_PROCESS_V2` for operational follow-up.

---

## 7. Search (13 KB Screen, 15 KB ViewModel)

The **Search Results Screen** provides a powerful interface for finding any car across all warehouses, using the `SEARCH_CAR_STOCK` endpoint.

### What You Can Search By

| Search Field | Description |
|-------------|------------|
| **VIN number** | Full or partial VIN match |
| **Plate number** | Match by any part of the plate |
| **Reference ID** | Internal system reference numbers |
| **Make/Model** | Search by car description |

### Search Results

Each result displays:
- Car make, model, year, color.
- VIN and plate number.
- Current warehouse location (if checked in).
- Current status (in stock, checked out, in transit, etc.).

### Actions from Search

Tapping a result opens options to:
- View full car details.
- Start a check-in or check-out process.
- Navigate to the car's inspection history.

The ViewModel (15 KB) handles **debounced search input** — results update as you type without flooding the backend with requests.

---

## 8. ERPNext API Endpoints — Warehouse Module

All warehouse operations communicate with ERPNext via these `syarahconnector` endpoints (all routed through `erp.ta7akum.com`):

| Endpoint | API Method | Purpose |
|----------|-----------|---------|
| `GET_REQUESTED_CARS_CHECKIN_CHECKOUT` | `get_requested_cars_checkin_checkout_list` | Load cars queued for check-in/out |
| `GET_CAR_DETAILS_V2` | `get_item_information_v2` | Get detailed car information |
| `GET_ACTION_TYPE` | `get_action_type_v2` | Determine available actions for a car |
| `GET_REQUIRED_FIELDS_V2` | `get_required_fields_v2` | Load mandatory form fields |
| `GET_DRIVERS_LIST_V2` | `get_drivers_list_v2` | Load driver list for logistics tracking |
| `CREATE_ITEM_LOCATION_ENTRY_V2` | `create_item_location_entry_v2` | Record car's warehouse location |
| `CREATE_CHECK_IN_ENTRY_V2` | `create_check_in_entry_v2` | Create check-in/out record |
| `UPDATE_CAR_DATA_V2` | `car_data_update_v2` | Update car information |
| `GET_CAR_ITEM_FROM_QR_CODE_V2` | `get_car_item_from_qr_code_v2` | Look up car from QR scan |
| `MAP_CAR_ITEM_TO_QR_CODE_V2` | `map_car_item_to_qr_code_v2` | Assign QR code to car |
| `GET_SHIPPING_ORDERS` | `get_shipped_orders_v2` | Load incoming shipping orders |
| `GET_ITEM_LOCATION_ENTRY_V2` | `get_item_location_entry_v2` | Get car's location entry |
| `SEARCH_CAR_STOCK` | `search_item_records_v2` | Search cars across warehouses |
| `SEARCH_INVENTORY_TAKING` | `search_item_records_inventory_v2` | Search within inventory audit |
| `GET_INVENTORIED_CARS_V2` | `get_inventoried_cars_v2` | Load verified cars in audit session |
| `GET_INVENTORY_TAKING_CAR_INFO_V2` | `get_inventory_taking_car_info_v2` | Get car info during audit |
| `INVENTORY_TAKING_PROCESS_V2` | `inventory_taking_process_v2` | Submit inventory audit results |
| `IS_INVENTORY_IN_PROGRESS` | `is_inventory_in_progress` | Check for active audit sessions |

---

## 9. Warehouse Operations Flow Map

```
Warehouse Home Screen (21KB)
  │
  ├─→ Requested Cars (12KB)
  │     ├─→ Check-In Request → Single Car Check-In Flow
  │     └─→ Check-Out Request → Single Car Check-Out Flow
  │
  ├─→ Single Car Check-In/Out Flow (32KB ViewModel)
  │     ├─→ Step 1: Action Type (Check In / Check Out)
  │     ├─→ Step 2: Car Identification (GET_CAR_DETAILS_V2)
  │     ├─→ Step 3: Driver & Truck Selection (GET_DRIVERS_LIST_V2)
  │     ├─→ Step 4: Required Fields (GET_REQUIRED_FIELDS_V2)
  │     │     └─→ Condition, keys, docs, photos, location
  │     ├─→ Step 5: Update Car Info (UPDATE_CAR_DATA_V2)
  │     └─→ Step 6: Success (CREATE_CHECK_IN_ENTRY_V2)
  │
  ├─→ Bulk Check-In Flow (30KB ViewModel)
  │     ├─→ Select Shipping Order (GET_SHIPPING_ORDERS)
  │     ├─→ View Cars List on Order
  │     ├─→ Select Target Location
  │     ├─→ Process Each Car
  │     └─→ Batch Confirmation
  │
  ├─→ QR Scanning (12KB)
  │     ├─→ Scan QR → GET_CAR_ITEM_FROM_QR_CODE_V2
  │     ├─→ Quick Action Sheet (9KB): Check In/Out, View, Inspect
  │     └─→ Assign QR → MAP_CAR_ITEM_TO_QR_CODE_V2
  │
  ├─→ Inventory Taking (19KB)
  │     ├─→ Pre-check: IS_INVENTORY_IN_PROGRESS
  │     ├─→ Select Location
  │     ├─→ Verify Each Car (scan or manual)
  │     ├─→ Flag Discrepancies
  │     └─→ Session Summary → INVENTORY_TAKING_PROCESS_V2
  │
  └─→ Search (13KB)
        └─→ SEARCH_CAR_STOCK → Results → Car Detail / Start Operation
```

---

## 10. Key Business Rules

| Rule | Detail |
|------|--------|
| **ERPNext sync** | All check-in/out operations create corresponding entries in ERPNext via `syarahconnector`. The warehouse module is a mobile front-end for ERPNext's stock management at `erp.ta7akum.com`. |
| **Driver/truck tracking** | Every car movement is linked to a specific driver and truck via `GET_DRIVERS_LIST_V2` for logistics accountability. |
| **Required fields enforced** | The Required Fields screen (30 KB) blocks submission until all mandatory fields (determined by `GET_REQUIRED_FIELDS_V2`) are complete. |
| **QR = fast path** | QR scanning via `GET_CAR_ITEM_FROM_QR_CODE_V2` is the fastest car identification method. Skips manual search entirely. |
| **QR write capability** | The app can assign QR codes to cars via `MAP_CAR_ITEM_TO_QR_CODE_V2`, not just read them. |
| **Inventory pre-check** | `IS_INVENTORY_IN_PROGRESS` prevents concurrent audit sessions at the same location. |
| **Inventory discrepancies escalate** | Missing cars flagged during inventory are submitted to ERPNext for management follow-up. |
| **Bulk = per shipping order** | Bulk check-in groups cars by shipping order so the entire truck is processed as one unit. |
| **Photo evidence at transitions** | Photos captured during check-in/out create a condition record at each handoff point, preventing damage disputes. |
| **Location tracking** | Each car is assigned a specific warehouse location (zone/row/spot) via `CREATE_ITEM_LOCATION_ENTRY_V2`. |
| **Debounced search** | The search ViewModel (15 KB) debounces input to prevent excessive `SEARCH_CAR_STOCK` calls. |
| **ErpSiteData dependency** | Many warehouse screens receive `ErpSiteData` configuration which controls dropdown values and allowed operations. |

---

*Verified against: `syarahops` repository feature packages — `carstock/home/` (HomeScreen.kt 21KB, HomeViewModel.kt 8KB), `carstock/requestedcars/` (RequestedCarsScreen.kt 12KB, RequestedCarsViewModel.kt 9KB), `carstock/singlecarcheckinoutflow/` (SingleCarCheckInOutFlowViewModel.kt 32KB, RequiredFieldsScreen.kt 30KB, ActionTypesScreen.kt 7KB, + driverselection/, truckselection/, drivertruckchoice/, updatecarinfo/, success/, screeneffects/), `carstock/bulkcheckinflow/` (BulkCheckInFlowViewModel.kt 30KB, ShippingOrdersScreen.kt 7KB, ShippingOrderItem.kt 7KB, + carslist/, targetlocation/, updatecarinfo/, success/), `carstock/qrscanningflow/` (QrScanningFlowScreen.kt 12KB, QrScanningFlowViewModel.kt 10KB, QrScanningBottomSheets.kt 9KB), `carstock/inventorytaking/` (InventoryTakingScreen.kt 19KB, InventoryTakingViewModel.kt 8KB, + carslist/ [10KB + 7KB], editcarinfo/, searchresults/ [InventoryTakingSearchResultsViewModel uses ErpSiteData], selectlocation/, success/), `carstock/searchresults/` (SearchResultsScreen.kt 13KB, SearchResultsViewModel.kt 15KB), `erp/qrscanner/`, `erp/vinscanner/`, `core/data/network/ApiErp.kt` (18 car stock endpoints).*

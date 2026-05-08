# Stock & Warehouse Management

> Standard ERPNext stock module extended with Syarah-specific car inventory tracking, warehouse management, and location-based car tracking.

## Workspace: Stock

**URL:** `/app/stock`

### Sections & Links

#### Transactions
| Link | Description |
|------|-------------|
| Stock Entry | Record stock movements (receipts, transfers, issues) |
| Delivery Note | Ship goods/cars to customers |
| Purchase Receipt | Receive goods from suppliers |
| Pick List | Picking list for order fulfillment |
| Delivery Trip | Plan and track delivery routes |

#### Stock Reports
| Report | Description |
|--------|-------------|
| Stock Ledger | All stock transactions by item |
| Stock Balance | Current stock levels by warehouse |
| Stock Ageing | Age of inventory items |
| Warehouse Wise Balance | Stock by warehouse location |
| Cars Inventory Locations | **Custom** — Track physical location of cars |

#### Tools
| Tool | Description |
|------|-------------|
| Stock Reconciliation | Reconcile physical counts with system |
| Landed Cost Voucher | Add shipping/customs costs to items |
| Quality Inspection | Inspect received goods |

#### Syarah Custom Reports
| Report | Description |
|--------|-------------|
| Cars Done Full Refurbishment | Cars that completed workshop refurbishment |
| Cars Inventory & Periodic Inspection | Regular inventory checks |
| Cars Costing Summary | Detailed car cost breakdown |

---

## Key Concepts

### Cars as Items
Every car in the system is an **Item** record in ERPNext's stock module. This allows standard stock operations (receiving, transferring, delivering) to work with cars.

### Item (Car) Record Fields

| Section | Fields |
|---------|--------|
| **Identity** | Item Code, Item Name (Make Model Year), VIN Number, Plate Number, Plate Text |
| **Car Parameters** | Condition (New/Used), Owned/Preowned, Taxable Invoice |
| **Car Details** | Car Make, Model, Trim, Color, Year, Shape, Specs (Regional), Gear Type, Fuel Type |
| **Publication** | Publication Status |
| **Sync Flags** | `Sync With ZOHO`, `Sync With syarah`, `Sync With Thkm` (Ta7akum), `Synced With EWorkshop` |

### Warehouse Structure
Cars are tracked across multiple warehouses:
- Receiving warehouses (per city)
- Workshop warehouses (during refurbishment)
- Photography/staging areas
- Sales-ready warehouses

### Custom Doctypes for Car Location
| Doctype | Purpose |
|---------|---------|
| Item Location | Physical location of a car |
| Item Location Entry | Location history log |
| Item Location Type | Types of locations |
| Item Location Shifts | Shift-based location tracking |
| Storage Location | Specific storage spots |
| Inventory Checking | Periodic inventory audits |
| Inventory Taking | Physical count records |

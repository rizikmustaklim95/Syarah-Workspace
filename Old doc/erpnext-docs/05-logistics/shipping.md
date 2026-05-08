# Shipping & Logistics

> Manages inbound, outbound, and internal car shipping operations with full order tracking and Tanazul (ownership transfer) document management.

## Workspace: Shipping Orders Management

**URL:** `/app/shipping-orders-management`

### Dashboard Interface

This is a **custom dashboard** (not standard ERPNext workspace) with:

#### Filters
- **Assignee Filter** — Filter by assigned logistics agent
- **Order Number Filter** — Search by shipping order ID

#### Tabs

| Tab | Count | Description |
|-----|-------|-------------|
| Inbound | 46 | Cars being shipped TO Syarah warehouses |
| Internal | 27 | Cars moved between Syarah locations |
| Outbound | 88 | Cars being shipped TO customers |

Each tab has sub-tabs: **Requested** and **In Progress**

#### Shipping Order Card Details
| Field | Description |
|-------|-------------|
| Title | Shipping order name |
| Order ID | SHP-ORD-XXXX format |
| Supplier/Customer | Source or destination party |
| Destination (To) | Target location |
| Requested On | Request date |
| Cars | Number of cars in shipment |

---

## Key Doctypes

| Doctype | Purpose |
|---------|---------|
| `Shipping Order` | Master shipping document |
| `Shipping Order Car` | Individual car in a shipment |
| `Shipping Order Service` | Shipping service provider details |
| `Transportation Order` | Physical transport arrangement |
| `Car Carrier Trailer` | Trailer/truck used for transport |
| `Ship Cars Child` | Child table for cars being shipped |
| `Tracking Number Source` | Where tracking info comes from |
| `Finance Key Shipment` | Financial aspects of shipments |

---

## Documents Workspace (Tanazul)

**URL:** `/app/documents`

### Purpose
Manages **Tanazul** (تنازل) documents — the official ownership transfer papers required in Saudi Arabia when a car changes hands.

### Key Doctypes
| Doctype | Purpose |
|---------|---------|
| `Tanazul Document` | Ownership transfer document |
| `Tanazul Document Detail` | Line items in the Tanazul |
| `Document Upload` | General document uploads |
| `AI Document Upload` | AI-assisted document processing |
| `AI Documents` | AI-extracted document data |

---

## Inventory Tasks Workspace

**URL:** `/app/inventory-tasks`

### Sections
| Section | Description |
|---------|-------------|
| Preparing for shipping (Individual) | Individual car shipping prep |
| Preparing for shipping (Company) | Fleet/company shipping prep |

Lists active `Shipping Orders` (SHP-ORD) with task details for each.

---

## Shipping Flow

```mermaid
graph TD
    A[Car Purchased] --> B{Shipping Type}
    B -->|From Supplier| C["Inbound (46)"]
    B -->|Between Warehouses| D["Internal (27)"]
    B -->|To Customer| E["Outbound (88)"]
    
    C --> F[Car Received at Warehouse]
    D --> G[Car Moved to New Location]
    E --> H[Car Delivered to Customer]
    
    H --> I[Tanazul Document Created]
    I --> J[Ownership Transfer Complete]
```

---

## Integration Points

| System | Connection |
|--------|-----------|
| **Ta7akum Admin** | Delivery dates and shipping status visible in order management |
| **Syarah Frontend** | Customer can track delivery status |
| **Stock** | Shipping creates stock transfer entries |
| **Selling** | Delivery Notes linked to Sales Orders |

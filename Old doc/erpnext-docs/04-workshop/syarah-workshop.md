# Syarah Workshop

> Manages the full car refurbishment lifecycle — from maintenance requests through work orders to completion, including full refurbishment tracking.

## Workspace: Syarah Workshop

**URL:** `/app/syarah-workshop`

### Dashboard Sections

#### Cars Publishing Tracking
| Card | Count | Description |
|------|-------|-------------|
| Cars Pending Posting | — | Cars awaiting publication |
| Purchased This Week | 0 | Weekly procurement count |
| Published This Week | 0 | Weekly publishing count |
| **Shortcut** | — | Open Publishing Dashboard |
| **Chart** | — | Cars Published (Daily / Last Month) |

#### Sales Maintenance Requests
| Card | Count | Description |
|------|-------|-------------|
| Open Maintenance Requests | 1,307 | Active maintenance work |
| Opened This Week | 0 | New requests this week |
| Closed This Week | 0 | Completed this week |
| **Shortcut** | — | Open Maintenance Requests Dashboard |
| **Chart** | — | Maintenance Requests Closed |

#### Full Refurbishment
| Card | Count | Description |
|------|-------|-------------|
| Full Refurbishment In Progress | 601 | Cars currently being refurbished |
| Done This Week | 0 | Completed refurbishments |
| **Chart** | — | Fully Refurbished Cars |

---

## Workshop Control Workspace

**URL:** `/app/workshop-control`

### Shortcuts

| Shortcut | Count | Description |
|----------|-------|-------------|
| Work Orders | 1,012 | Active car work orders |
| Sales Maintenance Request | 1,307 | Post-sale maintenance requests |
| Pending Maintenance Expense | 2 | Expenses awaiting processing |
| Maintenance Expenses Invoice | 2,860 | Processed maintenance invoices |
| Item | 24,126 | All items (cars + spare parts) |
| Issued Parts | — | Parts issued for work |
| Cars Inventory | — | Current car inventory |
| Cars Inventory Locations | — | Where each car is stored |

### Reports
- Purchase Pending Cars Report
- Ready to be Published Report

---

## Key Doctypes

### Car Work Order
**Module:** `syarahconnector`

Represents a specific maintenance/refurbishment job on a car.

**Related Doctypes:**
- `Work Order Subcategories` — Types of work performed
- `Workshop Request` — Incoming maintenance requests
- `Workshop Request Checklist` — Checklist items to complete
- `Workshop Request Photos` — Before/after documentation
- `Workshop Request Status Log` — Status change history
- `Workshop Request Type` — Categories of workshop work

### Fixing Permit
Controls authorization for specific repair work.

| Doctype | Purpose |
|---------|---------|
| `Fixing Permit` | Authorization document for repairs |
| `Fixing Permit Job` | Individual job within a permit |
| `Fix Permit Reason` | Reason for the repair |

### Maintenance Expense
| Doctype | Purpose |
|---------|---------|
| `Maintenance Expense` | Cost tracking per maintenance job |
| `Maintenance Expenses Invoice` | Invoice for maintenance costs |

---

## Workshop Flow

```mermaid
graph TD
    A[Car Arrives at Workshop] --> B{Type of Work?}
    B -->|Pre-Sale| C[Full Refurbishment]
    B -->|Post-Sale| D[Maintenance Request]
    
    C --> E[Car Work Order Created]
    D --> F[Sales Maintenance Request]
    
    E --> G[Parts Issued from Spare Parts]
    F --> G
    
    G --> H[Work In Progress]
    H --> I[Quality Check]
    I --> J[Work Completed]
    
    J -->|Pre-Sale| K[Publishing Pipeline]
    J -->|Post-Sale| L[Return to Customer]
```

---

## Integration Points

| System | Connection |
|--------|-----------|
| **E-Workshop** | Items have `Synced With EWorkshop` flag — separate workshop management system |
| **Spare Parts** | Parts issued from spare parts inventory for work orders |
| **Publishing Pipeline** | Completed refurbishment feeds into Cars Publishing |
| **Sales** | Post-sale maintenance linked to Sales Orders |

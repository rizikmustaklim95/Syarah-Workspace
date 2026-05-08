# Fleet Used Cars Sourcing

> Manages fleet-level car procurement from suppliers, dealers, and auctions — the primary channel for acquiring inventory at scale.

## Workspace: Fleet Used Cars Sourcing

**URL:** `/app/fleet-used-cars-sourcing`

### Shortcuts & Quick Access

| Shortcut | Count | Description |
|----------|-------|-------------|
| Open Fleet Sourcing App | — | Links to external [Syarah Fleet 1.0](https://qa-fleet.ta7akum.com/) |
| Requisitions | 16 | `Used Cars Purchase Requisition` list |
| Requisitions Pending Approval | 0 | Filtered by approval status |
| Requisitions Pending Accounting | 2 | Awaiting accounting completion |
| Item | 29,703 | All car items in the system |
| Sales Order | 4,938 | All sales orders |
| Purchased Cars Pending Shipping | — | Query report |

### Tools

| Tool | Purpose |
|------|---------|
| **Price Guide** | Reference pricing for sourcing decisions |
| **Turn Over Report** | Inventory turnover analytics |
| **Buying Recommendation** | Data-driven sourcing suggestions |

### Reports

- Inspectors Productivity
- Procurement Reporting
- All Completed Inspections
- Won Opportunities
- Purchased Cars Pending Shipping (New)
- Purchase Orders Pending Invoices
- Inventory Report
- Cars Inventory Locations

---

## Key Doctypes

### Used Cars Purchase Requisition
**Module:** `syarahconnector`

A purchase request for acquiring used cars from suppliers.

| Field | Type | Description |
|-------|------|-------------|
| ID | Auto | Unique identifier |
| Status | Select | Draft, Pending Approval, Approved, Completed |
| Naming Series | Text | Auto-generated series |
| Requisition Total | Currency (SAR) | Total value of the requisition |
| Supplier Name | Link | Linked supplier record |

### Fleet Used Cars Sourcing Settings
**Module:** `syarahconnector`

Global configuration for the fleet sourcing module.

---

## External Integration: Syarah Fleet 1.0

| Attribute | Details |
|-----------|---------|
| **URL** | [qa-fleet.ta7akum.com](https://qa-fleet.ta7akum.com/) |
| **Purpose** | Front-line deal management for fleet sourcing |
| **Deal Prefix** | `AUC-` (e.g., AUC-00123) |
| **Data Tracked** | Supplier, City, Agent, Deal Status |
| **Integration** | Deals created in Fleet App feed into ERPNext Purchase Requisitions |

---

## Integration with Other Systems

| System | Integration Point |
|--------|-------------------|
| **Ta7akum Admin** | Sales Orders contain `Ta7akum Order Id` linking back to ta7akum orders |
| **Mazad** | Auction-sourced cars flow through as `Won Opportunities` |
| **Syarah Frontend** | Purchased cars eventually get published to syarah.com via the publishing pipeline |
| **Zoho** | Items have `Sync With ZOHO` flag for CRM data exchange |

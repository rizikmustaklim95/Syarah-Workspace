# Individual Car Process

> Manages the inflow and evaluation of individual cars from private sellers — from initial request through inspection to purchase decision.

## Workspace: Individual Car Process

**URL:** `/app/individual-car-process`

### Dashboard Summary

| Metric | Count | Description |
|--------|-------|-------------|
| Requests List | 27,441 | Total individual car requests |
| Inspection Appointments | 14,154 | Scheduled inspections |
| Individual Purchase Requests | 263 | Purchase decisions made |
| Pending Requests | 2,684 | Awaiting processing |
| Rescheduled Requests | 52 | Appointments rescheduled |
| Auto Rejected Requests | 3,852 | Automatically rejected (criteria-based) |
| Rejected by Inspector | 412 | Manually rejected after inspection |
| Pending Purchase Request | 49 | Awaiting procurement decision |
| Completed Purchase Request | 213 | Successfully processed |

### Reports

| Report | Purpose |
|--------|---------|
| Individual Daily | Daily activity summary |
| Mojaz-Individual Inspection Report | Integration with Mojaz external vehicle history service |
| Lead Requests Dashboard | Overview of incoming leads |
| Appointment Dashboard | Inspector appointment tracking |

---

## Key Doctypes

### Individual Opportunity
The initial lead/request when a private seller wants to sell their car.

### Inspection Appointment
**Module:** `syarahconnector`

Schedules a field inspector to evaluate a car.

| Field | Type | Description |
|-------|------|-------------|
| Seller Name | Data | Private seller's name |
| Source Name | Data | Lead source |
| Car Specs | Data | Make, model, year |
| Appointment Date | Date | Scheduled inspection date |
| Time Slot | Time | Scheduled time slot |
| Address | Data | Location with map link |
| Latitude / Longitude | Float | GPS coordinates |
| Inspector | Link (User) | Assigned inspector |
| Status | Select | Assigned → Rescheduled → Inspected → Cancelled |

### Individual Purchase Request
**Module:** `syarahconnector`

Created after a successful inspection when the company decides to buy.

| Field | Type | Description |
|-------|------|-------------|
| Supplier | Link | Seller record |
| Supplier Name | Data | Seller's name |
| Requested By | Link (User) | Agent who processed |
| Date | Date | Request date |
| Items (child table) | — | Car details with Make, Model, Year |
| Rate (SAR) | Currency | Offered purchase price |
| Selling Rate (SAR) | Currency | Expected selling price |
| Estimated Profit (SAR) | Currency | Profit margin estimate |
| Documents | Child table | Document Type, File URL, Notes |

**Actions Available:**
- Get Inspection Appointment
- Generate Document

---

## Auto-Rejection Criteria

The platform uses `Individual Sourcing Rejection Criteria` to automatically filter out cars that don't meet certain thresholds (likely mileage, age, or condition-based), explaining the 3,852 auto-rejected requests.

---

## Integration: Mojaz

**Mojaz** is an external vehicle history and inspection reporting service used during the inspection process. The `Mojaz-Individual Inspection Report` links Mojaz data directly into ERPNext for verification purposes.

---

## Flow

```mermaid
graph TD
    A[Private Seller Submits Car] --> B{Auto-Screening}
    B -->|Pass| C[Pending Request]
    B -->|Fail| D[Auto-Rejected 3,852]
    C --> E[Inspection Appointment Scheduled]
    E --> F{Inspector Evaluates}
    F -->|Approved| G[Individual Purchase Request]
    F -->|Rejected| H[Rejected by Inspector 412]
    G --> I{Purchase Decision}
    I -->|Approved| J[Car Added to Inventory]
    I -->|Rejected| K[Declined]
    J --> L[Publishing Pipeline]
```

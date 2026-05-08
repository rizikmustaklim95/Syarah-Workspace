# Cars Admin — Overview

> **Syarah Dashboard Tab**: Cars Admin  
> **What it is**: Car inspection management, "Sell to Syarah" configuration, and rejected cars reporting

---

## Subtabs

| # | Subtab | URL | Description |
|---|--------|-----|-------------|
| 01 | [Car Inspection Requests](./01-car-inspection-requests/car-inspection-requests.md) | `/inspection/cars-inspection-list` | Manage car inspection requests and track inspection statuses |
| 02 | [Sell to Syarah Config](./02-sell-to-syarah-config/sell-to-syarah-config.md) | `/sell-syarah-config/index` | Configure which cars qualify for "Sell to Syarah" feature |
| 03 | [Rejected Cars Report](./03-rejected-cars-report/rejected-cars-report.md) | `/review/reject-report` | View and export cars rejected during review process |
| 04 | [Inspections List](./04-inspections-list/inspections-list.md) | `/inspection-list` | V2 inspections list with enhanced filtering and actions |

---

## Business Context

Cars Admin handles the **pre-listing quality assurance** pipeline:

```
Customer sells car to Syarah
    → Car inspection requested (01)
    → Inspector evaluates car per "Sell to Syarah" criteria (02)
    → Car passes → goes to review for listing
    → Car fails review → appears in Rejected Cars Report (03)
    → All inspections tracked in Inspections List (04)
```

---

> **Back to**: [ta7akum-docs →](../README.md)

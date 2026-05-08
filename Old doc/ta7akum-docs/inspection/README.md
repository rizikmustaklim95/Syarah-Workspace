# Inspection — Overview

> **Syarah Dashboard Tab**: Inspection  
> **What it is**: Inspection configuration — inspectors, damages, grading, branches, and comparison tools

---

## Subtabs

| # | Subtab | URL | Description |
|---|--------|-----|-------------|
| 01 | [Users](./01-users/users.md) | `/inspection-users/index` | Inspector user management |
| 02 | [Damages Management](./02-damages-management/damages-management.md) | `/damage/index` | Damage type definitions |
| 03 | [Damage Parts](./03-damage-parts/damage-parts.md) | `/damage-parts/index` | Car part definitions for damage mapping |
| 04 | [Car Grading](./04-car-grading/car-grading.md) | — | NAAA grading system config (3 subtabs) |
| 05 | [Inspection Branches](./05-inspection-branches/inspection-branches.md) | `/inspection-branches` | Inspection center locations |
| 06 | [Inspection Comparison](./06-inspection-comparison/inspection-comparison.md) | `/inspection-view/compare` | Side-by-side inspection report comparison |

---

---

## ERPNext Connection

The inspection configuration set here in Ta7akum flows into ERPNext's `syarahconnector` module. Key ERPNext doctypes that consume this configuration:

| Ta7akum Config | ERPNext Doctype | Purpose |
|---------------|-----------------|---------|
| Inspection Categories | `Inspection Category` | Category definitions |
| Inspection Sub-Categories | `Inspection Subcategory`, `Cars Inspection Subcategory` | Detailed check items |
| Inspector Users | `Inspectors`, `Inspector Assigned Section` | Inspector assignments and territories |
| Inspection Branches | `Inspection Site Type`, `Allowed Inspection Site Type` | Branch/location configuration |
| Car Grading | `Inspection Grade Validation` | Grade validation rules |
| Damage Management | `Damage`, `Damage Area` | Damage tracking in inspections |

### Syarah Ops Mobile App

Inspectors and photographers use the **Syarah Ops** mobile app to perform their field work. The app consumes ERPNext's:
- `Inspection Appointment` — scheduled inspections with GPS coordinates and time slots
- `Daily Inspector Slots` / `Inspection Shift` — inspector scheduling
- `Check In Checklist` — the checklist items inspectors follow
- `Car Photos` / `Photographs Requirements` — photo capture requirements for photographers
- `Car Inspection Log` — inspection results logging

> **Full ERPNext docs**: [Individual Car Process](../../../erpnext-docs/01-sourcing/individual-car-process.md) · [Integration Map](../../../erpnext-docs/07-integrations/integration-map.md)

---

> **Back to**: [ta7akum-docs →](../README.md)

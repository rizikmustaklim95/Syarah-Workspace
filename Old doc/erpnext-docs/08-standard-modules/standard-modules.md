# Standard ERPNext Modules

> These are the standard ERPNext modules present in the system that support Syarah's operations but are not heavily customized.

## Projects

**URL:** `/app/projects`

| Section | Links |
|---------|-------|
| **Projects** | Project, Task, Project Template, Project Type |
| **Time Tracking** | Timesheet, Activity Type, Activity Cost |
| **Reports** | Daily Timesheet Summary, Project-wise Stock Tracking, Project Billing Summary, Delayed Tasks Summary |

**Usage:** Likely used for tracking car-related projects, refurbishment timelines, and internal team task management.

---

## Quality

**URL:** `/app/quality`

| Section | Links |
|---------|-------|
| **Goal & Procedure** | Quality Goal, Quality Procedure, Tree of Procedures |
| **Feedback** | Quality Feedback, Quality Feedback Template |
| **Meeting** | Quality Meeting |
| **Review & Action** | Non-Conformance, Quality Review, Quality Action |

**Usage:** Quality management for car inspections, workshop output quality, and operational process compliance.

---

## Manufacturing

**URL:** `/app/manufacturing`

| Section | Links |
|---------|-------|
| **Production** | Work Order, Production Plan, Stock Entry, Job Card, Downtime Entry |
| **BOM** | Bill of Materials, Item, Workstation, Operation, Routing |
| **Reports** | BOM Search, Work Order Consumed Materials, Production Planning Report |
| **Tools** | BOM Update Tool, Manufacturing Settings |

**Usage:** While Syarah doesn't manufacture cars, this module may be repurposed for managing the car refurbishment "production" process — treating each refurbishment as a work order with operations and consumed materials.

---

## Assets

**URL:** `/app/assets`

| Section | Links |
|---------|-------|
| **Assets** | Asset, Asset Category, Fixed Asset Register |
| **Maintenance** | Asset Maintenance Team, Maintenance Log, Asset Repair |
| **Depreciation** | Asset Value Adjustment, Asset Depreciation Ledger |
| **Capitalization** | Asset Capitalization tool |

**Usage:** Tracks Syarah's fixed assets — office equipment, workshop tools, possibly company vehicles.

---

## Users & Permissions

**URL:** `/app/users`

Manages ERPNext user accounts, roles, and permissions. Key custom doctypes:
- `Permission Settings` — Custom permission rules
- `Has Mobile Role` — Mobile app access control
- `Mobile App Module` — Mobile module configuration
- `List Permission` / `Listview Permissions` — Custom list view access
- `Purchase Permission` / `Purchase Permission Users` — Purchase approval controls

---

## ERPNext Settings

**URL:** `/app/erpnext-settings`

Global ERPNext configuration including company defaults, fiscal year settings, and module enable/disable controls.

---

## ERPNext Integrations

**URL:** `/app/erpnext-integrations`

Standard integration points for ERPNext — payment gateways, communication channels, etc.

---

## Website

**URL:** `/app/website`

ERPNext's built-in website module. In Syarah's case, the primary website is syarah.com (React-based), so this module likely serves as a basic backend portal.

---

## Build & Tools

| Workspace | Purpose |
|-----------|---------|
| **Build** | Developer tools, custom field management |
| **Tools** | System utilities, data import/export |
| **Integrations** | Standard Frappe integration framework |

# Wakalat Management

> **Location**: Site Settings → Wakalat Management
> **Route**: `/wakalat/index`
> **Team**: Content & Syarah Ops
> **Database Table**: `wakalat`

---

## What Is This Module?

Wakalat Management is the admin page for managing **authorized dealer (Wakeel) records** in Syarah. A "Wakeel" (وكيل) is the official representative or authorized dealer of a car make in Saudi Arabia — for example, Abdul Latif Jameel is the Wakeel for Toyota.

This module allows the content team to create and maintain the list of Wakalat, linking each one to:
- A **car make** (e.g., Toyota, Hyundai, BMW)
- A **car origin** (e.g., Saudi, Gulf, American, European, Korean, Japanese)
- A **warranty** configuration (which Syarah warranties apply to this Wakeel's cars)

---

## Why Does This Matter?

Wakalat records are used across multiple modules:
1. **Specs Template**: When creating a car specification template, the admin selects which Wakeel the trim belongs to
2. **Sourcing by Dealer**: Wakeel is linked to dealer sourcing records
3. **Photography Tasks**: Photographers see the Wakeel associated with each car
4. **Online Car Listings**: The `wakeel_id` field on a post links the car to its authorized dealer
5. **Syarah Ops Mobile App**: Wakalat data is synced to Firebase for offline access by inspectors and photographers
6. **Service Centers**: The customer-facing service center pages on syarah.com filter by Wakeel

---

## List Page (Index)

When opening Wakalat Management, the admin sees a paginated table of all Wakalat records.

### Table Columns

| Column | Description |
|--------|-------------|
| **ID** | Auto-generated unique identifier |
| **Name (English)** | Wakeel name in English |
| **Origin** | Car origin (e.g., Saudi, Gulf, American, European, Korean, Japanese, Chinese) |
| **Make** | The car make this Wakeel represents (e.g., Toyota, Hyundai) |
| **Status** | Active or Inactive |
| **Record Inserted Date** | When this record was created |
| **Inserted By** | Which admin user created the record |

### Available Actions per Row

- **View**: Open detail page showing all fields including linked warranties
- **Update**: Edit the Wakeel record

---

## Create / Edit Wakalat

### Form Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Name (Arabic)** | Text | ✅ | Wakeel name in Arabic (must be unique) |
| **Name (English)** | Text | ✅ | Wakeel name in English (must be unique) |
| **Origin** | Dropdown | ✅ | Car origin — options loaded from car origin constants |
| **Make** | Dropdown | ✅ | Car make — loads all available makes |
| **Status** | Dropdown | ✅ | Active or Inactive |
| **Warranty** | Multi-select (Select2) | ❌ | Available Syarah warranties to link to this Wakeel |

### Dynamic Behavior

- **Origin → Warranty Cascade**: When the admin selects or changes the **Origin** dropdown, an AJAX call fetches the matching warranties from `OnlineWarrantiesConfiguration`. Only warranties that match these criteria appear:
  - `is_active = true`
  - `is_private = true`
  - `is_new = true`
  - `car_origin` matches the selected origin
- Multiple warranties can be selected per Wakeel

### Validation Rules

- `name_ar` and `name_en` must each be **unique** across all Wakalat records
- `origin`, `status`, `name_ar`, `name_en`, and `make_id` are all required

---

## View Wakalat Detail

The detail page shows all record attributes:

| Field | Description |
|-------|-------------|
| ID | Record identifier |
| Name (Arabic) | Wakeel name in Arabic |
| Name (English) | Wakeel name in English |
| Origin | Car origin type |
| Status | Active / Inactive |
| Warranty | Comma-separated list of linked warranty names |
| Record Inserted Date | Timestamp of creation |
| Record Inserted By | Admin who created the record |

Actions available: **Update** or **Delete**

---

## Delete

- Deletion is available from the detail (view) page
- Requires **POST confirmation** before deletion
- ⚠️ Deleting a Wakeel that is linked to existing posts or specs templates may cause data integrity issues

---

## Firebase Sync

Wakalat records implement `HasSyncOfflineDataInterface`, meaning changes are synced to **Firebase** for use by the **Syarah Ops mobile app**. The synced data includes:
- `id`
- `name` (language-dependent)
- `make_id`
- `car_origin`
- `active` (boolean)

Changes to `status`, `origin`, `make_id`, `name_ar`, or `name_en` trigger a Firebase sync.

---

## Business Rules

| Rule | Detail |
|------|--------|
| One Wakeel per make+origin combination | While not strictly enforced by unique constraint, operationally each make/origin should have one active Wakeel |
| Warranty is origin-dependent | Available warranties are filtered by the car's origin — a "Saudi" origin car shows different warranty options than an "American" origin car |
| Names must be unique | Cannot have two Wakalat with the same Arabic or English name |
| Firebase sync is automatic | Any change to a Wakalat record updates the offline data available to mobile app users |
| Status controls visibility | Only **Active** Wakalat appear in dropdowns across the platform (Specs Template, Photography Tasks, etc.) |

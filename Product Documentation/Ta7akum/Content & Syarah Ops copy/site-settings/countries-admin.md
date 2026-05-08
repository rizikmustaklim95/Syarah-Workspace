# Countries Admin

> **Location**: Site Settings → Countries Admin
> **Route**: `/c-make-country/index`
> **Team**: Content & Syarah Ops
> **Database Table**: `c_make_countries`

---

## What Is This Module?

Countries Admin manages the list of **manufacturing countries** associated with car makes. When creating or editing a car Make in the Makers & Models Admin, the admin must select which country the make originates from. This module manages that country dropdown list.

For example:
- **Japan** → Toyota, Nissan, Honda, Lexus, Mazda, Mitsubishi, Suzuki, Infiniti
- **South Korea** → Hyundai, Kia, Genesis
- **Germany** → BMW, Mercedes-Benz, Volkswagen, Audi, Porsche
- **USA** → Ford, Chevrolet, GMC, Cadillac, Dodge, Jeep
- **China** → Changan, Chery, Haval, MG, Geely, GAC, BYD
- **UK** → Land Rover, Jaguar, Bentley, Rolls-Royce

---

## Why Does This Matter?

The country of a car make is used in several business processes:

1. **Make Management**: When creating a new car make, the admin selects its country of origin from this list
2. **Finance Eligibility**: Some financing rules differ based on the make's country — for example, Chinese-origin cars may have different finance conditions (as seen in the finance order flow)
3. **Content Categorization**: Helps the content team categorize and organize listings by origin
4. **Filtering**: Only **Active** countries appear in the Make create/edit form dropdown

---

## List Page (Index)

The page title is "Countries Admin" and shows a paginated table of all country records.

### Table Columns

| Column | Description |
|--------|-------------|
| **ID** | Auto-generated unique identifier |
| **Name (Arabic)** | Country name in Arabic (e.g., اليابان, ألمانيا, كوريا الجنوبية) |
| **Name (English)** | Country name in English (e.g., Japan, Germany, South Korea) |
| **Status** | Active or Inactive |

### Available Actions

- **Update**: Edit the country record
- **Create**: Add a new country via the "Create C Make Country" button

> **Note**: There is no delete or view action on the list page — only update.

---

## Create / Edit Country

### Form Fields

| Field | Type | Required | Max Length | Description |
|-------|------|----------|-----------|-------------|
| **Name (Arabic)** | Text | ✅ | 255 characters | Country name in Arabic |
| **Name (English)** | Text | ✅ | 255 characters | Country name in English |
| **Status** | Dropdown | ❌ | — | Active (1) or Inactive (0) |

### Validation Rules

- `name_ar` and `name_en` are both required
- Both names are limited to 255 characters
- Status is an integer (1 = Active, 0 = Inactive)

---

## Audit Trail

The system automatically tracks:

| Field | When |
|-------|------|
| `record_insert_date` | Set on record creation |
| `record_inserted_by` | Admin ID who created the record |
| `record_update_date` | Updated on every edit |
| `record_updated_by` | Admin ID who last edited the record |

---

## Relationship with Makers & Models

Countries Admin provides the dropdown values for the **Make create/edit form**. When a content admin creates or edits a car Make:
1. The system fetches only countries with `status = ACTIVE_COUNTRY (1)`
2. These appear as a dropdown labeled "Select make country"
3. The selected country is stored on the `CMake` model

```
Countries Admin → provides country list → Makers & Models Admin → stores country on Make
```

---

## Business Rules

| Rule | Detail |
|------|--------|
| Only Active countries appear in Make forms | Countries with `status = 0` (Inactive) won't show in the Make create/edit dropdown |
| No delete available | Countries can only be deactivated, not deleted — this protects data integrity for existing makes |
| Simple CRUD | No complex business logic, cascading, or Firebase sync — this is a pure reference data table |
| Naming is not enforced unique | Unlike Wakalat, country names do not have a unique constraint — the admin should avoid duplicates manually |

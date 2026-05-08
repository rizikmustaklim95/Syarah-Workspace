# Makers & Models

## What This Page Does

The **Makers & Models** module (also called "Make Admin") manages the master catalogue of car manufacturers (makes) and their associated models. This is one of the most critical reference datasets in the Syarah platform — every car listing, search filter, specs template, and pricing tool depends on accurate maker and model data.

---

## Where to Find It

**Ta7akum → Site Settings → Makers (Make Admin)**

Models are accessed via the **View** page of a specific maker.

---

## Who Can Access

| Role | View | Create | Update | Delete/Deactivate |
|------|------|--------|--------|-------------------|
| Admin / New Admin | ✅ | ✅ | ✅ | ✅ |
| Content Team | ✅ | ❌ | ❌ | ❌ |

---

## Part 1: Makers (Brands)

### List View

The makers list page includes a search panel with:

| Filter | Description |
|--------|-------------|
| **Name** | Arabic brand name |
| **Name (EN)** | English brand name |
| **Active** | Active/Inactive toggle |

### Maker Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Name** | Text | ✅ | Arabic brand name (e.g., تويوتا, هيونداي) |
| **Name (EN)** | Text | ✅ | English brand name (e.g., Toyota, Hyundai) |
| **Logo Image** | File Upload | ✅ | Brand logo — uploaded to S3 via `uploadImage()`. **Cannot be blank** — validation enforces a logo on both create and update |
| **Active** | Boolean | ✅ | Active or Inactive |
| **Country** | Dropdown | ✅ | Manufacturing country. Populated from `CMakeCountry` (only active countries shown) |

### Important: Logo is Mandatory

The controller enforces:
- On **Create**: If no image is uploaded and no `image_path` exists → error: *"Make logo cannot be blank."*
- On **Update**: Same validation. You must always have a logo associated with the maker

### Soft Delete

When a maker is "deleted," it is not removed from the database. Instead:
- `active` is set to `0`
- The maker no longer appears in dropdowns or search filters
- Existing car listings linked to this maker are not affected

---

## Part 2: Models

Models are viewed within a maker's detail page. The maker view page shows a searchable list of all associated models.

### Model Search Filters

| Filter | Description |
|--------|-------------|
| **ID** | Model ID |
| **Name** | Model name (Arabic or English) |
| **Active** | Active/Inactive |

### Model Fields

| Field | Description |
|-------|-------------|
| **Name** | Arabic model name |
| **Name (EN)** | English model name |
| **Make ID** | Parent maker (auto-linked) |
| **Shape ID** | Associated car shape (body type) — determines cabin/drivetrain/cylinder fields |
| **Have Cabin** | Inherited from shape — whether cabin selection is available |
| **Active** | Active (1) or Inactive (0) |

### Model API Endpoints

The MakeController provides these AJAX endpoints used across the dashboard:

| Endpoint | Triggered By | Returns |
|----------|-------------|---------|
| **getmodels** | Selecting a maker in a dropdown | List of active models for that maker |
| **getsubcity** | Selecting a city | List of active sub-cities |
| **getcabinformodel** | Selecting a model | Whether cabin selection is available (from model.have_cabin) |
| **getpayloadformodel** | Selecting a model | Whether payload field is available |
| **getcylindarformodel** | Selecting a model | Whether cylinder selection is available (from model.have_cylindars) |
| **getdrivetraintypeformodel** | Selecting a model | Whether drivetrain selection is available (from model.shape.have_drivetrain) |
| **getwakalat** | Selecting make + car origin | Available OEM agencies for that make/origin combination |

---

## Part 3: Countries (Make Countries)

Maker countries are managed via `CMakeCountry`. Each country has:

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic country name |
| **Name (EN)** | English country name |
| **Status** | ACTIVE_COUNTRY or INACTIVE_COUNTRY |

Only **active** countries appear in the maker create/edit form's dropdown.

---

## Part 4: Wakalat (OEM Agencies)

OEM Agencies are linked to specific makers and manage official brand dealerships. Each Wakalat record includes:

| Field | Description |
|-------|-------------|
| **Name (AR)** | Arabic agency name |
| **Name (EN)** | English agency name |
| **Origin** | Car origin type (Saudi, Imported, etc.) |
| **Warranties** | Linked warranty configurations (from `OnlineWarrantiesConfiguration`) |
| **Active** | Active/Inactive |

### Warranty Linkage

- Warranties are linked via the `WakalatWarranty` bridge table
- Only warranties that are **Active**, **Private**, and **New car** type are available for selection
- When selecting warranty on update, the dropdown is filtered by the Wakalat's `origin` field
- The warranty endpoint (`actionWarranty`) provides dynamic AJAX warranty loading based on origin

---

## Business Rules

1. **Logo Mandatory for Makers** — Every maker must have a logo image uploaded. The system rejects saves without one
2. **Soft Delete for Makers** — Deleting a maker sets `active = 0` instead of removing the record
3. **Hard Delete for Wakalat** — Deleting an OEM agency permanently removes it
4. **Model-Shape Inheritance** — A model's available spec fields (cabin, drivetrain, cylinders) are determined by its linked car shape's configuration
5. **Cascading Dropdowns** — Selecting a maker dynamically loads its models; selecting a model dynamically loads its cabin/drivetrain/cylinder capabilities. This cascade is used across the entire dashboard
6. **Country Filter** — Only active countries from `CMakeCountry` appear in the maker form
7. **Warranty Origin Filter** — When editing a Wakalat, warranty options are filtered by the agency's car origin to ensure only relevant warranties are shown

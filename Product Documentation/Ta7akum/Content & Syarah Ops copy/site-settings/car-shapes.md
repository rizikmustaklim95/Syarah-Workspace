# Car Shapes (Body Types)

## What This Page Does

The **Car Shapes** (Body Types) module manages the master list of vehicle body types used throughout the Syarah platform. Body type is a core classification attribute — it determines how cars are grouped in search filters, how the listing form behaves (e.g., whether to show drivetrain or cabin fields), and how cars are categorised on Syarah.com.

---

## Where to Find It

**Ta7akum → Site Settings → Car Shapes**

---

## Who Can Access

| Role | View | Create | Update | Delete |
|------|------|--------|--------|--------|
| Admin / New Admin | ✅ | ✅ | ✅ | ✅ |
| Content Team | ✅ | ❌ | ❌ | ❌ |

---

## What You See

### List View

The list page shows all car shapes with a search panel. Searchable/filterable fields:

| Column | Description |
|--------|-------------|
| **ID** | Unique shape identifier |
| **Name** | Arabic name |
| **Name (EN)** | English name |
| **Order** | Display order in dropdowns and filters |
| **Have Cabin** | Whether this shape supports cabin type selection (0 = No, 1 = Yes) |
| **Have Drivetrain** | Whether this shape supports drivetrain type selection (0 = No, 1 = Yes) |
| **Have Cylindars** | Whether this shape supports cylinder count selection (0 = No, 1 = Yes) |
| **Active** | Active (1) or Inactive (0) |

---

## Form Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Name** | Text | ✅ | Arabic name (e.g., سيدان, دفع رباعي, هاتشباك) |
| **Name (EN)** | Text | ✅ | English name (e.g., Sedan, SUV, Hatchback) |
| **Order** | Dropdown | ✅ | Display order. The system suggests 5 unused order numbers to prevent conflicts |
| **Have Cabin** | Toggle (0/1) | ✅ | Enables cabin selection (Single Cab, Double Cab, etc.) for truck/pickup body types |
| **Have Drivetrain** | Toggle (0/1) | ✅ | Enables drivetrain selection (FWD, RWD, AWD, 4WD) in the car form |
| **Have Cylindars** | Toggle (0/1) | ✅ | Enables cylinder count selection in the car form |
| **Active** | Toggle (0/1) | ✅ | Active or Inactive |

---

## Order Suggestion System

When creating or editing a car shape, the system automatically suggests unused order numbers:

1. Queries all existing order values from the database
2. Iterates from 0 upward, collecting numbers NOT in use
3. Returns the first 5 available order numbers as dropdown options
4. When editing, the shape's current order number is added back to the available options

This prevents accidental order conflicts between shapes.

---

## Common Car Shapes

| Shape | Arabic | Cabin | Drivetrain | Cylinders |
|-------|--------|-------|------------|-----------|
| Sedan | سيدان | ❌ | ✅ | ✅ |
| SUV | دفع رباعي | ❌ | ✅ | ✅ |
| Hatchback | هاتشباك | ❌ | ✅ | ✅ |
| Coupe | كوبيه | ❌ | ✅ | ✅ |
| Pickup | بيك أب | ✅ | ✅ | ✅ |
| Van | فان | ❌ | ❌ | ✅ |
| Truck | شاحنة | ✅ | ❌ | ✅ |
| Convertible | كشف | ❌ | ✅ | ✅ |

---

## Impact on Other Modules

The car shape setting directly affects:

| Module | How Shape Affects It |
|--------|---------------------|
| **Car Listing Form** | Determines whether cabin, drivetrain, and cylinder dropdowns appear |
| **Pending Inventory Review** | Displays cabin/drivetrain/cylinder fields based on the car's shape |
| **Syarah.com Filters** | Body type filter options |
| **Model Admin** | Each car model is linked to a shape, inheriting its cabin/drivetrain/cylinder settings |

---

## Business Rules

1. **Shape Controls Form Fields** — The `have_cabin`, `have_drivetrain`, and `have_cylindars` flags dynamically show/hide form fields in the car listing and review forms
2. **Hard Delete** — Deleting a shape permanently removes it (no soft delete)
3. **Order Must Be Unique** — The suggestion system helps prevent conflicts, but the order field is critical for display ordering
4. **Model Inheritance** — When a car model is linked to a shape, API endpoints (`getcabinformodel`, `getdrivetraintypeformodel`, `getcylindarformodel`) check the shape's flags to determine which spec fields to show

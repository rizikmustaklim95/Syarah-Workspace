# Colors Tool

## What This Page Does

The **Colors Tool** manages the master list of car colours available across the Syarah platform. Every colour that appears in car listings, filters, and search results on Syarah.com is defined here. Each colour record includes both Arabic and English names plus a hex colour code for visual representation.

---

## Where to Find It

**Ta7akum → Site Settings → Colors**

---

## Who Can Access

| Role | View | Create | Update |
|------|------|--------|--------|
| Admin / New Admin | ✅ | ✅ | ✅ |
| Content Team | ✅ | ✅ | ✅ |

---

## What You See

### List Columns

| Column | Description |
|--------|-------------|
| **ID** | Unique colour identifier |
| **Color Name (AR)** | Arabic colour name |
| **Color Name (EN)** | English colour name |
| **Hex Color** | Hex code (e.g., #FFFFFF) with visual preview swatch |
| **Status** | Active (1) or Inactive (0) |
| **Actions** | View, Edit |

---

## Form Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Color Name (AR)** | Text | ✅ | Arabic name of the colour (e.g., أبيض, أسود, فضي) |
| **Color Name (EN)** | Text | ✅ | English name (e.g., White, Black, Silver) |
| **Hex Color** | Text / Color Picker | ✅ | HTML hex colour code (e.g., #FFFFFF) |
| **Status** | Dropdown | ✅ | Active (1) or Inactive (0). Defaults to Active for new colours |

---

## CRUD Operations

### Create
1. Click "Create Color"
2. Fill in Arabic name, English name, hex code
3. Status defaults to **Active (1)**
4. Click Save → redirects to view page

### Update
The update operation uses a special inline-edit flow:
1. Click Edit on a colour row
2. The system returns the colour data as JSON
3. An inline form allows editing the Arabic name, English name, hex code, and status
4. On save, the fields are submitted via POST with custom field names:
   - `color_name_ar` → Arabic name
   - `color_name_en` → English name
   - `color_hex_color` → Hex code
   - `color_status` → Status
5. Successful save redirects to the index page

### No Delete
There is **no delete action** for colours. Unwanted colours should be set to Inactive status.

---

## Business Rules

1. **No Delete** — Colours cannot be deleted, only deactivated. This prevents data integrity issues with existing car listings that reference the colour
2. **Status Default** — New colours default to Active (1)
3. **Hex Format** — The hex colour code should include the `#` prefix (e.g., `#FF5733`)
4. **Used Across Platform** — Colours appear in:
   - Car listing creation (photographer/inspector)
   - Pending Inventory review
   - Syarah.com search filters
   - Specs templates
5. **Bilingual Display** — Both Arabic and English names are stored and displayed based on the user's language preference

# Dealers Types

## What This Page Does

The **Dealers Types** module manages the classification categories for all dealerships in the Syarah platform. Every dealer must be assigned a type when created — this type determines how the dealer appears on the website, which features are available (e.g., OEM header images), and how the dealer is categorised in reports.

---

## Where to Find It

**Ta7akum → Dealers Admin → Dealers Types**

---

## Who Can Access

| Role | View | Create | Update | Delete |
|------|------|--------|--------|--------|
| Admin / New Admin | ✅ | ✅ | ✅ | ✅ |
| Content Team | ✅ | ❌ | ❌ | ❌ |

---

## What You See

### List Columns

| Column | Description |
|--------|-------------|
| **ID** | Unique type identifier |
| **Name** | Arabic name of the dealer type |
| **Name (EN)** | English name (used when the dashboard language is English) |
| **Actions** | View, Edit, Delete |

---

## Form Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Name** | Text | ✅ | Arabic name of the dealer type (max 255 characters) |
| **Name (EN)** | Text | ❌ | English translation — automatically used when the user's language is English |

---

## Known Dealer Types

Based on the Syarah platform, dealer types include:

| Type | Arabic | Usage |
|------|--------|-------|
| معرض | Showroom/Dealer | Standard car dealership |
| وكالة (OEM) | Agency/OEM | Official brand dealership — enables header and logo image uploads |
| مزاد | Auction | Auction-based car seller |
| أفراد | Individuals | Private/individual car sellers |

> **Note:** Type ID 14 is disabled in the dealer creation dropdown and cannot be assigned to new dealers.

---

## Language Handling

The system supports bilingual display:
- When the dashboard is set to **Arabic** (`ar`): The `name` field is displayed
- When the dashboard is set to **English** (`en-US`): If `name_en` is not empty, it replaces `name` in the display. If `name_en` is empty, the Arabic `name` is shown as fallback

---

## CRUD Operations

### Create
1. Click "Create Dealer Type"
2. Fill in the Arabic name (required) and optionally the English name
3. Click Save → redirects to the view page

### Update
1. Click Edit on any type
2. Modify the name fields
3. Click Update → redirects to the view page

### Delete
1. Click Delete on any type
2. **Warning:** This performs a **hard delete** — the record is permanently removed from the database
3. This will fail if any dealers are currently assigned to this type (due to foreign key constraints)

---

## Business Rules

1. **Hard Delete** — Unlike many other modules, deleting a dealer type permanently removes it from the database (no soft-delete)
2. **Foreign Key Protection** — You cannot delete a type that has dealers assigned to it
3. **Name Required** — The Arabic name is mandatory; English name is optional
4. **OEM Special Behaviour** — Dealers with the OEM type (وكالة) get additional image upload fields (header and logo) in their dealer form
5. **Disabled Type** — Type ID 14 is disabled in the dealer creation form dropdown

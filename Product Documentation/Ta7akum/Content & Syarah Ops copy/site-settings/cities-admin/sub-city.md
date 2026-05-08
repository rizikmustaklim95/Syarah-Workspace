# Sub-City

> **What it is**: **Satellite towns and administrative sub-regions** within a city — the third level of the Syarah location hierarchy. Sub-cities represent towns that fall under a main city's administrative area but are distinct enough to warrant separate identification.

> **Who uses it**: Content team (configuration)
> **Platform**: Ta7akum → Site Settings → Cities Admin → Sub-City

---

## Purpose

While **Areas** represent neighborhoods within a city, **Sub-Cities** represent **separate towns** that are administratively grouped under a larger city. For example:

- **Riyadh** (city) → **Kharj**, **Dawadmi** (sub-cities)
- **Jeddah** (city) → **Rabigh** (sub-city)

Sub-cities allow Syarah to offer localized coverage without creating a full separate city entry with its own shipping matrix.

---

## Sub-City Fields

| Field | Required | Description |
|-------|----------|-------------|
| **ID** | Auto | Unique sub-city identifier |
| **City** | ✅ | Parent city |
| **Name** | ✅ | Arabic name |
| **Name English** | ✅ | English name |
| **Active** | ✅ | 1 = active, 0 = hidden |
| **Created By** | Auto | Admin who created the record |
| **Updated By** | Auto | Admin who last modified |
| **Created At** | Auto | Creation timestamp |
| **Updated At** | Auto | Last update timestamp |

---

## Admin Actions

| Action | What It Does |
|--------|-------------|
| **View All** | List all sub-cities |
| **View** | Detail view of a single sub-city |
| **Create** | Add a new sub-city under a parent city |
| **Update** | Edit name, parent city, or status |
| **Delete** | **Hard delete** — permanently removes the sub-city record |

---

## Key Difference from Areas

| Aspect | Areas | Sub-Cities |
|--------|-------|-----------|
| **Level** | Neighborhoods within a city | Towns within a city's region |
| **Granularity** | More granular (e.g., Al-Malqa, Al-Nakheel) | Broader (e.g., Kharj, Dawadmi) |
| **Delete behavior** | Soft-delete (status = 0) | **Hard delete** (permanently removed) |
| **Firebase sync** | ✅ Synced via parent city | ❌ Not synced to mobile app |
| **User tracking** | No (timestamps only) | ✅ Tracks `created_by` and `updated_by` |

---

## Business Rules

1. **All four fields** (name, English name, active, city) are required when creating or editing
2. **Deletion is permanent** — unlike Areas and Cities, Sub-Cities are hard-deleted from the database
3. **User attribution** is tracked — the system records who created and who last updated each sub-city
4. **Timestamps** are automatically set on create and update

---

## Hierarchy Summary

```
City (e.g., Riyadh)
  ├── Areas (neighborhoods: Al-Malqa, Al-Nakheel, ...)
  └── Sub-Cities (satellite towns: Kharj, Dawadmi, ...)
```

---

> **Parent**: [← Cities Admin](./README.md)

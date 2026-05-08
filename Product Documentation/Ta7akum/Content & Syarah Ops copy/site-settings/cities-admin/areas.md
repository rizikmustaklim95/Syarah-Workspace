# Areas

> **What it is**: **Neighborhoods and districts within a city** — the second level of the Syarah location hierarchy. Each area belongs to one city and is used for precise location tagging of car listings and inspection appointments.

> **Who uses it**: Content team (configuration), Inspectors (in Syarah Ops app)
> **Platform**: Ta7akum → Site Settings → Cities Admin → Areas

---

## Purpose

Areas provide location granularity below the city level. When a seller lists a car or schedules an inspection, they select:

1. **City** (e.g., Riyadh) ← from Cities Admin
2. **Area** (e.g., Al-Malqa, Al-Nakheel) ← from this module

Areas are also used in:
- **Car listing filters** on Syarah.com (narrowing search by neighborhood)
- **Inspector assignment** (matching inspectors to areas they cover)
- **Syarah Ops app** (offline-available area lists for field staff)

---

## Area Fields

| Field | Required | Description |
|-------|----------|-------------|
| **ID** | Auto | Unique area identifier |
| **City** | ✅ | Parent city — dropdown of active cities only |
| **Name (Arabic)** | ✅ | Arabic area name (e.g., حي الملقا) |
| **Name (English)** | Optional | English area name (e.g., Al-Malqa) |
| **Status** | ✅ | 1 = active, 0 = hidden |
| **Created At** | Auto | Timestamp of creation |
| **Updated At** | Auto | Timestamp of last update |

---

## Admin Actions

| Action | What It Does |
|--------|-------------|
| **View All** | List all areas |
| **Create** | Add a new area (city dropdown shows only active cities) |
| **Update** | Edit area name, city, or status |
| **Delete** | Soft-delete (sets `status = 0`) |

---

## Offline Sync (Firebase)

Areas are **synced to Firebase** as part of their parent city's data:

```
City (Riyadh)
  └── area
      ├── 15: { id: 15, name_ar: "حي الملقا", name_en: "Al-Malqa" }
      ├── 23: { id: 23, name_ar: "حي النخيل", name_en: "Al-Nakheel" }
      └── ...
```

> **Sync condition**: An area is synced to Firebase only if its **parent city can be synced** (i.e., the city is active and has assigned dealers).

---

## Business Rules

1. **City selection** is filtered to **active cities only** when creating or editing an area
2. **Deletion is soft** — status is set to 0, not permanently removed
3. **Cache is cleared** on every area change — ensures the website reflects updates immediately
4. **Language-aware** — if the user's language is English, the English area name is used; otherwise Arabic
5. **Areas are children of Cities** — each area belongs to exactly one city

---

> **Parent**: [← Cities Admin](./README.md)

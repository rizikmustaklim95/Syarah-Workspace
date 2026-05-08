# Makers and Models Admin

> **What it is**: The **master catalog of car makes, models, and trims** — the canonical data source used across the entire platform for car identification.

---

## Hierarchy

```
Make (e.g., Toyota)
├── Model (e.g., Camry)
│   ├── Trim (e.g., LE, 2024)
│   ├── Trim (e.g., SE, 2024)
│   └── Trim (e.g., XLE, 2024)
├── Model (e.g., Land Cruiser)
│   └── ...
```

---

## What Gets Managed

| Field | Purpose |
|-------|---------|
| **Name (AR/EN)** | Bilingual display names |
| **Logo** | Brand logo (for makes) |
| **Year Range** | Available model years |
| **Body Type** | Sedan, SUV, Truck, etc. |
| **Popularity** | Display ranking in filters |
| **Status** | Active / Inactive |

---

## Difference from VIN Lookup Makes/Models

| VIN Lookup | Makers & Models Admin |
|------------|----------------------|
| For VIN decoding purposes | For platform-wide display |
| Links VIN characters to vehicle | Links listings, filters, and search |
| Focused on identification | Focused on presentation |

---

> **Parent**: [← Site Settings](../README.md)

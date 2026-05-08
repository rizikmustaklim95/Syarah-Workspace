# Cities Admin

> **What it is**: The **master list of all Saudi cities** used across Syarah — controls where cars can be listed, where shipping is available, where inspection is offered, and what the customer sees in location dropdowns.

> **Who uses it**: Content team (configuration), impacts all platforms
> **Platform**: Ta7akum → Site Settings → Cities Admin

---

## Purpose

Every car on Syarah has a city. The Cities Admin module manages the master list of cities and their configuration:

- Which cities are **active** (visible on the website)
- Which cities support **online car delivery**
- Which cities include **free shipping**
- Which cities appear in the **inspector/photographer mobile app**
- **Shipping rates** between city pairs (standard and express)

---

## City Fields

| Field | Required | Description |
|-------|----------|-------------|
| **ID** | Auto | Unique city identifier |
| **Name** | ✅ | Arabic city name (e.g., الرياض) |
| **Name English** | ✅ | English city name (e.g., Riyadh) |
| **Active** | ✅ | 1 = visible, 0 = hidden from all dropdowns and filters |
| **Order** | Optional | Display order in dropdowns and lists |
| **Is Online** | Optional | Whether online car delivery is available in this city |
| **Include Free Shipping** | Optional | Whether this city qualifies for free shipping promotions |
| **Show in Inspection** | Optional | Whether this city appears in the inspector/photographer app |
| **Code** | Optional | Internal code for the city |
| **Record Insert Date** | Auto | Timestamp of creation |

---

## Admin Actions

| Action | What It Does |
|--------|-------------|
| **View All** | List all cities with search and filter |
| **View** | City detail view |
| **Create** | Add a new city |
| **Update** | Edit city name, status, or settings |
| **Delete** | Soft-delete (sets `active = 0`, does NOT permanently remove) |
| **Shipping Rates** | Configure standard shipping rates FROM this city TO all other cities |
| **Express Shipping** | Configure express shipping rates (cost, fees, delivery days) |
| **Logs** | View change history for all cities |

---

## Shipping Rate Configuration

Each city has a **shipping rate matrix** — the cost of shipping a car FROM this city TO every other city.

### Standard Shipping
| Field | Description |
|-------|-------------|
| Rate | Base shipping cost (SAR) |
| Min Expected Days | Minimum delivery estimate |
| Max Expected Days | Maximum delivery estimate |

### Express Shipping
| Field | Description |
|-------|-------------|
| Express Cost | Cost for express shipping (SAR) |
| Express Fees | Additional fees for express service |
| Express Min Expected Days | Minimum express delivery estimate |
| Express Max Expected Days | Maximum express delivery estimate |

> Shipping rates are managed per **city pair** (FROM city A → TO city B) and per **shipping company**.

---

## Change Logging

Every city change is **automatically logged** in `CityLog`:

| Logged Field | Description |
|-------------|-------------|
| City ID | Which city was changed |
| Action | `create` / `update` / `delete` |
| User ID | Admin who made the change |
| Changes | JSON diff — old vs. new values for each changed field |
| Timestamp | When the change was made |

> Logs are viewable via the **Logs** tab in the Cities Admin interface.

---

## Offline Sync (Firebase)

Cities are **synced to Firebase** for the Syarah Ops mobile app (inspectors and photographers):

| Synced Field | Description |
|-------------|-------------|
| `id` | City identifier |
| `name_ar` | Arabic name |
| `name_en` | English name |
| `order` | Display order |
| `area` | All active areas within this city (nested) |

> **Sync condition**: A city is synced only if it is **active** AND has at least one **assigned dealer** in the system.

---

## Hierarchy

```
City (e.g., Riyadh)
  ├── Areas (e.g., Al-Malqa, Al-Nakheel) → managed in Areas module
  └── Sub-Cities (e.g., Kharj, Dawadmi) → managed in Sub-City module
```

---

## Permission

- Requires `EDIT_SHIPPING_PRICES` permission to access any city action (view, create, update, delete, rates, logs)

---

## Business Rules

1. **Deletion is soft** — setting `active = 0` hides the city; it's not permanently deleted
2. **Clearing cache** — every city change clears the site-wide data cache
3. **Language-aware** — the system automatically shows English or Arabic names based on the user's language
4. **Shipping rates are per-company** — different logistics companies can have different rates for the same route
5. **Firebase sync filters** — only cities with active dealers are synced to the mobile app
6. **Order matters** — the `order` field controls the sequence in which cities appear in dropdown menus across the website

---

> **Parent**: [← Site Settings](../README.md)

# Google Maps Integration

> **What it is**: Google Maps JavaScript API used for **location selection** in the sell/trade inspection flow.
>
> **How it connects**: `@react-google-maps/api` library with Google Maps API key configured via environment variable.

---

## Where It's Used

Google Maps is used exclusively in the **Sell My Car** flow — for location-based inspection scheduling:

| Component | File | Purpose |
|-----------|------|---------|
| `LocationMapModal` | `sell-my-car/components/LocationMapModal.tsx` | Full map for location selection |
| `LocationPickerModal` | `sell-my-car/components/LocationPickerModal.tsx` | Map-based location picker |
| `UserLocationInspection` | `sell-my-car/components/UserLocationInspection.tsx` | User's location for home inspection |

---

## Configuration

```
Env Variable: GOOGLE_API_MAP_KEY (via RAZZLE_GOOGLE_API_MAP_KEY)

Usage:
    googleMapsApiKey: GOOGLE_API_MAP_KEY
    // or
    googleMapsApiKey: apiKey  (from site settings)
```

---

## Flow

```
Sell My Car → Choose Inspection Location
    │
    ├── "At Syarah Branch" → select from branch list (no map)
    │
    └── "At My Location" → Google Maps opens
        │
        ├── Map shows user's area
        ├── User moves pin to exact location
        ├── Latitude + longitude captured
        ├── map_link generated
        │
        └── Sent to ERPNext via UpdateSellTradeInfo API:
            latitude, longitude, map_link
```

---

> **Related docs**: [Sell/Trade Overview](../06-sell-trade/sell-trade-overview.md) · [ERPNext Integration](./erpnext.md)

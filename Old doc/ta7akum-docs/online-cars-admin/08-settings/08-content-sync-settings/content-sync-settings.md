# Content Sync Settings

> **What it is**: Configure **data synchronization** between Syarah's systems — how car data, prices, and availability flow between the dashboard, website, mobile app, and ERP.

---

## What Gets Synced

| Data | From → To | Frequency |
|------|-----------|:---------:|
| **Car listings** | Dashboard → Website/App | Near real-time |
| **Prices** | ERP → Dashboard → Website | On change |
| **Availability** | Dealer feeds → Dashboard | Scheduled |
| **Photos** | Photography system → CDN → Website | On upload |
| **Inspection data** | Inspection app → Dashboard | On completion |

---

## Configuration

| Setting | Description |
|---------|-------------|
| **Sync interval** | How often automatic sync runs |
| **Manual trigger** | Force an immediate sync |
| **Conflict resolution** | What happens when data differs between systems |
| **Error handling** | What to do when sync fails (retry, alert, skip) |

---

> **Parent**: [← Settings](../settings.md)

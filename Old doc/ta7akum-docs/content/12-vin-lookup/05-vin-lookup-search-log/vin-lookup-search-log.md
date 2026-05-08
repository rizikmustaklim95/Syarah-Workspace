# VIN Lookup Search Log

> **What it is**: A **history of all VIN lookups** performed — who searched, when, and what results were returned.

---

## What Gets Logged

| Field | Description |
|-------|-------------|
| **VIN** | The VIN that was searched |
| **Result** | What the decoder returned (make, model, trim, year) |
| **Searched By** | Which admin/system performed the lookup |
| **Search Date** | When the search happened |
| **Source** | Dashboard, photographer app, API, etc. |
| **Match Status** | Found / Not Found / Partial Match |

---

## Business Value

- **Usage tracking**: How often is the VIN lookup being used?
- **Coverage gaps**: Which VINs return "Not Found" → data catalog needs updating
- **Duplicate flagging**: Same VIN searched multiple times → might be a duplicate listing attempt
- **Audit trail**: Who looked up which car and when

---

> **Parent**: [← VIN Lookup](../vin-lookup.md)

# Makes (Car Brands)

> **What it is**: The **master list of car manufacturers** registered in Syarah's VIN lookup system.

---

## What Gets Managed

| Field | Description |
|-------|-------------|
| **Make Name (EN)** | English name (Toyota, Hyundai, BMW) |
| **Make Name (AR)** | Arabic name (تويوتا، هيونداي، بي إم دبليو) |
| **VIN Prefix Pattern** | Which VIN characters identify this make |
| **Logo** | Brand logo image |
| **Status** | Active / Inactive |
| **Sort Order** | Display priority (popular brands first) |

---

## Business Context

- Adding a new make enables VIN decoding for that brand
- Deactivating a make prevents new listings of that brand (existing listings remain)
- Make names must match exactly across VIN decoder, website filters, and app filters

---

> **Parent**: [← VIN Lookup](../vin-lookup.md)

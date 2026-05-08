# Sell to Syarah Configuration

> **What it is**: Configure **which cars Syarah is willing to buy** — the eligibility criteria that determine whether a customer's "Sell to Syarah" request gets pushed to the sourcing team.

---

## Table of Contents

1. [What This Controls](#1-what-this-controls)
2. [Configuration Parameters](#2-configuration-parameters)
3. [How the Config Is Used](#3-how-the-config-is-used)
4. [Business Impact](#4-business-impact)

---

## 1. What This Controls

When a customer submits a "Sell Your Car to Syarah" request, the system checks it against **three criteria** configured here. If the car passes all three, it's flagged as an eligible lead and automatically pushed to Zoho CRM for the sourcing team to follow up.

If it **fails any one criterion**, the request is stored but **not** forwarded to Zoho — effectively acting as a soft rejection without explicitly telling the customer their car isn't wanted.

---

## 2. Configuration Parameters

| Parameter | What You Set | Example |
|-----------|-------------|---------|
| **Maximum Car Age** | How old can the car be? (relative to current year) | "5 years" → cars from 2021 or newer qualify |
| **Eligible Mileage Ranges** | Which mileage brackets are accepted | Low (0-50K), Medium (50K-100K) |
| **Eligible Cities** | In which cities does Syarah buy cars? | Riyadh, Jeddah, Dammam, etc. |

### How Each Setting Works

- **Car Age**: System calculates `current_year - car_year`. If this is ≤ the configured maximum, the car passes.
- **Mileage**: The customer selects a mileage range during submission. Only ranges listed in this config are accepted.
- **Cities**: Only requests from the cities listed here are forwarded to the sourcing team.

---

## 3. How the Config Is Used

```
Customer submits "Sell to Syarah" request
    │
    ├── Is car age ≤ max years?         → YES ✅
    ├── Is mileage in allowed ranges?   → YES ✅
    ├── Is city in allowed list?        → YES ✅
    │
    └── ALL THREE PASS?
        ├── YES → zoho_flag = 1 → Auto-push to Zoho CRM as new lead
        └── NO  → zoho_flag = 0 → Request stored but NOT forwarded
```

### Updating the Config

- Changes take effect **immediately** — no code deployment needed
- Settings are stored as JSON in the system configuration database
- Each setting is independently updated on this page

---

## 4. Business Impact

| Scenario | Effect |
|----------|--------|
| **Adding a new city** | Syarah starts buying cars from that city → more sourcing leads |
| **Increasing max car age** | Older cars become eligible → more leads but potentially lower quality |
| **Removing a mileage range** | High-mileage cars stop flowing to the sourcing team |
| **Removing all cities** | Effectively disables the entire "Sell to Syarah" feature |

> **Important**: This config only controls the **automatic forwarding** to Zoho CRM. Requests that don't qualify are still visible in the admin panel — an admin could manually contact those sellers if desired.

---

> **Parent**: [← Cars Admin](../README.md)

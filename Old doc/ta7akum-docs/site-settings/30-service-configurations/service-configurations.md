# Service Configurations

> **What it is**: **Central configuration store** for all microservices and system-level settings — the master key-value configuration that controls platform behavior.

---

## What Gets Managed

This is a **generic configuration table** where system-level settings are stored as key-value pairs. Examples:

| Key | Value | Purpose |
|-----|-------|---------|
| `deposit_amount` | 500 | Default deposit amount in SAR |
| `max_return_days` | 10 | Maximum return window |
| `saddad_expiry_hours` | 48 | SADDAD bill expiry time |
| `photo_min_count` | 12 | Minimum photos per listing |
| `enable_360_photos` | true | Whether 360° photos are enabled |
| `maintenance_mode` | false | Platform maintenance mode toggle |

---

## Business Impact

> **Caution**: Changes here affect the **entire platform**. This is the most powerful configuration page — one wrong value can break core functionality. Access should be limited to senior Product Administrators.

---

> **Parent**: [← Site Settings](../README.md)

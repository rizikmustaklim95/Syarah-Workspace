# Models

> **What it is**: Manage **car models under each make** — Camry under Toyota, Elantra under Hyundai, etc.

---

## What Gets Managed

| Field | Description |
|-------|-------------|
| **Make** | Parent manufacturer |
| **Model Name (EN)** | English model name |
| **Model Name (AR)** | Arabic model name |
| **Year Range** | Which years this model was produced |
| **Category** | Sedan, SUV, Truck, Van, etc. |
| **Status** | Active / Inactive |

---

## Hierarchy

```
Make (e.g., Toyota)
├── Model: Camry
├── Model: Corolla
├── Model: RAV4
├── Model: Land Cruiser
└── Model: Hilux
```

Each model is linked to one make, and each model can have multiple trims.

---

> **Parent**: [← VIN Lookup](../vin-lookup.md)

# VIN Lookup Search

> **What it is**: The **VIN decoder tool** — enter a VIN number and the system identifies the car's make, model, trim, and year.

---

## How It Works

```
Admin enters 17-character VIN
    │
    ▼
System decodes the VIN:
├── Characters 1-3: Country + Manufacturer (WMI)
├── Characters 4-8: Car attributes (model, engine, body type)
├── Character 9: Check digit (validation)
├── Character 10: Model year
├── Character 11: Assembly plant
├── Characters 12-17: Serial number
    │
    ▼
Result: "2024 Toyota Camry XLE"
    │
    ▼
Admin can use this to auto-populate car listing fields
```

---

## Uses

| Scenario | How VIN Lookup Helps |
|----------|---------------------|
| **New listing creation** | Photographer scans VIN plate → auto-fills car details |
| **VIN verification** | Confirm a car's identity matches its documents |
| **Duplicate detection** | Check if this VIN already exists in the system |
| **Sourcing evaluation** | Quick car identification during dealer visits |

---

> **Parent**: [← VIN Lookup](../vin-lookup.md)

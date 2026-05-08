# Car Comparison

> **URL**: `/compare`  
> **What the customer sees**: A **side-by-side comparison tool** — select 2-3 cars and compare their specs, features, and pricing.

---

## How It Works

```
Customer browses search results
    │
    ▼
Checks "Compare" checkbox on car cards (select 2-3 cars)
    │
    ▼
Comparison bar appears at bottom of screen
    │
    ▼
Customer clicks "Compare" button
    │
    ▼
Navigates to /compare → Full side-by-side table
```

---

## What Gets Compared

| Category | Details Shown |
|----------|--------------|
| **Photos** | Main image of each car |
| **Price** | Total price + monthly installment |
| **Basic Info** | Year, Make, Model, Trim |
| **Engine** | Size, Cylinders, Horsepower, Fuel type |
| **Transmission** | Type (Automatic/Manual) |
| **Drivetrain** | FWD/AWD/RWD |
| **Dimensions** | If available |
| **Mileage** | Odometer reading (used cars) |
| **Features** | Checkmark grid of available features |
| **Inspection Grade** | NAAA grade (used cars) |

---

## Limitations

- Maximum 3 cars can be compared at once
- Cars are stored in local state (not server-side)
- Refreshing the page may clear the comparison selection

---

> **Parent**: [← Discovery](../README.md)

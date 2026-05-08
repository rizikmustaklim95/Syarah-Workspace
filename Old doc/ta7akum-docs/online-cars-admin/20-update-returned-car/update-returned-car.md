# Update Returned Car

> **What it is**: Process a **returned car back into inventory** — update its condition, photos, pricing, and listing status after it comes back from a customer.

---

## What Needs Updating

When a car is returned, it's not simply re-listed. It needs:

| Step | Description |
|------|-------------|
| **Re-inspection** | Assess current condition (customer may have added mileage or damage) |
| **Photo update** | New photos if condition has changed |
| **Price adjustment** | May need price reduction due to additional mileage/wear |
| **Mileage update** | Update odometer reading |
| **Listing refresh** | Reset listing as if newly added (fresh timestamp) |
| **History note** | Internal note that car was previously sold and returned |

---

## Workflow

```
Car returned → Status: Returned
    │
    ▼
Admin opens Update Returned Car
├── Updates mileage
├── Notes any condition changes
├── Adjusts price if needed
├── Uploads new photos if needed
    │
    ▼
Saves → Car re-enters inventory as available
    │
    ▼
Goes through Pending Inventory review → Published
```

---

> **Parent**: [← Online Cars Admin](../README.md)

# Inspection Sub-Categories

> **What it is**: The **individual items within each inspection category** — specific checklist items that roll up into the customer-facing summary.

---

## How Sub-Categories Work

Each main category has sub-items that are evaluated during inspection. The results are aggregated for customer display:

```
Category: Mechanical
├── Sub: Engine condition → Good ✅
├── Sub: Transmission → Good ✅
├── Sub: Brakes → Note ⚠️ (needs pad replacement soon)
├── Sub: Suspension → Good ✅
└── Sub: Exhaust → Good ✅
    │
    ▼
Customer sees: "Mechanical: 4/5 items Good, 1 Note"
```

---

## Managing Sub-Categories

| Action | Description |
|--------|-------------|
| **Add** | Create a new checklist item within a category |
| **Edit** | Update item name, description, or display |
| **Reorder** | Change the display order |
| **Activate/Deactivate** | Toggle visibility |

---

> **Parent**: [← Inspection Categories Settings](../inspection-categories-settings.md)

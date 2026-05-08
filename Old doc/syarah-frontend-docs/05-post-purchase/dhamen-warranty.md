# Dhamen Warranty

> **What the customer sees**: The **Dhamen extended warranty program** — purchase additional warranty coverage for their car.

---

## What is Dhamen?

Dhamen (ضامن) is Syarah's **extended warranty program**:
- Covers mechanical and electrical repairs beyond the standard warranty
- Available for both new and used cars
- Multiple coverage tiers at different price points

---

## Customer Flow

```
Car Detail Page (dmanProgram component)
    │  "Add Extended Warranty" option
    ▼
Dhamen Flow Page
    │  Choose coverage tier:
    │  ├── Basic (powertrain only)
    │  ├── Standard (major components)
    │  └── Premium (comprehensive)
    ▼
Review coverage details + pricing
    │
    ▼
Add to order or purchase separately
    │
    ▼
Coverage activated after delivery
```

---

## Technical Context

- `DhamenContextProvider` wraps the flow with state management
- API calls: `api__getDhamenFormData` fetches available plans
- Form data includes eligibility rules per car type

---

## Admin Connection

| Admin Setting | Dhamen Effect |
|--------------|--------------|
| Dashboard Admins → VAS Configuration | → Warranty tiers, pricing, eligibility rules |

---

> **Parent**: [← Post-Purchase](../README.md)

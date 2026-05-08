# Car Grading — Overview (NAAA System)

> **What it is**: The **NAAA (National Auto Auction Association) grading system** — how Syarah calculates a car's condition score on a 0–5 scale based on inspection findings.

---

## What is NAAA Grading?

Every used car on Syarah gets a **condition grade** — a single number (0 to 5) that tells customers how good the car is. This grade is based on the **internationally recognized NAAA standard**, adapted for the Saudi market.

- **5.0** = Excellent — practically new
- **4.0** = Good — minor cosmetic issues
- **3.0** = Fair — noticeable wear but mechanically sound
- **2.0** = Below Average — significant issues
- **1.0** = Poor — major damage or defects

## How the Grade is Calculated

```
Base Score: 5.0 (perfect car)
    │
    ▼
For each damage found during inspection:
    ├── Look up: Damage Type + Body Part → Deduction Points
    │   (from Car Grading Mapping)
    │
    ▼
Subtract all deductions from base score
    │
    ▼
Apply floor (minimum score cannot go below configured minimum)
    │
    ▼
Final NAAA Grade = X.X
```

## Subtabs

| # | Subtab | What It Controls |
|---|--------|-----------------|
| 01 | [Car Grading Categories](./01-car-grading-categories/car-grading-categories.md) | The main checklist groups (Body, Interior, Engine, etc.) and their sub-items |
| 02 | [Car Grading Mapping](./02-car-grading-mapping/car-grading-mapping.md) | The damage-to-part deduction matrix |
| 03 | [Car Grading Grade Config](./03-car-grading-grade-config/car-grading-grade-config.md) | Score thresholds, labels, and display rules |

---

## Permission Required

> Access to NAAA grading configuration requires the **NAAA Admin** permission. Regular admins can view inspection results but cannot modify grading rules.

---

> **Parent**: [← Inspection](../README.md)

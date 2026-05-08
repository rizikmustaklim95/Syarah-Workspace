# Inspection Report View

> **URL**: `/car/:id/inspection` (InspectionViewPage)  
> **What the customer sees**: The **full vehicle inspection report** — detailed grading, damage points, and condition assessment.

---

## What's Shown

### Overall Grade
- **NAAA Grade**: A (Excellent) → D (Poor)
- Visual grade badge with color coding (green → red)
- Grade explanation text

### Damage Visualization
- **Interactive car diagram** — a bird's-eye / side view of the car
- Colored dots/markers on areas with damage
- Tap a damage point to see details:
  - Photo of the damage
  - Damage type (scratch, dent, paint issue, etc.)
  - Severity level

### Inspection Checklist
- Category-by-category breakdown:
  - **Exterior**: Body panels, paint, bumpers, lights
  - **Interior**: Seats, dashboard, electronics, AC
  - **Mechanical**: Engine, transmission, brakes, suspension
  - **Tires**: Tread depth, condition, brand
  - **Electrical**: Battery, alternator, lights, sensors
- Each item: ✅ Pass / ⚠️ Minor Issue / ❌ Fail

---

## Admin Connection

| Admin Setting | Inspection View Effect |
|--------------|----------------------|
| Inspection → Car Grading → Categories | → Which categories appear |
| Inspection → Car Grading → Grade Config | → How grades are calculated |
| Inspection → Damages Management | → Damage type definitions |
| Inspection → Damage Parts | → Where on the car damages can occur |

---

> **Parent**: [← Car Detail](../README.md)

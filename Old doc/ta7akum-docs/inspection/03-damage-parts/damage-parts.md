# Damage Parts

> **What it is**: The **body part catalog** — every named part/area of a car where damage can be recorded during inspection.

---

## Table of Contents

1. [What Are Damage Parts?](#1-what-are-damage-parts)
2. [Body Sides (5 Views)](#2-body-sides-5-views)
3. [How Parts Work in an Inspection](#3-how-parts-work-in-an-inspection)
4. [Connection to NAAA Grading](#4-connection-to-naaa-grading)
5. [Managing the Parts Catalog](#5-managing-the-parts-catalog)

---

## 1. What Are Damage Parts?

Damage Parts is the catalog of **specific car body parts/areas** that inspectors can tag when reporting damage. Examples include: front bumper, rear door, hood, roof, fender, side mirror, etc.

When an inspector finds a scratch, dent, or other damage, they must specify both:
- **What** happened → Damage type (from Damages Management)
- **Where** on the car → Body part (from this catalog)

---

## 2. Body Sides (5 Views)

The car body is divided into **5 sides** for damage location mapping:

| Side | Arabic | What It Covers |
|------|--------|---------------|
| **Left** | الجهة اليسرى | Driver-side panels, doors, fender, mirror |
| **Right** | الجهة اليمنى | Passenger-side panels, doors, fender, mirror |
| **Front** | الجهة الامامية | Front bumper, grille, headlights, hood |
| **Back** | الجهة الخلفية | Rear bumper, taillights, trunk/hatch |
| **Upper** | الجهة العلوية | Roof, sunroof, roof rails |

The inspector selects a **side** and then a **specific part within that side** when documenting damage.

---

## 3. How Parts Work in an Inspection

```
Inspector taps on a body side (e.g., "Left")
    │
    ▼
Sees available parts on that side (e.g., Front Door, Rear Door, Fender, Mirror)
    │
    ▼
Taps on the exact part (e.g., "Rear Door")
    │
    ▼
Selects the damage type (e.g., "Dent")
    │
    ▼
Takes a photo → Damage recorded as: "Dent on Left Rear Door"
```

---

## 4. Connection to NAAA Grading

The **part** determines **how much the damage affects the grade**. The same damage type (e.g., "Scratch") has different point deductions depending on *where* it occurs:

| Damage Type | Part | Typical Deduction | Reasoning |
|-------------|------|:-----------------:|-----------|
| Scratch | Front Bumper | Higher | Very visible to buyers |
| Scratch | Underbody | Lower | Not typically visible |
| Dent | Door Panel | Higher | Affects appearance significantly |
| Dent | Rear Bumper Corner | Lower | Common and less noticeable |

These deductions are configured in the **Car Grading Mapping** page.

---

## 5. Managing the Parts Catalog

| Action | Description |
|--------|-------------|
| **Add** | Create a new body part entry (e.g., if a new car type has unique panels) |
| **Edit** | Rename or reclassify an existing part |
| **Organize** | Group parts by body side |

---

> **Parent**: [← Inspection](../README.md)

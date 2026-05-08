# Damages Management

> **What it is**: Define and manage the **catalog of possible damages** that inspectors can report when examining a car — each with a standardized name and severity scale.

---

## Table of Contents

1. [What Are Damages?](#1-what-are-damages)
2. [How Damages Connect to Inspections](#2-how-damages-connect-to-inspections)
3. [Damage Attributes](#3-damage-attributes)
4. [How This Affects the NAAA Grade](#4-how-this-affects-the-naaa-grade)
5. [Managing the Damage Catalog](#5-managing-the-damage-catalog)

---

## 1. What Are Damages?

A "damage" in the Syarah system is a **standardized defect type** — like "Scratch", "Dent", "Crack", "Rust", "Repainted", etc. This page maintains the **master list** of all possible damages that inspectors can select during an inspection.

Think of it as a **dictionary of defects**: every scratch or dent an inspector finds must be classified using a damage type from this list.

---

## 2. How Damages Connect to Inspections

```
Inspector finds a defect on the car
    │
    ▼
Selects a damage type from this catalog
    ├── e.g., "Scratch"
    │
    ▼
Selects the body part where it occurred
    ├── e.g., "Front Bumper" (from Damage Parts list)
    │
    ▼
Selects the body side
    ├── e.g., "Left" (الجهة اليسرى)
    │
    ▼
Takes a photo of the damage
    │
    ▼
System looks up the NAAA deduction
    ├── Using Car Grading Mapping: Scratch + Front Bumper = -0.3 points
    │
    ▼
Deduction applied to the overall NAAA score
```

---

## 3. Damage Attributes

Each damage type in the catalog has:

| Attribute | Description |
|-----------|-------------|
| **Name (Arabic)** | Damage name in Arabic (what inspectors see) |
| **Name (English)** | Damage name in English |
| **Status** | Active / Inactive — inactive damages won't appear in the inspector's app |

---

## 4. How This Affects the NAAA Grade

Each damage type is **mapped to specific deduction values** through the Car Grading system:

1. **Damage** (defined here) — "What kind of defect?"
2. **Part** (from Damage Parts) — "Where on the car?"
3. **Grade Deduction** (from Car Grading Mapping) — "How many points to subtract?"

> **Example**: A "Scratch" on a "Front Door" might deduct 0.2 points, while a "Scratch" on the "Roof" might deduct 0.1 points (less visible).

---

## 5. Managing the Damage Catalog

| Action | Description |
|--------|-------------|
| **Add** | Create a new damage type (e.g., adding a new specialized defect category) |
| **Edit** | Rename or update an existing damage type |
| **Deactivate** | Set a damage type to inactive (won't show in inspector's dropdown, but historical records preserved) |

> ⚠️ **Important**: Deleting or renaming a damage type affects all future inspections. Existing completed inspections retain their original damage records.

---

> **Parent**: [← Inspection](../README.md)

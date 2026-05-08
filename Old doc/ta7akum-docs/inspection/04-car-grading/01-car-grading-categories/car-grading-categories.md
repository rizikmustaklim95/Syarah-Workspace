# Car Grading Categories

> **What it is**: Define the **inspection checklist groups** — the major areas an inspector evaluates, and the specific items within each group.

---

## Table of Contents

1. [What Are Categories?](#1-what-are-categories)
2. [Two Types of Sub-Items](#2-two-types-of-sub-items)
3. [Example Category Structure](#3-example-category-structure)
4. [How Categories Feed Into Grading](#4-how-categories-feed-into-grading)
5. [Managing Categories](#5-managing-categories)

---

## 1. What Are Categories?

Categories are the **top-level groups** in the inspection checklist. When an inspector opens the inspection form on their tablet, they see these categories as sections they need to complete.

Each category contains multiple **sub-categories** — the individual items the inspector evaluates.

---

## 2. Two Types of Sub-Items

Sub-categories come in **two types**:

| Type | How It Works | Example |
|------|-------------|---------|
| **Normal** | Inspector selects one of the standard ratings (Good, Note, Not Available) | "Air Conditioning" → Good ✅ |
| **Multi** | Inspector can assign a **grade** (from the category's grade scale) to combinations of sub-items | Damage mapping where one item affects another |

### The Standard Ratings (Normal Type)

| Rating | Arabic | When to Use |
|--------|--------|------------|
| **Not Set** | غير محدد | Inspector hasn't evaluated this item yet |
| **Good** | جيد | Item is in acceptable condition |
| **Note** | ملاحظة | Item has an issue worth noting |
| **Not Available** | غير متوفر | This feature doesn't exist on the car |

> ⚠️ There is also a **Damaged** rating for severe issues that trigger NAAA deductions.

---

## 3. Example Category Structure

```
Category: Body & Exterior (الهيكل والخارجية)
├── Sub: Front Bumper Condition → Good / Note / Not Available
├── Sub: Hood Condition → Good / Note / Not Available
├── Sub: Roof Condition → Good / Note / Not Available
├── Sub: Paint Consistency → Good / Note / Not Available
├── Sub: Panel Gaps → Good / Note / Not Available
└── Sub: Rust Presence → Good / Note / Not Available

Category: Interior (الداخلية)
├── Sub: Dashboard Condition → Good / Note / Not Available
├── Sub: Seats Condition → Good / Note / Not Available
├── Sub: Steering Wheel → Good / Note / Not Available
└── Sub: Headliner → Good / Note / Not Available

Category: Mechanical (الميكانيكا)
├── Sub: Engine Sound → Good / Note / Not Available
├── Sub: Transmission → Good / Note / Not Available
├── Sub: Brakes → Good / Note / Not Available
└── Sub: Suspension → Good / Note / Not Available
```

---

## 4. How Categories Feed Into Grading

Each category has **grades** associated with it (configured in Car Grading Mapping). The grading system:

1. Inspector completes all sub-items within a category
2. The **Multi-type** sub-items are cross-referenced in the mapping matrix
3. Deductions are calculated based on sub-item pair → grade assignments
4. All deductions roll up to the final NAAA score

---

## 5. Managing Categories

| Action | Description |
|--------|-------------|
| **Add Category** | Create a new top-level inspection group |
| **Add Sub-Category** | Add a new checklist item within a category |
| **Set Type** | Choose Normal or Multi for each sub-item |
| **Reorder** | Change the display order in the inspector's form |
| **Activate/Deactivate** | Toggle visibility without deleting |

---

> **Parent**: [← Car Grading](../car-grading.md)

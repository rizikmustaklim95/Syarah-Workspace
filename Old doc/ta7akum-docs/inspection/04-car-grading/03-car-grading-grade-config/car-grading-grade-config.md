# Car Grading Grade Config

> **What it is**: Configure the **grade definitions** for each NAAA category — the scale of deduction levels (e.g., Grade A = minor, Grade D = major) and their display properties.

---

## Table of Contents

1. [What Are Category Grades?](#1-what-are-category-grades)
2. [Grade Properties](#2-grade-properties)
3. [How Grades Connect to the System](#3-how-grades-connect-to-the-system)
4. [Example Configuration](#4-example-configuration)

---

## 1. What Are Category Grades?

Each NAAA category has its own **grade scale**. Grades represent severity levels of damage. For example, a "Body" category might have:

| Grade | Meaning | Deduction |
|-------|---------|:---------:|
| Grade A | Cosmetic only — barely noticeable | Small |
| Grade B | Noticeable but doesn't affect function | Moderate |
| Grade C | Clearly visible, may affect resale | Significant |
| Grade D | Severe — structural or safety concern | Large |

These grades are the **options** that appear in the Car Grading Mapping matrix cells.

---

## 2. Grade Properties

Each grade has:

| Property | Description |
|----------|-------------|
| **Name (EN)** | English label for the grade |
| **Name (AR)** | Arabic label for the grade |
| **Display Value** | What appears in the mapping matrix cell |
| **Category** | Which inspection category this grade belongs to |
| **Order** | Sort order (lower = less severe, higher = more severe) |

---

## 3. How Grades Connect to the System

```
Grade Config (this page)
├── Define Grade A, B, C, D for each category
│
▼
Car Grading Mapping
├── Use these grades as options in the matrix cells
├── "Scratch on Front Door" → Grade B
│
▼
NAAA Score Calculation
├── Each grade maps to a numeric deduction
└── Sum all deductions → Final score
```

> Grades are **per-category** — the "Body" category might have 4 grades while the "Electronics" category might only have 2 grades, depending on the complexity of the damage scale needed.

---

## 4. Example Configuration

| Category | Grade | Display | Severity |
|----------|-------|---------|----------|
| Body & Exterior | A | Minor | Lowest |
| Body & Exterior | B | Moderate | ↓ |
| Body & Exterior | C | Significant | ↓ |
| Body & Exterior | D | Severe | Highest |
| Interior | A | Cosmetic | Lowest |
| Interior | B | Functional | Highest |

---

> **Parent**: [← Car Grading](../car-grading.md)

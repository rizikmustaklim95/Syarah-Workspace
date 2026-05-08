# Car Grading Mapping

> **What it is**: The **deduction matrix** — maps every combination of "damage sub-item A found on sub-item B" to a specific grade/deduction value.

---

## Table of Contents

1. [What is the Mapping?](#1-what-is-the-mapping)
2. [How the Matrix Works](#2-how-the-matrix-works)
3. [Inline Editing](#3-inline-editing)
4. [Business Impact](#4-business-impact)

---

## 1. What is the Mapping?

The mapping is a **cross-reference table**: for each category, it shows a grid where:
- **Rows** = Sub-category items (the "what")
- **Columns** = Sub-category items (the "where" or second factor)
- **Cell value** = The grade/deduction when these two items intersect

This is where the **NAAA grading math** is configured.

---

## 2. How the Matrix Works

```
Example: Category "Body & Exterior"

                     │ Front Bumper │ Door Panel │ Hood │ Roof │
─────────────────────┼──────────────┼────────────┼──────┼──────┤
Scratch              │    Grade B   │  Grade B   │ Gr A │ Gr C │
Dent                 │    Grade C   │  Grade C   │ Gr B │ Gr D │
Repainted            │    Grade A   │  Grade B   │ Gr A │ Gr B │
Crack                │    Grade D   │  Grade D   │ Gr C │ Gr D │

Where:
  Grade A = Minor deduction (e.g., -0.1)
  Grade B = Moderate deduction (e.g., -0.3)
  Grade C = Significant deduction (e.g., -0.5)
  Grade D = Major deduction (e.g., -1.0)
```

Each category has its own set of grades (configured in Grade Config), and this page maps which grade applies to each sub-item combination.

---

## 3. Inline Editing

The mapping uses **inline editable cells**:
- Click on any cell in the matrix
- A dropdown appears with available grade options
- Select a grade → saves immediately via AJAX
- The cell updates to show the new grade value
- Setting a cell to empty removes the mapping (no deduction for that combination)

---

## 4. Business Impact

| Change | Effect |
|--------|--------|
| **Increase a deduction** | Cars with that damage+location combo will get a lower NAAA grade → fewer "excellent" ratings |
| **Decrease a deduction** | More lenient grading → more cars qualify for higher grades |
| **Remove a mapping** | That damage+location combo no longer affects the grade at all |
| **Add a new mapping** | Previously ungraded combinations now contribute to the score |

> ⚠️ **Existing inspections are NOT retroactively affected** by mapping changes. Only new inspections (or recalculated ones) use the updated mappings. A console command exists to batch-recalculate NAAA scores if needed.

---

> **Parent**: [← Car Grading](../car-grading.md)

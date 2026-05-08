# Inspection Comparison

> **What it is**: **Compare inspection reports side-by-side** — used when a car has been inspected multiple times to see what changed between inspections.

---

## Table of Contents

1. [When is Comparison Used?](#1-when-is-comparison-used)
2. [How it Works](#2-how-it-works)
3. [What Gets Compared](#3-what-gets-compared)
4. [Business Use Cases](#4-business-use-cases)

---

## 1. When is Comparison Used?

A car may be inspected more than once in several scenarios:

| Scenario | Why |
|----------|-----|
| **Post-repair re-inspection** | Car was repaired after initial inspection — need to verify fixes |
| **Double-check inspection** | Quality assurance — a second inspector verifies the first inspector's work |
| **Return inspection** | Customer returned a car — inspect again to check for new damage |
| **Dispute resolution** | Customer disputes the condition report — re-inspect and compare |
| **Time-based re-inspection** | Car has been in inventory too long — re-inspect for deterioration |

---

## 2. How it Works

```
Admin opens Inspection Comparison
    │
    ▼
Selects a car (by Post ID or VIN)
    │
    ▼
System shows all inspection records for that car
    ├── Inspection #1 (Jan 15, 2026) — Score: 4.2
    ├── Inspection #2 (Feb 20, 2026) — Score: 4.5
    └── Inspection #3 (Mar 10, 2026) — Score: 4.4
    │
    ▼
Admin selects 2 inspections to compare
    │
    ▼
Side-by-side report showing differences
```

---

## 3. What Gets Compared

| Aspect | Comparison Shows |
|--------|-----------------|
| **NAAA Score** | Old score vs. new score (e.g., 4.2 → 4.5 = improved) |
| **Category Ratings** | Each checklist category side-by-side |
| **Damages** | Which damages were present before, which are new, which were fixed |
| **Photos** | Before and after photos per damage location |
| **Inspector** | Who performed each inspection |

### Difference Highlighting

- **Improved** items: Highlighted in green (e.g., damage was fixed)
- **Worsened** items: Highlighted in red (e.g., new damage appeared)
- **Unchanged** items: No highlight

---

## 4. Business Use Cases

| Use Case | Value |
|----------|-------|
| **Repair verification** | Confirm that paid repairs were actually completed → only pay vendors for verified work |
| **Inspector consistency** | Two inspectors should rate the same car similarly → identify calibration issues |
| **Depreciation tracking** | Compare inspections over time to see how a car's condition changes in inventory |
| **Dispute evidence** | Provide objective before/after data when customer claims car wasn't as described |

---

> **Parent**: [← Inspection](../README.md)

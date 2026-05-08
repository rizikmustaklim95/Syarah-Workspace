# New Photographer Report

> **What it is**: The **upgraded photographer performance report** (v2) — a comprehensive, filterable report with professional service architecture for tracking photographer productivity and quality.

---

## Table of Contents

1. [What Changed from the Old Report](#1-what-changed-from-the-old-report)
2. [Available Filters](#2-available-filters)
3. [Report Sections](#3-report-sections)
4. [How to Read the Report](#4-how-to-read-the-report)
5. [Business Decisions This Enables](#5-business-decisions-this-enables)

---

## 1. What Changed from the Old Report

The new report is a complete rebuild:

| Improvement | Detail |
|-------------|--------|
| **Filtering** | Advanced multi-filter with sections (photographer, dealer, city, date range, task type) |
| **Data accuracy** | Dedicated Report Service with proper data aggregation |
| **Performance** | Paginated results, optimized queries |
| **Formatting** | Professional output with structured data formatting |
| **Sections** | Photography tasks can be filtered by section (e.g., exterior, interior, 360°) |

---

## 2. Available Filters

| Filter | Purpose |
|--------|---------|
| **Photographer** | See one specific photographer's output |
| **Date Range** | Custom start and end dates |
| **Dealer** | Filter by specific dealer location |
| **City** | Show only photographers working in a specific city |
| **Section** | Filter by photography type (exterior, interior, etc.) |
| **Status** | Active tasks, completed, etc. |

---

## 3. Report Sections

The report provides data across multiple dimensions:

### Per Photographer
- Total cars completed
- Total photos uploaded
- Average photos per car
- Average time per car
- Dealers visited

### Per Dealer
- How many cars were photographed at this dealer
- Average wait time before photography
- Quality metrics

### Per Time Period
- Daily/weekly/monthly trends
- Peak productivity days
- Comparison across photographers

---

## 4. How to Read the Report

```
Date Range: March 1-15, 2026
├── Ahmad (Photographer)
│   ├── Cars: 45
│   ├── Photos: 1,350 (avg 30/car)
│   ├── Dealers: 8
│   └── Avg time/car: 25 min
│
├── Fahad (Photographer)
│   ├── Cars: 38
│   ├── Photos: 1,140 (avg 30/car)
│   ├── Dealers: 6
│   └── Avg time/car: 32 min
│
└── Total Team
    ├── Cars: 83
    ├── Photos: 2,490
    └── Dealers: 14
```

---

## 5. Business Decisions This Enables

| Question | What the Report Shows |
|----------|----------------------|
| Do we need more photographers? | If queue grows faster than completion rate → yes |
| Which photographer is most efficient? | Photos/time/car comparison across individuals |
| Are any dealers underserved? | Long wait times at specific dealers → assign dedicated photographer |
| Is photo quality consistent? | Average photos per car should meet the standard (e.g., 30 photos minimum) |
| Should we change routes? | Group nearby dealers for better efficiency |

---

> **Parent**: [← Photographer](../README.md)

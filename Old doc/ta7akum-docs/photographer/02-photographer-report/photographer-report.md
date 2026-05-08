# Photographer Report (Legacy)

> **What it is**: The **original photographer performance report** — tracks each photographer's daily/weekly output in terms of cars photographed, photos taken, and time spent.

---

## Table of Contents

1. [What This Report Shows](#1-what-this-report-shows)
2. [Key Metrics](#2-key-metrics)
3. [How Data is Collected](#3-how-data-is-collected)
4. [Legacy vs. New Report](#4-legacy-vs-new-report)

---

## 1. What This Report Shows

This is the **version 1** photographer report — it provides a straightforward view of photographer productivity:
- How many cars each photographer photographed
- How many total photos were uploaded
- Which dealers/locations they covered

---

## 2. Key Metrics

| Metric | Description |
|--------|-------------|
| **Cars Photographed** | Total number of cars a photographer completed |
| **Total Photos** | Number of individual photos uploaded |
| **Dealers Covered** | How many dealer locations the photographer visited |
| **Date Range** | Filterable by day, week, or custom date range |
| **Photographer Name** | Individual photographer identification |

---

## 3. How Data is Collected

Every time a photographer performs an action in the app, a **log entry** is created:
- Starts a photography session → log
- Uploads a photo → log
- Completes a car → log

This report aggregates those logs to provide performance summaries.

---

## 4. Legacy vs. New Report

| Feature | This Report (v1) | New Photographer Report (v2) |
|---------|------------------|------------------------------|
| **Architecture** | Simple query-based | Service + Repository pattern |
| **Filtering** | Basic date + photographer | Advanced multi-filter with sections |
| **Data source** | Direct database queries | Dedicated Report Service |
| **Performance** | May be slow on large datasets | Optimized with pagination |

> This report is still available but the **New Photographer Report** is recommended for daily use.

---

> **Parent**: [← Photographer](../README.md)

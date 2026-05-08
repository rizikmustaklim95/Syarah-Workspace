# Car Prices Guide

> **URL**: `/car-prices`, `/car-prices/:make`, `/car-prices/:make/:model`  
> **What the customer sees**: A **car pricing reference guide** — average prices for different makes and models in Saudi Arabia.

---

## Purpose

This is an **SEO-driven content section** — static-ish pages that rank for "Toyota Camry price in Saudi Arabia" searches. They serve dual purposes:
1. **Attract organic traffic** from price-related searches
2. **Educate customers** on fair pricing before they shop

---

## How It's Built

Price data tables are **pre-built at build time** using:
```
npm run build-cars-prices-data-tables
```
This script (`scripts/build-cars-prices-data-tables.js`) generates static pricing data from the inventory, creating pages like:
- `/car-prices` → All makes with average price ranges
- `/car-prices/toyota` → All Toyota models with prices
- `/car-prices/toyota/camry` → Toyota Camry price by year

---

## Content Shown

| Element | Description |
|---------|-------------|
| **Make listing** | All car brands with price ranges |
| **Model listing** | Models under each make with average/min/max prices |
| **Year breakdown** | Prices by model year |
| **Available count** | How many of each model are currently listed |

---

> **Parent**: [← Discovery](../README.md)

# ERPNext — Reporting & Dashboards

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

ERPNext provides extensive reporting across every operational area — from custom Syarah-specific car reports to standard financial statements. Reports are available via built-in dashboards, custom pages, and external BI tools (Metabase).

---

## Custom Dashboards

### All-in-One Dashboard

A centralized operational dashboard showing key metrics across all business areas.

### Cars Inventory Dashboard

Real-time view of the entire car inventory — location, status, aging, and pipeline position.

### Appointment Availability Dashboard

Inspector scheduling visibility — available slots, booked appointments, and capacity.

### Fleet Used Cars Sourcing Dashboard

Procurement pipeline — active deals, in-progress requisitions, and conversion rates.

### Requests Dashboard

Aggregated view of all incoming requests (sourcing, returns, warranty, support).

### Inventory Taking Dashboard

Physical count process management — assigned counts, completed counts, discrepancies.

### Metabase Dashboard

External BI tool for complex analytical queries beyond ERPNext's built-in reporting.

---

## Reports by Business Area

### Sourcing & Procurement Reports

| Report | What It Shows |
|--------|-------------|
| **Inspectors Productivity** | Inspector output metrics — inspections per day, completion rates |
| **Procurement Reporting** | End-to-end procurement pipeline analytics |
| **All Completed Inspections** | Historical inspection data for trend analysis |
| **Won Opportunities** | Successfully closed sourcing deals |
| **Purchased Cars Pending Shipping** | Backlog of bought-but-not-shipped cars |
| **Purchase Orders Pending Invoices** | Procurement items awaiting financial processing |
| **Inventory Report** | Comprehensive stock overview |
| **Cars Inventory Locations** | Physical location of every car |

### Publishing & Pipeline Reports

| Report | What It Shows |
|--------|-------------|
| **Car Publishing Tracking** | Per-car timestamps through the preparation pipeline |
| **Cars Published (daily/monthly)** | Publishing volume trends |
| **Days Purchase to Post (avg)** | Key operational KPI — average time to get a car from purchase to live listing |
| **SLA compliance per stage** | Which pipeline stages are meeting or exceeding targets |

### Sales Reports

| Report | What It Shows |
|--------|-------------|
| **Sales Funnel** | Conversion from quote → order → delivery |
| **Customer Acquisition & Loyalty** | New vs. returning customer metrics |
| **Inactive Customers** | Churn identification |
| **Sales Person Summary** | Individual sales team performance |
| **Fleet Sales Report** | Performance of fleet-sourced inventory vs. individually sourced |
| **Sales Analysis** | Revenue trends and patterns |

### Financial Reports

| Report | What It Shows |
|--------|-------------|
| **Syarah Balance Sheet** | Custom-format balance sheet |
| **Syarah Profit & Loss** | Revenue, costs, net income |
| **Consolidated Financial Statement** | Multi-entity rollup |
| **GP (Gross Profit)** | Per-car or per-deal profitability |
| **Car Cost Raw** | Raw acquisition cost data |
| **Cars Costing Details** | Full cost breakdown per car |
| **Cars Maintenance Costs** | Workshop spend per car |
| **Profitability Analysis** | Comprehensive profit analysis |

### Workshop & After-Sales Reports

| Report | What It Shows |
|--------|-------------|
| **Cars Done Full Refurbishment** | Completed refurbishment volume |
| **Ready to be Published** | Cars finished in workshop, awaiting photography |
| **Purchase Pending Cars** | Cars en route to the workshop |
| **Maintenance Requests (open/closed)** | Post-sale maintenance workload |
| **Return Requests In Progress** | Active return cases |
| **Return Tasks Report** | Task assignments for returns |
| **Completed Return Requests** | Finished returns for historical analysis |

### CRM & Support Reports

| Report | What It Shows |
|--------|-------------|
| **KPIs Dashboard** | Key customer relationship metrics |
| **First Response Time for Issues** | SLA compliance for customer support |
| **Lead Requests Dashboard** | Incoming lead overview and conversion |
| **Appointment Dashboard** | Inspector appointment tracking |

### Inventory & Logistics Reports

| Report | What It Shows |
|--------|-------------|
| **Stock Ledger** | All stock transactions by item |
| **Stock Balance** | Current levels by warehouse |
| **Stock Aging** | Age of inventory items |
| **Shipping Tracking** | Real-time shipment status |
| **Tanazul Letters** | Ownership transfer document status |
| **Spare Key Task** | Key management tracking |

---

## Standard ERPNext Modules Used

Beyond the custom Syarah modules, ERPNext provides standard modules that support operations:

| Module | How Syarah Uses It |
|--------|-------------------|
| **Projects** | Track car-related projects, refurbishment timelines, internal tasks |
| **Quality** | Quality goals, feedback, inspections, and non-conformance tracking |
| **Manufacturing** | Repurposed for refurbishment — treating each car prep as a "production" work order |
| **Assets** | Fixed asset tracking — office equipment, workshop tools, company vehicles |
| **HR** | (If configured) Employee management |

---

## Access Control for Reports

ERPNext uses role-based access control for reports — different teams see different dashboards:

| Team | Primary Reports |
|------|----------------|
| **Operations manager** | Pipeline dashboard, SLA compliance, throughput metrics |
| **Finance team** | P&L, Balance Sheet, cost reports, payment reports |
| **Procurement team** | Sourcing reports, inspector productivity, inventory |
| **Workshop team** | Refurbishment progress, maintenance workload, parts status |
| **Logistics team** | Shipping tracking, pending shipments |
| **Sales team** | Sales funnel, customer analytics, sales performance |

---

## Automated Reporting

| Feature | Description |
|---------|-------------|
| **Prepared reports** | Heavy reports run in background and cached (auto-cleaned daily) |
| **Scheduled reports** | Reports can be emailed on a schedule |
| **Dashboard cards** | Real-time number cards showing key metrics on workspace homepages |
| **Charts** | Trend visualizations embedded in dashboards |

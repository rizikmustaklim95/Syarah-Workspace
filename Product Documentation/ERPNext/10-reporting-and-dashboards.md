# ERPNext — Reporting & Dashboards

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `syarahconnector` codebase via Syarah MCP)

---

## Overview

ERPNext provides extensive reporting across every operational area — from custom Syarah-specific car reports to standard financial statements. Reports are available via built-in dashboards, custom All-in-One (AIO) Pages, workspace homepage cards, and external BI tools (Metabase). The system includes automated report preparation, daily cleanup of cached data, and role-based access control to ensure each team sees exactly what they need.

**Key fact**: Syarah has built **12 custom AIO (All-in-One) Pages** as dedicated dashboard destinations, each with its own configuration, layout, and real-time data feeds. These go well beyond ERPNext's standard reporting capabilities.

---

## Custom Dashboard Pages (AIO Pages)

Syarah uses a custom **AIO Pages** doctype to create dedicated operational dashboards. Each AIO Page is a fully customizable workspace with data widgets, charts, and interactive elements.

### The 12 Custom Dashboards

| Dashboard | Purpose | Primary Users |
|-----------|---------|--------------|
| **All-in-One Dashboard** | Centralized operational overview — key metrics across all business areas in a single view | Management, Operations |
| **Cars Inventory Dashboard** | Real-time view of the entire car inventory — location, status, aging, and pipeline position | Inventory team, Operations |
| **Appointment Availability Dashboard** | Inspector scheduling visibility — available slots, booked appointments, and capacity utilization | Scheduling team, Inspectors |
| **Fleet Used Cars Sourcing Dashboard** | Procurement pipeline — active deals, in-progress requisitions, and conversion rates | Sourcing team |
| **Requests Dashboard** | Aggregated view of all incoming requests (sourcing, returns, warranty, support) with status breakdown | Operations, Customer Service |
| **Inventory Taking Dashboard** | Physical count process management — assigned counts, completed counts, discrepancies to resolve | Warehouse team |
| **Metabase Dashboard** | External BI tool for complex analytical queries beyond ERPNext's built-in reporting | Data team, Management |
| **Pipeline Dashboard** | Car publishing pipeline — visualizes cars at each stage from purchase through publication | Publishing team |
| **Sales Performance Dashboard** | Revenue, conversion, and deal analytics for the sales team | Sales management |
| **Workshop KPIs Dashboard** | Workshop throughput, repair turnaround, and cost efficiency metrics | Workshop management |
| **Shipping Overview Dashboard** | Active shipments, pending pickups, and delivery progress tracking | Logistics team |
| **Return Analytics Dashboard** | Return order volume, reasons, resolution times, and cost impact | Operations, Finance |

### AIO Pages Configuration

| Feature | Description |
|---------|-------------|
| **Per-page config** | Each AIO Page has its own layout, data sources, and refresh intervals |
| **Role-based visibility** | Pages are only visible to users with the appropriate ERPNext roles |
| **Real-time data** | Dashboards pull live data from ERPNext doctypes, not cached snapshots |
| **Aggregate sections** | Custom sections that aggregate data across multiple doctypes |

---

## Workspace Homepage — Number Cards & Charts

Each ERPNext workspace homepage can display **Number Cards** and **Charts** for at-a-glance metrics.

### Number Cards

Real-time metric cards showing single key numbers:

| Feature | Description |
|---------|-------------|
| **Live data** | Numbers update in real-time from the underlying doctype query |
| **Color coding** | Cards use conditional formatting (green/yellow/red) based on thresholds |
| **Drill-down** | Clicking a card navigates to the full list view with the relevant filter applied |
| **Custom configuration** | Each card defines its document type, filter conditions, and aggregation function (count, sum, average) |

### Charts

Trend visualizations embedded in workspace homepages:

| Feature | Description |
|---------|-------------|
| **Time-series charts** | Show trends over daily, weekly, or monthly periods |
| **Comparison charts** | Compare metrics across categories (e.g., sales by salesperson) |
| **Auto-refresh** | Charts update at configurable intervals |

---

## Reports by Business Area

### Sourcing & Procurement Reports

| Report | What It Shows | Business Value |
|--------|-------------|---------------|
| **Inspectors Productivity** | Inspector output metrics — inspections per day, completion rates, average time per inspection | Workforce optimization |
| **Procurement Reporting** | End-to-end procurement pipeline analytics — from sourcing lead through purchase completion | Pipeline health monitoring |
| **All Completed Inspections** | Historical inspection data for trend analysis and quality benchmarking | Quality standards tracking |
| **Won Opportunities** | Successfully closed sourcing deals with value and source attribution | Sourcing channel effectiveness |
| **Purchased Cars Pending Shipping** | Backlog of bought-but-not-shipped cars | Logistics bottleneck identification |
| **Purchase Orders Pending Invoices** | Procurement items awaiting financial processing | Finance workflow visibility |
| **Inventory Report** | Comprehensive stock overview by category, location, and status | Stock level monitoring |
| **Cars Inventory Locations** | Physical location of every car via Item Location Ledger | Asset tracking |

### Publishing & Pipeline Reports

| Report | What It Shows | Business Value |
|--------|-------------|---------------|
| **Car Publishing Tracking** | Per-car timestamps through the preparation pipeline (purchase → inspection → photography → refurbishment → publication) | Pipeline bottleneck detection |
| **Cars Published (daily/monthly)** | Publishing volume trends by time period | Throughput monitoring |
| **Days Purchase to Post (avg)** | Average time to get a car from purchase to live listing | Key operational KPI |
| **SLA Compliance per Stage** | Which pipeline stages are meeting or exceeding time targets | Process efficiency |
| **Ready to be Published** | Cars that have completed all prep steps and are waiting for final publication | Publishing queue management |

### Sales Reports

| Report | What It Shows | Business Value |
|--------|-------------|---------------|
| **Sales Funnel** | Conversion from lead → quote → order → delivery | Funnel optimization |
| **Customer Acquisition & Loyalty** | New vs. returning customer metrics | Customer lifetime value tracking |
| **Inactive Customers** | Customers who haven't transacted in a defined period | Churn identification |
| **Sales Person Summary** | Individual sales team performance metrics | Performance management |
| **Fleet Sales Report** | Performance of fleet-sourced inventory vs. individually sourced | Channel profitability |
| **Sales Analysis** | Revenue trends, patterns, and period-over-period comparison | Revenue forecasting |
| **Sales Performance** | Dedicated doctype tracking aggregate and per-salesperson analytics | Team productivity |

### Financial Reports

| Report | What It Shows | Business Value |
|--------|-------------|---------------|
| **Syarah Balance Sheet** | Custom-formatted balance sheet for Syarah's multi-entity structure | Financial position tracking |
| **Syarah Profit & Loss** | Revenue, costs, and net income with Syarah-specific groupings | Profitability monitoring |
| **Consolidated Financial Statement** | Multi-entity rollup with intercompany elimination | Group-level visibility |
| **GP (Gross Profit)** | Per-car or per-deal profitability including all cost components | Unit economics |
| **Car Cost Raw** | Raw acquisition cost data per car | Purchase cost tracking |
| **Cars Costing Details** | Full cost breakdown per car (purchase + refurbishment + parts + shipping) | True cost visibility |
| **Cars Maintenance Costs** | Workshop spend per car for pre-sale refurbishment | Refurbishment budget control |
| **Sales Invoice Clearance Status** | ZATCA clearance pipeline — pending, cleared, failed invoices | Tax compliance monitoring |
| **Profitability Analysis** | Comprehensive profit analysis across dimensions | Strategic decision support |

### Workshop & After-Sales Reports

| Report | What It Shows | Business Value |
|--------|-------------|---------------|
| **Cars Done Full Refurbishment** | Volume of cars that completed full workshop prep | Workshop throughput |
| **Ready to be Published** | Cars finished in workshop, awaiting photography | Handoff tracking |
| **Purchase Pending Cars** | Cars en route to the workshop from procurement | Capacity planning |
| **Maintenance Requests (open/closed)** | Post-sale maintenance workload and resolution rates | Service quality tracking |
| **Return Requests In Progress** | Active return cases by status | Return operations visibility |
| **Return Tasks Report** | Task assignments for return processing | Workload distribution |
| **Completed Return Requests** | Finished returns for historical analysis and trend identification | Return rate tracking |
| **Warranty Claims by Status** | Pipeline view of warranty claims at each of the 8 workflow stages | Warranty cost monitoring |

### CRM & Support Reports

| Report | What It Shows | Business Value |
|--------|-------------|---------------|
| **KPIs Dashboard** | Key CRM relationship metrics — lead conversion, response time, deal velocity | CRM performance |
| **First Response Time for Issues** | SLA compliance for customer support — how quickly agents respond | Service level monitoring |
| **Lead Requests Dashboard** | Incoming lead overview with source attribution and conversion tracking | Lead quality analysis |
| **Appointment Dashboard** | Inspector appointment tracking with utilization and no-show rates | Scheduling optimization |
| **Five9 Calls Dashboard** | Call center metrics embedded in ERPNext with call recordings | Call quality monitoring |

### Inventory & Logistics Reports

| Report | What It Shows | Business Value |
|--------|-------------|---------------|
| **Stock Ledger** | All stock transactions by item and warehouse | Stock audit trail |
| **Stock Balance** | Current levels by warehouse and item group | Inventory monitoring |
| **Stock Aging** | Age of inventory items — how long each car has been in stock | Holding cost management |
| **Shipping Tracking** | Real-time shipment status with shipping/receival percentages | Logistics visibility |
| **Tanazul Letters** | Ownership transfer document status and pipeline | Legal compliance tracking |
| **Spare Key Task** | Key management tracking — outstanding key deliveries | Operational completeness |
| **Items In Transit** | Cars currently between locations | Asset location tracking |

---

## KPI Tracking System

ERPNext includes a dedicated KPI tracking framework:

| Component | Description |
|-----------|-------------|
| **KPIs Report Data** | Doctype for capturing KPI snapshots at regular intervals |
| **KPIs Old Data** | Archive of historical KPI snapshots for trend analysis over time |
| **Workshop KPIs Settings** | Configuration for workshop-specific KPIs including incentive base calculations |
| **Sales Performance** | Doctype tracking aggregate and per-salesperson sales metrics with multiple sections |

### Estimated Price Tracking

| Component | Description |
|-----------|-------------|
| **Estimated Price Logs** | AI/algorithm-generated price estimation tracking — logs every price suggestion made by the pricing engine |
| **Car Pricing Collection** | Historical pricing data and market comparisons for pricing decisions |

### Product Events Annotation

| Component | Description |
|-----------|-------------|
| **Product Events Annotation** | Event marking system that annotates business events on a car's timeline (e.g., "Price reduced", "Featured on homepage", "Competitor price drop") |
| **Purpose** | Enables correlation between business actions and sales outcomes for analytics |

---

## Standard ERPNext Modules Used

Beyond the custom Syarah modules, ERPNext provides standard modules that support operations:

| Module | How Syarah Uses It |
|--------|-------------------|
| **Projects** | Track car-related projects, refurbishment timelines, internal improvement initiatives |
| **Quality** | Quality goals, feedback collection, inspection standards, and non-conformance tracking |
| **Manufacturing** | Repurposed for refurbishment — treating each car prep as a "production" work order with bill of materials (parts list) |
| **Assets** | Fixed asset tracking — office equipment, workshop tools, company vehicles, IT hardware |
| **HR** | Employee management — feeds into assignment rules, role-based access, and performance tracking |

---

## Automated Reporting Infrastructure

### Prepared Reports

Heavy reports that take significant time to compute are managed through the **Prepared Reports** system:

| Feature | Description |
|---------|-------------|
| **Background execution** | Complex reports run in background workers, not blocking the user interface |
| **Result caching** | Generated report data is cached for fast retrieval |
| **Daily cleanup** | `delete_old_prepared_reports.py` — A cron job runs daily to clean up old cached report data, preventing storage bloat |
| **User notification** | Users are notified when their prepared report is ready for viewing |

### Scheduled Reports

| Feature | Description |
|---------|-------------|
| **Email delivery** | Reports can be automatically emailed to stakeholders on a schedule (daily, weekly, monthly) |
| **Format options** | Reports delivered as HTML, PDF, or XLSX attachments |
| **Recipient lists** | Configurable recipient lists per report |

### Master Replica Configuration

For heavy report queries that could impact the production database:

| Feature | Description |
|---------|-------------|
| **Read replica** | Master Replica Config doctype configures a read-only database replica |
| **Heavy queries** | Complex analytical queries are routed to the replica to avoid impacting transactional performance |
| **Data lag** | Replica data may be slightly behind production (typically seconds to minutes) |

---

## External BI Tools

### Metabase

| Feature | Description |
|---------|-------------|
| **Connection** | Connected to ERPNext's database (via read replica) for direct SQL querying |
| **Use case** | Complex analytical queries, cross-domain analysis, and ad-hoc investigations that go beyond ERPNext's built-in report builder |
| **Access** | Available to data team and management users |

### Datadog

| Feature | Description |
|---------|-------------|
| **Datadog Settings** | Application performance monitoring configuration |
| **Use case** | System health monitoring, query performance tracking, and infrastructure alerting |

### MongoDB Analytics

| Feature | Description |
|---------|-------------|
| **MongoDB Settings** | Connection configuration for analytics and logging database |
| **Use case** | Third-party integration logs, change history, and high-volume event tracking that would be impractical in the relational database |

---

## Access Control for Reports

ERPNext uses role-based access control for reports — different teams see different dashboards and report sets:

| Team | Primary Reports | Dashboard Access |
|------|----------------|-----------------|
| **Management / C-level** | All-in-One Dashboard, Consolidated Financials, Sales Performance | Full access |
| **Operations manager** | Pipeline Dashboard, SLA Compliance, Throughput Metrics | Operational dashboards |
| **Finance team** | P&L, Balance Sheet, Cost Reports, ZATCA Clearance | Financial dashboards |
| **Procurement team** | Sourcing Reports, Inspector Productivity, Inventory, Won Opportunities | Sourcing dashboards |
| **Workshop team** | Refurbishment Progress, Maintenance Workload, Parts Status, Workshop KPIs | Workshop dashboard |
| **Logistics team** | Shipping Tracking, Pending Shipments, Inventory Locations | Shipping dashboard |
| **Sales team** | Sales Funnel, Customer Analytics, Sales Performance, Fleet Sales | Sales dashboard |
| **Customer service** | First Response Time, Issue Pipeline, Five9 Calls | CRM dashboard |

# Ta7akum — Reporting & Analytics

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Ta7akum provides reporting capabilities across multiple areas — from operational dashboards to data exports to embedded BI tools. These reports help managers monitor performance, identify bottlenecks, and make data-driven decisions.

---

## Built-in Reports

### Reports Section

Ta7akum's Reports section is organized into four areas:

| Report Area | What It Covers |
|------------|---------------|
| **Error Logs** | System errors and integration failures — helps technical teams diagnose issues |
| **Finance Orders Reports** | Finance application pipeline metrics, approval rates, processing times |
| **Accounting Reports** | Financial reconciliation data, payment tracking |
| **Syarah Online Reports** | Platform-wide operational metrics |

### Content Dashboard

A real-time operational dashboard for the content team:

| Metric | Business Value |
|--------|---------------|
| **Pending reviews** | How many cars are waiting for content approval |
| **Photo queue** | Photography submissions awaiting review |
| **Rejection rate** | Quality indicator — high rejection = content quality issues |
| **Per-agent output** | Individual team member productivity |
| **Backlog aging** | How long items have been waiting — identifies bottlenecks |
| **Published today** | Daily output of the content team |

### Photography Performance Reports

| Report | What It Measures |
|--------|-----------------|
| **Waiting List (ERP)** | Cars in the ERPNext pipeline waiting for photography |
| **Photographer Report** | Individual photographer output and efficiency |
| **Performance Summary** | Aggregated team-level photography productivity metrics |

---

## Embedded BI Dashboards (Looker)

Ta7akum embeds **Looker BI dashboards** for business intelligence. Available dashboards are configured per role — different teams see different analytics:

| Dashboard | Who Uses It | What It Shows |
|-----------|-------------|-------------|
| **Sales Performance** | Sales managers | Revenue, order volume, conversion rates |
| **Agent Performance** | Operations managers | Per-agent KPIs, SLA compliance, workload distribution |
| **Inventory Health** | Operations, procurement | Stock aging, turnover rates, listing quality metrics |
| **Finance Pipeline** | Finance team | Finance application funnel — submissions, approvals, rejections |
| **Customer Acquisition** | Marketing | Marketing attribution, customer acquisition cost (CAC), lifetime value (LTV) |
| **Regional Performance** | Country manager, regional leads | City-by-city sales and operational metrics |

### Dashboard Access Control

Different Looker dashboards are visible to different roles — configured via **Dashboard Admins → Technical Pages → Looker Dashboard Configuration**.

---

## Data Export Capabilities

### Car Listing Export

From the car listing page:
1. Apply desired search filters
2. Click **Export**
3. System generates an Excel file in the background (avoids browser timeouts on large datasets)
4. Admin receives notification when export is ready
5. File includes all filtered car data with all fields

### Export Use Cases

| Use Case | Who Benefits |
|----------|-------------|
| **Monthly inventory reports** | Operations managers — by dealer, make, status |
| **Price analysis** | Pricing team — comparison across regions or dealers |
| **Compliance audits** | Finance/legal — full car listing data for reviews |
| **Marketing data** | Marketing team — extract car data for campaign planning |

---

## Activity & Audit Logs

### Car Listing Activity Logs

Every action on car listings is recorded:
- **Who** performed the action
- **What** was changed (with before/after values)
- **When** the change was made
- **Type** of action (price update, status change, image upload, etc.)

### Price Configuration Logs

All pricing configuration changes tracked with full audit trail:
- Previous settings and new settings
- Who made the change
- When it was made
- What setting was affected

### Translation Manager Logs

Changes to website and mobile app text/translations are logged for accountability.

---

## System Monitoring

### Integration Health

| Monitor | What It Tracks |
|---------|---------------|
| **Service logs** | External API call history (request/response/status) |
| **Error logs** | System failures and exceptions |
| **Insurance logs** | Yasmina insurance API interactions |
| **SMS logs** | Rasan SMS gateway activity |
| **Dealer login logs** | External dealer partner access patterns |

### Business Value of Monitoring

- **SLA tracking** — Identify when integrations are slow or failing
- **Error patterns** — Spot recurring issues before they impact customers
- **Usage analytics** — Understand which features and integrations are most active
- **Security monitoring** — Track unusual access patterns from dealer partners

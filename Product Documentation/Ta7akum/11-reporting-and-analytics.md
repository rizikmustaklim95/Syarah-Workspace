# Ta7akum — Reporting & Analytics

> **Audience**: Business Intelligence, Operations Managers, Team Leads  
> **Last Verified**: April 2026 (code-verified via AuthItem permissions, MongoDB collections, OrderCarOnline/OnlineFinanceOrder search models)

---

## Overview

Ta7akum provides built-in reporting capabilities across all business domains. Reports are generated from live database queries, ensuring real-time accuracy. Access to reports is permission-controlled — different roles see different data scopes.

---

## 1. Order Reports

### Cash Order Reports

The cash order search interface doubles as a report generator. Team leads and managers can filter orders by:

| Filter | What It Does |
|--------|-------------|
| **Date Range** | Filter by order creation date, update date, or delivery date. |
| **Status** | Any of the 18 cash order statuses (New, Pending, Processing, Delivered, etc.). |
| **Agent** | Filter by assigned booking agent. |
| **Car Condition** | New or Used. |
| **Dealer** | Specific dealer or All. |
| **City** | Customer or delivery city. |
| **Payment Method** | Cash, SADAD, BNPL provider. |
| **Source** | Where the order originated (website, app, call center, walk-in). |

**Permission-Based Scoping**:
- Users with `Only Show His Own Orders - Cash` see only their assigned orders.
- Users with `Has Access to Down-Payment Report Agent` see the down payment report scoped to their orders.
- Users with `Has Access to Down-Payment Report` see the full down payment report.

### Finance Order Reports

Finance order reports follow the same pattern with additional filters:

| Filter | What It Does |
|--------|-------------|
| **Bank** | Filter by the financing bank. |
| **Finance Status** | Any of the 17 finance statuses. |
| **Application Status** | Pre-approval, approved, rejected, pending documents. |
| **Customer Scoring** | Filter by customer credit score range. |

**Permission-Based Scoping**:
- Users with `Only Show His Own Orders` see only their assigned finance orders.

---

## 2. Inventory Reports

### Listing Status Report

A breakdown of all car listings by current status:
- **Active**: Currently visible on the website.
- **Pending Review**: Awaiting content team approval.
- **Rejected**: Failed review with rejection reasons.
- **Draft**: Incomplete listings saved for later.
- **Reserved**: Currently reserved for a customer.
- **Sold**: Completed sale, removed from active listings.
- **Disabled**: Temporarily hidden by the dealer or admin.

### Dealer Performance

Shows per-dealer metrics:
- Number of active listings.
- Number of orders generated.
- Average time from listing to sale.
- Deactivated listings count.

---

## 3. Audit Logs & Change History

### MongoDB Change Logs

Every significant data change in Ta7akum is recorded in MongoDB. Three main collections store audit data:

| Collection | What It Tracks |
|-----------|---------------|
| **mongolog** | General change log — all model changes with before/after field values, user ID, and timestamp. |
| **mongo_specified_log** | Targeted log for specific high-importance changes (e.g., price changes, status changes). |
| **mongo_specified_finance_log** | Finance-specific changes (bank decisions, pricing adjustments, customer scoring updates). |

### Entity History Lookup

You can look up the complete change history of any entity by its ID:
- **Posts**: All changes to a car listing's fields over time.
- **Orders**: Full lifecycle of an order from creation to delivery/cancellation.
- **Dealers**: Configuration changes, status changes, deactivations.

### Third-Party Integration Logs

All external service interactions are logged with:
- **Service name** (Tamara, Mojaz, Car Cutter, etc.)
- **Type** (Request, Response, or Webhook)
- **Timestamp** and date range filtering
- **Full request/response payloads**

---

## 4. Financial Reports

### Down Payment Report

Tracks down payment collections across all order types:
- **Full report** (manager view): All agents, all orders, total collected vs. expected.
- **Agent report**: Individual agent's collection performance.

### Taqeeb Batch Payment Report

For users with `Only Show Taqeeb Batch Payment` permission:
- Pending payments to Taqeeb agents.
- Completed batches with payment dates.
- Outstanding balances.

### Moaqib Payment Requests

For users with `Only Show Request Moaqib Payment` permission:
- Pending Moaqib (field agent) payment requests.
- Approved and processed payments.
- Payment history by agent and date.

---

## 5. Marketing Reports

### Campaign Performance

Each marketing element provides basic performance tracking:

| Element | Metrics Available |
|---------|------------------|
| **Hero Banners** | Active/inactive count, scheduling status. |
| **Online Campaigns** | Start/end dates, conflict detection, active campaign status. |
| **Deal Search Listings** | Number of matching posts, filter configuration, homepage placement. |
| **Referral Codes** | Usage count, delivered orders, paid orders. |
| **Personalized Promo Codes** | Generated count, viewed, used, conversion rate. |

### Referral Code Tracking

Each referral code tracks:
- **Number of Uses** — How many times the code was applied.
- **Delivered Orders** — How many orders using this code reached delivery.
- **Paid Orders** — How many orders using this code were fully paid.

---

## 6. System Health Monitoring

### Configuration Change Log

Every configuration change is timestamped and attributed:
- Who changed it (`record_update_by` → Admin user).
- When it changed (`record_update_date`).
- Finance and BNPL configuration changes have dedicated log behaviors for detailed audit trails.

### Warranty Assignment Tracking

The system tracks which warranty packages are actively assigned to listings:
- Total assigned warranties count.
- Per-package assignment counts.
- Deactivation impact (how many listings lose their warranty when a package is deactivated).

---

## 7. Access Control for Reports

| Report | Required Permission |
|--------|-------------------|
| Down Payment Report (Full) | `Has Access to Down-Payment Report` |
| Down Payment Report (Agent) | `Has Access to Down-Payment Report Agent` |
| Taqeeb Batch Payments | `Only Show Taqeeb Batch Payment` |
| Moaqib Payment Requests | `Only Show Request Moaqib Payment` |
| System Audit Logs | `Access to Logs` |
| Cost Data (Listings) | `Show Cost For Online Post` |
| Technical Status Pages | `Technical Pages` |
| Configuration Pages | `Product Administrator (Configurations)` |

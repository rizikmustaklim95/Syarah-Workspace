# Waiting List ERP

> **What it is**: The real-time queue of **cars waiting to be photographed** — sourced from the ERP system (Zoho/ERPNext), showing what cars are available at dealer locations and need professional photography.

---

## Table of Contents

1. [What is the Waiting List?](#1-what-is-the-waiting-list)
2. [How Cars Enter the Waiting List](#2-how-cars-enter-the-waiting-list)
3. [The Photography Workflow](#3-the-photography-workflow)
4. [What the Photographer Sees](#4-what-the-photographer-sees)
5. [ERP Integration (Zoho/ERPNext)](#5-erp-integration-zohoerpnext)
6. [Business Context](#6-business-context)

---

## 1. What is the Waiting List?

Before a car can be listed on Syarah.com, it needs **professional photos** — high-quality images following specific standards (angles, lighting, backgrounds). The Waiting List is the queue of cars that are physically available at dealer locations but haven't been photographed yet.

Think of it as a **to-do list for photographers**: "These cars are at this dealer, go photograph them."

---

## 2. How Cars Enter the Waiting List

```
Dealer adds new car to ERP (Zoho/ERPNext)
    │
    ▼
System creates a ZohoTemporary record
    ├── Car details (make, model, year, VIN)
    ├── Dealer and location info
    ├── ERP item code (unique identifier)
    └── Status = Active (waiting)
    │
    ▼
Car appears in Photographer app's "Waiting List"
    │
    ▼
Photographer claims the car → starts photography
```

---

## 3. The Photography Workflow

```
Waiting List (this page)
    │
    ▼
Photographer selects a car from the list
    │
    ▼
Starts photography session
├── Takes exterior photos (all angles)
├── Takes interior photos (seats, dashboard, etc.)
├── Takes detail photos (wheels, engine, VIN plate)
├── Takes 360° photos (if equipped)
└── Uploads directly to AWS S3
    │
    ▼
Car listing created/updated with photos
    │
    ▼
Car becomes visible on Syarah.com
```

### Photography Logging

Every photography action is logged:
- When the photographer started the session
- How many photos were taken
- Which car/post the photos are for
- Duration of the photography session

---

## 4. What the Photographer Sees

In the photographer mobile app, the waiting list shows:

| Field | Description |
|-------|-------------|
| **Car** | Make, model, year, color |
| **Dealer** | Which dealer/showroom has the car |
| **ERP Item Code** | ERP reference number |
| **Location** | Physical address or showroom name |
| **Status** | Waiting / In Progress / Completed |
| **Priority** | How urgently this car needs photography |

---

## 5. ERP Integration (Zoho/ERPNext)

The waiting list is **synchronized with the ERP system**:

| Data Flow | Direction | What Happens |
|-----------|-----------|-------------|
| **ERP → Syarah** | Inbound | New car records from ERP create waiting list entries |
| **Syarah → ERP** | Outbound | When photography is complete, ERP is updated with photo status |

The system checks for ERP item codes to avoid duplicates — if a car with the same ERP item code already exists in the system, it updates the record rather than creating a new one.

---

## 6. Business Context

| Metric | Business Value |
|--------|---------------|
| **Queue length** | How many cars are waiting → need more photographers? |
| **Average wait time** | How long cars sit before being photographed → affects time-to-market |
| **Completion rate** | How many cars per photographer per day → capacity planning |
| **Dealer coverage** | Are some dealers' cars waiting longer? → rebalance photographer routes |

---

> **Parent**: [← Photographer](../README.md)

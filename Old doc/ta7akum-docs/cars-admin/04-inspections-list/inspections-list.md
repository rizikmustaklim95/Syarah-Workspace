# Inspections List

> **What it is**: The master list of **all vehicle inspections** — every car that has been or is being inspected, with full lifecycle tracking from request to completion.

---

## Table of Contents

1. [What is a Car Inspection?](#1-what-is-a-car-inspection)
2. [Inspection Types](#2-inspection-types)
3. [Inspection Lifecycle (6 Statuses)](#3-inspection-lifecycle-6-statuses)
4. [The Happy Path](#4-the-happy-path)
5. [What the Admin Sees](#5-what-the-admin-sees)
6. [Inspector Rating System](#6-inspector-rating-system)
7. [Publish Status](#7-publish-status)
8. [Admin Actions](#8-admin-actions)
9. [Permissions](#9-permissions)

---

## 1. What is a Car Inspection?

Before a used car can be listed on Syarah, it goes through a **physical inspection** by a certified inspector. The inspection evaluates the car's condition across multiple categories (body, interior, engine, electronics, safety, tires) and produces:

- A **condition report** with ratings per item
- A **NAAA grade** (5-point scale)
- **Damage documentation** with photos
- An overall **publishable/non-publishable** recommendation

---

## 2. Inspection Types

| Type | Description |
|------|-------------|
| **Online Post** | Standard inspection for a car being listed on Syarah.com by a dealer |
| **Syarah Post** | Inspection for a car Syarah sourced/owns (inventory inspection) |
| **Individual Check-in** | Inspection for a customer who walks into a branch to sell their car |
| **Double-Check Inspection** | Re-inspection of a car that was previously inspected — quality assurance |

---

## 3. Inspection Lifecycle (6 Statuses)

| Status | Description |
|--------|-------------|
| **Pending** | Inspection has been requested, waiting for an inspector to be assigned or to start |
| **Drafted** | Inspector has started filling out the inspection form but hasn't submitted it yet |
| **Complete** | Inspection is finished — all categories evaluated, grade calculated |
| **Updated** | A completed inspection that was revised (corrections, additional findings) |
| **Inactive** | Inspection was deactivated — no longer valid (e.g., car was removed, duplicate request) |
| **Deleted** | Inspection was removed from active use |

---

## 4. The Happy Path

```
Inspection Requested
    │
    ▼
Pending ─────────────────── Inspector assigned, visits the car
    │
    ▼
Drafted ─────────────────── Inspector fills out categories on tablet/phone
    │                        (can save progress and return later)
    ▼
Complete ────────────────── Inspector submits, NAAA grade calculated
    │
    ├── Published ──────── Report visible on the car listing to customers
    │
    └── Unpublished ────── Report exists but not shown to customers
```

### Alternate Flows

```
Complete → Request New Inspection ─── Creates a fresh inspection from scratch
             (only Inspection Managers can do this)

Pending/Drafted → Inactivate ──────── Cancels the inspection
                   (only Inspection Managers, calls InspectionsService)
```

---

## 5. What the Admin Sees

### Search & Filters

The Inspections List provides rich filtering through an external **Inspections Service**:

| Filter | Purpose |
|--------|---------|
| **Inspector** | Filter by which inspector performed the check |
| **Status** | Filter by inspection lifecycle status |
| **Car Details** | Search by plate number, VIN/chassis number |
| **Post ID** | Link to the car listing |

### Grid Information Per Inspection

| Field | Description |
|-------|-------------|
| **Inspection ID** | Unique identifier |
| **Car** | Make/Model/Year with plate number and chassis |
| **Post ID** | Link to the online listing (if applicable) |
| **Inspector** | Who performed the inspection |
| **Status** | Current lifecycle status |
| **Grade** | NAAA grade (if complete) |
| **Type** | Online Post, Syarah Post, Individual, Double-Check |
| **Created Date** | When the inspection was requested |

---

## 6. Inspector Rating System

For each inspection item, the inspector assigns one of these ratings:

| Rating | Arabic | Meaning |
|--------|--------|---------|
| **Not Set** | غير محدد | Inspector hasn't evaluated this item yet (only in Drafted state) |
| **Good** | جيد | Item is in acceptable condition |
| **Note** | ملاحظة | Item has an issue worth noting (won't fail the car, but buyer should know) |
| **Not Available** | غير متوفر | This feature/part doesn't exist on the car |

> ⚠️ There is also a **Damaged** rating used internally for severe damage that significantly affects the NAAA grade.

---

## 7. Publish Status

After an inspection is complete, an admin decides whether to **publish** it:

| Publish Status | Arabic | Effect |
|---------------|--------|--------|
| **Published** | منشور | Inspection report is visible to customers on the car listing page |
| **Unpublished** | غير منشور | Report exists in the system but customers can't see it |

### Why Not Publish?

- Car failed the inspection and won't be listed
- Inspection has errors that need correction
- Car is being sold wholesale (no need for customer-facing report)
- Waiting for double-check inspection results

---

## 8. Admin Actions

| Action | Who Can Do It | When Available | What It Does |
|--------|--------------|----------------|-------------|
| **View** | Any admin | Always | See full inspection report |
| **Request New Inspection** | Inspection Manager only | Only when status = Complete or Deleted | Creates a fresh inspection for the same car (keeps old one for reference) |
| **Inactivate** | Inspection Manager only | Only when status = Pending or Drafted | Cancels the in-progress inspection (calls the Inspections Service to deactivate) |

### Inspector Body Points

Inspections include a **visual body map** with 5 sides:

| Side | Arabic |
|------|--------|
| Left | الجهة اليسرى |
| Right | الجهة اليمنى |
| Front | الجهة الامامية |
| Back | الجهة الخلفية |
| Top/Upper | الجهة العلوية |

Inspectors mark damage locations on each side, which feeds into the NAAA grading system.

---

## 9. Permissions

| Permission | What It Grants |
|-----------|----------------|
| **Inspection Manager** | Can request new inspections, inactivate pending ones, manage inspector assignments |
| **All other admins** | Read-only access to inspection reports |

---

> **Parent**: [← Cars Admin](../README.md)

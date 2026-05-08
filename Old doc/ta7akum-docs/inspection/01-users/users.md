# Inspector Users

> **What it is**: Manage the **inspectors** — the people who physically examine cars and fill out inspection reports.

---

## Table of Contents

1. [What is an Inspector?](#1-what-is-an-inspector)
2. [Inspector Teams (4 Types)](#2-inspector-teams-4-types)
3. [Inspector Profile](#3-inspector-profile)
4. [Branch Assignment](#4-branch-assignment)
5. [Permissions & Capabilities](#5-permissions--capabilities)
6. [How Inspectors Work Day-to-Day](#6-how-inspectors-work-day-to-day)

---

## 1. What is an Inspector?

An inspector is a **trained evaluator** who physically examines cars before they can be listed on Syarah. They use a mobile app (Syarah Ops) to fill out standardized checklists, take photos, and document damages — producing the inspection report and NAAA grade that customers see on the website.

Inspectors have their **own account system**, separate from dashboard admin accounts. They log in through the inspection mobile app.

---

## 2. Inspector Teams (4 Types)

Each inspector is assigned to one or more **teams** that determine what type of cars they inspect:

| Team | What They Inspect |
|------|------------------|
| **Owned** | Cars that Syarah owns (inventory cars) |
| **Dealers** | Cars at partner dealerships |
| **Individuals** | Cars submitted by people selling to Syarah (walk-in inspections) |
| **External** | External inspection requests (third-party or partner requests) |

> An inspector can belong to **multiple teams** simultaneously. For example, an inspector who covers both dealer and individual inspections.

### Why Teams Matter

The team assignment controls:
- Which dealers/locations the inspector sees in their app
- Which inspection requests they can claim
- What data gets loaded for them (owned cars vs. dealer cars vs. individual walk-ins)

---

## 3. Inspector Profile

| Field | Description |
|-------|-------------|
| **Username** | Unique login name |
| **Full Name** | Inspector's real name |
| **Email** | Unique email address |
| **Phone Number** | Unique phone number |
| **Password** | App login password |
| **City** | The city the inspector operates in |
| **Area** | Specific area/district within the city |
| **Active** | Whether the inspector can currently receive and perform inspections |
| **Is Manager** | Whether this inspector has manager-level privileges |
| **Template Types** | Which inspection template(s) this inspector uses (required) |
| **Teams** | Which team(s) this inspector belongs to (Owned, Dealers, Individuals, External) |
| **Branches** | Which physical branches this inspector works from |

---

## 4. Branch Assignment

Inspectors can be assigned to specific **inspection branches** (physical locations). This controls:
- Where the inspector works from
- Which nearby dealers they cover
- Scheduling and capacity planning

An inspector can be assigned to **multiple branches** (e.g., an inspector who rotates between two locations).

---

## 5. Permissions & Capabilities

| Capability | What It Controls |
|------------|-----------------|
| **Can Use Syarah Ops** | Access to the Syarah Ops mobile app |
| **Add Car Button** | Can the inspector create new car listings directly from the inspection? |
| **Appointments Access** | Can the inspector see and manage inspection appointments? |
| **Gallery Upload** | Can the inspector upload images from their phone gallery (vs. camera-only)? |
| **Is Manager** | Can manage other inspectors, approve inspections, access reports |

---

## 6. How Inspectors Work Day-to-Day

```
Morning: Inspector opens Syarah Ops app
    │
    ▼
See assigned inspections for the day
    │
    ▼
Drive to car location (branch, dealer, or customer location)
    │
    ▼
Perform inspection:
├── Fill out checklist categories (Body, Interior, Engine, etc.)
├── Rate each item (Good / Note / Not Available)
├── Take required photos
├── Mark damage locations on body map (5 sides)
└── Save draft (can pause and resume)
    │
    ▼
Submit completed inspection
    │
    ▼
System calculates NAAA grade automatically
    │
    ▼
Report available in admin dashboard
```

### Data Sync

Inspector data is synced to **Firestore** (Google Cloud) so the mobile app can work offline and sync when connectivity is available. When an inspector's profile changes (team, manager status, add-car permission), the sync job runs to update Firestore.

---

> **Parent**: [← Inspection](../README.md)

# Inspection Branches

> **What it is**: Manage the **physical locations** where inspections take place — Syarah's inspection centers and partner locations.

---

## Table of Contents

1. [What Are Inspection Branches?](#1-what-are-inspection-branches)
2. [Branch Information](#2-branch-information)
3. [How Branches Connect to Inspectors](#3-how-branches-connect-to-inspectors)
4. [Branch Types](#4-branch-types)
5. [Managing Branches](#5-managing-branches)

---

## 1. What Are Inspection Branches?

An inspection branch is a **physical location** where car inspections happen. This could be:
- A Syarah-owned inspection center
- A partner dealership with inspection facilities
- A mobile inspection point set up in a major area

Branches are important for:
- **Inspector assignment** — inspectors are linked to specific branches
- **Customer scheduling** — customers booking a "Sell to Syarah" inspection choose a branch
- **Capacity planning** — knowing how many inspections each branch can handle per day

---

## 2. Branch Information

Each branch record includes:

| Field | Description |
|-------|-------------|
| **Branch Name** | Human-readable name (e.g., "Riyadh - Exit 10 Center") |
| **City** | Which city the branch is in |
| **Address** | Full street address |
| **Location** | GPS coordinates for navigation |
| **Status** | Active / Inactive |

---

## 3. How Branches Connect to Inspectors

```
Branch ←──── Many inspectors can be assigned to one branch
    │
Inspector ←── One inspector can be assigned to multiple branches
```

This is a **many-to-many relationship**:
- Each branch can have multiple inspectors working from it
- Each inspector can work at multiple branches (e.g., rotating between locations)

When an inspector is created or updated (in the Inspector Users page), the admin selects which branches that inspector operates from.

---

## 4. Branch Types

| Type | Description |
|------|-------------|
| **Syarah Center** | Syarah-owned inspection facility with dedicated staff and equipment |
| **Dealer Location** | Inspections performed at the dealer's showroom or compound |
| **Individual/Walk-in** | Locations where individual sellers can bring their cars for "Sell to Syarah" inspections |

---

## 5. Managing Branches

| Action | Description |
|--------|-------------|
| **Create** | Add a new inspection branch with name, city, address, and coordinates |
| **Edit** | Update branch details (name, location, status) |
| **Deactivate** | Set a branch to inactive — stops new inspection assignments but preserves history |
| **Delete** | Permanently remove a branch (only if no linked inspection records) |

---

> **Parent**: [← Inspection](../README.md)

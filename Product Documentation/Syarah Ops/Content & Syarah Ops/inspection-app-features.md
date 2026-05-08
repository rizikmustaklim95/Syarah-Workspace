# Inspection App Features

## Overview

This document details the specific features and capabilities of the inspection module within the Syarah Ops mobile application.

---

## Feature 1: Template-Based Inspection

### How It Works
- Inspector selects an assigned inspection template
- Template loads all groups and points in the configured order
- Each group is presented as a section with progress tracking
- Inspector works through points one by one

### Capabilities
- **Progress Bar** — Visual indicator showing completion percentage per group and overall
- **Required Point Enforcement** — Groups with required points cannot be skipped
- **Auto-Save** — Data is saved locally after each point to prevent data loss
- **Resume Capability** — If the app closes unexpectedly, the inspector can resume from where they left off

---

## Feature 2: Damage Recording

### How It Works
1. Inspector identifies a damage on an inspection point
2. Selects "Add Damage" on the point
3. Fills in:
   - **Damage Type** — From predefined list (scratches, dents, cracks, etc.)
   - **Severity** — From configured severity levels (Minor, Moderate, Severe, Critical)
   - **Finding Type** — Nature of finding (Repainted, Replaced, Worn, etc.)
   - **Body Part** — Where on the car (front bumper, left door, etc.)
   - **Photo** — Required evidence photo
   - **Notes** — Optional text description
4. Multiple damages can be added to a single inspection point

---

## Feature 3: Photo Capture Integration

### Capabilities
- **Guided Photo Capture** — Instructions for each required photo angle
- **Minimum Photo Requirements** — Enforces minimum number of photos per inspection point
- **Photo Quality Check** — Basic blur and exposure detection
- **Offline Storage** — Photos stored locally until upload

---

## Feature 4: Offline Mode

### How It Works
- All inspection templates, groups, points, and configuration are cached via Firebase
- Inspector can complete full inspections without internet
- Data is queued locally and uploaded when connectivity restores
- Sync status indicator shows pending uploads

### Cached Data
- Inspection templates and structure
- Damage types and severities
- Finding types
- Branch information
- Inspector assignments

---

## Feature 5: Task Management

### Capabilities
- **Task List** — View all assigned tasks with status
- **Task Details** — View car info, dealer, appointment time, location
- **Start/Complete** — Manage task lifecycle
- **Reschedule** — Request task rescheduling
- **Navigation** — Deep link to maps for directions

---

## Feature 6: Ziwo Call Integration

### How It Works
- When an inspector needs to call a customer (individual seller)
- The app initiates the call through **Ziwo**
- **Number Masking** — Neither the inspector nor the customer sees the other's real phone number
- Call is logged and recorded for quality assurance
- Used primarily for appointment confirmation and location coordination

---

## Feature 7: Firebase Push Notifications

### Notification Types
| Notification | Trigger |
|-------------|---------|
| **New Task** | ERP assigns a new inspection task |
| **Task Update** | Task details change (time, location) |
| **Task Cancelled** | Customer or dealer cancels appointment |
| **Urgent Task** | High-priority inspection needed |
| **Config Update** | Inspection template configuration changed |

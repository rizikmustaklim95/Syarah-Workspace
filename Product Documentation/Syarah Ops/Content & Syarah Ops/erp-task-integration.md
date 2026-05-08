# ERP Task Integration

## Overview

This document describes how the ERPNext system integrates with the Syarah Ops mobile app and Ta7akum to manage the full lifecycle of inspection and photography tasks.

---

## Task Flow

```
ERPNext Task Created
  ↓
Syarah Backend Receives Task
  ↓
Task Assigned to Inspector/Photographer (based on city, area, team, branch)
  ↓
Firebase Push Notification → Syarah Ops App
  ↓
Field Staff Accepts Task
  ↓
Inspection/Photography Performed
  ↓
Results Uploaded → Ta7akum (Pending Inventory)
  ↓
ERP Task Status Updated → "Complete"
```

---

## ERP Task Creation

### What Triggers a Task
| Trigger | Source |
|---------|--------|
| **Appointment Confirmed** | Content team confirms an inspection appointment in Ta7akum |
| **ERP Schedule** | ERP auto-generates tasks based on dealer schedules |
| **Re-inspection Request** | Content team requests a re-inspection after issues found |
| **Photography Request** | Content team requests photography for a newly sourced car |

### Task Data from ERP

| Field | Description |
|-------|-------------|
| **ERP Task ID** | Unique identifier in ERPNext |
| **Task Type** | Inspection / Photography / Both |
| **Car Details** | Make, Model, Year, VIN |
| **Dealer** | Dealer ID and name |
| **Location** | Branch or dealer address |
| **Appointment Date/Time** | Scheduled date and time |
| **Priority** | Normal / High / Urgent |
| **Assigned To** | Inspector/Photographer user ID (or auto-assigned) |

---

## Task Assignment Logic

Tasks are assigned based on the inspection user's configuration:

| Factor | How It's Used |
|--------|---------------|
| **City** | User must be in the same city as the task |
| **Area** | If specified, user must be in the same area |
| **Team** | User's team must match the task type (Individuals, Dealers, Owned, External) |
| **Branch** | User must be assigned to the branch if it's a branch-based task |
| **Template Type** | User must have the required template type for inspection tasks |
| **Active Status** | Only active users receive tasks |

---

## Status Sync

Task status is synchronised between ERP and Ta7akum:

| Status | ERP | Ta7akum | Mobile App |
|--------|-----|---------|------------|
| **Created** | Task created | Appears in queue | Not yet visible |
| **Assigned** | Task assigned | Assigned to user | Visible in task list |
| **In Progress** | Updated to in-progress | Status updated | Inspector started |
| **Complete** | Marked complete | Results in Pending Inventory | Task done |
| **Cancelled** | Task cancelled | Removed from queue | Notification sent |
| **Rescheduled** | Task rescheduled | Updated time | Notification sent |

---

## Inspection Appointment Flow (Detailed)

### For Individuals (Private Sellers)

1. Customer requests car inspection via Syarah.com or app
2. Appointment is created in Ta7akum (Appointments module)
3. Content team confirms appointment and creates ERP task
4. Inspector receives task via Syarah Ops app
5. Inspector calls customer via **Ziwo** (masked number) to confirm time/location
6. Inspector travels to the location
7. Inspection performed using the assigned template
8. Results uploaded
9. ERP status updated to Complete

### For Dealer Cars

1. ERP generates photography/inspection tasks based on dealer schedule
2. Tasks are batch-assigned to inspectors/photographers for the dealer's area
3. Field staff visit the dealer location
4. Photography and/or inspection performed
5. Results uploaded
6. Cars enter Pending Inventory for content review

### For Syarah-Owned Cars

1. Syarah sources a car (purchased or consigned)
2. ERP creates inspection + photography task
3. Car is brought to the nearest inspection branch
4. Full inspection + photography performed at the branch
5. Car enters the publication pipeline

---

## Error Handling

| Scenario | System Response |
|----------|----------------|
| **Task upload fails** | Data queued locally, retried on connectivity |
| **ERP sync fails** | Ta7akum status retained, ERP update queued |
| **Inspector cannot reach location** | Task can be rescheduled from the app |
| **Customer no-show** | Inspector marks task as "Customer No Show," ERP updated |

---

## Business Rules

1. **ERP is the Source of Truth** — All task creation and scheduling originates from ERP
2. **Auto-Assignment** — Tasks are auto-assigned based on user coverage configuration
3. **Bidirectional Sync** — Status changes in either ERP or Ta7akum are reflected in the other
4. **Notification Required** — Every status change triggers a push notification to the assigned user
5. **Ziwo for Individual Calls** — All inspector-to-customer calls go through Ziwo for privacy
6. **Branch Required** — Inspection branch must be configured in both ERP and Ta7akum for location-based tasks

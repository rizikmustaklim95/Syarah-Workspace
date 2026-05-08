# Waiting List / ERP Task Queue (Photographer)

## What This Page Does

The **Waiting List / ERP Task Queue** is the photographer's pipeline view in Ta7akum. It shows all photography tasks assigned through the ERP system (ERPNext) that are awaiting execution. When the Content & Syarah Ops team schedules a car for photography (via the Appointments system or directly through ERP), a task appears in this queue for the assigned photographer.

This module bridges the gap between the ERP scheduling system and the photographer's mobile workflow.

---

## Where to Find It

**Ta7akum → Photographer Module → Waiting List (ERP)**

Also visible within the photographer's **Syarah Ops mobile app** as their task list.

---

## Who Can Access

| Role | View | Assign / Manage |
|------|------|----------------|
| Admin / New Admin | ✅ | ✅ |
| Content Team | ✅ | ✅ |
| Photographer (via Syarah Ops app) | ✅ (own tasks only) | ❌ |

---

## How It Works

### Task Lifecycle

```
ERP Creates Task → Ta7akum Queue → Photographer Mobile App → Photography Done → Upload to Review → Pending Inventory
```

1. **Task Creation** — When an inspection appointment reaches the photography stage in ERP, a task is created
2. **Queue Assignment** — The task appears in the photographer's waiting list based on their assigned city, area, and team
3. **Mobile Pickup** — The photographer sees the task in their Syarah Ops app and begins the photography session
4. **Completion** — After capturing all required photos, the photographer marks the task complete
5. **Handoff to Review** — The car listing with photos is pushed to Pending Inventory for content moderation

---

## Task Fields Visible in Queue

| Field | Description |
|-------|-------------|
| **Post ID** | The car listing ID |
| **Car Details** | Make, Model, Year |
| **Dealer** | Dealer/showroom name |
| **City / Area** | Location of the car |
| **Appointment Date** | Scheduled date/time |
| **Priority** | Task priority level |
| **Status** | Pending / In Progress / Complete |
| **Assigned Photographer** | The inspection user assigned to this task |

---

## Integration Points

| System | Integration |
|--------|-------------|
| **ERPNext** | Task creation and status sync |
| **Syarah Ops Mobile App** | Real-time task list for photographers |
| **Pending Inventory** | Completed photography tasks feed into content review |
| **Firebase** | Real-time task notifications to mobile |

---

## Business Rules

1. **ERP is the Source of Truth** — Photography tasks originate from ERP and are reflected in Ta7akum. Manual task creation in Ta7akum is not the standard workflow
2. **Assignment by Coverage** — Photographers see tasks based on their city, area, and team configuration in the Inspection Users module
3. **Task Completion Required** — A photographer must complete all required photos (exterior, interior, engine, etc.) before marking a task as done
4. **Auto-Feed to Review** — Completed photography tasks automatically create or update the car listing in Pending Inventory
5. **Notification on Assignment** — When a new task is assigned, the photographer receives a push notification via Firebase

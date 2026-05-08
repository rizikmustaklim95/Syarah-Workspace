# Appointments List

> **What it is**: Manage **inspection and photography appointments** — scheduled visits where customers bring their cars to a Syarah branch.

---

## What Are Appointments?

Appointments are **scheduled time slots** at Syarah branches for:
- **Sell to Syarah inspections** — customer brings their car for evaluation
- **Photography sessions** — car needs professional photos at a branch
- **Check-in inspections** — individual walk-in inspections

---

## Appointment Data

| Field | Description |
|-------|-------------|
| **Customer Name** | Who booked the appointment |
| **Phone** | Contact number |
| **Car** | Make, model, year being brought |
| **Branch** | Which Syarah location |
| **Date/Time** | Scheduled slot |
| **Type** | Inspection / Photography / Check-in |
| **Status** | Scheduled / Confirmed / Completed / No-Show / Cancelled |
| **Inspector/Photographer** | Assigned team member |
| **Source** | Where the appointment was booked from |

---

## Appointment Workflow

```
Customer books appointment (website/app/phone)
    │
    ▼
Confirmation sent (SMS/notification)
    │
    ▼
Day of appointment:
├── Customer arrives → Status: Confirmed
│   └── Service completed → Status: Completed
│
├── Customer doesn't show → Status: No-Show
│
└── Customer cancels → Status: Cancelled
```

---

> **Parent**: [← Content](../README.md)

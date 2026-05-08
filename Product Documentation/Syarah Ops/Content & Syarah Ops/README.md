# Syarah Ops Mobile App — Overview

## What This App Does

**Syarah Ops** is the mobile application used by Syarah's field operations team — inspectors and photographers — to perform their daily work. The app provides the tools and workflow for:

- Receiving and managing inspection/photography tasks from ERP
- Performing structured car inspections using configurable templates
- Capturing photos, videos, and 360° spins of vehicles
- Uploading completed work for content team review in Ta7akum

The app is available on **Android** (primary platform) with version management controlled from Ta7akum (see [Set Android Version](../site-settings/set-android-version.md)).

---

## Key Users

| User Type | Primary Function |
|-----------|-----------------|
| **Inspector** | Performs car inspections using inspection templates |
| **Photographer** | Captures vehicle photos, videos, and 360° spins |
| **Inspector + Photographer** | Some users perform both roles |

---

## Core Features

### Task Management
- View daily task queue (synced from ERP)
- Accept/start tasks
- Mark tasks as complete
- View task details (car info, dealer, location)

### Inspection Module
- Follow inspection templates step-by-step
- Record findings for each inspection point
- Attach damage records with severity and photos
- Generate inspection reports
- Offline-capable (data cached via Firebase)

### Photography Module
- Capture exterior photos (following angle guidelines)
- Capture interior photos
- Capture 360° exterior spin
- Capture interior panorama
- Upload media to S3 storage

### Integration Points
| System | Integration |
|--------|-------------|
| **ERPNext** | Task creation, status updates, appointment scheduling |
| **Firebase** | Real-time notifications, offline data cache, configuration sync |
| **S3** | Photo/video storage |
| **Ta7akum** | Task results feed into Pending Inventory for review |
| **Ziwo** | Call masking for inspector-to-customer calls |

---

## App Data Flow

```
ERP Creates Task
  ↓
Firebase Notification → Syarah Ops App
  ↓
Inspector/Photographer Opens Task
  ↓
Performs Inspection/Photography (offline-capable)
  ↓
Uploads Results (photos, inspection data)
  ↓
Ta7akum → Pending Inventory (for content review)
  ↓
Published to Syarah.com
```

---

## Related Documentation

| Document | Description |
|----------|-------------|
| [Inspector Daily Workflow](./inspector-daily-workflow.md) | Step-by-step inspector workday |
| [Photographer Daily Workflow](./photographer-daily-workflow.md) | Step-by-step photographer workday |
| [Inspection App Features](./inspection-app-features.md) | Detailed inspection feature documentation |
| [Photography App Features](./photography-app-features.md) | Detailed photography feature documentation |
| [ERP Task Integration](./erp-task-integration.md) | How ERP tasks flow to the mobile app |

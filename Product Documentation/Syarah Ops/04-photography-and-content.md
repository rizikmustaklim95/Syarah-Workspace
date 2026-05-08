# Doc 04 — Photography & Content Management

> **Audience**: Photographers, Content Leads, Operations Managers  
> **Last verified against**: `syarahops` codebase — `tasks/photographer/` (6 screens), `addcar/photographer/` (AddCarSharedViewModel 39KB, CarInformationScreen 44KB, CarSpecificationScreen 50KB, CarFeaturesScreen 22KB, CarImagesScreen 39KB), `posts/` (3 screens), `camera/`, `config/ImageConfig.kt`, `vincheck/`

---

## What This Document Covers

This document explains everything a photographer does inside Syarah Ops: from viewing their daily task queue, to creating new car listings with photos, to handling rejected or deleted posts. If you are a photographer or someone training photographers, this is your complete reference.

---

## 1. The Photographer's Home Screen

When a photographer logs in, the home screen shows **5 tabs** in the bottom navigation bar:

| Tab | Icon | Purpose |
|-----|------|---------|
| **Insight** | Dashboard icon | Daily/weekly performance stats — tasks completed, posts submitted |
| **Tasks** | Tasks icon | The photographer's to-do list. This is where most work happens. |
| **Posts** | Board icon | All car posts organized by category |
| **Reports** | Reports icon | Performance and productivity reports with links to Ta7akum |
| **More** | Menu icon | Upload queues, profile switch, network monitor, support, settings |

This tab configuration is different from inspectors. Photographers see Tasks and Posts; inspectors see Appointments and Inspections. The tabs never overlap.

---

## 2. The Tasks Tab — Your Daily To-Do List

The **Tasks** screen is the photographer's primary workspace. It displays all photography tasks assigned to you, managed by a substantial UI (over 31 KB) with advanced filtering capabilities.

### Task Cards

Each task appears as a card showing:
- **Car information**: Make, model, year, and any identifying reference number.
- **Task status**: Whether the task is pending, in progress, completed, or needs rework.
- **Priority or deadline information**: When the task should be completed.
- **Category/Section**: Which category this post belongs to (e.g., Syarah-owned, dealer consignment).

### Task Filtering (24 KB Filter Sheet)

The **Task Filter** is accessed via a filter button, opening a **Filter Bottom Sheet** (over 24 KB of filter logic) that lets you narrow your task list by multiple criteria simultaneously:

| Filter | Description |
|--------|------------|
| **Status** | Show only tasks in a specific state (Pending, In Progress, Completed, etc.) |
| **Category** | Filter by post category or section |
| **Date range** | Filter tasks by due date or assigned date |
| **Search** | Free-text search to find specific cars by name, VIN, or ID |

Filters combine — so you can filter for "Pending tasks in Owned category from this week" in a single view.

### Task Details Screen (21 KB)

Tapping a task card opens the **Task Details Screen** with full context:

- **Complete car details**: Make, model, trim, year, plate number, VIN, color.
- **Current task status and history**: When it was assigned, started, and any status changes.
- **Rejection details**: If previously rejected, the rejection reason and reviewer notes appear here.
- **Comments section**: An **Add Comment** feature lets you leave notes on the task, useful for communicating with content reviewers about concerns or questions.
- **Action buttons**: Depending on status — "Start Task," "Open Post," or "Resubmit."

### Task Rejection Details (18 KB)

When a previously submitted task comes back rejected, the **Task Rejection Details Screen** shows exactly what went wrong:

- The rejection reason provided by the content reviewer (on Ta7akum).
- Which specific images or data fields were flagged.
- Instructions for what needs to be corrected.
- A button to jump directly into the post editor to fix the issues.

---

## 3. Creating a New Car Post — The Add Car Flow

When a photographer needs to create a new car listing (or edit an existing one), they enter the **Add Car** flow. This is a multi-step wizard with its own internal navigation, managed by a shared ViewModel (39 KB) that keeps all data synchronized across steps.

### Entry Points

The Add Car flow can be entered from several places:

| Entry Point | Pre-filled Data |
|------------|----------------|
| **New post** (from scratch) | None — starts fresh at Car Information |
| **Existing post** (edit/rejected) | All existing data pre-loaded from backend |
| **From VIN scan** | VIN number and VIN image pre-filled |
| **From Insight tab** | Via the "Add Car" option in the Insight tab's action bottom sheet |
| **From listing** | Navigating from Posts tab to edit a specific listing |

### Parameters Passed In

When the Add Car flow opens, it can receive several pre-filled values:
- **Post ID** — If editing an existing post, loads all data from the backend.
- **VIN Number** — Pre-fills VIN field if captured earlier via VIN Check.
- **VIN Image Path** — Pre-fills the VIN photo if captured earlier.
- **Car Condition Label** — Pre-fills the car's condition status.
- **Post Section** — Determines which category tab to return to after completion.
- **Support Save as Draft** — Whether partial work can be saved.

### Step 1: Car Information (44 KB Screen, 36 KB ViewModel)

The Car Information screen is the data entry heart of the photography flow — the largest screen in the photographer module.

**Vehicle Identification**
- **VIN Number**: A 17-character field. Can be typed manually or auto-filled from VIN scan. The system validates the format.
- **VIN Photo**: A photo of the VIN plate/sticker. Can be pre-filled from a prior scan.
- **Plate Number**: Broken into four parts matching Saudi plate format:
  - Three individual letter fields (Arabic/English characters).
  - One numeric field for the plate digits.

**Car Specifications (Cascading Dropdowns)**
- **Make**: Select the car manufacturer (e.g., Toyota, Hyundai, BMW). This filters available models.
- **Model**: Select the car model. Options change based on selected make.
- **Trim/Variant**: Select the specific trim level.
- **Year**: Select the model year.
- **Color**: Select the exterior color.

**Condition & Mileage**
- **Odometer Reading**: Enter current mileage (numeric field).
- **Car Condition**: A label describing the overall condition.

**Dealer Assignment**
- If the photographer has access to multiple dealers, a dealer selection field appears. The dealer list is loaded from the backend and mapped through `ReportMapper.kt`.

### Step 2: Car Specification (50 KB Screen, 48 KB ViewModel)

The Car Specification screen is the **largest single screen in the photographer flow** (50 KB of UI, 48 KB of ViewModel). This is where detailed technical specifications are entered:

| Field Category | Examples |
|---------------|----------|
| **Engine** | Engine size, number of cylinders, horsepower |
| **Transmission** | Automatic, manual, CVT |
| **Fuel** | Gasoline, diesel, hybrid, electric |
| **Drivetrain** | FWD, RWD, AWD, 4WD |
| **Body type** | Sedan, SUV, truck, coupe |

Many fields are **auto-populated** from the Syarah database based on the car's make-model-trim-year combination. The photographer reviews and corrects anything that doesn't match the physical car.

### Step 3: Car Features (22 KB Screen)

A checklist-style interface where the photographer toggles features on or off:

| Category | Example Features |
|----------|-----------------|
| **Safety** | Airbags, ABS, stability control, blind spot monitoring |
| **Comfort** | Leather seats, sunroof, heated seats, cruise control |
| **Technology** | Navigation, Bluetooth, CarPlay/Android Auto, rear camera |
| **Exterior** | Alloy wheels, LED headlights, parking sensors |

The available features list is loaded from the backend and may vary by make/model. The photographer checks every feature physically present in the car.

### Step 4: Car Images (39 KB Screen, 16 KB ViewModel)

The Car Images screen manages the complete photo capture and upload process.

**Photo Tags & Requirements**

Photos are organized by **tags** — each tag represents a specific angle or view:

| Tag Category | Examples |
|-------------|----------|
| **Exterior angles** | Front, rear, left side, right side, front-left, front-right, rear-left, rear-right |
| **Interior** | Dashboard, front seats, rear seats |
| **Mechanical** | Engine bay, trunk |
| **Details** | Wheels (close-up of each) |

Each tag has requirements:
- **Mandatory vs. optional**: Some tags must have a photo before submission.
- **Min/max photos**: Some tags allow multiple photos (e.g., interior details up to 5).

**Photo Capture Options**
1. **Open camera**: Takes a new photo automatically associated with the current tag.
2. **Select from gallery**: Pick an existing photo from the device.
3. **Preview**: Tap a thumbnail to see it full-screen with zoom and pan.
4. **Delete**: Remove a photo and retake it.

**Image Upload Queue**

Photos upload in the background as they're captured. The system manages an upload queue that:
- Tracks each image's status: Pending, Uploading, Completed, Failed.
- Shows visual indicators on each thumbnail showing upload progress.
- Handles retries automatically for failed uploads.
- Warns you if you try to leave while uploads are pending — a **Save Confirmation Dialog** asks if you want to stay or discard unsaved images.

**Image Sensor Handler**

An `ImageSensorHandler` module manages interactions between the camera hardware and the app, ensuring photos are captured with proper metadata and linked to the correct image tag.

### The Dashboard Screen (25 KB)

The **Add Car Dashboard Screen** serves as a hub during the flow:

- **Progress indicators**: Completion status for each of the four steps (Information → Specification → Features → Images).
- **Quick-jump navigation**: Go directly to any step without going sequentially.
- **Validation status**: Which steps are complete, which have errors.
- **Submit button**: Available when all required steps are complete and all mandatory images uploaded.
- **Save as Draft button**: When supported, saves partial work for later.

### Unsaved Changes Protection

The Add Car flow has robust unsaved-changes protection:

| Scenario | Behavior |
|----------|----------|
| No changes made | Navigates back normally |
| Read-only mode, incomplete uploads | Save Confirmation Dialog appears |
| Unsaved changes exist | Save Confirmation Dialog with "Stay" or "Discard" options |
| Discarded with unsaved images | Event logged for operational tracking |

---

## 4. Photography Task Flow — The Content Review Cycle

For photographers working on tasks assigned through the task system (rather than creating posts from scratch), there's a dedicated **Photography Task** flow with its own screens:

| Screen | Size | Purpose |
|--------|:----:|---------|
| **Photography Task Dashboard** | 18 KB | Task status and section completion overview |
| **Photography Task Information** | 12 KB | Pre-filled car info from task assignment — review and correct |
| **Photography Task Specification** | 23 KB | Car specifications within task context |
| **Photography Task Features** | 13 KB | Features checklist within task context |
| **Photography Task Images** | 23 KB | Photo capture with task-specific tag requirements |
| **Photography Task Shared ViewModel** | 25 KB | State management across all task screens |

This flow mirrors the Add Car wizard but is tailored for the task context — data comes pre-populated from the task assignment, and completion status feeds back to the task management system.

---

## 5. Post Management — The Posts Tab

The **Posts** tab shows all car posts the photographer has worked on, organized by **category** (sections). The tab supports deep-link navigation to specific categories.

### Post Statuses

Posts can exist in several states, each with dedicated handling:

### Deleted Post Details (23 KB)

When a post has been deleted (by a content reviewer on Ta7akum or operations), this screen shows:
- Original post data — car information, specifications, features, and photos.
- Deletion reason and who deleted it.
- Option to **reactivate** the post if the deletion was a mistake.

### Rejected Post Details (22 KB)

When a post is rejected during content review on Ta7akum:
- Original post data.
- Specific rejection reason — what didn't meet quality standards.
- Which fields or images need correction.
- Button to **re-enter the Add Car flow** with all existing data pre-loaded — fix only the flagged issues.

### VIN Conflict Resolution (29 KB)

When creating a post but a car with the same VIN already exists, the **Existing VIN Post Bottom Sheet** (29 KB) appears:

- Shows information about the **existing post** with that VIN — who created it, when, and its current status.
- Options:
  - **View existing post**: Navigate to the existing listing.
  - **Continue anyway**: Override and proceed (may require justification).
  - **Cancel**: Abandon the new post.

This prevents duplicate listings and ensures data integrity.

---

## 6. Camera System

Syarah Ops has a dedicated `camera/` module providing a consistent capture experience:

- **Unified interface**: The same camera module is used for car photos, damage evidence, VIN shots, and any other capture needs across the app.
- **Image configuration**: `ImageConfig.kt` defines resolution, compression quality, and file format — photos are optimized for upload without being too large or too low quality.
- **Platform handling**: The camera module manages differences between iOS and Android camera APIs internally, ensuring a consistent photographer experience on both platforms.

---

## 7. The Content Review Cycle — End to End

Here's the complete photography workflow from assignment to publication:

```
Task Assignment (via Ta7akum backend)
  └─→ Photographer sees task in Tasks Tab
       └─→ Opens Task Details (21KB)
            ├─→ Reviews car info and any rejection notes
            └─→ Starts photography flow
                 ├─→ Step 1: Car Information (44KB)
                 │     ├─→ VIN (manual or scanned via VIN Check)
                 │     ├─→ Plate Number (Saudi format)
                 │     ├─→ Make → Model → Trim → Year (cascading)
                 │     └─→ Odometer, Color, Condition
                 │
                 ├─→ Step 2: Car Specification (50KB)
                 │     └─→ Engine, transmission, fuel, drivetrain
                 │          (auto-populated, manual corrections)
                 │
                 ├─→ Step 3: Car Features (22KB)
                 │     └─→ Safety, comfort, tech, exterior toggles
                 │
                 ├─→ Step 4: Car Images (39KB)
                 │     ├─→ Per tag: Camera → Preview → Confirm
                 │     └─→ Upload queue processes in background
                 │
                 └─→ Dashboard (25KB) → Submit
                      └─→ Post sent to Content Review (Ta7akum)
                           ├─→ ✅ Approved → Published to Syarah.com listing
                           └─→ ❌ Rejected → Task returns to photographer
                                └─→ Opens Rejection Details (18KB)
                                     └─→ Fix issues → Resubmit
```

---

## 8. Key Business Rules

| Rule | Detail |
|------|--------|
| **Draft support** | If enabled, photographers can save partial work and return later. Progress is preserved across all four steps. |
| **VIN uniqueness** | Duplicate VIN entries are prevented. If a VIN exists, a conflict resolution sheet (29 KB) appears with view/override/cancel options. |
| **Upload-before-leave** | Pending photo uploads block navigation. A confirmation dialog warns about unsaved images. |
| **Tag-based requirements** | Each photo tag may be mandatory or optional. Submit is disabled until all mandatory tags have at least one photo. |
| **Rejection rework** | When rejected from Ta7akum, only flagged items need fixing. All other data is preserved and pre-loaded. |
| **Role-specific tabs** | Photographers see Tasks/Posts/Reports tabs. They never see Appointments or Inspections tabs. |
| **Category navigation** | After finishing or discarding a post, the app returns to the Posts tab with the correct category pre-selected (via deep link section parameter). |
| **Discard logging** | If a photographer discards unsaved images, the event is logged for operational tracking. |
| **Ta7akum report links** | Performance reports in the Reports tab contain links to `ta7akum.com/online/view?id={postId}` for each car post. |
| **Content review on Ta7akum** | All post approvals and rejections happen on the Ta7akum web portal. The app receives rejection feedback via the backend. |

---

*Verified against: `syarahops` repository feature packages — `tasks/photographer/` (HomeTasksTab.kt 31KB, HomeTasksFilterBottomSheet 24KB, TaskDetailsScreen 21KB, TaskRejectionDetailsScreen 18KB, PhotographyTaskScreen 3KB, PhotographyTaskDashboardScreen 18KB, PhotographyTaskSharedViewModel 25KB), `addcar/photographer/` (AddCarScreen.kt, AddCarSharedViewModel 39KB, CarInformationScreen 44KB + ViewModel 36KB, CarSpecificationScreen 50KB + ViewModel 48KB, CarFeaturesScreen 22KB, CarImagesScreen 39KB + ViewModel 16KB, AddCarDashboardScreen 25KB), `posts/` (DeletedPostDetailsScreen 23KB, RejectPostDetailsScreen 22KB, ExistingVinPostBottomSheet 29KB), `camera/`, `config/ImageConfig.kt`, `vincheck/`, `core/data/mapper/ReportMapper.kt` (Ta7akum URL construction), `home/dashboard/insight/bottomsheets/AddCarOptionModalBottomSheet.kt`, `models/HomeScreenTab.kt` (photographerTabs).*

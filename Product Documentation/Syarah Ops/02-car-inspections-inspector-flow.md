# Doc 02 — Car Inspections: Inspector Flow

> **Audience**: Inspectors, Operations Leads, QA  
> **Last verified against**: `syarahops` codebase — `inspectionflow/inspector/` (InspectionFlowViewModel.kt 308KB), `appointments/` (AppointmentDetailsScreen.kt 35KB), `inspectiondetails/`, `inspectionreport/`, `inspectionreporting/`, `ai/camera/`, `vincheck/`

---

## What This Document Covers

This document explains the **Inspector Flow** — the appointment-based inspection process that uses the Syarah REST API and Firebase-configured templates. This is the original inspection system, used when inspectors receive appointments through the scheduling system. If you perform scheduled car inspections (as opposed to ERP-managed warehouse inspections), this is your complete reference.

For the ERP Inspection Flow (used for ERPNext-managed inspections), see **Doc 03**.

---

## 1. The Inspector's Home Screen

When an inspector logs in, the home screen is configured with **5 tabs** in the bottom navigation bar (or 4 tabs if the appointment system is disabled for your account):

### With Appointments (5 Tabs)

| Tab | Icon | Purpose |
|-----|------|---------|
| **Insight** | Dashboard icon | Daily inspection counts, pending appointments, completion rates |
| **Appointments** | Calendar icon | Scheduled inspection appointments for today |
| **Inspection Tasks** | Tasks icon | ERP-assigned inspection tasks (see Doc 03) |
| **Inspections** | Board icon | History of all inspections — completed, deleted, in-progress |
| **More** | Menu icon | Upload queues, profile switch, network monitor, support |

### Without Appointments (4 Tabs)

Some inspectors (e.g., warehouse-based inspectors who pick up ERP tasks directly) don't use the appointment system. Their home screen shows:

| Tab | Icon | Purpose |
|-----|------|---------|
| **Insight** | Dashboard icon | Performance dashboard |
| **Inspection Tasks** | Tasks icon | ERP-assigned inspection tasks |
| **Inspections** | Board icon | Inspection history |
| **More** | Menu icon | System utilities |

### What You See on the Home Screen

- **Today's Appointments**: A list of all inspection appointments assigned to you for today, displayed as cards showing the car make, model, year, plate number, and scheduled time.
- **Active Inspection Banner**: If you have an inspection that you started but didn't finish (a draft), a prominent banner appears at the top letting you jump back into it.
- **Notification Bell**: A notification bell in the top corner shows unread notifications. Tapping it opens the notification center.

---

## 2. Appointments & Daily Schedule

### The Appointments Tab

The Appointments tab is your daily task list. It shows all inspections assigned to you, organized by time. Each appointment card displays:

- **Car Details**: Make, model, year, and plate number of the car to be inspected.
- **Time Window**: The scheduled arrival time for the inspection.
- **Appointment Status**:
  - **Assigned** — The appointment is assigned to you but work hasn't started.
  - **In Progress** — You've started the inspection on this appointment.
  - **Completed** — The inspection is finished and submitted.

### Opening an Appointment — The Details Screen (35 KB)

Tapping an appointment card opens the **Appointment Details Screen** (35 KB of screen logic, 24 KB ViewModel). This is a comprehensive view showing everything about the appointment:

- **Full car information**: Make, model, trim, year, VIN, plate number, color, and odometer reading.
- **Customer/Dealer information**: Who owns the car and where it's located.
- **Location details**: The address where the inspection should take place.
- **Inspection history**: If this car has been inspected before, a link to the previous report is available.
- **Category/Section**: Which appointment category this belongs to (determines which section the app navigates back to after completion).
- **Action buttons**: "Start Inspection" to begin the inspection flow.

### Location Permissions

Syarah Ops requires location access. The app tracks your GPS coordinates when you arrive at an inspection location and when you leave. This data is logged as part of the inspection record. The app checks both that you have granted permission **and** that the device's location service is actually turned on — both conditions must be met before you can proceed.

---

## 3. Inspection Template Types

Not all inspections are the same. The type of inspection you perform depends on the **template type** assigned to the appointment. Template types are configured in Firebase (via `InspectionFlowFirebaseDataSource`) and determine what sections, questions, and options appear.

### Key Template Types

| Template | Arabic Label | Description |
|----------|-------------|-------------|
| **Post-Refurbishment** | مملوك — بعد الصيانة | Inspecting a Syarah-owned car after repairs. Most common type. |
| **Pre-Delivery Inspection (PDI)** | مملوك — قبل التسليم | Final quality check before customer handoff. |
| **Returned Car** | مملوك — ارجاع | Inspecting a car returned by a customer. Changes recommendation to 2 options only. |
| **Custom Templates** | Varies | Additional templates configured via Firebase for dealer, auction, or special scenarios. |

### What Each Template Controls

Each template type determines:

| Behavior | Controlled By Template |
|----------|----------------------|
| Whether a buying recommendation step appears at the end | ✅ |
| Whether car categorization is required (quality grade) | ✅ |
| Whether car rating (star/score) is enabled | ✅ |
| Whether a customer-facing report is generated | ✅ |
| Whether the previous inspection report is shown side-by-side | ✅ |
| Which recommendation options are available (2 vs. 3 choices) | ✅ |
| Which recommendation reasons are available | ✅ |
| Which car photos are mandatory vs. optional | ✅ |

---

## 4. The Inspection Flow — Step by Step

The inspection is structured as a hierarchy: **Groups → Subcategories → Damage Points**. The entire flow is managed by a single ViewModel (`InspectionFlowViewModel.kt` — 308 KB), the largest single file in the entire application.

### 4.1 The Groups Screen (32 KB)

When the inspection flow starts, you see the **Groups Screen** (`InspectionGroupsScreen.kt` — 32 KB). This is the top-level navigation showing all inspection categories (called "groups"). Each group represents a major area of the car:

- Exterior Body
- Interior
- Engine & Mechanical
- Electrical Systems
- Tires & Wheels
- Underbody

Each group card shows:
- **Group name and icon** (`GroupListItem.kt` — 7 KB).
- **Progress indicator**: How many subcategories you've completed vs. total (e.g., "5/12").
- **Color coding**: Green = all items marked good. Orange = some damages found. Gray = not started.

You can work through groups in **any order**. Tap a group to dive into its subcategories.

**Save & Submit Bottom Sheet** (`InspectionSaveSubmitOptionBottomSheet.kt` — 3 KB): At any point, a bottom sheet offers:
- **Save Draft** — Saves progress locally without submitting. You can exit and resume later.
- **Submit** — Only available when all required groups are complete. Opens the Pre-Submission screen.

### 4.2 Inspection Point Details (45 KB + 22 KB Wrapper)

Inside each group, you see a list of subcategories (inspection points). The **Inspection Point Details Screen** is the largest inspection screen (45 KB) with an additional wrapper component (22 KB) that manages navigation context.

For each subcategory (e.g., "Front Bumper"), you mark one of two statuses:

- **Good** (حالة جيدة) — No damage found. Records status "1" internally.
- **Damaged** (متضرر) — Damage found. Records status "2" internally and opens the damage reporting form.

The screen is built from modular sections:

| Section Component | Size | Purpose |
|------------------|:----:|---------|
| **ActionButtonsSection** | 20 KB | Good/Damaged buttons, Save/Next navigation |
| **DamageFormFields** | 12 KB | Damage type, severity, and repair toggle fields |
| **MediaUploadSection** | 11 KB | Photo/video capture and upload for damage evidence |
| **PointSelectionSection** | 7 KB | Select specific sub-points within a subcategory |
| **GroupSelectionSection** | 5 KB | Navigate between groups from within the form |
| **DamageChipsSection** | 5 KB | Visual chips showing all damages on current point |
| **EditableNoteField** | 4 KB | Free-text damage description |
| **EditableRepairNoteField** | 4 KB | Repair-specific notes for workshop handoff |

### 4.3 The 5 Damage Reporting Modes

The damage form operates in **5 different modes** depending on the context:

**1. Regular Mode** — Standard damage reporting on a specific inspection point. Fields include:

- **Damage Type** (required): Dropdown of applicable damage types, filtered to show only types relevant to this specific point. Common types: Scratch, Dent, Crack, Paint Peel, Rust, Missing Part, Broken.
- **Severity Level**: How severe the damage is. Options come from the template.
- **Needs Repair Toggle**: "يحتاج إصلاح" — flags the damage for the workshop team.
- **Note Field**: Free-text description supporting multi-line input.
- **Photos/Media**: Capture evidence via camera or gallery. Multiple photos per damage point. Photos appear as thumbnails that can be removed individually.

**2. Canvas Mode** (26 KB Screen + 16 KB Utilities) — For body exterior inspections, you interact with a **car body diagram**. The canvas shows a top-down or side view of the car:

- **Zoomable, pannable diagram**: An interactive car image with predefined damage points overlaid.
- **Tap-to-report**: Tap directly on the damaged area. The app uses coordinate mapping (`ImageCoordinateUtils.kt` — 16 KB) to match your tap to the nearest predefined damage point.
- **Point Selection Sheet**: If your tap is ambiguous (near multiple points), a list of nearby points appears for you to select.
- **Visual markers**: Existing damage points are shown as colored markers — red for reported damages.
- **Direct form opening**: After tapping a point, the damage form opens pre-filled with that body location.

**3. WithGroup Mode** — For complex inspections where damages span across groups. You first select the **Group** (e.g., "Exterior"), then select the **Point** within that group (e.g., "Hood"), then fill the damage form. Used when adding ad-hoc damage points outside the standard checklist.

**4. Edit Mode** — Returning to a previously reported damage. All fields are pre-filled with existing data. You can update any field and save, or delete the damage entirely.

**5. Multi-Damage Mode** — When a single subcategory has multiple damages (e.g., a door with both a scratch and a dent):

- **Damage chips**: Existing damages appear as colored chips at the top. Tap a chip to edit that specific damage.
- **Add Damage button**: Add additional damages to the same point.
- **Independent fields**: Each damage has its own type, severity, note, and photos.
- **Save All**: Saves all damages for this point at once.
- **Revert option**: Discards changes and returns to the last saved state.

### 4.4 Damage Points List

The **Damage Points Screen** (`InspectionDamagePointsScreen.kt` — 5 KB) provides a consolidated view of all reported damages across all groups. Each item in the list (`DamagePointsListItem.kt` — 6 KB) shows:

- The group and subcategory where the damage was found.
- Damage type and severity.
- Photo thumbnails.
- Tap to edit the damage entry.

This screen is useful for reviewing all findings before submission.

### 4.5 Car Photos

During the inspection, specific car photos must be captured. These are separate from damage evidence photos and are configured per template:

| Photo Type | Configuration | Purpose |
|-----------|:-------------:|---------|
| **VIN Photo** | Not Available / Optional / Mandatory | Photo of the VIN plate/sticker |
| **Plate Number Photo** | Not Available / Optional / Mandatory | Photo of the license plate |
| **Odometer Photo** | Not Available / Optional / Mandatory | Photo of the odometer display |
| **General Photos** | Min/Max count per template | Overall car condition photos |

The three-tier system works as follows:
- **Not Available** — This photo type doesn't appear in the inspection at all.
- **Optional** — Appears but the inspector can skip it.
- **Mandatory** — Must be captured before inspection can be submitted.

---

## 5. VIN Verification

VIN verification is a critical step that can happen at multiple points during the inspection.

### The Standalone VIN Check Screen

Syarah Ops has a dedicated **VIN Check** screen (`vincheck/VinCheckScreen.kt`) that lets you:

1. **Enter a VIN manually**: Type the 17-character VIN. The app validates the format.
2. **Scan via camera**: The VIN Scanner uses the device camera with OCR to read the VIN from the car's VIN plate in real-time.
3. **Cross-reference**: The scanned VIN is checked against the appointment data. If it doesn't match, a warning alert appears letting you decide whether to proceed or flag a discrepancy.

### VIN During Inspection

When you capture a VIN photo during the inspection flow, the VIN is automatically extracted and compared against what's expected. This double-check catches cases where:
- The physical car doesn't match the appointment.
- The VIN was recorded incorrectly in the system.
- A different car was brought to the inspection by mistake.

---

## 6. AI Camera Module

The **AI Camera** module (`ai/camera/`) provides intelligent photo guidance during inspections. When enabled:

- **Real-time guidance**: The camera overlay shows suggested framing for each photo (e.g., "Position the front bumper in the center of the frame").
- **Damage detection hints**: The AI can highlight areas that may have damage, prompting the inspector to look more closely.
- **Platform-specific implementation**: The camera view has separate implementations for iOS and Android (using `AiCameraView.ios.kt` and the Android equivalent), but the inspection behavior is identical on both platforms.
- **ErpSiteData dependency**: The AI camera receives site configuration data from ERPNext to calibrate its detection parameters.

---

## 7. Pre-Submission Screen (33 KB)

After completing all groups, the inspector reaches the **Pre-Submission Form Screen** (`PreSubmissionFormScreen.kt` — 33 KB). This is the final review before submitting the inspection.

### Inspection Summary (17 KB)

The **Inspection Summary Bottom Sheet** (`InspectionSummaryBottonSheet.kt` — 17 KB) provides a complete overview:

- **Total items inspected**: Count of all subcategories assessed.
- **Items marked "Good"**: How many passed without damage.
- **Items marked "Damaged"**: How many had at least one damage reported.
- **Damage breakdown by group**: Which groups had the most issues.
- **Photo count**: Total damage evidence photos and car photos captured.

### Buying Recommendation (15 KB)

If the template type enables it, the **Recommendation Bottom Sheet** (`RecommendationBottomSheet.kt` — 15 KB) presents the inspector's final verdict:

**Three-Option Templates** (most common):
1. **Recommended** (موصى به) — The car is in good condition and suitable for listing/sale.
2. **Recommended with Issues** (موصى به مع ملاحظات) — The car can be listed but has issues that should be noted or addressed.
3. **Not Recommended** (غير موصى به) — The car is not suitable for listing in its current condition.

**Two-Option Templates** (e.g., Returned Car inspections):
1. **Recommended** (موصى به) — The returned car is in acceptable condition.
2. **Not Recommended** (غير موصى به) — The returned car has damage beyond acceptable limits.

When selecting "Not Recommended" or "Recommended with Issues," the inspector must select at least one **reason** from a template-defined list explaining why.

### Car Categorization

Some templates require classifying the car into a quality grade (e.g., A — Excellent, B — Good, C — Fair, D — Poor). When enabled, the categorization form appears on the Pre-Submission screen.

### Cost Estimation

For templates that require it, an estimated repair cost section appears. The inspector enters the total estimated cost of repairs needed, which feeds into operational planning and pricing.

---

## 8. Submission & Upload

### Submitting the Inspection

When the inspector taps "Submit":

1. All inspection data (group results, damage points, photos, recommendation, notes) is packaged into a submission payload.
2. The payload is sent to the **Syarah REST API** for processing.
3. If submission succeeds, the inspection is marked as "Completed" and the app returns to the Appointments screen.
4. If submission fails (network error, timeout), the data is saved to the **Inspection Upload Queue** and retried automatically.

### The Inspection Upload Queue (49 KB Screen)

The Inspection Upload Queue is the largest upload management screen in the app (49 KB screen, 14 KB ViewModel). It handles:

- **Offline completion**: If an inspector completes an inspection in a low-connectivity area (remote location, underground parking), the submission queues up and uploads when connectivity returns.
- **Granular status tracking**: Each component (inspection data, individual damage photos, car photos) is tracked separately.
- **Retry mechanisms**: Failed uploads can be retried individually or in bulk.
- **Progress indicators**: Visual progress for active uploads.
- **Pending warnings**: If you try to log out with pending uploads, a dialog warns you about potential data loss.

---

## 9. Inspection History — The Inspections Tab

The **Inspections** tab shows the history of all inspections you've performed.

### Inspection Details Screen

Tapping a completed inspection opens the full details view showing:
- All groups and their results.
- All damage points with photos.
- The recommendation and reasons.
- Category and cost estimation (if applicable).
- The ability to navigate to specific sections — e.g., jumping to "completed" or "deleted" inspection categories.

### Inspection Report

For templates that generate customer-facing reports, the **Inspection Report** module creates a formatted report that can be:
- Viewed within the app.
- Shared externally.
- Linked from Ta7akum for operational review.

### Inspection Reporting

The **Inspection Reporting** screen provides summary reports of inspection activity, including:
- Inspections completed per time period.
- Average inspection time.
- Damage frequency by category.
- Performance metrics.

---

## 10. Inspector Flow Map

```
Appointments Tab
  └─→ Appointment Card → Appointment Details (35KB)
       ├─→ View car information, location, inspection history
       └─→ Tap "Start Inspection" → Inspector Flow begins
            │
            ├─→ Groups Screen (32KB)
            │     ├─→ Group Card (7KB each)
            │     │     └─→ Progress indicator, color coding
            │     ├─→ Save Draft (bottom sheet, 3KB)
            │     └─→ Tap Group → Subcategories
            │
            ├─→ Inspection Point Details (45KB + 22KB wrapper)
            │     ├─→ Action Buttons Section (20KB)
            │     │     ├─→ Good → mark "1" → next point
            │     │     └─→ Damaged → mark "2" → Damage Form
            │     │
            │     ├─→ Damage Form (5 modes)
            │     │     ├─→ Regular: type + severity + repair + note + photos
            │     │     ├─→ Canvas (26KB): body diagram tap → point → form
            │     │     ├─→ WithGroup: group → point → form
            │     │     ├─→ Edit: pre-filled → modify → save
            │     │     └─→ Multi-Damage: chips + add + save all
            │     │
            │     └─→ Media Upload Section (11KB)
            │           └─→ Camera → Upload queue → Progress
            │
            ├─→ Car Photos
            │     ├─→ VIN Photo (Not Available / Optional / Mandatory)
            │     ├─→ Plate Photo (Not Available / Optional / Mandatory)
            │     ├─→ Odometer Photo (Not Available / Optional / Mandatory)
            │     └─→ General Photos (min/max count)
            │
            ├─→ VIN Verification
            │     ├─→ Manual entry (17-char validation)
            │     └─→ Camera scan (OCR) → cross-reference with appointment
            │
            └─→ Pre-Submission (33KB)
                  ├─→ Inspection Summary (17KB bottom sheet)
                  ├─→ Recommendation (15KB bottom sheet)
                  │     ├─→ 3 options: Recommended / With Issues / Not Recommended
                  │     └─→ 2 options: Recommended / Not Recommended (Returned Car)
                  ├─→ Car Categorization (if template requires)
                  ├─→ Cost Estimation (if template requires)
                  └─→ Submit → Syarah REST API
                       ├─→ ✅ Success → Completed → Appointments Tab
                       └─→ ❌ Fail → Inspection Upload Queue (49KB)
                            └─→ Auto-retry when connectivity returns
```

---

## 11. Key Business Rules

| Rule | Detail |
|------|--------|
| **Template-driven** | Every aspect of the inspection — groups, points, photo requirements, recommendation options — is defined by Firebase templates. No two template types produce an identical inspection experience. |
| **308 KB ViewModel** | The Inspector Flow ViewModel is the largest single file in the app (308 KB). It manages the entire inspection state across all groups, damage points, photos, and submission logic in a single coordinated unit. |
| **Draft support** | Inspectors can save progress and resume later. Drafts are stored locally on the device and survive app restarts. |
| **Offline capable** | Inspections can be completed entirely offline. Data and photos queue in the Inspection Upload Queue (49 KB screen) and submit when connectivity returns. |
| **VIN cross-reference** | The VIN is verified against appointment data. Mismatches generate warnings but don't block the inspection — the inspector decides how to proceed. |
| **Canvas coordinates** | Body diagram damage reporting uses a coordinate mapping system (16 KB ImageCoordinateUtils) that translates screen tap positions to predefined inspection point locations on the car diagram. |
| **Two-option vs. three-option recommendations** | The template type determines whether the inspector sees 2 or 3 recommendation choices. Returned Car templates use 2 options; most others use 3. |
| **Repair flagging** | The "Needs Repair" toggle on damage points creates a link to the workshop system. Flagged items may trigger follow-up repair job creation. |
| **Data flows to Syarah REST API** | Unlike the ERP Flow (Doc 03), the Inspector Flow submits all data to the Syarah REST API (`api.syarah.com`), not to ERPNext. |
| **Role-based access** | Only users with inspector role profiles see the Appointments and Inspections tabs. Photographers do not have access to inspection features. |

---

*Verified against: `syarahops` repository — `inspectionflow/inspector/` (InspectionFlowViewModel.kt 308KB, InspectionFlowScreen.kt 5.5KB), `inspectionflow/inspector/group/` (InspectionGroupsScreen.kt 32KB, InspectionSaveSubmitOptionBottomSheet.kt 3KB), `inspectionflow/inspector/components/` (InspectionPointDetailsScreen.kt 45KB, InspectionPointDetailsScreenWrapper.kt 22KB, InspectionSummaryBottonSheet.kt 17KB, RecommendationBottomSheet.kt 15KB, GroupListItem.kt 7KB, DamagePointsListItem.kt 6KB), `inspectionflow/inspector/components/sections/` (ActionButtonsSection.kt 20KB, DamageFormFields.kt 12KB, MediaUploadSection.kt 11KB, PointSelectionSection.kt 7KB, GroupSelectionSection.kt 5KB, DamageChipsSection.kt 5KB, EditableNoteField.kt 4KB, EditableRepairNoteField.kt 4KB), `inspectionflow/inspector/canvas/` (InspectionCanvasScreen.kt 27KB, ImageCoordinateUtils.kt 16KB), `inspectionflow/inspector/damagepoint/` (InspectionDamagePointsScreen.kt 5KB), `inspectionflow/inspector/presubmission/` (PreSubmissionFormScreen.kt 33KB), `appointments/` (AppointmentDetailsScreen.kt 35KB, AppointmentDetailsViewModel.kt 24KB), `vincheck/` (VinCheckScreen.kt, VinCheckViewModel.kt), `ai/camera/`, `inspectiondetails/`, `inspectionreporting/`, `home/dashboard/more/` (InspectionUploadQueueListScreen.kt 49KB), `models/HomeScreenTab.kt` (inspectionTabs, inspectionTabsWithNoAppointments).*

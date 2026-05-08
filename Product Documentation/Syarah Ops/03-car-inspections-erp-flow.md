# Doc 03 — Car Inspections: ERP Flow

> **Audience**: ERP Inspectors, Warehouse Quality Team, Operations Managers  
> **Last verified against**: `syarahops` codebase — `inspectionflow/erp/` (InspectionErpFlowViewModel.kt 141KB, 10 sub-packages), `core/data/network/ApiErp.kt` (9 ERP inspection endpoints)

---

## What This Document Covers

This document explains the **ERP Inspection Flow** — a completely separate inspection system from the Inspector Flow (Doc 02). The ERP Flow is used for inspections managed through ERPNext, typically for Syarah-owned cars during internal processes like intake assessments, pre-dispatch checks, or auction evaluations. It has its own backend, its own screens, its own AI-assisted mode, and its own submission logic. If you perform ERP-linked inspections, this is your reference.

---

## 1. How It Differs from the Inspector Flow

Understanding the distinction between the two inspection systems is essential:

| Aspect | Inspector Flow (Doc 02) | ERP Flow (This Doc) |
|--------|------------------------|---------------------|
| **Backend** | Syarah REST API (`api.syarah.com`) | ERPNext API (`erp.ta7akum.com`) |
| **Triggered by** | Appointment assignments via scheduling | ERP work queue or direct scan |
| **Configuration** | Firebase templates (`InspectionFlowFirebaseDataSource`) | ERPNext site data + `syarahconnector` API |
| **Navigation** | Groups → Points → Damage Form | Categories → Subcategories → Parts/Areas |
| **Photo management** | Template-configured photo types | Own gallery system (27KB + 16KB galleries) |
| **AI features** | AI camera with visual guidance | Full AI-assisted audio/video analysis |
| **Recommendation** | On pre-submission screen (15KB bottom sheet) | On end inspection screen (17KB) |
| **Categorization** | Category selection on pre-submission | End inspection form with category + cost + reasons |
| **ViewModel size** | 308 KB | 141 KB |
| **Car photo capture** | Via inspection flow | Via dedicated Edit Car Info screen (44KB) |

The two flows share some underlying domain models (`CarsInspectionInformation`, `InspectionCategoryResult`) but differ significantly in every other way.

---

## 2. The ERP Inspection Home Screen (12 KB)

The **ERP Inspection Home Screen** (`InspectionHomeScreen.kt` — 12 KB) shows cars pending ERP inspection. This screen is accessible from the **Inspection Tasks** tab on the inspector's home screen.

### What You See

- **Cars pending inspection**: A list of cars from ERPNext that need inspection, fetched via the `RETRIEVE_ASSIGNED_INSPECTIONS_INFORMATION_V2` API endpoint.
- **Car cards**: Each card shows make, model, year, VIN, and current inspection status.
- **Status indicators**: 
  - **Pending** — Inspection not started.
  - **In Progress** — Inspection started but not yet submitted.
- **Workflow state**: The system tracks each car's workflow state via ERPNext and only shows actionable items.

### Starting an ERP Inspection

Tapping a car card opens the full ERP inspection flow. The flow checks the car's current inspection information (via `RETRIEVE_CARS_INSPECTION_INFORMATION_V2`) and either:
- **Starts fresh** — For Pending cars, loading a clean inspection form.
- **Resumes** — For In Progress cars, restoring the previously saved state.

---

## 3. Edit Car Info Screen (44 KB)

Before the inspection proper begins, the **Edit Car Info Screen** (`EditCarInfoScreen.kt` — 44 KB) allows reviewing and correcting the car's details and capturing required photos.

### Car Details Section (6 KB)

Displays and allows editing of the car's basic information:
- Make, model, trim, year.
- VIN number.
- Plate number (broken into letter and number components matching Saudi plate format).
- Color.
- Odometer reading.

Any changes here are synced back to ERPNext.

### Car Photos Section (13 KB)

The photo capture system in the ERP flow includes four photo types:

| Photo Type | Requirement | Purpose |
|-----------|:-----------:|---------|
| **VIN Photo** | Not Available / Optional / Mandatory | Photo of the VIN plate/sticker |
| **Plate Photo** | Not Available / Optional / Mandatory | Photo of the license plate |
| **Odometer Photo** | Not Available / Optional / Mandatory | Photo of the odometer display |
| **General Photos** | Min/max count enforced | Overall car condition photos |

Photo requirements are controlled by the `InspectionPhotos` settings from the ERPNext configuration.

### Photo Galleries

The ERP flow has **two separate gallery implementations**:

- **HorizontalPhotoGallery** (27 KB): The primary gallery showing captured photos in a horizontal scrollable view with add, preview, and delete capabilities. Used for specific tagged photos (VIN, Plate, Odometer).
- **HorizontalPhotoGallery2** (16 KB): A secondary gallery variant with a different layout, used for general photos where multiple images of the same type are captured.

### Photo Capture Section (12 KB)

A dedicated section managing the camera interaction workflow for each photo type, handling capture triggers, preview rendering, and upload coordination.

---

## 4. The Inspection Categories Screen

After car info and photos, you enter the inspection proper. The ERP flow uses a hierarchical navigation:

**Categories → Subcategories → Parts/Areas**

### Subcategories Screen (5 KB)

The top level shows inspection categories — similar to "Groups" in the Inspector Flow, but pulled from ERPNext (not Firebase). Each category card shows:
- **Category name and icon**.
- **Progress indicator**: How many subcategories have been assessed.
- **Color coding**: Green for all good, orange for damages found.

The **Content Section** (7 KB) renders the category list and manages expansion/collapse of category details.

---

## 5. Parts & Subcategory Inspection (10 KB)

Inside each category, the **Parts Subcategory Screen** (`PartsSubCategoryScreen.kt` — 10 KB) is the core damage assessment interface.

### Good/Damaged Assessment

For each inspection point, two prominent buttons appear:

- **Good Button** (`GoodBtn.kt` — 2 KB): Marks the point as "Good" (no damage). Records status "1" internally.
- **Damaged Button** (`DamagedBtn.kt` — 2 KB): Marks as "Damaged." Records status "2" internally and opens the damage details form.

### Static vs. Dynamic Damage Forms

The ERP flow has **two types of damage forms**, used depending on the subcategory configuration:

**Static Subcategory Form** (6 KB) — For inspection points with a fixed structure:
- Predefined damage options (dropdown).
- Single note field.
- Media upload for evidence photos.
- Used when the subcategory has a known, fixed set of parts.

**Dynamic Subcategory Form** (7 KB) — For inspection points that allow adding multiple damage areas:
- **Add Part Button** (`AddPartFloatingActionButton.kt` — 3 KB): A floating action button that lets you add additional damage areas to the same subcategory.
- **Available Parts Bottom Sheet** (`AvailablePartsBottomSheet.kt` — 3 KB): When you tap "Add Part," a bottom sheet shows all available parts for this subcategory. You select the damaged part.
- **Delete Area Button** (`DeleteAreaBtn.kt` — 2 KB): Remove a specific damage area if added by mistake.

Each damage area includes:
- **Part selection**: Which specific part is damaged (from the parts list).
- **Damage type selection**: What kind of damage.
- **Note field** (`NoteField.kt` — 2 KB): Free-text description.
- **Photo evidence**: Capture damage photos via the Upload Image component (17 KB).

### Inspection Area Item (8 KB)

The **Inspection Area Item** component renders each individual damage area within a subcategory, showing:
- Part name and damage classification.
- Photo thumbnails.
- Note preview.
- **AI detection indicator**: If this damage was detected by AI analysis, an `isAiDetected` marker appears with a visual badge.

### Photo Upload (17 KB)

The **Upload Image** component handles the complete lifecycle of damage evidence photos:
- Camera trigger and capture.
- Upload progress tracking with visual indicators.
- Retry on failure.
- Preview (full-screen zoomable) and delete capabilities.

### Validation Dialogs

**Photo Validation Dialog** (7 KB): Before allowing inspection completion, checks that all mandatory photos have been captured. If any are missing, shows exactly which photos are required and blocks submission.

**Refresh Confirmation Dialog** (5 KB): If ERPNext data has been updated externally (by another user in ERPNext or Ta7akum), asks whether you want to reload. **Warning**: Refreshing will overwrite any unsaved local changes.

---

## 6. AI-Assisted Inspection

The ERP flow includes a groundbreaking **AI-Assisted Inspection** feature that allows inspectors to describe car damage verbally and have AI analyze and populate the inspection form automatically.

### Accessing AI Inspection

The **AI-Assisted FAB** (`AiAssistedFab.kt` — 9 KB) is a floating action button that appears on the main inspection screen, providing quick access to the AI feature at any time during the inspection.

### The AI Flow — Step by Step

**Step 1: Instructions** (8 KB)
Before starting, an instructions screen explains:
- What the AI can do (transcribe speech, identify damages, map to inspection points).
- How to record effectively (speak clearly, name each area).
- Supported languages.
- Expected processing time.

**Step 2: Recording** (Audio or Video)
The inspector can:
- **Record video** (`VideoRecordingContent.kt`): Walk around the car while narrating damage observations.
- **Record audio only**: Describe the car's condition verbally without video.
- **Pick existing video** (`VideoPicker.kt`): Select a pre-recorded video from the device gallery.

**Step 3: Audio Extraction** (8 KB)
If video was recorded, the system extracts the audio track. A progress dialog shows:
- Extraction progress.
- Processing status.

**Step 4: AI Processing** (12 KB)
The **AI Progress Dialog** shows the analysis in progress:
- Audio transcription stage.
- Damage identification stage.
- Report generation stage.
- Estimated time remaining.
- Option to cancel if processing takes too long.

The audio is sent to the ERPNext backend for analysis via the `syarahconnector` API.

**Step 5: Review Results** (15 KB)
The **Review Screen** presents the AI analysis results:
- A list of AI-detected damages with their categories, subcategories, and severity.
- Each detected damage shows an **"AI detected"** badge.
- The inspector can **accept or reject** individual AI findings.
- Accepted findings are added to the inspection form.
- Rejected findings are discarded.

### Media Player

The `MediaPlayerViews.kt` component provides audio/video playback within the review screen, so inspectors can re-listen to their recording while reviewing AI results.

### ⚠️ Critical Warning — AI Data Replacement

> **When AI analysis results are applied, they completely REPLACE any manual inspection data already entered.** The system performs a replacement operation, not a merge.
>
> If an inspector has manually filled in damage points and then runs AI analysis, **all manual entries will be lost**.
>
> **Safe approaches:**
> 1. Run AI analysis **first**, then manually adjust individual findings.
> 2. **Or** complete the inspection entirely manually without using AI.
>
> **Dangerous approach:** Manual entries first, then AI → **data loss**.

---

## 7. End Inspection Screen (17 KB)

The **End Inspection Screen** is the final step before submitting. It's distinct from the Inspector Flow's Pre-Submission screen.

### Car Categorization

When the inspection requires categorization, the End Inspection screen shows **Available Categories** — quality grades from the `AvailableCategory` model:

| Grade Example | Visual | Meaning |
|--------------|--------|---------|
| **A — Excellent** | Color + icon | Car is in excellent condition |
| **B — Good** | Color + icon | Car is in good condition with minor issues |
| **C — Fair** | Color + icon | Car has noticeable issues requiring attention |
| **D — Poor** | Color + icon | Car has significant damage |

Each category option displays a title, color indicator, icon, and numeric grade value.

### Category-Dependent Requirements

When you select a category, additional fields may appear based on the category configuration:

**If the category requires a reason** (`reasonRequired`):
- A dropdown appears showing available reasons.
- The available reasons change based on whether the car already has an inspection result:
  - **With existing results**: "High Mileage" and "Inspection Result" are available.
  - **Without existing results**: Only "High Mileage" is available.

**If the category requires cost estimation** (`requiresCostEstimation`):
- A cost field appears where you enter the estimated refurbishment/repair cost.
- If the category has a **default cost**, the field is pre-filled (but you can override it).

### Damaged Areas Selection

If damaged areas were found during the inspection, you can select which specific damaged areas to highlight in the submission summary.

### Notes

A free-text field for the inspector's overall assessment of the car.

### Submission Validation

The Submit button validates all requirements before allowing submission:
- A category is selected (when categorization is enabled).
- Required reasons are provided (when the category demands it).
- Estimated cost is provided (when required and no default exists).
- The cost field passes format validation (numbers only, reasonable range).

---

## 8. Screen Effects & Navigation (14 KB)

The `ScreensEffects.kt` (14 KB) manages the complex navigation logic within the ERP flow:

- **Auto-navigation**: After successful operations (e.g., submission), automatically returns to the ERP home.
- **Error handling**: User-friendly error messages with retry options.
- **State synchronization**: Keeps data consistent between screens.
- **AI transition**: Handles the complex transition between AI analysis review and manual inspection screens, including the data replacement operation.

---

## 9. ERPNext API Endpoints Used

The ERP Inspection Flow communicates with ERPNext via these `syarahconnector` API endpoints:

| Endpoint Constant | API Method | Purpose |
|-------------------|-----------|---------|
| `GET_USER_INFO_METHOD` | `refresh_api_updated` | Refresh user session and permissions |
| `RETRIEVE_ASSIGNED_INSPECTIONS_INFORMATION_V2` | `retrieve_assigned_inspections_information_v2` | Load cars pending ERP inspection |
| `RETRIEVE_CARS_INSPECTION_INFORMATION_V2` | `retrieve_cars_inspection_information_v2` | Load full inspection data for a specific car |
| `UPDATE_CARS_INSPECTION_STATUS_V3` | `update_cars_inspection_status_v3` | Submit/update inspection results |
| `RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2` | `retrieve_and_update_purchase_opportunity_information_v2` | Manage purchase opportunity data (auctions) |
| `GET_INSPECTION_SUMMARY_V2` | `get_inspection_summary_v2` | Load inspection summary/report |
| `GET_FILE_URL_S3_V3` | `get_file_url_s3_v3` | Get AWS S3 upload URLs for photos |
| `GET_SITE_DOCTYPES` | `get_mobile_app_site_doctypes_v2` | Load site configuration (ErpSiteData) |
| `GET_AUCTIONS` | `retrieve_auctions_information_v2` | Load auction data for auction-based inspections |

All endpoints are routed through `erp.ta7akum.com` (production) via the `syarahconnector.api_helper.mobile_api.*` method path.

---

## 10. ERP Inspection Flow Map

```
ERP Inspection Home (12KB — cars from ERPNext)
  └─→ Select Car → ERP Inspection Flow
       │
       ├─→ Edit Car Info (44KB)
       │     ├─→ Car Details (6KB) — verify/correct make, model, VIN, etc.
       │     └─→ Car Photos (13KB)
       │           ├─→ VIN Photo (Not Available / Optional / Mandatory)
       │           ├─→ Plate Photo (Not Available / Optional / Mandatory)
       │           ├─→ Odometer Photo (Not Available / Optional / Mandatory)
       │           ├─→ General Photos (min/max count)
       │           ├─→ Photo Capture Section (12KB)
       │           ├─→ Gallery 1 (27KB) — specific tagged photos
       │           └─→ Gallery 2 (16KB) — general photos
       │
       ├─→ Inspection Categories
       │     └─→ Category → Subcategories (5KB)
       │           └─→ Parts Subcategory (10KB)
       │                 ├─→ Good → mark "1" → next
       │                 └─→ Damaged → mark "2"
       │                       ├─→ Static Form (6KB) — fixed structure
       │                       └─→ Dynamic Form (7KB)
       │                             ├─→ Add Part (3KB FAB)
       │                             ├─→ Available Parts (3KB bottom sheet)
       │                             ├─→ Select damage type
       │                             ├─→ Add note (2KB)
       │                             ├─→ Upload photo evidence (17KB)
       │                             └─→ Delete area (2KB)
       │
       ├─→ AI-Assisted Inspection (9KB FAB)
       │     ├─→ Instructions (8KB)
       │     ├─→ Record Audio/Video
       │     ├─→ Audio Extraction (8KB progress)
       │     ├─→ AI Processing (12KB progress)
       │     └─→ Review Results (15KB)
       │           ├─→ Accept/reject per finding
       │           └─→ ⚠️ REPLACES all manual data
       │
       └─→ End Inspection (17KB)
             ├─→ Category Selection (A/B/C/D grade)
             │     ├─→ Reason (if required — contextual options)
             │     └─→ Cost Estimation (if required — with optional default)
             ├─→ Damaged Areas Summary
             ├─→ Notes
             └─→ Submit → ERPNext (erp.ta7akum.com)
```

---

## 11. Key Business Rules

| Rule | Detail |
|------|--------|
| **ERPNext is the source of truth** | All data comes from and goes to ERPNext via `syarahconnector` endpoints. Unlike the Inspector Flow (which uses Firebase templates and the Syarah REST API), the ERP flow works entirely with ERPNext. |
| **AI replaces, not merges** | AI audio analysis completely replaces manual data. Inspectors must choose: AI first then adjust, or manual only. Mixing both causes data loss. |
| **Three-tier photo settings** | Each photo type can be "Not Available," "Optional," or "Mandatory." Submission is blocked until all mandatory photos are captured. |
| **Cost estimation enforcement** | If a category requires cost estimation and no default cost exists, the inspector must manually enter a cost before submitting. |
| **Contextual reason availability** | When a category requires reasons, available reasons change depending on whether the car already has an inspection result. |
| **AI detection markers** | Damage areas detected by AI are visually marked with `isAiDetected` so reviewers can distinguish AI-detected from manually entered damages. |
| **Refresh risk** | If ERPNext data is updated externally during an active inspection, refreshing will overwrite local changes. The Refresh Confirmation Dialog warns about this. |
| **Workflow states** | Cars follow ERPNext workflow states (Pending → In Progress → Done). The ERP Home only shows actionable items. |
| **Static vs. Dynamic forms** | The damage form type is determined by the subcategory configuration in ERPNext. Static forms have fixed structure; dynamic forms allow adding/removing parts. |
| **Dual gallery system** | Two separate photo gallery implementations handle different use cases — tagged photos (Gallery 1: 27KB) and general photos (Gallery 2: 16KB). |

---

*Verified against: `syarahops` repository — `inspectionflow/erp/` (InspectionErpFlowViewModel.kt 141KB, InspectionFlowScreen.kt 2KB, ScreensEffects.kt 14KB), `inspectionflow/erp/aiassisted/` (AiAssistedInspectionScreen.kt 20KB, AiProgressDialog.kt 12KB, AudioExtractionProgressDialog.kt 8KB, InstructionsContent.kt 8KB, ReviewContent.kt 15KB, AiAssistedFab.kt 9KB, VideoPicker.kt, VideoRecordingContent.kt, MediaPlayerViews.kt), `inspectionflow/erp/home/` (InspectionHomeScreen.kt 12KB), `inspectionflow/erp/editcarinfo/` (EditCarInfoScreen.kt 44KB, CarDetailsContent.kt 6KB, CarPhotosContent.kt 13KB, HorizontalPhotoGallery.kt 27KB, HorizontalPhotoGallery2.kt 16KB, PhotoCaptureSection.kt 12KB), `inspectionflow/erp/subcategories/` (SubcategoriesScreen.kt 5KB, ContentSection.kt 7KB), `inspectionflow/erp/partssubcategories/` (PartsSubCategoryScreen.kt 10KB, DynamicSubCategoryInspectionAreaForm.kt 7KB, AddPartFloatingActionButton.kt 3KB, AvailablePartsBottomSheet.kt 3KB, DeleteAreaBtn.kt 2KB, GoodDamagedBtns.kt 2KB), `inspectionflow/erp/endinspection/` (EndInspectionScreen.kt 17KB), `inspectionflow/erp/components/` (InspectionAreaItem.kt 8KB, UploadImage.kt 17KB, PhotoValidationDialog.kt 7KB, RefreshConfirmationDialog.kt 5KB, StaticSubCategoryInspectionAreaForm.kt 6KB, DamagedBtn.kt 2KB, GoodBtn.kt 2KB, NoteField.kt 2KB), `core/data/network/ApiErp.kt` (9 inspection-related endpoints).*

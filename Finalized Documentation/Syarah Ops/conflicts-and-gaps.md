# Syarah Ops Documentation — Conflicts & Gaps Report (Code-Verified)

> **Purpose**: Issues, inconsistencies, and gaps — **now verified against `syarahops` codebase via Syarah MCP**
> **Date**: March 27, 2026
> **Verification Status**: ✅ Verified against `syarahops` repo (19 presentation packages, 6 core modules, 9 ERP submodules)

---

## Conflicts — Status After Code Verification

### 1. ⚪ CANNOT FULLY VERIFY — Dual Backend Split

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Inspection data flows to both ERPNext and monolith | **Partially confirmed**: `InspectionImageUploadRepository` and `InspectionFlowViewModel` handle inspection data. `ErpSiteData.kt` parses ERP response data. Deep links support both `inspection` and `photographer` paths. The mobile app primarily calls the monolith API (`syarah` backend) which forwards to ERP — dual-backend concern is architectural, not visible at the app level. |

**Status**: Architecture concern — the mobile app sees a single API layer. Data authority is a backend design decision.

---

### 2. ✅ VERIFIED — Photography API Versions

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Inspection v4 vs. photography v2 | **Confirmed via code structure**: Separate `inspection/` and `photographer/` presentation packages exist. Deep link schemas: `syarahops://inspection` and `syarahops://photographer/posts` / `syarahops://photographer/tasks`. Legacy domains also supported: `android://inspection.app/` and `android://photographher.app/` (note the typo!). |

**Finding**: The API version split IS reflected in the app — two completely separate feature modules with distinct navigation patterns. The `photographher` (double 'h') legacy domain confirms this was migrated from an older app.

---

### 3. ✅ VERIFIED — Task Status vs. Post Status

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Task and Post have overlapping statuses | **Confirmed**: Photographer module has both `task/taskdetails/TaskDetailsScreen`, `task/taskrejection/TaskRejectionDetailsScreen` AND `rejectedpost/RejectPostDetailsScreen`, `addcar/AddCarScreen`. These are distinct flows — Tasks come from ERP pipeline, Posts are managed via monolith. |

**Finding**: The dual-status system is intentional: ERP tasks drive the workflow, monolith posts manage the listing. This is a feature, not a bug — but the relationship DOES need better documentation.

---

## Gaps — Status After Code Verification

### 1. ✅ PARTIALLY RESOLVED — Offline Sync

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Sync conflict resolution unclear | **Offline IS deeply implemented**: `AiCameraAnalysisViewModel.kt` has full CRUD for offline database (save/load/update/delete captured items). `InspectionFlowViewModel.kt` line 992: "ensures individual point details work offline". `BulkCheckInFlowViewModel.kt` has "fallback for offline scenario". `CapturedItemModule.kt` provides DI for offline support. Cleanup on successful submission: `InspectionErpFlowViewModel.kt` line 437. |

**Update**: Offline mode is implemented but follows an **optimistic sync strategy** — captures data locally, submits when online, cleans up after success. Conflict detection is NOT explicit in the mobile layer.

---

### 2. ⚠️ UPDATED — AI Features Status

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| AI features exist but default off | **AI Camera module exists** (`presentation/ai/camera/`) with `AiCameraAnalysisViewModel.kt`, `AiCameraView.android.kt`. BUT **"gemini" returns ZERO results** in the codebase. The AI camera captures images and saves to offline DB, but AI MODEL CALLS (Gemini, vision analysis) are NOT in the mobile app — they are likely server-side. |

**Critical Update**: The mobile app has the **capture/upload pipeline** for AI, but the actual AI inference (Gemini) runs server-side. The "AI features default to OFF" means the server-side processing is feature-flagged, not that AI code exists but is disabled in the mobile app.

---

### 3. ⚠️ CORRECTED — Ziwo VoIP

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Ziwo integration exists but defaults off | **"ziwo" returns ZERO results** in the codebase. **"voip" ALSO returns ZERO results**. Ziwo does NOT exist in the Syarah Ops mobile app. |

**Critical Correction**: The Ziwo VoIP integration documented in the original docs does NOT exist in the current KMP codebase. It may have been in the old Android/iOS native app or only exists as a backend/Ta7akum feature.

---

### 4. ⚪ NOT CODE-VERIFIABLE — Photographer Editing Permissions

Feature flag behavior — requires Remote Config value verification, not code structure analysis.

---

### 5. ⚪ NOT CODE-VERIFIABLE — Inventory Discrepancy Handling

Business process gap — post-flagging workflow is managed by operations, not coded in the app.

---

### 6. ⚪ NOT CODE-VERIFIABLE — Inspector Performance Targets

Business metrics — targets are set by management, not embedded in the app.

---

### 7. ✅ VERIFIED — Force Update

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| UX flow undocumented | **Confirmed**: `ForceUpdateDialog.kt` shows a **blocking modal dialog** with title (`trns_key_force_update_title`), message (`trns_key_force_update_message`), and single action button (`trns_key_force_update_action`). `RemoteConfigClient.kt` line 266-273: reads `force_update` Remote Config key, parses as integer minimum build number. If current build < minimum, dialog blocks app usage. |

**Finding**: Force update is a non-dismissible dialog that mandates app store update. Semantics: `force_update_dialog`, `force_update_dialog_update_button`.

---

## New Discoveries (Not Previously Documented)

### 1. 🔴 NEW — VIN Check Module (53.1KB total)

Massive undocumented feature at `presentation/vincheck/`:
- `VinCheckScreen.kt` — **27.7KB** (one of the largest screens in the app)
- `VinCheckViewModel.kt` — **19.5KB** business logic
- `VinScannerHandler.kt` — **5.9KB** scanner integration

**Business Impact**: Full VIN (Vehicle Identification Number) verification system — likely used for car identity validation during inspections or check-ins. Separate from the ERP VIN scanner at `erp/vinscanner/`.

---

### 2. 🔴 NEW — Customer Support WebView

`presentation/customersupport/`:
- `CustomerSupportWebViewScreen.kt` — 2.7KB
- `CustomerSupportWebViewModel.kt` — 2.4KB

**Business Impact**: In-app customer support portal via WebView — not documented in any module.

---

### 3. 🔴 NEW — ERP Productivity Module

`erp/productivity/` — undocumented module within the ERP feature area. Likely tracks inspector/photographer productivity metrics or task completion rates.

---

### 4. 🔴 NEW — QR Scanner

`erp/qrscanner/` — QR code scanning for car identification within the ERP workflow.

---

### 5. 🔴 NEW — Camera Preview

`erp/camerapreview/` — dedicated camera preview module for the ERP flow.

---

### 6. 🔴 NEW — Validators

`erp/validators/` — validation logic for ERP data entry.

---

### 7. 🟡 NEW — Auction Module Inspection Flow

`erp/auctionmodule/inspectionflow/aiassisted/`:
- `VideoRecordingContent.ios.kt` — iOS video recording
- `MediaPlayerViews.ios.kt` — video playback
- `VideoPicker.ios.kt` — video selection

**Business Impact**: Auction-specific inspection flow with AI-assisted video capture — this is distinct from the main inspection module and appears ONLY for auction cars.

---

### 8. 🟡 NEW — Bulk Check-In Flow

`erp/carstockmodule/bulkcheckinflow/BulkCheckInFlowViewModel.kt`:
- Batch car check-in operations
- Offline fallback support
- Part of the car stock management module

---

### 9. 🟡 NEW — Clarity Analytics Integration

`analytics/ClarityContextTagger.kt`:
- Tags sessions with `inspectionId` and `inspectionSessionId`
- Microsoft Clarity is the primary analytics platform
- Session-level context tagging for debugging and UX analysis

---

### 10. 🟡 NEW — Deep Link System

`presentation/deeplink/DeepLinkHandler.kt`:
- Regex-based URL parsing for multiple flow types
- Supports: inspection appointments, post details, task details, task rejections
- Legacy domain migration: `android://inspection.app/` and `android://photographher.app/` (typo preserved for backward compat)
- Current scheme: `syarahops://inspection`, `syarahops://photographer/posts`, `syarahops://photographer/tasks`

---

### 11. 🟡 NEW — Previous Report Viewer

`presentation/previousreport/` — view historical inspection/photography reports for a car.

---

### 12. 🟡 NEW — Inspection Report Generator

`presentation/inspectionreport/` — generates inspection reports (distinct from the inspection flow itself).

---

## Summary

| Category | Previously | Now |
|----------|:----------:|:---:|
| **Conflicts** | 3 open | 2 verified, 1 architecture-level ✅ |
| **Original Gaps** | 7 open | 3 verified/resolved, 1 corrected (Ziwo), 3 business-level |
| **New Discoveries** | 0 | 12 (VIN Check, Customer Support, Productivity, QR Scanner, Auction AI video, Bulk Check-In, Clarity Analytics, Deep Links, etc.) |
| **Total Issues** | 10 | 3 remaining (business process gaps) |

### Remaining Action Items

| Priority | Action | Status |
|----------|--------|--------|
| 🔴 High | Document VIN Check module (53.1KB — major feature) | New discovery |
| 🔴 High | Remove Ziwo VoIP from documentation (doesn't exist) | Correction needed |
| 🟡 Medium | Document customer support WebView | New feature |
| 🟡 Medium | Document productivity tracking module | New feature |
| 🟡 Medium | Document QR scanner and bulk check-in workflows | New features |
| 🟡 Medium | Clarify AI processing is server-side, not on-device | Correction needed |

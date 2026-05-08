# Doc 08 — VIN Check & Scanning Systems

> **Audience**: All Field Staff, Technical Support, Operations Managers  
> **Last verified against**: `syarahops` codebase — `vincheck/` (VinCheckScreen 28KB, VinCheckViewModel 20KB), `erp/qrscanner/`, `erp/vinscanner/`, `erp/validators/`, `erp/camerapreview/`, `core/data/network/ApiErp.kt` (QR endpoints)

---

## What This Document Covers

This document is a centralized reference for all scanning and car identification systems in Syarah Ops. The app has **three distinct scanning systems** — VIN Check, QR Scanner, and VIN Scanner — each serving different use cases across inspections, photography, and warehouse operations. If you need to understand how the app identifies cars or validates VIN numbers, this is your reference.

---

## 1. Scanning Systems Overview

| System | Package | Input | Method | Backend | Primary Users |
|--------|---------|:-----:|--------|---------|---------------|
| **VIN Check** | `vincheck/` | VIN Number | OCR camera + manual entry | Syarah REST API | Inspectors, Photographers |
| **QR Scanner** | `erp/qrscanner/` | QR Code | Camera | ERPNext API | Warehouse staff |
| **VIN Scanner** | `erp/vinscanner/` | VIN Plate | OCR camera | ERPNext API | Warehouse staff (fallback) |

### Why Three Systems?

The three systems exist because of the **dual-backend architecture** (Doc 01):
- **VIN Check** was built for the Inspector/Photographer workflow on the Syarah REST API. It validates VIN format, cross-references with existing records, and feeds into the Add Car or Inspection flows.
- **QR Scanner** and **VIN Scanner** were built for warehouse operations on the ERPNext API. They identify cars for check-in/out, inventory, and workshop operations.

---

## 2. VIN Check — The Standalone Module (28 KB Screen, 20 KB ViewModel)

The **VIN Check** module is the most sophisticated scanning system in the app. It serves as both a standalone tool and a data feeder for other flows.

### How to Access

VIN Check is accessible from:
- The **More** tab menu (available to all roles).
- **Deep links** — navigable via `vincheck` path.
- Links from inspection and photography flows.

### The VIN Check Screen (28 KB)

The screen provides two methods for VIN entry:

**Method 1: Manual Entry**
- Type the 17-character VIN into a text field.
- Real-time validation runs as you type (see Section 5 below).
- Auto-formatting ensures uppercase characters.

**Method 2: Camera Scan**
- The **VIN Scanner Handler** (`VinScannerHandler.kt` — 6 KB) activates the device camera.
- OCR (Optical Character Recognition) processes the camera feed in real-time.
- The scanner looks for 17-character alphanumeric sequences on the VIN plate or sticker.
- Once detected, the VIN is auto-populated into the text field.
- Platform-specific camera implementations exist for iOS and Android, but behavior is identical.

### What Happens After Entry

Once a VIN is entered (manually or scanned), the system performs several actions:

1. **Format validation**: Checks length, character restrictions, and format rules (see Section 5).
2. **Backend cross-reference**: Queries the Syarah REST API to check if this VIN already exists in the system.
3. **Results display**:
   - If the VIN matches an existing car → Shows the car's current status, post/listing details, and inspection history.
   - If the VIN has no match → Offers to create a new entry.
4. **Action routing**: Based on results, offers contextual next steps:

| VIN Result | Available Action |
|-----------|-----------------|
| Car exists, has active post | View post details |
| Car exists, no active post | Create new post (enters Add Car flow with VIN pre-filled) |
| Car has inspection history | View previous inspection report |
| Car doesn't exist | Start fresh with VIN pre-populated |

### VIN as a Data Feeder

When VIN Check is used as a stepping stone to another flow, it passes forward:
- The validated VIN number.
- The VIN photo (if scanned).
- Any car data retrieved from the cross-reference search.

This makes VIN Check the **preferred starting point** for photography and inspection — ensuring the VIN is verified before any work begins.

---

## 3. QR Scanner — The Fast-Path Identifier

The **QR Scanner** (`erp/qrscanner/`) provides the fastest way to identify a car in warehouse contexts.

### Components

| Component | Size | Purpose |
|-----------|:----:|---------|
| **QR Code Scanner Handler** | 2 KB | Platform-specific camera and QR code processing |
| **QR Scanner FAB** | 1 KB | Floating action button to launch scanner from any ERp screen |

### How It Works

1. **Launch**: Tap the QR Scanner FAB (appears on warehouse and workshop screens).
2. **Scan**: Point camera at the QR code label on the car.
3. **Decode**: Camera processes the QR code instantly.
4. **Lookup**: The decoded value is sent to ERPNext via `GET_CAR_ITEM_FROM_QR_CODE_V2` to resolve the car record.
5. **Result**: Car details are returned and contextual actions appear (check-in, check-out, inspect, etc.).

### QR Code Assignment (Write)

The QR Scanner also supports **writing** — assigning a QR code to a car:
- Via `MAP_CAR_ITEM_TO_QR_CODE_V2` endpoint.
- Used when a new QR label is attached to a car.
- Links the physical sticker to the digital record.

### Platform Implementation

QR scanning has platform-specific implementations:
- **iOS**: `QrCodeScannerHandler.ios.kt` — uses AVFoundation camera framework.
- **Desktop**: `QrCodeScannerHandler.desktop.kt` — for testing purposes.

The scanning logic differs by platform but the result (decoded QR string → car lookup) is identical.

---

## 4. VIN Scanner — The OCR Fallback

The **VIN Scanner** (`erp/vinscanner/`) uses camera OCR to read VIN plates in ERPNext-connected contexts. It's the warehouse's fallback when QR codes are damaged, missing, or not yet assigned.

### Components

| Component | Size | Purpose |
|-----------|:----:|---------|
| **ERP VIN Scanner Handler** | 1.4 KB | Platform-specific OCR implementation for VIN reading |

### How It Differs from VIN Check

| Aspect | VIN Check (`vincheck/`) | VIN Scanner (`erp/vinscanner/`) |
|--------|------------------------|-------------------------------|
| **Size** | 28 KB Screen + 20 KB ViewModel | 1.4 KB handler |
| **Backend** | Syarah REST API | ERPNext API |
| **Cross-reference** | Full car lookup with post/inspection history | Maps to ERPNext car record |
| **Full UI** | Yes — complete screen with results | No — just the camera handler |
| **Used by** | Inspectors, Photographers | Warehouse, Workshop staff |
| **Entry point** | Standalone screen | Embedded within warehouse flows |

The VIN Scanner is a lightweight component that provides VIN reading capability to warehouse flows without the full VIN Check UI.

---

## 5. VIN Validation Rules

Syarah Ops includes a dedicated **VIN Validator** (`erp/validators/VinValidationResult.kt`, `VinValidatorExt.kt`) that enforces international VIN standards. Every VIN entered through any scanning system passes through these checks.

### Validation Rules

| Rule | Requirement | Rationale |
|------|------------|-----------|
| **Length** | Exactly 17 characters | International VIN standard |
| **No special characters** | Only A-Z, 0-9 | VINs are strictly alphanumeric |
| **Excluded letters** | Cannot contain I, O, or Q | Prevent confusion with numbers 1, 0, and 0 |

### Validation Results

The validator returns one of **5 possible results**:

| Result | Meaning | User Experience |
|--------|---------|-----------------|
| `Valid` | VIN passes all checks | Green checkmark, proceed allowed |
| `Empty` | No input provided | Prompt to enter VIN |
| `ContainsInvalidLetters` | Contains I, O, or Q | Error message explaining restricted letters |
| `ContainsSpecialCharacters` | Contains non-alphanumeric characters | Error message explaining format |
| `InvalidLength(actualLength)` | Not exactly 17 characters | Shows current count (e.g., "12/17 characters") |

### Validation occurs:
- During manual entry — real-time as the user types.
- After camera scan — validating the OCR result before proceeding.
- During inspection submission — final check before data is sent.

---

## 6. Camera Preview Handler

The **Camera Preview Handler** (`erp/camerapreview/CameraPreviewHandler.kt` — 0.6 KB) is a lightweight utility that manages camera preview state for scanning interfaces. It handles:
- Camera initialization and teardown.
- Preview rendering.
- Focus and exposure management.
- Platform abstraction (iOS/Android differences handled internally).

Both the QR Scanner and VIN Scanner rely on this component for their camera feeds.

---

## 7. How Scanning Systems Connect Across Modules

```
                    ┌──────────────────────┐
                    │    VIN Check (28KB)   │
                    │  Standalone module    │
                    │  Syarah REST API      │
                    └──────┬───┬───────────┘
                           │   │
              ┌────────────┘   └────────────┐
              ▼                             ▼
    ┌─────────────────┐          ┌──────────────────┐
    │  Add Car Flow    │          │  Inspector Flow   │
    │  (Photography)   │          │  (Inspections)    │
    │  VIN + photo     │          │  VIN cross-ref    │
    │  pre-filled      │          │  with appointment │
    └─────────────────┘          └──────────────────┘



                    ┌──────────────────────┐
                    │  QR Scanner (2KB)     │
                    │  ERPNext API          │
                    │  Fast-path lookup     │
                    └──────┬───┬───────────┘
                           │   │
       ┌───────────────────┘   └──────────────────┐
       ▼                                          ▼
┌──────────────┐  ┌────────────┐  ┌──────────────────┐
│  Warehouse   │  │  Workshop  │  │  Inventory       │
│  Check-In/Out│  │  Repair    │  │  Taking           │
│  QR → action │  │  QR → job  │  │  QR → verify     │
└──────────────┘  └────────────┘  └──────────────────┘



                    ┌──────────────────────┐
                    │  VIN Scanner (1.4KB)  │
                    │  ERPNext API          │
                    │  OCR fallback         │
                    └──────┬───────────────┘
                           │
                           ▼
                    ┌──────────────────────┐
                    │  Warehouse flows     │
                    │  When QR unavailable │
                    │  → same lookup path  │
                    └──────────────────────┘
```

---

## 8. Key Business Rules

| Rule | Detail |
|------|--------|
| **VIN standard compliance** | All VINs are validated against international rules: 17 characters, alphanumeric only, no I/O/Q letters. |
| **Three-system architecture** | The three scanning systems reflect the dual-backend architecture. VIN Check uses Syarah REST; QR/VIN Scanner use ERPNext. |
| **QR preferred in warehouse** | QR scanning is the fastest identification method. VIN scanning is the designated fallback. |
| **QR read + write** | The QR system isn't read-only — cars can be assigned QR codes via `MAP_CAR_ITEM_TO_QR_CODE_V2`. |
| **VIN Check as entry point** | VIN Check is designed to be the starting point for photography and inspection. It validates and cross-references before any work begins. |
| **Cross-platform consistency** | Despite platform-specific camera implementations, scanning results are identical on iOS and Android. |
| **Real-time validation** | VIN validation runs character-by-character during manual entry, providing instant feedback. |
| **Data forwarding** | All scanners forward captured data to downstream flows (VIN number, VIN photo, car record), preventing re-entry. |
| **Camera Preview handler** | A shared camera utility (0.6 KB) is used by both QR and VIN scanners for consistent camera behavior. |

---

*Verified against: `syarahops` repository — `vincheck/` (VinCheckScreen.kt 28KB, VinCheckViewModel.kt 20KB, VinScannerHandler.kt 6KB), `erp/qrscanner/` (QrCodeScannerHandler.kt 2KB, QrScannerFab.kt 1KB), `erp/vinscanner/` (ErpVinScannerHandler.kt 1.4KB), `erp/validators/` (VinValidationResult.kt 2KB [VinValidator.validate() with 5 result types: Valid, Empty, ContainsInvalidLetters, ContainsSpecialCharacters, InvalidLength], VinValidatorExt.kt 1KB), `erp/camerapreview/` (CameraPreviewHandler.kt 0.6KB), platform-specific implementations: `iosMain/.../erp/qrscanner/QrCodeScannerHandler.ios.kt`, `iosMain/.../erp/vinscanner/ErpVinScannerHandler.ios.kt`, `desktopMain/.../erp/qrscanner/QrCodeScannerHandler.desktop.kt`, `core/data/network/ApiErp.kt` (GET_CAR_ITEM_FROM_QR_CODE_V2, MAP_CAR_ITEM_TO_QR_CODE_V2).*

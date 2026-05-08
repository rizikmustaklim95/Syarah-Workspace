# VIN Check & Scanning Tools

> **Audience**: All Users (Inspectors, Photographers, Warehouse Staff)
> **Last Updated**: May 2026

---

## Overview

Syarah Ops provides three tools for identifying cars by their VIN (Vehicle Identification Number) or QR code. Each tool serves a different purpose, and knowing when to use which one is important for efficient daily operations.

| Tool | Primary Use | Available In | Scans What |
|------|------------|-------------|-----------|
| **VIN Check** | Verify a car's identity and check if it already has a listing | Inspection App, Photography App | VIN (typed or camera) |
| **QR Scanner** | Fast-path car identification in warehouses | ERP App | QR sticker |
| **VIN Scanner** | Fallback car identification when QR is unavailable | ERP App | VIN plate (camera OCR) |

---

## VIN Check — The Standalone Verification Tool

**What is this?**
VIN Check is a standalone tool that lets you look up a car's information using its VIN. It's used by inspectors and photographers to verify car identity before starting work and to check whether a car already exists in the system.

**Where to find it:**
- In the **More** tab of the Inspection App or Photography App
- Or from the task detail screen (some tasks have a VIN Check button)

**How to use it:**

### Method 1: Manual Entry
1. Open VIN Check
2. Type the 17-character VIN
3. Tap **Search**
4. View the results

### Method 2: Camera Scan
1. Open VIN Check
2. Tap the **camera icon**
3. Point the camera at the car's VIN plate (usually on the dashboard, driver's side, visible through the windshield)
4. The app reads the VIN automatically using OCR
5. View the results

### What the Results Show

| Result Type | What It Means |
|------------|---------------|
| **Car Found (in Ta7akum)** | This car already has a listing on Syarah.com. Shows listing status, dealer, and basic details. Useful for detecting duplicates. |
| **Car Found (in VIN database)** | The VIN matches a known car in the database. Shows make, model, year, and specs. Confirms the car's identity. |
| **No Match** | The VIN is valid but doesn't match any existing records. This is expected for new cars entering the system for the first time. |
| **Invalid VIN** | The VIN doesn't pass validation (wrong length, invalid characters). See validation rules below. |

---

## VIN Validation Rules

Every VIN must pass these checks:

| Rule | Requirement |
|------|-------------|
| **Length** | Exactly 17 characters |
| **Characters** | Letters (A-Z) and numbers (0-9) only |
| **Excluded letters** | I (India), O (Oscar), and Q (Quebec) are **never** used in VINs — they look too similar to 1 and 0 |
| **Case** | VINs are case-insensitive (the app converts to uppercase automatically) |

If a VIN fails validation, the app displays an error explaining what's wrong. Common issues:
- VIN is too short or too long (miscounted characters)
- Contains a letter I, O, or Q (often misread by OCR — verify manually)
- Contains special characters (spaces, dashes — remove them)

---

## QR Scanner — Fast-Path Identification for Warehouses

**What is this?**
The QR Scanner is the primary car identification tool in warehouse operations. Every car in Syarah's inventory should have a QR sticker that links directly to its ERPNext record.

**Where to find it:**
- On the ERP App home screen (Quick Actions)
- In the **More** tab of the ERP App

**How to use it:**
1. Tap **Scan QR**
2. Point the camera at the car's QR sticker
3. The app instantly fetches the car's details from ERPNext
4. You can proceed to check-in, check-out, or view history

**Why QR is preferred over VIN:**
- **Speed** — QR scanning is instant (no OCR processing)
- **Accuracy** — No chance of misreading characters
- **Reliability** — Works in any lighting condition
- **Direct link** — QR goes straight to the ERPNext record

**Standard QR sticker placement:**
QR stickers are typically placed on the driver-side B-pillar (the pillar between the front and rear doors). If not there, check:
- Inside the driver's door
- On the windshield (lower corner)
- On the rear window

---

## VIN Scanner — OCR Fallback for ERPNext

**What is this?**
The VIN Scanner is a camera-based tool that reads the VIN from the physical car using OCR (optical character recognition). It's used as a **fallback** when the QR sticker is missing, damaged, or unreadable.

**Where to find it:**
- In the **More** tab of the ERP App

**How to use it:**
1. Tap **VIN Scanner**
2. Point the camera at the car's VIN plate
3. Hold steady — the OCR needs a clear, focused view
4. The app reads the VIN and fetches the car's details from ERPNext
5. Verify the scanned VIN is correct (OCR can misread characters)

**Tips for better scanning:**
- Clean the VIN plate if it's dusty or dirty
- Use good lighting (use your phone's flashlight in dark areas)
- Hold the camera steady and close to the VIN
- If OCR keeps failing, type the VIN manually as a last resort

**Common OCR errors to watch for:**
| Often Misread As | Actually Is |
|-----------------|------------|
| 1 (one) | I (not valid in VIN) or L |
| 0 (zero) | O (not valid in VIN) or D |
| 8 | B |
| 5 | S |

Always verify the scanned result before proceeding with any operation.

---

## When to Use Each Tool

| Scenario | Use This Tool |
|----------|-------------|
| **Before photographing a car** | VIN Check (confirm identity, check for duplicates) |
| **Before inspecting a car at a customer's location** | VIN Check |
| **Checking a car in/out of the warehouse** | QR Scanner (primary) or VIN Scanner (fallback) |
| **Taking inventory in the warehouse** | QR Scanner |
| **Finding a specific car in the warehouse** | QR Scanner |
| **QR sticker is missing or damaged** | VIN Scanner |
| **Looking up a VIN to see if we already have this car** | VIN Check |

---

## Business Rules

| Rule | Description |
|------|-------------|
| **QR-first policy** | In warehouse operations, always try QR scanning first. VIN scanning is slower and more error-prone. |
| **VIN uniqueness** | Each VIN should be unique across the platform. If VIN Check finds a match, investigate before creating a duplicate listing. |
| **Validation is strict** | VINs that don't pass the 17-character alphanumeric rule (excluding I, O, Q) are rejected. Fix the VIN before proceeding. |
| **OCR verification** | Always double-check VIN Scanner results. OCR can misread similar-looking characters, especially on worn or dirty VIN plates. |
| **QR assignment** | If a car doesn't have a QR sticker, assign one during check-in (see [Warehouse Operations](04-warehouse-operations.md)). |
| **Different backends** | VIN Check queries the **Syarah API** (Ta7akum). QR Scanner and VIN Scanner query **ERPNext**. This means a car could exist in one system but not the other during the transition period. |

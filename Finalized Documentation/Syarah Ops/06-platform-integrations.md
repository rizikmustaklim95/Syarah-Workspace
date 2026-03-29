# Syarah Ops — Platform Integrations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP — 19 presentation packages, 9 ERP submodules)

---

## Overview

Syarah Ops doesn't maintain its own database — all data comes from and flows back to two primary backends: **ERPNext** and the **Syarah Backend**. The app also integrates with Firebase for push notifications and feature flags, cloud storage for photos, and in-app customer support via WebView.

> [!WARNING]
> **Ziwo VoIP**: Previously documented as an integration, Ziwo does NOT exist in the current KMP codebase (zero results for "ziwo" and "voip"). It exists as a server-side [Call Forwarding Service](../Microservices/09-call-forwarding-service.md) used by Ta7akum only. AI photo analysis is processed server-side by the [Multimedia Extractor AI](../Microservices/10-multimedia-extractor-ai.md) — see the [Microservices documentation](../Microservices/01-services-overview.md).

---

## Integration Architecture

```mermaid
graph TB
    subgraph "📱 Syarah Ops App"
        INS["Inspection Module"]
        PHO["Photography Module"]
        WH["Warehouse Module"]
        WS["Workshop Module"]
    end

    subgraph "Backend Systems"
        ERP["ERPNext<br/>(Appointments, inventory,<br/>workshop, translations)"]
        MON["Syarah Backend<br/>(Posts, tasks,<br/>images, notifications)"]
    end

    subgraph "Cloud Services"
        FCM["Firebase Cloud<br/>Messaging"]
        RC["Firebase Remote<br/>Config"]
        FAD["Firebase App<br/>Distribution"]
        CLOUD["Cloud Storage<br/>(Photos/Media)"]
        CS["Customer Support<br/>(WebView)"]
        CLAR["Clarity<br/>(Analytics)"]
    end

    INS <--> ERP
    INS <--> MON
    PHO <--> MON
    WH <--> ERP
    WS <--> ERP

    FCM --> INS & PHO & WH
    RC --> INS & PHO
    INS & PHO --> CLOUD
    INS & PHO & WH --> CS
    INS --> CLAR
```

---

## Backend #1: ERPNext

ERPNext serves the **inspection, warehouse, and workshop** modules.

### What ERPNext Provides → App

| Data | Used By | Purpose |
|------|---------|---------|
| **Inspection appointments** | Inspectors | Daily schedule with customer details, time, GPS location |
| **Car details** | All roles | VIN, plate, make, model, specs for any car in the system |
| **UI translations** | Everyone | All Arabic/English text loaded dynamically from server |
| **Shipping orders** | Warehouse staff | Planned car movements (inbound, outbound, internal) |
| **Drivers list** | Warehouse staff | Available drivers for car pickup/delivery |
| **Required fields configuration** | Warehouse staff | Dynamic field requirements per entry type |
| **Inspector slots** | Inspectors | Available time slots for scheduling |

### What the App → Sends to ERPNext

| Data | From | Purpose |
|------|------|---------|
| **Inspection reports** | Inspectors | Complete structured evaluation with photos and ratings |
| **Arrival tracking** | Inspectors | GPS + timestamp when inspector arrives at seller location |
| **Check-in/check-out entries** | Warehouse staff | Car location ledger entries (arrivals and departures) |
| **Item location entries** | Warehouse staff | Car movement records with timestamps |
| **Repair job requests** | Workshop users | Fixing Permit requests with photo evidence |
| **Buying recommendations** | Inspectors | Purchase/don't-purchase recommendations |
| **Appointment actions** | Inspectors | Reject, reschedule, drive-to-customer, mark arrival |

---

## Backend #2: Syarah Backend

The Syarah Backend (monolith) serves the **photography and inspection** modules.

### What the Backend Provides → App

| Data | Used By | Purpose |
|------|---------|---------|
| **Photography tasks** | Photographers | Task assignments with required photo tags |
| **Post data** | Photographers | Existing car listing data for editing |
| **Car options** | Photographers | Make, model, year, trim dropdowns |
| **Image tags** | Photographers | Required photo angles per dealer configuration |
| **Task status updates** | Photographers | Approval/rejection notifications |
| **Inspection data** | Inspectors | Contextual data for inspections |

### What the App → Sends to Backend

| Data | From | Purpose |
|------|------|---------|
| **New car posts** | Photographers | Complete listings with specs and photos |
| **Updated posts** | Photographers | Modified car data and replacement photos |
| **Task submissions** | Photographers | Completed photography tasks for review |
| **Image uploads** | Photographers & Inspectors | Photos uploaded to cloud storage |

---

## Firebase Integration

### Push Notifications (Firebase Cloud Messaging)

| Notification Type | Recipient | Purpose |
|------------------|-----------|---------|
| **New appointment** | Inspectors | Newly assigned inspection appointment |
| **Task assignment** | Photographers | New photography task to complete |
| **Reschedule request** | Inspectors | Appointment time change |
| **Status update** | All roles | Task/appointment status changes |
| **Announcements** | All roles | Persistent notifications until dismissed |

### Feature Flags (Firebase Remote Config)

10 active flags controlling app behavior — see [Platform Overview](01-platform-overview.md#feature-flag-configuration) for the full list. Key flags:
- AI photo validation toggle
- Camera/gallery options
- Force update enforcement

### App Distribution

| Environment | Purpose |
|-------------|---------|
| **QA Build** | Testing and quality assurance |
| **Production Build** | Live app for field staff |

---

## Cloud Storage

| Aspect | Details |
|--------|---------|
| **What's uploaded** | Car photos, inspection evidence, damage documentation |
| **Upload method** | Batch upload with retry logic and progress tracking |
| **Compression** | Images auto-compressed to stay under max size limit (12 MB default) |
| **File types** | JPG/PNG photos, MP4 videos, M4A/WAV/OGG audio recordings |
| **Environment** | Separate storage buckets for QA and Production |

---

## Customer Support WebView

| Aspect | Details |
|--------|---------|
| **Purpose** | In-app support portal for field staff |
| **How it works** | `CustomerSupportWebViewScreen.kt` loads support portal via WebView |
| **Access** | Available from all modules — inspectors, photographers, and warehouse staff |
| **Architecture** | Dedicated ViewModel (`CustomerSupportWebViewModel.kt`) manages WebView state |

---

## Clarity Analytics

| Aspect | Details |
|--------|---------|
| **Purpose** | Session recording and UX analytics for field operations |
| **How it works** | `ClarityContextTagger.kt` tags sessions with `inspectionId` and `inspectionSessionId` |
| **Key tags** | `INSPECTION_ID_TAG`, `INSPECTION_SESSION_ID_TAG` |
| **Use case** | Enables debugging specific inspection sessions by correlating Clarity recordings with inspection IDs |

---

## Translation System

| Aspect | Details |
|--------|---------|
| **How it works** | All UI text loaded dynamically from ERPNext on app launch |
| **Languages** | Arabic and English |
| **Coverage** | All labels, buttons, error messages, success messages, validation prompts |
| **Fallback** | English hardcoded defaults used when translations are unavailable |
| **Layout** | Automatic RTL (right-to-left) adaptation for Arabic |

---

## Offline & Connectivity

| Feature | Description |
|---------|-------------|
| **Offline inspection** | Complete inspections without internet — syncs when back online |
| **Media upload queue** | Photos/videos queue and process asynchronously |
| **Retry logic** | Automatic and manual retry for failed uploads |
| **Upload tracking** | Status visible per media item even during navigation |

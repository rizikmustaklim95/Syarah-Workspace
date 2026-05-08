# Doc 01 — Platform Overview & Architecture

> **Audience**: All Users, New Team Members, Operations Managers, Product Managers  
> **Last verified against**: `syarahops` codebase — `AppEnvironment.kt`, `ErpAppEnvironment.kt`, `HomeScreenTab.kt`, `ApiErp.kt`, 20 feature packages

---

## What This Document Covers

This is the master reference for Syarah Ops — what it is, who uses it, how it connects to other Syarah systems, and how the platform is organized. If you're new to Syarah Ops, start here. If you're looking for how a specific module works, this document will point you to the right place.

---

## 1. What Is Syarah Ops?

Syarah Ops is an internal mobile application used by Syarah's operations teams to manage the physical lifecycle of cars — from the moment a car is received for inspection, through photography and listing creation, warehouse storage and logistics, and workshop repairs. It is the bridge between the physical world (a car sitting in a warehouse) and Syarah's digital systems (the listing on Syarah.com, the inventory record in ERPNext).

### Who Uses It

Syarah Ops is used exclusively by Syarah employees. It is not a customer-facing application. The primary users are:

- **Inspectors** — Conduct car inspections using standardized templates, assess damage, and submit recommendations.
- **Photographers** — Capture car photos and create car listings with full specifications and features.
- **Warehouse Staff** — Check cars in and out of warehouses, manage inventory, and process shipping orders.
- **Workshop Technicians** — Create repair jobs and track workshop operations.
- **Operations Managers** — Monitor team performance, review reports, and oversee daily operations.

### What Makes It Different

Unlike Syarah.com (the customer marketplace) or Mazad (the auction platform), Syarah Ops is a **multiplatform mobile application** built with Kotlin Multiplatform (KMP). This means a single codebase runs on both iOS and Android devices, giving field teams a consistent experience regardless of which phone they carry.

---

## 2. The Dual-Backend Architecture

Syarah Ops is unique among Syarah's applications because it communicates with **two completely separate backend systems** simultaneously. Understanding this distinction is critical to understanding how the app works.

### Backend 1: Syarah REST API

The first backend is the **Syarah REST API** — the same monolith (`syarah/rest`) that powers Syarah.com. Syarah Ops connects to it for:

| Operations via Syarah REST API |
|-------------------------------|
| User authentication and login |
| Appointment management (fetching schedules, details, status updates) |
| Car post creation and editing (the photographer's Add Car flow) |
| Photography task assignments and submissions |
| Standard inspection submissions (Inspector Flow) |
| Push notification delivery |

**Production URL**: `api.syarah.com`

### Backend 2: ERPNext (via Ta7akum)

The second backend is **ERPNext** — Syarah's enterprise resource planning system. Syarah Ops connects to ERPNext through a middleware layer called `syarahconnector`, which exposes a mobile-friendly API. Syarah Ops uses this for:

| Operations via ERPNext API |
|---------------------------|
| ERP Inspection Flow (category-based inspections managed in ERPNext) |
| All warehouse operations (check-in/out, inventory, shipping orders) |
| Workshop repair jobs (creating and finishing fixing permits) |
| Auction car listings and inspection data |
| QR code scanning and assignment |
| Driver and truck lists for logistics |
| AI-assisted audio inspection processing |
| Site configuration data (`ErpSiteData` — dropdown values, allowed operations) |

**Production URL**: `erp.ta7akum.com`

### Why Two Backends?

This dual-backend architecture exists because Syarah's operations evolved in two phases:

1. **Original phase**: Inspections and photography were built on top of the Syarah REST API, which already handled the marketplace.
2. **ERP expansion**: When warehouse, workshop, and advanced inspection capabilities were added, they were built on ERPNext (a specialized ERP system) because it handles inventory management, work orders, and complex operational workflows better than the marketplace API.

The result is that some features (like photography) talk to the REST API, while others (like warehouse check-in) talk to ERPNext, and some (like inspections) have **two parallel flows** — one on each backend.

---

## 3. The Ta7akum Connection

**Ta7akum** (`ta7akum.com`) is Syarah's internal operational web portal. It appears throughout Syarah Ops in several critical ways:

### Ta7akum as the Web Dashboard

When Syarah Ops generates links to reports, car listings, or operational records, those links point to Ta7akum. For example, when a photographer views a report of cars they've added, each car links to `ta7akum.com/online/view?id={postId}` — opening the car's full record in the web dashboard.

### Ta7akum as the Content Review System

After a photographer submits a car post from Syarah Ops, the post enters a content review queue on Ta7akum. Content reviewers use the Ta7akum web interface to:
- Review photo quality and completeness.
- Verify car information accuracy.
- Approve or reject posts.

When a post is rejected, the rejection details flow back to the photographer's Tasks tab in Syarah Ops.

### Ta7akum as the ERP Web Interface

ERPNext's web interface is accessed through `erp.ta7akum.com`. This is where operations managers and supervisors can:
- View and manage warehouse inventory records.
- Monitor workshop work orders.
- Review inspection results.
- Manage auction configurations.

Syarah Ops acts as the **mobile front-end** for many ERPNext operations that would otherwise require desktop access to `erp.ta7akum.com`.

---

## 4. User Roles & Home Screen Profiles

When a user logs into Syarah Ops, the app determines their role and configures the home screen accordingly. The bottom navigation bar shows different tabs based on role, controlled by the `HomeScreenTab` sealed class.

### Photographer Profile

Photographers who capture car photos and create listings see **5 tabs**:

| Tab | Purpose |
|-----|---------|
| **Insight** | Daily/weekly performance dashboard with completion stats |
| **Tasks** | Photography task queue — pending, in-progress, and completed assignments |
| **Posts** | All car posts organized by category (Syarah-owned, dealer, etc.) |
| **Reports** | Performance and productivity reports with links to Ta7akum |
| **More** | Upload queues, profile switch, network monitor, support, settings |

### Inspector Profile (with Appointments)

Inspectors who conduct car inspections from appointment schedules see **5 tabs**:

| Tab | Purpose |
|-----|---------|
| **Insight** | Daily inspection counts, pending appointments, completion rates |
| **Appointments** | Scheduled inspection appointments from the Syarah backend |
| **Inspection Tasks** | ERP-assigned inspection tasks from ERPNext |
| **Inspections** | History of all inspections — completed, deleted, pending |
| **More** | Upload queues (including the 49KB Inspection Upload Queue), profile switch, settings |

### Inspector Profile (without Appointments)

Some inspectors operate without the appointment system (e.g., warehouse-based inspectors doing intake inspections). They see **4 tabs**:

| Tab | Purpose |
|-----|---------|
| **Insight** | Performance dashboard |
| **Inspection Tasks** | ERP-assigned inspection tasks |
| **Inspections** | Inspection history |
| **More** | Upload queues, profile switch, settings |

### Common Profile

Users with general access (or roles not in the photographer/inspector categories) see the **minimal 2-tab layout**:

| Tab | Purpose |
|-----|---------|
| **Insight** | Dashboard |
| **More** | All operational modules accessible from here |

### Profile Switching

Users who hold multiple roles (e.g., an inspector who is also a photographer) can switch profiles without logging out using the **Switch Profile** feature in the More tab. Switching profiles triggers a full UI refresh — the bottom navigation bar reconfigures to show the appropriate tabs for the new role.

---

## 5. Feature Module Map

Syarah Ops is organized into **20 feature packages**, each handling a distinct operational area. Here's the complete map with references to detailed documentation:

### Core Operations

| Feature Module | Package | Description | Docs |
|---------------|---------|-------------|:----:|
| **Inspector Flow** | `inspectionflow/inspector/` | Appointment-based inspections with template-driven checklists | Doc 02 |
| **ERP Inspection Flow** | `inspectionflow/erp/` | ERPNext-managed inspections with AI-assisted audio analysis | Doc 03 |
| **Photography — Add Car** | `addcar/photographer/` | 4-step car listing wizard (Info → Specs → Features → Images) | Doc 04 |
| **Photography — Tasks** | `tasks/photographer/` | Photography task management with filtering and rejection handling | Doc 04 |
| **Car Stock (Warehouse)** | `carstock/` | 7 sub-packages: home, requested cars, single/bulk check-in, QR scanning, inventory, search | Doc 05 |
| **Workshop** | `workshop/` | Repair job creation, job tracking, fixing permit lifecycle | Doc 06 |
| **Auctions** | `auctions/` | Auction browsing, car details, auction-specific inspections | Doc 07 |

### Supporting Features

| Feature Module | Package | Description | Docs |
|---------------|---------|-------------|:----:|
| **VIN Check** | `vincheck/` | Standalone VIN scanning that feeds into Add Car, Inspections, and Warehouse | Doc 08 |
| **QR Scanner** | `erp/qrscanner/` | QR code reading and assignment for car identification | Doc 08 |
| **VIN Scanner** | `erp/vinscanner/` | OCR-based VIN plate reading | Doc 08 |

### Infrastructure

| Feature Module | Package | Description | Docs |
|---------------|---------|-------------|:----:|
| **Login & Auth** | `login/` | Authentication and profile switching | Doc 10 |
| **Deep Links** | `deeplink/` | URL-based routing to 8+ screen destinations | Doc 10 |
| **Notifications** | `notification/` | Push notification handling and notification center | Doc 10 |
| **Home Dashboard** | `home/dashboard/` | Insight tab, More tab, and sticky notifications | Doc 10 |
| **Posts Management** | `posts/` | Post listing, deleted/rejected post handling, VIN conflict resolution | Doc 04 |
| **Inspection Details** | `inspectiondetails/` | Detailed view of completed inspections | Doc 02 |
| **Inspection Reporting** | `inspectionreporting/` | Inspection summary reports | Doc 02 |
| **Camera** | `camera/` | Unified camera module for all photo capture | Doc 04, 08 |
| **Splash** | `splash/` | App initialization and environment selection | Doc 10 |
| **Customer Support** | `customersupport/` | In-app help and support web view | Doc 10 |

---

## 6. Environments

Syarah Ops maintains **two independent environment configurations** — one for each backend.

### Syarah REST API Environments (`AppEnvironment`)

| Environment | API URL | Web URL (Ta7akum) |
|------------|---------|-------------------|
| **Dev** | `restapi-dev.syarah.com` | `dev.ta7akum.com` |
| **QA** | `restapi-qa.syarah.com` | `qa.ta7akum.com` |
| **PreProd** | `preprod-restapi.syarah.com` | `preprod.ta7akum.com` |
| **Production** | `api.syarah.com` | `ta7akum.com` |

### ERPNext API Environments (`ErpAppEnvironment`)

| Environment | Base URL | Web URL |
|------------|----------|---------|
| **Dev** | `stg-erp.ta7akum.com` | `stg-erp.ta7akum.com` |
| **QA** | `qa-erp.ta7akum.com` | `qa-erp.ta7akum.com` |
| **PreProd** | `preprod-erp.ta7akum.com` | `preprod-erp.ta7akum.com` |
| **Production** | `erp.ta7akum.com` | `erp.ta7akum.com` |

Both environment systems also support a **Custom Environment** mode, where a developer can enter a custom URL for testing. The build type (debug, qa, preprod, release) automatically selects the correct environment for both backends simultaneously.

### Microsoft Clarity

Syarah Ops integrates Microsoft Clarity for session recording and heatmap analytics in production, under project ID `u2yzf6qrx2`. This helps the product team understand how field staff interact with the app.

---

## 7. Platform Architecture Map

```
Syarah Ops (KMP Mobile App — iOS + Android)
  │
  ├── Backend 1: Syarah REST API ──────────────────────
  │   URL: api.syarah.com
  │   Web: ta7akum.com
  │   ├── Authentication & sessions
  │   ├── Appointments & scheduling
  │   ├── Car posts (create, edit, submit)
  │   ├── Photography tasks
  │   ├── Inspector Flow submissions
  │   └── Push notifications (via FCM)
  │
  ├── Backend 2: ERPNext (syarahconnector) ────────────
  │   URL: erp.ta7akum.com
  │   34 API endpoints via syarahconnector middleware
  │   ├── ERP Inspection Flow
  │   │   ├── Car inspection data
  │   │   ├── Inspection status updates
  │   │   ├── AI audio analysis
  │   │   └── Inspection summaries
  │   ├── Warehouse Operations
  │   │   ├── Check-in/out entries
  │   │   ├── Shipping orders
  │   │   ├── Inventory taking
  │   │   ├── QR code read/write
  │   │   └── Car data updates
  │   ├── Workshop Operations
  │   │   ├── Fixing permit creation
  │   │   └── Job completion
  │   └── Auctions
  │       ├── Auction listings
  │       └── Purchase opportunities
  │
  ├── Firebase ────────────────────────────────────────
  │   ├── Firestore
  │   │   ├── SiteDataFirebaseDataSource (global config + template types)
  │   │   └── InspectionFlowFirebaseDataSource (inspection templates)
  │   ├── Cloud Messaging (FCM push notifications)
  │   └── Crashlytics + Analytics
  │
  ├── Analytics ───────────────────────────────────────
  │   └── Microsoft Clarity (session recording, project: u2yzf6qrx2)
  │
  ├── Server-Side Integrations (not in KMP app) ──────
  │   └── Call Forwarding Service (Ziwo VoIP, UAE only)
  │       ├── Inspector → Customer calls for inspection appointments
  │       ├── Number masking (customer sees Syarah DID, never inspector's phone)
  │       ├── Call recording for quality & compliance
  │       └── Fallback to call center if inspector doesn't answer
  │
  └── Device Features ────────────────────────────────
      ├── Camera (photos, AI camera)
      ├── QR Scanner (erp/qrscanner)
      ├── VIN Scanner / OCR (erp/vinscanner, vincheck)
      ├── Audio/Video recording (AI-assisted inspection)
      └── Local storage (drafts, upload queue)
```

---

## 8. Document Guide

| Doc | Title | Who Should Read It |
|:---:|-------|-------------------|
| **01** | Platform Overview & Architecture (this doc) | Everyone |
| **02** | Car Inspections — Inspector Flow | Inspectors, QA, Operations Managers |
| **03** | Car Inspections — ERP Flow | ERP Inspectors, Warehouse Quality, Operations Managers |
| **04** | Photography & Content Management | Photographers, Content Leads, Operations Managers |
| **05** | Warehouse & Car Stock Operations | Warehouse Staff, Logistics Leads, Operations Managers |
| **06** | Workshop & Repair Operations | Workshop Technicians, Workshop Supervisors |
| **07** | Auctions Module | Auction Inspectors, Auction Operations |
| **08** | VIN Check & Scanning Systems | All Field Staff, Technical Support |
| **09** | Ta7akum & ERPNext Integration | Technical Support, Operations Managers, Engineering |
| **10** | Platform Infrastructure & System Reference | All Users, Technical Support |

---

*Verified against: `syarahops` repository — `core/domain/models/AppEnvironment.kt` (Syarah REST environments + Ta7akum web URLs), `core/domain/models/ErpAppEnvironment.kt` (ERPNext environments at erp.ta7akum.com), `presentation/models/HomeScreenTab.kt` (4 tab configurations: photographerTabs, inspectionTabs, inspectionTabsWithNoAppointments, commonTabs), `presentation/models/HomeScreenTabResources.kt` (deep link names and icon mappings), `core/data/network/ApiErp.kt` (34 syarahconnector API endpoints), `core/data/mapper/ReportMapper.kt` (Ta7akum URL construction for reports), `presentation/feature/` (20 feature packages), `presentation/feature/splash/SplashScreen.kt`, `presentation/feature/customersupport/CustomerSupportWebViewScreen.kt`.*

# 05 — Platform Integrations

> How Syarah Ops connects to backend systems, cloud services, and external platforms to power field operations.

## Overview

Syarah Ops is a consumer of multiple backend services — it doesn't maintain its own database. All data comes from and flows back to two primary backends: **ERPNext** (via `syarahconnector`) and the **Syarah Monolith** (Yii2). Additionally, the app integrates with Firebase, cloud storage, Freshdesk, and VoIP services.

---

## Architecture

```mermaid
graph TB
    subgraph "📱 Syarah Ops App (KMP)"
        AUTH["Feature: Auth"]
        INS["Module: Inspection"]
        PHO["Module: Photography"]
        WH["Module: Warehouse"]
        WS["Module: Workshop"]
    end
    
    subgraph "ERPNext Backend"
        MOBILE_API["mobile_api.py<br/>(17.1KB proxy)"]
        MOBILE_HELPER["api_helper/mobile_api.py<br/>(543KB business logic)"]
        INS_APP["api_helper/inspection_app.py<br/>(30.5KB)"]
        MOAQIB["api_helper/moaqib_api.py<br/>(20.9KB)"]
    end
    
    subgraph "Syarah Monolith (Yii2 REST)"
        PHOTO_API["photographer/v2<br/>(18 controllers)"]
        INSP_API["inspection/v4<br/>(14 controllers)"]
        OPS_API["syarahops/v1<br/>(3 controllers)"]
    end
    
    subgraph "Cloud Services"
        FCM["Firebase Cloud Messaging"]
        RC["Firebase Remote Config"]
        FD["Freshdesk"]
        CLOUD["GCP Cloud Storage"]
        ZIWO["Ziwo VoIP"]
    end
    
    INS --> MOBILE_HELPER
    INS --> INSP_API
    PHO --> PHOTO_API
    WH --> MOBILE_HELPER
    WS --> MOBILE_HELPER
    AUTH --> OPS_API
    AUTH --> MOBILE_API
    
    MOBILE_API --> MOBILE_HELPER
    
    FCM --> AUTH
    RC --> AUTH
    FD --> AUTH
    PHO --> CLOUD
    INS --> CLOUD
    INS -.-> ZIWO
```

---

## Backend #1: ERPNext (syarahconnector)

### API Proxy Layer: `api/mobile.py` (17.1KB)
The Frappe API endpoint that proxies requests to the business logic layer. Each function:
1. Validates the HTTP method
2. Initializes the Frappe context
3. Proxies to the corresponding `api_helper/mobile_api.py` function
4. Returns the response

### Core Business Logic: `api_helper/mobile_api.py` (543KB)
The largest single file in the ERP codebase — contains all mobile app business logic:

| Function | Purpose |
|----------|---------|
| `get_requested_cars_checkin_checkout_list` | Cars list for check-in/check-out |
| `create_check_in_entry` | Record car arrival at location |
| `create_check_out_entry` | Record car departure from location |
| `create_item_location_entry` | Create location ledger entry |
| `get_item_information` | Full car details for a given Item ID |
| `get_item_location_entry` | View a specific location entry |
| `get_shipped_orders` | Shipped order list for warehouse |
| `get_drivers_list` | Available drivers for shipping |
| `search_item_records` | Search cars by VIN/plate/ID (with session) |
| `search_item_records_inventory` | Search cars for inventory taking |
| `get_action_type` | Dynamic action type resolution |
| `get_required_fields` | Dynamic required fields per entry type |
| `validate_appointment_actions` | Check what actions are available for an appointment |

### Inspection Backend: `api_helper/inspection_app.py` (30.5KB)
Dedicated inspection business logic separate from the general mobile API.

### Inspector Portal: `api_helper/moaqib_api.py` (20.9KB)
Moaqib (المعقب) inspector-specific API functions.

---

## Backend #2: Syarah Monolith (Yii2 REST)

### Photographer API: `rest/versions/photographer/v2/` (18 Controllers)

| Controller | Purpose |
|------------|---------|
| `AuthController` | Login/logout for photographers |
| `OnlineController` | Core post CRUD (24.6KB — largest) |
| `PhotographyTasksController` | Task listing, view, submit, comments |
| `PhotographyTaskController` | Single task view |
| `ImagesController` | Image upload and management |
| `ImageTagsController` | Image tag configuration per dealer/post |
| `InspectionsController` | Inspection data for photography context |
| `ListingController` | Post listings and filtering |
| `CarOptionsController` | Car makes, models, years dropdowns |
| `VinController` | VIN lookup and validation |
| `FcmController` | FCM token management |
| `NotificationsController` | Push notification history |
| `InsightsController` | Performance dashboards |
| `PhotographerReportsController` | Photography performance reports |
| `SupportController` | Freshdesk integration |
| `UserRelatedDataController` | User profile and settings |
| `MainController` | Base controller with shared logic |
| `SpecsTemplateController` | Car specs template (placeholder) |

### Inspection API: `rest/versions/inspection/v4/` (14 Controllers)

| Controller | Purpose |
|------------|---------|
| `AppointmentController` (12.3KB) | Appointment lifecycle — view, arrive, reject, reschedule, request location, drive to customer, link with post |
| `InspectionController` (21.3KB) | Inspection CRUD — create, save draft, submit, update, VIN update, ratings, daily/monthly reports, get latest |
| `CallController` | VoIP/phone call integration |
| `FcmController` | FCM token management |
| `NotificationsController` | Push notification history |
| `PostController` | Car post data for inspection context |
| `RecommendationController` | Buying recommendation submission |
| `TaskController` | Task management |
| `UpdateRequestController` | Inspection update requests |
| `ImagesController` | Image upload for inspections |
| `VinController` | VIN lookup and scanning |
| `SupportController` | Freshdesk support |
| `UserRelatedDataController` | User settings |
| `MainController` | Base controller |

### SyarahOps API: `rest/versions/syarahops/v1/` (3 Controllers)

| Controller | Purpose |
|------------|---------|
| `AuthController` | App authentication (Google Auth + username/password) |
| `MainController` | App initialization and configuration |
| `SupportController` | General support functions |

---

## Firebase Integration

### Firebase Cloud Messaging (FCM)
- **Purpose**: Push notifications for task assignments, appointment updates, status changes
- **Registration**: App registers FCM token on login via `FcmController`
- **Notification types**: New appointments, task assignments, reschedule requests, announcements
- **Sticky announcements**: Persistent notifications that stay visible until dismissed

### Firebase Remote Config
- **Purpose**: Feature flags to toggle app behavior without app updates
- **10 active flags** controlling photography, inspection, and general app features
- See [README — App Configuration](README.md#app-configuration-remote-config) for full flag list

### Firebase App Distribution
- **Purpose**: QA and production builds delivered to testers
- **QA App ID**: `1:234439161761:android:5409e6f5a0b23dfbafbde0`
- **Prod App ID**: `1:304237465121:android:425109661553fcc10c1d60`

---

## Cloud Storage

Photos and media are uploaded to cloud storage:
- **Upload mechanism**: Batch upload with retry logic and progress tracking
- **Compression**: Images compressed to stay under `max_image_upload_size_mb` (default 12MB)
- **File types**: JPG/PNG photos, MP4 videos, M4A/WAV/OGG audio recordings
- **Bucket**: Configurable per environment (QA vs Production)

---

## Freshdesk Integration

- **Purpose**: In-app customer support for field staff
- **Implementation**: Freshdesk widget embedded in the app via `SupportController`
- **Access**: Available from all modules for help requests and issue reporting

---

## Ziwo VoIP Integration

- **Purpose**: Allow inspectors to call customers through VoIP instead of phone dialer
- **Toggle**: Controlled by `inspection_app_ziwo_enabled` remote config flag
- **Default**: Disabled (direct phone dialer used)
- **When enabled**: Calls are routed through Ziwo for recording and tracking

---

## Authentication

### Login Methods
1. **Google Auth**: Primary login method — uses Google OAuth for employee authentication
2. **Username / Password**: Alternative login controlled by `photographer_enable_login_by_username` flag

### Session Management
- Session ID-based authentication with ERPNext (`sid` parameter in all API calls)
- Access key rotation every 12 hours (ERPNext cron job `update_access_key`)
- Automatic logout on session expiry with re-authentication flow

---

## Data Translation System

All user-facing text in the app is dynamically loaded from ERPNext:
- **Mechanism**: `ErpSiteData` model with `getTranslation(key)` method
- **Source**: ERPNext `Mobile App Site Data` doctype
- **Languages**: Arabic and English
- **Fallback**: English hardcoded defaults when translations are unavailable
- **Coverage**: All labels, buttons, error messages, success messages, validation prompts

---

## Connectivity & Offline Support

- **Offline inspection**: Inspectors can complete inspections without connectivity; data syncs when back online
- **Media upload queue**: Photos/videos queue for upload and process asynchronously
- **Failed upload retry**: Automatic and manual retry for failed media uploads
- **Status tracking**: Upload status visible per media item even during navigation

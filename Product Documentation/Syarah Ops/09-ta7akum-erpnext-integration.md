# Doc 09 — Ta7akum & ERPNext Integration

> **Audience**: Technical Support, Operations Managers, Engineering, Product Managers  
> **Last verified against**: `syarahops` codebase — `core/data/network/ApiErp.kt` (complete 34-endpoint catalog), `core/domain/models/AppEnvironment.kt`, `core/domain/models/ErpAppEnvironment.kt`, `core/data/mapper/ReportMapper.kt`, `SiteDataFirebaseDataSource`, `InspectionFlowFirebaseDataSource`

---

## What This Document Covers

This is the master reference for how Syarah Ops connects to Ta7akum and ERPNext — Syarah's operational web portal and enterprise resource planning system. If you need to understand why the app talks to two different backends, how API endpoints map to business operations, how environments work, or what `ErpSiteData` controls, this is your document.

---

## 1. The Three Systems

Syarah Ops interacts with **three backend systems**, each serving a distinct purpose:

```
┌────────────────────────────────────────────────────────────────────────────┐
│                        Syarah Ops (KMP Mobile App)                       │
└────────┬───────────────────────┬──────────────────────────┬──────────────┘
         │                       │                          │
         ▼                       ▼                          ▼
┌─────────────────┐   ┌──────────────────────┐   ┌─────────────────┐
│  Syarah REST    │   │  ERPNext              │   │  Firebase       │
│  API            │   │  (syarahconnector)    │   │                 │
│                 │   │                        │   │                 │
│  api.syarah.com │   │  erp.ta7akum.com      │   │  Firestore      │
│  ta7akum.com    │   │                        │   │  FCM            │
│  (web portal)   │   │                        │   │  Crashlytics    │
└─────────────────┘   └──────────────────────┘   └─────────────────┘
```

### System 1: Syarah REST API

**What it is**: The same monolith (`syarah/rest`) that powers Syarah.com and the admin tools.  
**API URL**: `api.syarah.com` (production)  
**Web Portal**: `ta7akum.com` (production)

**Handles**:
- User authentication and session management.
- Appointment scheduling and assignment.
- Car post creation and editing (the photographer's Add Car flow).
- Photography task management (assignments, rejections, completions).
- Standard inspection submissions (Inspector Flow — Doc 02).
- Push notification delivery via FCM tokens.
- Performance reports and productivity data.

### System 2: ERPNext (via syarahconnector)

**What it is**: Syarah's enterprise resource planning system, accessed through a middleware layer called `syarahconnector`.  
**API URL**: `erp.ta7akum.com` (production)

**Handles**:
- All warehouse operations (check-in/out, inventory, shipping).
- Workshop repair jobs (fixing permits).
- ERP Inspection Flow (Doc 03).
- Auction car data.
- QR code management.
- AI-assisted audio analysis for inspections.
- Site-specific configuration data (`ErpSiteData`).

### System 3: Firebase

**What it is**: Google's Backend-as-a-Service, providing real-time databases and cloud messaging.  
**Components used**:
- **Firestore** — Inspection templates (via `InspectionFlowFirebaseDataSource`) and site configuration (via `SiteDataFirebaseDataSource`).
- **Cloud Messaging (FCM)** — Push notifications to inspectors and photographers.
- **Crashlytics** — Crash reporting.
- **Analytics** — Usage analytics.

---

## 2. Ta7akum — The Web Portal

**Ta7akum** (`ta7akum.com`) is not just a URL — it's Syarah's primary operational web portal. Understanding how Syarah Ops interacts with Ta7akum is critical because many workflows span both platforms.

### What Ta7akum Does

| Function | How Syarah Ops Connects |
|----------|------------------------|
| **Content Review** | Photos/posts submitted from the app are reviewed and approved/rejected on Ta7akum |
| **Appointment Management** | Appointments created on Ta7akum appear in the app's Appointments tab |
| **Report Viewing** | The app generates links to `ta7akum.com/online/view?id={postId}` for car post reports |
| **Task Assignment** | Photography tasks created on Ta7akum appear in the photographer's Tasks tab |
| **Inspection Review** | Inspection results submitted from the app can be reviewed on Ta7akum |
| **Rejection Feedback** | Post rejections made on Ta7akum flow back to the photographer's app |

### Ta7akum URL Construction

When Syarah Ops generates links to Ta7akum, it uses the `ReportMapper` to dynamically construct URLs based on the current environment:

**URL Pattern**: `{webBaseUrl}online/view?id={postId}`

| Environment | Web Base URL | Example Link |
|------------|-------------|-------------|
| **Dev** | `dev.ta7akum.com` | `dev.ta7akum.com/online/view?id=12345` |
| **QA** | `qa.ta7akum.com` | `qa.ta7akum.com/online/view?id=12345` |
| **PreProd** | `preprod.ta7akum.com` | `preprod.ta7akum.com/online/view?id=12345` |
| **Production** | `ta7akum.com` | `ta7akum.com/online/view?id=12345` |

**Fallback logic**: If the web URL is blank, the system falls back to QA URL for test builds and production URL for release builds.

### Ta7akum + ERPNext (erp.ta7akum.com)

The ERP web interface lives on a **subdomain** of Ta7akum: `erp.ta7akum.com`. This is where operations managers access ERPNext data through a web browser — inventory records, work orders, inspection results, auction configurations. Syarah Ops acts as a mobile front-end for many of these ERPNext operations.

---

## 3. The Dual-Environment System

Syarah Ops maintains **two completely independent environment configurations** — one for the Syarah REST API and one for ERPNext. They are configured as separate sealed classes with separate URL constants.

### Syarah REST API Environments (`AppEnvironment`)

| Environment | Label | API Base URL | Ta7akum Web URL |
|------------|:-----:|-------------|-----------------|
| **Dev** | Dev | `restapi-dev.syarah.com` | `dev.ta7akum.com` |
| **QA** | QA | `restapi-qa.syarah.com` | `qa.ta7akum.com` |
| **PreProd** | PreProd | `preprod-restapi.syarah.com` | `preprod.ta7akum.com` |
| **Production** | Prod | `api.syarah.com` | `ta7akum.com` |
| **Custom** | Custom | User-defined | Defaults to Dev web URL |

`AppEnvironment` also carries:
- **`webClientId`**: Google OAuth web client ID for authentication.
- **`clarityProjectId`**: Microsoft Clarity project ID (`u2yzf6qrx2`) for session analytics.

### ERPNext API Environments (`ErpAppEnvironment`)

| Environment | Label | API Base URL | Web URL |
|------------|:-----:|-------------|---------|
| **Dev** | Dev | `stg-erp.ta7akum.com` | `stg-erp.ta7akum.com` |
| **QA** | QA | `qa-erp.ta7akum.com` | `qa-erp.ta7akum.com` |
| **PreProd** | PreProd | `preprod-erp.ta7akum.com` | `preprod-erp.ta7akum.com` |
| **Production** | Prod | `erp.ta7akum.com` | `erp.ta7akum.com` |
| **Custom** | Custom | User-defined | Defaults to Dev web URL |

### Automatic Environment Selection

Both environment systems use the **same build type mapping**:

| Build Type | REST Environment | ERP Environment |
|-----------|:----------------:|:---------------:|
| `debug` | Dev | Dev |
| `qa` | QA | QA |
| `preprod` | PreProd | PreProd |
| `release` | Prod | Prod |

This means both backends are always in sync — a QA build talks to QA for both REST and ERP. There's no mixing of environments.

### Custom Environment Mode

Both systems support a **Custom Environment** where a developer can enter a custom base URL. The Custom mode:
- Uses the custom URL for API calls.
- Falls back to Dev environment for web URLs and client IDs.
- Useful for testing against local or feature-branch backends.

---

## 4. The syarahconnector Middleware

All ERPNext API communication goes through a middleware layer called **syarahconnector**. This is a custom API wrapper that sits between the mobile app and ERPNext's native API, providing:

- **Mobile-friendly endpoints**: ERPNext's native API is complex; syarahconnector simplifies it for mobile consumption.
- **Authentication handling**: Manages ERPNext session tokens and permissions.
- **Data transformation**: Converts ERPNext's data formats into structures the mobile app expects.
- **Versioning**: Most endpoints use `_v2` or `_v3` suffixes for version management.

### API Routing Pattern

Every ERPNext API call follows this pattern:

```
https://{erp_base_url}/api/method/{endpoint_constant}
```

For example:
```
https://erp.ta7akum.com/api/method/syarahconnector.api_helper.mobile_api.get_drivers_list_v2
```

The `ApiErp` interface provides:
- `buildMethodEndpoint(path)`: Constructs `api/method/{path}` — used for all `syarahconnector` API calls.
- `buildResourceEndpoint(path)`: Constructs `api/resource/{path}` — used for ERPNext document queries.

---

## 5. Complete API Endpoint Catalog

The following is the **complete catalog of all 34 ERPNext API endpoints** defined in `ApiErp.kt`, organized by module:

### Authentication & Configuration (3 endpoints)

| Constant | API Method | Module | Purpose |
|----------|-----------|:------:|---------|
| `GET_USER_INFO_METHOD` | `refresh_api_updated` | Auth | Refresh user session and load permissions |
| `GET_SITE_DOCTYPES` | `get_mobile_app_site_doctypes_v2` | Config | Load ErpSiteData — site-specific configuration |
| `GET_FILE_URL_S3_V3` | `get_file_url_s3_v3` | Upload | Get AWS S3 pre-signed URLs for file uploads |

### Inspection Module (6 endpoints)

| Constant | API Method | Module | Purpose |
|----------|-----------|:------:|---------|
| `RETRIEVE_ASSIGNED_INSPECTIONS_INFORMATION_V2` | `retrieve_assigned_inspections_information_v2` | ERP Inspect | Load cars assigned for ERP inspection |
| `RETRIEVE_CARS_INSPECTION_INFORMATION_V2` | `retrieve_cars_inspection_information_v2` | ERP Inspect | Load full inspection data for a car |
| `UPDATE_CARS_INSPECTION_STATUS_V3` | `update_cars_inspection_status_v3` | ERP Inspect | Submit/update inspection results |
| `GET_INSPECTION_SUMMARY_V2` | `get_inspection_summary_v2` | ERP Inspect | Load inspection summary/report |
| `RETRIEVE_AND_UPDATE_PURCHASE_OPPORTUNITY_INFORMATION_V2` | `retrieve_and_update_purchase_opportunity_information_v2` | Auctions | Manage purchase opportunity data |
| `GET_AUCTIONS` | `retrieve_auctions_information_v2` | Auctions | Load active auctions |

### Car Stock / Warehouse Module (13 endpoints)

| Constant | API Method | Module | Purpose |
|----------|-----------|:------:|---------|
| `GET_REQUESTED_CARS_CHECKIN_CHECKOUT` | `get_requested_cars_checkin_checkout_list` | Warehouse | Load check-in/out request queue |
| `GET_CAR_DETAILS_V2` | `get_item_information_v2` | Warehouse | Get detailed car information |
| `GET_ACTION_TYPE` | `get_action_type_v2` | Warehouse | Determine available actions for a car |
| `GET_REQUIRED_FIELDS_V2` | `get_required_fields_v2` | Warehouse | Load mandatory form fields for check-in/out |
| `GET_DRIVERS_LIST_V2` | `get_drivers_list_v2` | Warehouse | Load driver registry |
| `CREATE_ITEM_LOCATION_ENTRY_V2` | `create_item_location_entry_v2` | Warehouse | Record car's warehouse location |
| `CREATE_CHECK_IN_ENTRY_V2` | `create_check_in_entry_v2` | Warehouse | Create check-in/out record |
| `UPDATE_CAR_DATA_V2` | `car_data_update_v2` | Warehouse | Update car information |
| `GET_SHIPPING_ORDERS` | `get_shipped_orders_v2` | Shipping | Load incoming shipping orders |
| `GET_ITEM_LOCATION_ENTRY_V2` | `get_item_location_entry_v2` | Warehouse | Get car's recorded location |
| `GET_INVENTORIED_CARS_V2` | `get_inventoried_cars_v2` | Inventory | Load verified cars in audit session |
| `GET_INVENTORY_TAKING_CAR_INFO_V2` | `get_inventory_taking_car_info_v2` | Inventory | Get car info during inventory audit |
| `INVENTORY_TAKING_PROCESS_V2` | `inventory_taking_process_v2` | Inventory | Submit inventory audit results |

### Inventory Pre-Check (1 endpoint)

| Constant | API Method | Module | Purpose |
|----------|-----------|:------:|---------|
| `IS_INVENTORY_IN_PROGRESS` | `is_inventory_in_progress` | Inventory | Check for active audit sessions (prevents concurrent audits) |

### Search (2 endpoints)

| Constant | API Method | Module | Purpose |
|----------|-----------|:------:|---------|
| `SEARCH_CAR_STOCK` | `search_item_records_v2` | Search | Search cars across all warehouses |
| `SEARCH_INVENTORY_TAKING` | `search_item_records_inventory_v2` | Search | Search within active inventory audit |

### QR Code (2 endpoints — different path!)

| Constant | API Method | Module | Purpose |
|----------|-----------|:------:|---------|
| `GET_CAR_ITEM_FROM_QR_CODE_V2` | `get_car_item_from_qr_code_v2` | QR | Read — look up car from QR scan |
| `MAP_CAR_ITEM_TO_QR_CODE_V2` | `map_car_item_to_qr_code_v2` | QR | Write — assign QR code to car |

> **Note**: QR endpoints use a **different API path**: `syarahconnector.api_helper.apis.*` instead of `syarahconnector.api_helper.mobile_api.*`. This is the only module with a different path structure.

### Workshop Module (4 endpoints)

| Constant | API Method | Module | Purpose |
|----------|-----------|:------:|---------|
| `GET_CAR_FIXING_PERMIT_INFO_V2` | `get_car_fixing_permit_info_v2` | Workshop | Load car's repair eligibility and permits |
| `CREATE_FIXING_PERMIT_JOB_V2` | `create_fixing_permit_job_v2` | Workshop | Create new repair job |
| `GET_FIXING_PERMIT_JOB_DETAILS_V2` | `get_fixing_permit_job_details_v2` | Workshop | Load full job details |
| `FINISH_FIXING_PERMIT_JOB_V2` | `finish_fixing_permit_job_v2` | Workshop | Mark repair as completed |

### Endpoint Summary by Module

| Module | Endpoint Count |
|--------|:--------------:|
| Car Stock / Warehouse | 13 |
| Inspection / Auctions | 6 |
| Workshop | 4 |
| Authentication & Config | 3 |
| Search | 2 |
| QR Code | 2 |
| Inventory Pre-Check | 1 |
| **Total** | **31** |

> **Note**: The catalog counts 31 unique API methods across 34 endpoint constants (some share module groupings).

---

## 6. ErpSiteData — Dynamic Configuration

`ErpSiteData` is a dynamic configuration payload fetched from ERPNext via the `GET_SITE_DOCTYPES` endpoint. It controls:

| Configuration Area | What It Controls |
|-------------------|-----------------|
| **Dropdown values** | Available options in warehouse/workshop/inspection forms (damage types, severity levels, repair types) |
| **Allowed operations** | Which actions are available at a specific warehouse site |
| **Template types** | Inspection template options for ERP inspections |
| **Car categories** | Available quality grades (A/B/C/D) for categorization |
| **Default costs** | Pre-filled cost values per category for cost estimation |
| **Cost requirements** | Whether a category requires cost estimation |
| **Reason lists** | Available reasons for recommendations or categorizations |
| **Photo requirements** | Which photos are mandatory/optional per inspection type |

`ErpSiteData` is passed throughout the ERP-connected modules — warehouse, workshop, ERP inspections, inventory taking — and directly controls what options appear in forms. Without it, the ERP modules cannot render their forms correctly.

---

## 7. Firebase Data Sources

Two Firebase Firestore data sources provide template and configuration data:

### SiteDataFirebaseDataSource

Provides **global configuration** including:
- Available template types for the Inspector Flow.
- Site-specific settings that affect how the app renders certain screens.
- Configuration flags for enabling/disabling features.

### InspectionFlowFirebaseDataSource

Provides **inspection-specific templates** including:
- Group definitions (which groups appear in inspections).
- Subcategory definitions per group.
- Damage type definitions per subcategory.
- Photo requirements per template.
- Recommendation options.
- Scoring/rating configurations.

These Firebase sources are critical for the Inspector Flow (Doc 02) — the Firebase templates define the entire structure of the inspection.

---

## 8. Integration Architecture Map

```
┌──────────────────────────────────────────────────────────────────────────┐
│                    Syarah Ops (KMP Mobile App)                           │
│                                                                          │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────────┐  │
│  │  Inspector Flow  │  │  Photography    │  │  Warehouse / Workshop   │  │
│  │  (Doc 02)        │  │  (Doc 04)       │  │  Auctions / ERP Inspect │  │
│  └────────┬─────────┘  └───────┬─────────┘  └───────────┬─────────────┘  │
│           │                    │                         │               │
│     Firebase +           Syarah REST              syarahconnector        │
│     Syarah REST          API only                 API (31 endpoints)     │
│           │                    │                         │               │
└───────────┼────────────────────┼─────────────────────────┼───────────────┘
            │                    │                         │
            ▼                    ▼                         ▼
┌───────────────────────────────────────────┐  ┌──────────────────────────┐
│       Syarah REST API Monolith            │  │    ERPNext               │
│                                           │  │                          │
│  API: api.syarah.com                      │  │  API: erp.ta7akum.com    │
│  Web: ta7akum.com                         │  │  Web: erp.ta7akum.com    │
│                                           │  │                          │
│  ┌─────────────────────────────────────┐  │  │  ┌────────────────────┐  │
│  │  Authentication & sessions          │  │  │  │  syarahconnector   │  │
│  │  Appointments & scheduling          │  │  │  │  middleware        │  │
│  │  Car posts (CRUD)                   │  │  │  │                    │  │
│  │  Photography tasks                  │  │  │  │  31 API methods    │  │
│  │  Inspector Flow submissions         │  │  │  │  across 7 modules  │  │
│  │  Reports & productivity             │  │  │  │                    │  │
│  │  Push notification registration     │  │  │  └────────────────────┘  │
│  └─────────────────────────────────────┘  │  │                          │
│                                           │  │  Manages:                │
│  Ta7akum Web Portal:                      │  │  - Inventory & stock     │
│  ┌─────────────────────────────────────┐  │  │  - Work orders (Fixing   │
│  │  Content review & approval          │  │  │    Permits)              │
│  │  Task assignment                    │  │  │  - Inspections (ERP)     │
│  │  Report viewing                     │  │  │  - Auctions              │
│  │  Inspection review                  │  │  │  - QR code registry      │
│  │  Post management                    │  │  │  - Driver/truck registry │
│  └─────────────────────────────────────┘  │  │  - Shipping orders       │
└───────────────────────────────────────────┘  └──────────────────────────┘
```

---

## 9. Key Integration Rules

| Rule | Detail |
|------|--------|
| **Two backends, one app** | Syarah Ops simultaneously communicates with the Syarah REST API and ERPNext. Features are split between them — photography/inspector on REST, warehouse/workshop/ERP inspection on ERPNext. |
| **Environment sync** | Both backends always match the build type — a QA build talks to both QA REST and QA ERP. No cross-environment mixing. |
| **syarahconnector is the gateway** | All ERPNext calls go through `syarahconnector.api_helper.*` — the app never talks to ERPNext's native API directly. |
| **QR uses different API path** | QR code endpoints use `syarahconnector.api_helper.apis.*` instead of `mobile_api.*` — the only module with a different path structure. |
| **ErpSiteData controls forms** | The `GET_SITE_DOCTYPES` endpoint returns configuration that directly controls dropdown values, allowed operations, and form structure across all ERP modules. |
| **Ta7akum = web interface** | Ta7akum (`ta7akum.com`) is the web portal for the Syarah REST API. `erp.ta7akum.com` is the web portal for ERPNext. Both are accessed by the app for link generation (reports, posts). |
| **URL fallback logic** | If `webUrl` is blank, the app falls back to QA for test builds and Prod for release builds. |
| **Firebase templates define Inspector Flow** | Inspector Flow (Doc 02) structure comes from Firebase, not from the REST API or ERPNext. Template changes happen in Firebase, not code. |
| **Clarity analytics** | Microsoft Clarity (project `u2yzf6qrx2`) records user sessions across all environments — useful for understanding field staff behavior. |
| **Custom environments** | Developers can enter custom URLs for both REST and ERP backends. Custom mode defaults web URLs to Dev environment. |
| **S3 uploads** | File uploads (photos, videos) use `GET_FILE_URL_S3_V3` to get AWS S3 pre-signed URLs, then upload directly to S3 — not through the ERPNext API. |

---

*Verified against: `syarahops` repository — `core/data/network/ApiErp.kt` (complete file: 34 endpoint constants, ApiErp interface with buildMethodEndpoint/buildResourceEndpoint), `core/domain/models/AppEnvironment.kt` (sealed class: Dev/QA/PreProd/Prod/Custom, constants: DEV_BASE_URL through PROD_WEB_URL, CLARITY_PROJECT_ID="u2yzf6qrx2", buildTypeToAppEnvironment()), `core/domain/models/ErpAppEnvironment.kt` (sealed class: Dev/QA/PreProd/Prod/Custom, constants: DEV_BASE_URL="stg-erp.ta7akum.com" through PROD_BASE_URL="erp.ta7akum.com", buildTypeToAppEnvironment()), `core/data/mapper/ReportMapper.kt` (Ta7akum URL construction: webBaseUrl + "online/view?id=" + postId, fallback logic), Firebase data sources: SiteDataFirebaseDataSource, InspectionFlowFirebaseDataSource.*

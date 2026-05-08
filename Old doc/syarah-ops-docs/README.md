# Syarah Ops — Mobile Operations App

> Internal mobile application used by Syarah's field operations team — **inspectors**, **photographers**, and **warehouse staff** — to manage car inspections, photography, inventory tracking, and workshop operations on the ground.

## App Overview

| Attribute | Details |
|-----------|---------|
| **App Name** | Syarah Ops |
| **Platforms** | Android & iOS |
| **Current Version** | v2.3.0 (Build 70+) |
| **Primary Users** | Inspectors, Photographers, Warehouse Workers |
| **Backend** | ERPNext (`syarahconnector`) + Syarah Monolith (Yii2 REST APIs) |
| **Distribution** | Firebase App Distribution (QA + Production) |
| **Languages** | Arabic & English (dynamic translations from ERPNext) |

## Business Purpose

Syarah Ops is the **frontline operations tool** that bridges the gap between the physical car operations and the digital ERP system. It enables field teams to:

- **Inspect cars** at seller locations with GPS tracking, photo/video capture, and damage documentation
- **Photograph cars** for online listing per specific tag/angle requirements
- **Track car movements** (check-in/check-out) at warehouses and showrooms
- **Create workshop repair jobs** with photo evidence for refurbishment
- **Manage shipping orders** and track car locations across facilities

Without Syarah Ops, all this data would need to be manually entered into ERPNext — the app ensures real-time, location-verified data capture at the source.

---

## User Roles & Personas

### 1. Inspector
**Who**: Field inspectors who visit car sellers at their locations to evaluate vehicles for purchase.

**What they do in the app**:
- View their daily appointment schedule (assigned from ERPNext)
- Navigate to the seller's location using GPS coordinates
- Mark arrival with location verification
- Conduct structured car inspections with configurable checklist items
- Capture photos of each inspection point (exterior, interior, mechanical)
- Document damage points with precise location mapping on car body diagrams
- Record audio/video notes about findings
- Submit inspection reports back to ERPNext
- Rate the inspection quality
- View daily and monthly performance reports

**Key workflow**: Receive appointment → Drive to customer → Mark arrival → Conduct inspection → Submit report

### 2. Photographer
**Who**: Content team members responsible for creating professional-quality car listings for syarah.com.

**What they do in the app**:
- Receive photography tasks from the content pipeline (ERPNext)
- View assigned tasks with required photo angles and tags
- Create new car posts (Add Post) with dealer, make, model, year, specs
- Capture photos per specific tag requirements (front, rear, interior, etc.)
- Edit existing posts (update specs, replace images)
- Submit completed photography sets for review
- Handle rejected tasks (re-photograph specific angles)
- Track task status: Pending → In Progress → Submitted → Approved/Rejected
- View performance insights and reports

**Key workflow**: Receive task → Open car listing → Capture tagged photos → Submit for review

### 3. Warehouse / Operations Staff
**Who**: Personnel managing car inventory at physical locations (showrooms, warehouses, preparation centers).

**What they do in the app**:
- **Check-in** cars arriving at their location
- **Check-out** cars departing from their location  
- Search for cars by VIN, plate number, or item ID
- View current car location and status
- Track shipping orders (inbound/internal transfers)
- Conduct inventory taking / stock counts
- Create item location entries for car movements

**Key workflow**: Car arrives → Scan/search → Check-in → Update location status in ERPNext

---

## Documentation Index

| Section | File | Description |
|---------|------|-------------|
| **Inspections** | [01-inspections.md](01-inspections.md) | Full inspection lifecycle — appointments, arrival, conducting inspections, damage documentation, AI-assisted features, reports |
| **Photography** | [02-photography.md](02-photography.md) | Photography task management — task assignment, photo capture, tag-based requirements, post creation/editing, submission and review |
| **Warehouse & Inventory** | [03-warehouse-inventory.md](03-warehouse-inventory.md) | Check-in/check-out operations, car search, shipping orders, inventory taking |
| **Workshop** | [04-workshop.md](04-workshop.md) | Repair job creation, waiver requests, workshop photo evidence |
| **Platform Integrations** | [05-integrations.md](05-integrations.md) | How Syarah Ops connects to ERPNext, Syarah Monolith, Firebase, Freshdesk, and other services |

---

## How Syarah Ops Fits in the Ecosystem

```mermaid
graph LR
    subgraph "Field Operations"
        OPS["📱 Syarah Ops App"]
    end
    
    subgraph "Backend Systems"
        ERP["ERPNext<br/>(syarahconnector)"]
        MON["Syarah Monolith<br/>(Yii2 REST APIs)"]
    end
    
    subgraph "Connected Platforms"
        TA7["Ta7akum Admin"]
        SY["Syarah.com"]
        MZ["Mazad"]
    end
    
    OPS -->|"Inspection reports<br/>Item location entries<br/>Repair jobs"| ERP
    OPS -->|"Car posts & photos<br/>Photography tasks<br/>Inspection data"| MON
    
    ERP -->|"Appointments<br/>Car data<br/>Translations"| OPS
    MON -->|"Post status<br/>Task assignments<br/>Notifications"| OPS
    
    ERP <-->|"Order & listing sync"| TA7
    ERP <-->|"Car data sync"| SY
    ERP <-->|"Auction results"| MZ
```

### Data Flow Summary

| From | To | Data |
|------|----|------|
| ERPNext → Syarah Ops | Inspection appointments, car details, translations, task assignments, location data |
| Syarah Ops → ERPNext | Inspection reports, item location entries (check-in/out), repair job submissions |
| Monolith → Syarah Ops | Photography tasks, post data, car options, notifications |
| Syarah Ops → Monolith | New posts, updated photos, task submissions, image uploads |

---

## App Configuration (Remote Config)

The app behavior is controlled by **Firebase Remote Config** feature flags, allowing the operations team to toggle features without app updates:

| Flag | Module | Purpose | Default |
|------|--------|---------|---------|
| `pick_image_allowed` | Photography | Show/hide Gallery Upload button | `true` |
| `photo_app_show_internal_camera_button` | Photography | Toggle Internal Camera button | `false` |
| `photographer_enable_ai_validation` | Photography | AI-powered image-tag mismatch detection | `false` |
| `is_active_post_edit_btn_enabled` | Photography | Allow editing active car posts | `false` |
| `inspection_app_ziwo_enabled` | Inspection | Use Ziwo VoIP for calls (vs direct dialer) | `false` |
| `hide_damage_comment_box` | Inspection | Hide damage comment field | `false` |
| `hide_gallery_option_in_damages` | Inspection | Force camera-only for damage photos | `false` |
| `max_image_upload_size_mb` | All | Maximum image upload size | `12 MB` |
| `force_update` | All | Minimum build number required | `0` |
| `photographer_enable_login_by_username` | All | Enable username/password login | `false` |

---

## Key Capabilities

### Multi-Language Support
All UI text is dynamically loaded from ERPNext via `ErpSiteData` translations, supporting Arabic and English with automatic RTL layout adaptation.

### Offline Capability
The app supports offline inspection submission — inspectors can complete inspections in areas with poor connectivity, and data syncs when connectivity is restored.

### Geo-Tracking
All key actions (submitting a post, arriving at an appointment, creating entries) are tagged with GPS coordinates and timestamps for audit and verification.

### Push Notifications
FCM-based push notifications for new task assignments, appointment reminders, and status updates.

### In-App Support
Freshdesk widget integration provides direct access to customer support from within the app.

# Syarah Ops — Platform Overview

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## What Is Syarah Ops?

Syarah Ops is the **frontline mobile operations app** used by Syarah's field teams. While ERPNext runs the back-office and Ta7akum manages admin workflows, Syarah Ops is the tool inspectors, photographers, and warehouse staff use **on the ground** — at seller locations, in warehouses, and in preparation centers.

It bridges the physical world and the digital ERP system. Cars need to be physically inspected, photographed, tracked across warehouses, and prepared for sale. Syarah Ops captures all this activity in real-time with GPS verification, photo evidence, and offline support.

| Attribute | Details |
|-----------|---------| 
| **Platforms** | Android & iOS |
| **Current Version** | v2.3.0+ |
| **Languages** | Arabic & English (dynamic, server-managed translations) |
| **Distribution** | Firebase App Distribution (separate QA and Production builds) |

---

## Who Uses Syarah Ops?

### Three User Roles

```mermaid
graph TB
    subgraph "Syarah Ops App"
        R1["👤 Inspector"]
        R2["📸 Photographer"]
        R3["🏭 Warehouse Staff"]
    end

    R1 --> A1["Visit sellers at their location"]
    R1 --> A2["Conduct car inspections with checklists"]
    R1 --> A3["Document damage with body diagrams"]
    R1 --> A4["Submit buying recommendations"]

    R2 --> B1["Receive photography assignments"]
    R2 --> B2["Capture tagged car photos"]
    R2 --> B3["Create/edit car listings"]
    R2 --> B4["Submit for content review"]

    R3 --> C1["Check-in arriving cars"]
    R3 --> C2["Check-out departing cars"]
    R3 --> C3["Track car locations"]
    R3 --> C4["Conduct inventory counts"]
```

| Role | Who They Are | Primary Activities |
|------|-------------|-------------------|
| **Inspector** | Field inspectors visiting car sellers | Receive appointments, drive to sellers, conduct structured inspections, document damage, submit buying recommendations |
| **Photographer** | Content team members | Receive photography tasks, capture tag-specific photos (exterior, interior, mechanical), create/edit car listings, submit for review |
| **Warehouse Staff** | Personnel at physical locations | Check-in arriving cars, check-out departing cars, search inventory, track car locations, conduct stock counts |

---

## Where Syarah Ops Fits in the Ecosystem

```mermaid
graph LR
    subgraph "Field Operations"
        OPS["📱 Syarah Ops App"]
    end

    subgraph "Backend Systems"
        ERP["ERPNext<br/>(Appointments, inventory,<br/>workshop, translations)"]
        MON["Syarah Backend<br/>(Photography tasks,<br/>posts, images)"]
    end

    subgraph "Connected Platforms"
        TA7["Ta7akum Admin"]
        SY["Syarah.com"]
    end

    subgraph "Cloud Services"
        FB["Firebase<br/>(Push notifications,<br/>feature flags)"]
        CS["Cloud Storage<br/>(Photo uploads)"]
        FD["Freshdesk<br/>(In-app support)"]
    end

    OPS -->|"Inspection reports<br/>Location entries<br/>Repair jobs"| ERP
    OPS -->|"Car posts & photos<br/>Task submissions"| MON

    ERP -->|"Appointments<br/>Car data<br/>Translations"| OPS
    MON -->|"Photography tasks<br/>Status updates"| OPS

    FB -->|"Notifications<br/>Feature flags"| OPS
    OPS -->|"Photo uploads"| CS
    OPS -->|"Support tickets"| FD

    ERP <-->|"Sync"| TA7
    MON <-->|"Car listings"| SY
```

### Data Flow Summary

| From → To | What Flows |
|-----------|-----------|
| **ERPNext → Syarah Ops** | Inspection appointments, car details, translations, shipping orders, driver lists |
| **Syarah Ops → ERPNext** | Inspection reports, check-in/check-out entries, repair job requests |
| **Backend → Syarah Ops** | Photography tasks, post data, car options, status updates |
| **Syarah Ops → Backend** | New/updated car posts, uploaded photos, task submissions |

---

## Key Capabilities

| Capability | Description |
|-----------|-------------|
| **Offline Support** | Inspectors can complete inspections without internet — data syncs when connectivity returns |
| **GPS Verification** | All key actions (arrival, submission, check-in) tagged with GPS coordinates and timestamps |
| **AI-Assisted Features** | Google Gemini integration for auto-damage detection, photo tag validation, voice transcription |
| **Multi-Language** | All UI text loaded dynamically from ERPNext — Arabic and English with auto RTL layout |
| **Push Notifications** | Firebase-based alerts for new task assignments, appointment changes, and status updates |
| **In-App Support** | Freshdesk widget for field staff to request help directly from the app |
| **Feature Flags** | Firebase Remote Config toggles — change app behavior without requiring a new release |

---

## Feature Flag Configuration

Operations teams can toggle app behavior remotely without requiring app updates:

| Flag | What It Controls | Default |
|------|-----------------|---------|
| **Pick image allowed** | Show/hide gallery upload button for photographers | On |
| **Internal camera** | Toggle custom in-app camera vs. device camera | Off |
| **AI photo validation** | AI-powered image-tag mismatch detection | Off |
| **Active post editing** | Allow editing already-published car listings | Off |
| **Ziwo VoIP calls** | Use VoIP system for inspector-to-customer calls | Off |
| **Hide damage comments** | Remove text comment field from damage documentation | Off |
| **Camera-only damages** | Force camera (no gallery) for damage photos | Off |
| **Max upload size** | Maximum image file size (MB) | 12 MB |
| **Force update** | Minimum required build number (forces app update) | 0 |
| **Username login** | Enable username/password login (alternative to Google) | Off |

---

## Authentication

| Method | Description |
|--------|-------------|
| **Google OAuth** | Primary login — employee Google accounts |
| **Username / Password** | Alternative login (controlled by feature flag) |
| **Session management** | Session-based auth with 12-hour access key rotation |
| **Auto-logout** | Expired sessions trigger re-authentication prompt |

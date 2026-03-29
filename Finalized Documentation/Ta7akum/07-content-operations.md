# Ta7akum — Content Operations

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Content operations in Ta7akum encompass everything related to preparing a car for publication on Syarah.com — photography coordination, image quality assurance, inspection data management, VIN verification, and the publication workflow. The content team is essentially the quality gate between a car being "in the system" and being "live for customers."

---

## Content Operations Workflow

```mermaid
graph TD
    A["Car enters pipeline<br/>(from ERPNext or<br/>manual creation)"] --> B["Photography Task<br/>assigned to photographer"]
    B --> C["Photographer captures<br/>photos via Syarah Ops app"]
    C --> D["Photos submitted<br/>for review"]
    D --> E["Content team reviews:<br/>• Photo quality<br/>• Background removal<br/>• Spec accuracy"]
    E --> F{"Quality passes?"}
    F -->|Yes| G["Car listing approved<br/>→ Published on Syarah.com"]
    F -->|No| H["Rejected with reason<br/>→ Task re-assigned"]
    H --> B
```

---

## Photography Management

### Photography Task Assignment

The content team creates photography tasks for field photographers:

| Stage | What Happens | Who's Involved |
|-------|-------------|----------------|
| **Task Creation** | Content coordinator creates a photography task for a specific car | Content team |
| **Assignment** | Task assigned to a photographer (with location and car details) | Content coordinator |
| **Execution** | Photographer visits the car location and captures photos using Syarah Ops app | Photographer (field) |
| **Submission** | Photos submitted back through the system | Photographer |
| **Review** | Content team reviews photo quality, completeness, and accuracy | Content reviewer |
| **Approval/Rejection** | Photos approved for publication or sent back for re-shoot | Content reviewer |

### Photography Appointments

Appointments coordinate when and where photo shoots happen:

| Field | Purpose |
|-------|---------|
| **Car** | Which car needs photographing |
| **Location** | Where the car is (GPS coordinates, branch, showroom) |
| **Photographer** | Who's assigned |
| **Time slot** | When the shoot is scheduled |
| **Source** | Where the appointment originated (configurable via Appointment Sources) |

### Photography Performance Reports

Three report types track photographer productivity:

| Report | What It Measures |
|--------|-----------------|
| **Waiting List (ERP)** | Cars waiting for photography (from ERPNext pipeline) |
| **Photographer Report** | Individual photographer output metrics |
| **Photographer Performance Summary** | Aggregated team productivity dashboard |

---

## Image Management

### Image Processing Pipeline

```mermaid
graph LR
    A["Raw photos from<br/>photographer"] --> B["Upload to platform<br/>(Amazon S3 storage)"]
    B --> C["Categorize images<br/>(exterior, interior, engine)"]
    C --> D["AI Background Removal<br/>(optional)"]
    D --> E["Image editing & cropping"]
    E --> F["Set display order<br/>(drag-and-drop)"]
    F --> G["Approved images shown<br/>on Syarah.com"]
```

### Image Categories

Each car photo is categorized for proper display on the website:
- **Exterior** — outside views (front, rear, sides, angles)
- **Interior** — cabin, dashboard, seats
- **Engine** — engine bay
- **VIN Photo** — Vehicle Identification Number plate
- **Plate Image** — License plate

### AI Background Removal

An AI-powered feature creates professional-looking images:
- **Exterior**: Removes parking lot/street backgrounds → clean professional backdrop
- **Interior**: Removes distracting elements from cabin photos
- Produces consistent, showroom-quality imagery across all listings

### Image Tags

Photos can be tagged with descriptive labels for organization and searchability.

---

## VIN Lookup & Verification

The VIN (Vehicle Identification Number) lookup tool provides:

| Feature | Business Purpose |
|---------|-----------------|
| **VIN decoder** | Extracts car details (make, model, year, specs) from the VIN number |
| **Verification** | Confirms the car's specs match what's stated in the listing |
| **History check** | Cross-references the VIN against external databases |

This is a critical quality assurance tool — it catches discrepancies between a car's stated specs and its actual VIN-decoded specs before the listing goes live.

---

## Notification Management

The content team manages customer and internal notifications through:

### Notification Types

| Type | Use Case | Example |
|------|----------|---------|
| **Trigger notifications** | Auto-sent when events occur | "Your car listing is now live!" |
| **Reminder notifications** | Scheduled at configured intervals | "Your inspection is due in 3 days" |
| **Push notifications** | Manual or scheduled broadcasts | "New arrivals this week!" |

### Notification Templates

Pre-configured message templates with:
- Customizable content (Arabic and English)
- Target application assignment (customer app, inspector app, etc.)
- Active/inactive status toggle
- Support for personalization variables

---

## Car Content Management

### Documents Management

Manage document types associated with car listings:
- Contract documents
- Inspection certificates
- Ownership papers
- Government registration documents

### Deletion & Rejection Reasons

Standardized reasons for why content is rejected or deleted:
- Configurable reason codes (admin can add new reasons)
- Required when deleting or rejecting a listing
- Tracked for pattern analysis (e.g., which dealers have high rejection rates)

### Rejection Configuration Period

Configures the cooldown period after a car listing is rejected:
- Defines how long before a rejected car can be resubmitted
- Prevents rapid re-submission of problematic listings
- Gives the source time to fix the underlying issues

---

## Sourcing by Dealer

Tracks which cars are sourced from which dealers:
- View sourcing volume by dealer
- Monitor dealer inventory contributions
- Identify high-performing and low-performing dealer partners

---

## Content Dashboard

A real-time operational dashboard for content managers:

| Metric | What It Shows |
|--------|-------------|
| **Pending reviews** | Car listings waiting for content approval |
| **Photo queue** | Photography submissions awaiting review |
| **Rejection rate** | Percentage of submissions rejected (daily/weekly) |
| **Team output** | Per-agent review count and speed |
| **Backlog aging** | How long items have been waiting |
| **Published today** | Listings successfully published |

---

## Translation Management

### Web Translate Manager

Manages text translations for the Syarah.com website:
- All customer-facing text can be translated/updated
- Changes logged in the **Translate Manager Log** for audit

### Mobile Translate Manager

Separate translation management for the mobile app:
- Covers all text strings in the iOS and Android apps
- Allows content team to update app text without requiring a developer release

---

## Cross-Platform Connections

| Connection | Data Flow |
|-----------|-----------|
| **Syarah Ops → Ta7akum** | Photos and inspection data captured in the field flow through ERPNext to Ta7akum for review |
| **Ta7akum → Syarah.com** | Approved content (photos, descriptions, specifications) published to the website |
| **Ta7akum ↔ ERPNext** | Photography tasks and car data synchronized; inspection configuration flows to ERPNext |
| **ERPNext → Syarah Ops** | Inspection categories, damage definitions, and grading rules configured in Ta7akum flow through ERPNext to the Syarah Ops mobile app |

# Syarah Ops — Photography & Content Management

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Every car listed on Syarah.com needs professional-quality photos taken per specific angle requirements. The photography module in Syarah Ops provides a structured workflow: photographers receive assignments, capture required photos by tag, fill in car specifications, and submit for quality review before publication.

---

## Photography Task Lifecycle

```mermaid
graph TD
    A["Task created<br/>(from ERP pipeline)"] --> B["Assigned to<br/>photographer"]
    B --> C["Photographer starts<br/>photography session"]
    C --> D["Capture photos<br/>by tag/angle"]
    D --> E["Fill car specs<br/>& features"]
    E --> F["Submit for review"]
    F --> G{"Content review<br/>(in Ta7akum)"}
    G -->|"Approved"| H["Car published on<br/>Syarah.com"]
    G -->|"Rejected"| I["Re-work specific<br/>items"]
    I --> D
```

### Task Status Flow

| Status | Description | What the Photographer Can Do |
|--------|-------------|------------------------------|
| **Pending** | New task assigned, not started | Start photography, save as draft |
| **ERP** | Pending ERP processing | Same as Pending |
| **Under Review** | Submitted, awaiting approval | View only — can update images if not yet completed |
| **Approved** | Content approved for publication | No further editing |
| **Active** | Post is live on Syarah.com | Editing controlled by feature flag |
| **Captured** | Photos captured but not submitted | View only |
| **Rejected** | Reviewer rejected — re-work needed | Edit and resubmit |
| **Deleted** | Post was deactivated | Option to reactivate |

---

## Creating a Car Post

Photographers create new car listings that include car information, specifications, and photos.

### When a New Post Is Created (Add Mode)
- Car has no existing listing
- Car was previously sold and is being re-listed
- Car has a listing in Draft status

### When an Existing Post Is Edited (Edit Mode)
- Car has an existing listing that isn't a Draft
- Applicable for: Waiting Photography, Deleted, Rejected, Under Review

### Required Fields

**Mandatory for any save (including Draft)**:
- Dealer
- Make
- Model
- Year
- Extension / Trim
- Featured Image (at least one photo)

**Required for submission only**:
- Price
- Interior Color
- Exterior Color
- All required specification fields
- Agency (required for new Saudi-origin cars only)
- Warranty (appears only after selecting Agency, for new cars only)

---

## Photo Capture System

### Image Tags

Each car listing requires specific photo angles defined by **image tags**. Tags are configured per dealer and can include:

| Category | Required Angles |
|----------|----------------|
| **Exterior** | Front, Rear, Left Side, Right Side, Front-Left Quarter, Front-Right Quarter, Rear-Left Quarter, Rear-Right Quarter |
| **Interior** | Dashboard, Steering Wheel, Front Seats, Rear Seats, Infotainment System, Instrument Cluster |
| **Mechanical** | Engine Bay, Trunk, Tires (×4), Undercarriage |
| **Documents** | Registration Card, Istimara, etc. |

The photographer sees a progress indicator: which tags are complete and which are still pending.

### Camera Options

| Option | Availability | Description |
|--------|-------------|-------------|
| **Device Camera** | Always available | Standard camera for direct capture |
| **Internal Camera** | Feature flag controlled | Custom in-app camera with additional controls |
| **Gallery Upload** | Feature flag controlled | Import existing photos from device gallery |

### AI Photo Validation

When enabled via feature flag:
- AI analyzes each captured photo
- Detects if the photo matches the expected tag (e.g., a "Rear" tag should not contain a front-view photo)
- Alerts the photographer of mismatches
- Helps maintain consistent photo quality across all listings

### Photo Upload Process

1. Photos queued for batch upload
2. Each image compressed to stay under max size limit (default 12 MB)
3. Upload runs with retry logic for network failures
4. Upload progress tracked per image
5. Failed uploads flagged for manual retry
6. Upload status visible even when navigating away

---

## Save / Submit / Update

### Save as Draft
- Preserves all entered data without requiring optional fields
- Records GPS location and timestamp
- Photographer can resume later

### Submit
- Validates all required fields are completed
- Records GPS location and timestamp for on-site verification
- All photos must be uploaded successfully

### Geo-Tracking
Every save and submit action includes:
- GPS coordinates (latitude/longitude)
- Timestamp of the action
- Used for audit trails and verifying photography was done on-site

---

## Post Management Actions

| Action | Description |
|--------|-------------|
| **View Post** | See full listing details, specs, and photo gallery |
| **Edit Post** | Update car info, specifications, or replace photos |
| **Delete Post** | Deactivate a listing (can be reactivated later) |
| **Activate Post** | Reactivate a previously deleted listing |
| **View Rejected** | See rejection reasons and required re-work items |
| **Start Photography** | Begin a photography session for a task |

---

## Photographer Performance & Reports

### Performance Dashboards
- Number of posts created/submitted per period
- Approval vs. rejection rates
- Average photos per post
- Response time metrics

### Insights Dashboard
- Trending metrics and KPIs
- Comparison against team averages

---

## Integration with Car Pipeline

Photography is the **third stage** of the car preparation pipeline in ERPNext:

```mermaid
graph LR
    A["Receival"] --> B["Polish"]
    B --> C["📸 Photography<br/>(Syarah Ops)"]
    C --> D["Content Review<br/>(Ta7akum)"]
    D --> E["Published on<br/>Syarah.com"]
```

When a photographer completes and submits their work:
1. Photos and car specs flow from Syarah Ops → Backend → Ta7akum
2. Content team reviews the listing in Ta7akum
3. Once approved, the car goes live on Syarah.com

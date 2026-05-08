# 02 — Photography & Content Management

> The photography module enables content team members to create and manage professional car listings by capturing structured photo sets, managing car specifications, and handling the submission-review cycle for online publication.

## Overview

Every car listed on syarah.com needs professional-quality photos taken according to specific tag requirements (front view, rear view, interior, engine, etc.). The photography module in Syarah Ops provides a structured workflow for photographers to receive assignments, capture required photos, and submit them for quality review before publication.

---

## Photography Task Lifecycle

```mermaid
flowchart LR
    A["Task Created<br/>(ERPNext Pipeline)"] --> B["Assigned to<br/>Photographer"]
    B --> C["Start Photography"]
    C --> D["Capture Photos<br/>by Tag/Angle"]
    D --> E["Fill Car Specs<br/>& Features"]
    E --> F["Submit"]
    F --> G{Review}
    G -->|Approved| H["Published on<br/>Syarah.com"]
    G -->|Rejected| I["Re-work<br/>Specific Items"]
    I --> D
```

### Task Status Flow

| Status | Description | App Behavior |
|--------|-------------|--------------|
| **Pending** | New task assigned, not yet started | Opens in edit mode — can save as draft or start photography |
| **ERP** | Pending ERP processing | Same behavior as Pending |
| **Under Review** | Submitted and awaiting approval | View-only — user can only update images if not completed |
| **Approved** | Content approved for publication | Cannot be opened |
| **Active** | Post is live on syarah.com | Cannot be opened (edit controlled by `is_active_post_edit_btn_enabled` flag) |
| **Captured** | Photos captured but not submitted | Cannot be opened |
| **Rejected** | Reviewer rejected — re-work needed | Opens in edit mode — can save as draft or resubmit |
| **Deleted** | Post was deactivated | Shows "Activate" button with reactivation bottom sheet |

---

## Creating a Car Post

The photographer creates a new car listing (post) that includes car information, specifications, and photos. The creation flow has distinct **Add** and **Edit** modes.

### Add Post Mode
A new post is created when:
- The car has no existing post ID
- The car has a **SOLD** status (re-listing)
- The car has a post ID but is categorized under **Draft**

### Edit Post Mode
An existing post is edited when:
- The car has a post ID and is **not** in Draft
- Applicable statuses: Waiting Photography, Waiting Photography ERP, Deleted Cars, Rejected, Under Review

### Required Fields

**Mandatory before saving (even as Draft)**:
- Dealer
- Make
- Model
- Year
- Extension
- Featured Image

**Required for submission only** (can skip when saving as Draft):
- Price
- Interior Color
- Exterior Color
- All required specification fields
- Agency (required when car Origin = Saudi, new cars only)
- Warranty (appears only after selecting Agency, new cars only)

---

## Photography Tasks (Task-Based Workflow)

For cars already in the ERP pipeline, photographers receive dedicated **Photography Tasks** rather than creating posts from scratch.

### Task Management
- **Tab Counts**: Dashboard showing counts per task status section
- **Task Listing**: Paginated list of assigned tasks with filters
- **Task View**: Detailed view of individual task with requirements
- **Submit Task**: Mark photography as complete and submit for review
- **Submit Comment**: Add contextual notes to a task submission
- **Rejected Per Task**: View rejection reasons and re-work requirements

### Starting Photography
When a photographer starts a task:
1. GPS location and timestamp are recorded
2. Task status changes to "In Progress"
3. The required photo tags/angles are displayed
4. The photographer systematically captures each required shot

---

## Photo Capture System

### Image Tags
Each car listing requires specific photo angles defined by **image tags**. Tags are configured per dealer and can include:

- **Exterior**: Front, Rear, Left Side, Right Side, Front-Left Quarter, Front-Right Quarter, Rear-Left Quarter, Rear-Right Quarter
- **Interior**: Dashboard, Steering Wheel, Front Seats, Rear Seats, Infotainment System, Instrument Cluster
- **Mechanical**: Engine Bay, Trunk, Tires (×4), Undercarriage
- **Documents**: Registration Card, Istimara, etc.

The photographer sees which tags are complete and which are pending.

### Camera Options
- **Device Camera**: Standard camera for direct photo capture
- **Internal Camera**: Custom in-app camera library (toggled via `photo_app_show_internal_camera_button`)
- **Gallery Upload**: Import from device gallery (toggleable via `pick_image_allowed`)

### AI Validation
When `photographer_enable_ai_validation` is enabled:
- The AI analyzes each captured photo
- Detects if the photo matches the expected tag (e.g., a "Rear" tag should not contain a front-view photo)
- Alerts the photographer if a mismatch is detected
- Helps maintain photo quality standards

### Image Upload Algorithm
1. Photos are queued for upload in batch
2. Each image is compressed to be under the max size limit (`max_image_upload_size_mb`)
3. Upload runs with retry logic for network failures
4. Upload progress is tracked per image
5. Failed uploads are flagged for manual retry

---

## Save / Submit / Update Logic

### Save as Draft
- Triggered by the "Save as Draft" button
- Sends a **geo-tracking object** (timestamp + GPS location)
- All entered data is preserved without validation of optional fields
- The photographer can resume later

### Submit
Triggered when the "Submit" button is clicked:
- If the post has **no ID** → `submit` is called (with geo-tracking)
- If the post **has an ID**:
  - If it's a **Draft** or **SOLD** post → `submit` is called (with geo-tracking)
  - Otherwise → `update` is called (without geo-tracking)

### Geo-Tracking
Submit and save-as-draft calls include a geo-tracking payload with:
- GPS coordinates (latitude/longitude)
- Timestamp of the action
- Used for audit trails and verifying that photography was done on-site

---

## Insights & Reports

Photographers have access to performance dashboards:

### Photographer Reports
- Number of posts created/submitted per period
- Approval vs rejection rates
- Average photos per post
- Response time metrics

### Insights Dashboard
- Trending metrics and KPIs
- Comparison against team averages

---

## Post Management Actions

| Action | Description |
|--------|-------------|
| **View Post** | See full post details, specs, and photos |
| **Edit Post** | Modify car info, specs, or replace photos |
| **Delete Post** | Deactivate a listing (can be reactivated) |
| **Activate Post** | Reactivate a deleted/deactivated listing |
| **View Rejected** | See rejection reasons and required re-work |
| **Start Photography** | Begin a photography session for a task |
| **Generate Key** | Get a unique random key for a new post |

---

## Online Controller Features

The OnlineController (24.6KB — the largest photographer controller) handles the core post lifecycle:

- **List Posts**: Paginated listing with status filters
- **Create Post**: Full post creation with all car data fields
- **Update Post**: Modify existing post data and images
- **View Post**: Read-only view with incomplete image tracking
- **View Rejected**: See rejection details
- **Image Tags by Dealer**: Get required photo tags per dealer configuration
- **Image Tags by Post**: Get tags specific to a post
- **Start Photography**: Begin photography session with tracking

---

## Integration Points

| System | Integration | Direction |
|--------|-------------|-----------|
| **Syarah Monolith** | Post CRUD, photography tasks, image storage | Bi-directional |
| **ERPNext** | Photography task pipeline, car specs, dealer data | ERPNext → App |
| **Cloud Storage** | Photo upload destination (GCP/S3) | App → Cloud |
| **FCM** | Task assignment notifications | Server → App |
| **Freshdesk** | In-app support for photographers | App → Freshdesk |

> **Cross-reference**: See [ERPNext Docs — Cars Publishing](../erpnext-docs/02-inventory/cars-publishing.md) for how photography fits into the car pipeline (Receival → Polish → Photography → Posting).

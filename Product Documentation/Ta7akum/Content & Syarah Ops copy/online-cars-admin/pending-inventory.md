# Pending Inventory

> **What it is**: The **content moderation hub** — a three-tab interface that manages new car listings awaiting review, returned vehicles requiring re-processing, and pending data updates to approved posts.

> **Who uses it**: Content Moderation team (Ahmad Rabie's team)
> **Platform**: Ta7akum → Online Cars Admin → Pending Inventory
> **Permission**: `"Content Approval"` RBAC role required for all moderation actions

---

## Navigation Structure

The Pending Inventory page has **three tab sections**, each with its own badge showing the count of items requiring attention:

| Tab | Route | Description | Badge Count |
|-----|-------|-------------|-------------|
| **Online Cars** | `/review/index` | New listings pending content approval | Posts with `review_status = Pending` |
| **Returned Cars** | `/return-car-request/index` | Returned vehicles from cancelled/rejected orders | Requests with `review_status = "not reviewed"` |
| **Post Updates** | `/pending-posts-updates` | Pending data changes (cost, mileage, dealer) | Updates with `status = "pending"` |

> ⚠️ **Post Updates** tab is only visible to users with `"Content Approval"` permission.

---

# Section 1: Online Cars

> The **primary content moderation queue** — every new car listing must be reviewed and approved here before it goes live on Syarah.com.

## What Enters This Queue

A post enters the Online Cars queue when its **review status** changes to **"Pending" (Photography Done)**.

| Source | How It Arrives |
|--------|---------------|
| **Photographer completion** | Photographer submits all required photos from the Syarah Ops app → post moves to "Photography Done" → appears in Pending Inventory |
| **Inspection completion** | Inspector completes the structured inspection from the Inspection App → post is marked ready for review |
| **Specs Template (Syarah Catalogue)** | Posts created manually from Ta7akum using the Specs Template flow — used only for new cars |
| **Agent-created listings** | Listings created by internal agents that require QC before activation |
| **Re-submissions** | Previously rejected posts that the photographer has corrected and re-submitted |

> ⚠️ **Dealer Portal** is **no longer used** as a source for pending inventory. All references to dealer portal submissions are legacy.

---

## Review Statuses

Every post in the system has a **review status** that determines where it sits in the workflow:

| Status | Code | Meaning |
|--------|------|---------|
| **Inactive** | 0 | Not yet submitted for review |
| **Pending (Photography Done)** | 1 | Waiting in Pending Inventory queue — ready for content review |
| **Rejected** | 2 | Reviewer rejected the post — returned to photographer with reason |
| **Approved** | 3 | Passed review — post is live on Syarah.com |
| **Deleted** | 4 | Permanently removed from review queue |
| **Excluded** | 5 | Excluded until updated — post has issues that must be fixed before re-review |
| **Not Inspected** | 6 | Post lacks a completed inspection — cannot be fully reviewed |

---

## List View Filters

| Filter | Type | Description |
|--------|------|-------------|
| **Post ID** | Text | Search by post identifier |
| **Review Status** | Dropdown | Pending / Approved / Rejected / Deleted / Excluded / Not Inspected |
| **Insertion Date** | Date Range | From–To date range for when the post was created |
| **Reviewed By** | Select2 (agent) | Filter by the admin who reviewed the post |
| **Condition** | Dropdown | All Cars / New / Used |
| **Post Type** | Dropdown | Dealer / Individual / Owned |
| **Plate Number** | Plate Input | Full Saudi plate format (4 digits + 3 Arabic letters) |
| **تحت التفاوض** (Under Negotiation) | Dropdown | Yes / No / All — visible only when `disable_review_logic` config is active |
| **Chassis Number** | Text | Search by VIN |
| **اكتمال تحميل الصور** (Image Upload Completeness) | Dropdown | Filter by image completion status — visible only to users with `"Activate Incomplete Post"` permission |
| **Dealer** | Select2 | Search by dealer name |
| **Photographed By** | Select2 (agent) | Filter by the photographer who shot the car |
| **Inspection ID** | Text | Search by inspection ID |

### List Columns

| Column | Description |
|--------|-------------|
| Post ID | Unique listing identifier |
| Date | When the post was first inserted |
| Inserted By | Admin who created the record |
| Title | Car title (clickable → opens review detail) with badges for: **مرتجعة** (Returned), **Mojaz Request**, **غير مكتمل** (Incomplete), **تحت التفاوض** (Under Negotiation) |
| Price | Selling price (ex. VAT for online posts) |
| Mileage | Vehicle odometer reading |
| Reviewed By | The admin who last actioned the post (approver / rejector / deleter) |
| Status | Current review status label |
| Condition | New or Used |
| Status Date | Date of the last review action |

> **Export**: The list supports Excel (XLS) export of all filtered data.

---

## The Review Workflow (Detail View)

When a reviewer clicks on a post title, they open the **Review Detail View** (`/review/update?id=`). This view provides:

### Header Information
- Post ID (clickable link to the Online Car detail page)
- Car title with completion status badges
- **Added By**: Admin who created the post
- **Photographed By**: The photographer assigned
- **Added On**: Insertion date
- **View Inspection Report**: Link to the latest customer report inspection (if available)
- **Matched cars**: Cross-reference by VIN (chassis number) and plate number — shows count of potential duplicates

### Editable Fields (Only when status = Pending)
| Field | Description |
|-------|-------------|
| **الكلفة** (Cost) | Vehicle cost — editable for online posts |
| **السعر** (Price) | Selling price |
| **الممشى** (Mileage) | Odometer reading |
| **Apply Changes On Post** | Button to save edits — only visible when pending and user has `"Content Approval"` permission |

### Specs Section (Collapsible)
The reviewer can verify and edit vehicle specifications:
- Make / Model / Trim (Extension) — cascading dropdowns
- Year, Car Options (Standard/Full/Semi-Full)
- Origin (Saudi / Gulf / Other), Fuel Type, Engine Size, Cylinders
- Engine Ability, Battery Capacity, Cabin Numbers
- Exterior Color, Interior Color, Transmission Type, Drivetrain Type
- Dealer assignment (Select2)
- **Specs Template**: If the post has no template assigned, a template selector is available for applying structured specs data

### Plates & VIN Section (Collapsible)
- Plate type display: **ملوحة** (has plates) or **بطاقة جمركية** (customs card) with preview
- Saudi plate number input (4 digits + 3 Arabic characters)
- Plate image preview
- **بدون لوحات** (Selling without plates) indicator
- VIN (chassis number) with validation status (Valid / Invalid)
- VIN image preview

### Review Actions

| Action | Button | Permission | Behavior |
|--------|--------|------------|----------|
| **Approve** | Green "Approve" | `"Content Approval"` | Sets `review_status = Approved (3)`. Post goes live on Syarah.com |
| **Reject** | Red "Reject" | `"Content Approval"` | Opens reject modal — requires selecting a pre-defined reason (type = `REJECT_TYPE`). Sets `review_status = Rejected (2)`. Post returned to photographer |
| **Delete** | Black "Delete" | `"Content Approval"` | Opens delete modal — requires selecting a pre-defined reason (type = `DELETE_TYPE`). Sets `review_status = Deleted (4)` |
| **Force Activate Incomplete Post** | Orange warning | `"Activate Incomplete Post"` | Directly activates a post marked as incomplete, pulling queued media from S3 |
| **Check Incomplete Images** | Orange warning | `"Activate Incomplete Post"` | Re-checks image completeness status |

> **Disabled conditions**: All review action buttons are disabled when:
> - The post is marked as **incomplete** (`images_completed_status = IN_COMPLETED`)
> - The post is **under negotiation** (`is_disabled = 1`) and the negotiation feature is enabled

---

## Per-Image Moderation Tool

Each image in the post is reviewed individually using the **Image Moderation Tool**. The reviewer can:

### Image Actions
| Action | What Happens |
|--------|-------------|
| **Approve** | Image passes review — no issues found |
| **Approve with Comments** | Image is acceptable but has notes for the photographer |
| **Reject** | Image fails review — specific reason must be selected |
| **Hide / Delete** | Image is removed from the listing entirely |

### Image Tags
Every image must be **tagged** to identify its angle/position. Tags differ by ownership type:

| Ownership Type | Tag Examples |
|---------------|-------------|
| **Owned by Syarah** | Front, Rear, Driver Side, Passenger Side, Interior, Dashboard, etc. |
| **Dealer (catalog)** | Same as owned but with dealer-specific angle requirements |
| **Individual seller** | Simplified set of required angles |

> **Tag Guideline Image**: Each tag has an optional guideline photo that shows the photographer what the correct angle looks like.

### Rejection Reasons System
Reasons are **hierarchical** (parent → sub-reasons) and categorized:

| Category | Code | Usage |
|----------|------|-------|
| **Delete/Hide** | DELETE_TYPE (1) | Reason for permanently removing an image |
| **Reject** | REJECT_TYPE (2) | Reason for sending image back for re-take |
| **Comment** | COMMENT_TYPE (4) | Advisory note — post still approved |
| **Other** | — | Free-text reason for anything not in pre-defined list |

Each reason also has a **weight** score used to prioritize severity.

---

## Background Removal (CarCutter Integration)

The review screen includes a **background removal** feature powered by **CarCutter** (third-party AI service):

### How It Works

```
Reviewer selects images for background removal
    │
    ▼
System sends images to CarCutter API
    │
    ▼
Image status changes: Pending → Processing → Done/Failed/Retake
    │
    ├── DONE → Processed image stored, reviewer picks display version
    ├── FAILED → Retry or escalate
    └── RETAKE → Image needs re-processing
```

### Image Display Options
After processing, the reviewer can choose which version of the image to show on Syarah.com:

| Display Option | Description |
|---------------|-------------|
| **Original** | The raw uploaded image |
| **Processed (Background Removed)** | CarCutter-processed image with background replaced |
| **Edited** | Manually edited version (if available via MetaData) |

### Background Removal Image Statuses

| Status | Code | Meaning |
|--------|------|---------|
| Pending | 1 | Not yet sent for processing |
| Processing | 2 | Sent to CarCutter, waiting for result |
| Done | 3 | Successfully processed |
| Failed | 4 | Processing failed — can retry |
| Retake | 5 | CarCutter flagged the image — needs re-take |

> **Interior Images**: Background removal also applies to interior images through a separate dedicated view, using the same CarCutter integration.

---

## Force Completion

For **Syarah-owned cars**, if photography is taking too long or some images are missing, an authorized admin can:

| Action | Permission Required | What It Does |
|--------|-------------------|-------------|
| **Force Complete** | `"Activate Incomplete Post"` | Marks the post as complete even though not all required images are present. Post proceeds to review. |
| **Refresh Completion Images** | `"Activate Incomplete Post"` | Re-checks the post's image completeness status without waiting for the photographer. |
| **Force Activate Incomplete Post** | `"Activate Incomplete Post"` | Directly activates the post with missing images, pulling queued media from S3. |

---

# Section 2: Returned Cars

> **What it is**: A review queue for vehicles that have been **returned** from cancelled or rejected orders and need operational review before the post is re-listed.

**Route**: `/return-car-request/index`
**Controller**: `ReturnCarRequestController`

## What Enters This Queue

When an order is cancelled or a vehicle is returned through the ERP system, a `ReturnCarRequest` record is created. The Content team must review these entries to verify the vehicle's condition and odometer before the post can go back online.

---

## Filters

| Filter | Type | Description |
|--------|------|-------------|
| **ERP Returned Order ID** | Text | The ERP return order reference number |
| **Post ID** | Text | Unique listing identifier |
| **Order ID** | Text | The original order identifier |
| **Order Type** | Dropdown | Cash / Finance |
| **Insertion Date** | Date Range | When the return request was created |
| **Update Date** | Date Range | When the return request was last updated |
| **Return Status** | Dropdown | Pending / Rejected / Approved |
| **Post Status** | Dropdown | Current post status (all online post statuses) |
| **Review Status** | Dropdown | Reviewed / Not Reviewed |

---

## List Columns

| Column | Description |
|--------|-------------|
| **ERP Returned Order ID** | The ERP-generated return reference |
| **Post ID** | Clickable link → opens the Online Car detail page (with `fromReturned` context if not yet changed) |
| **Order ID** | Clickable link → opens the corresponding order page (Cash or Finance, based on order type) |
| **Order Type** | `cash` or `finance` |
| **Old Odometer** | The original mileage recorded for the vehicle |
| **New Odometer** | Updated mileage after return — clickable to view odometer photo |
| **Insertion Date** | When the return request was created |
| **Update Date** | When the request was last modified |
| **Return Status** | ERP return processing status (`pending`, `canceled`, `returned`) |
| **Requested Post Status** | What status the ERP requested the post to be moved to |
| **Post Status** | The current status of the actual post |
| **ERP User** | The ERP user who initiated the return |
| **Review Status** | Checkbox — reviewer marks as "reviewed" |

---

## User Actions

### 1. Review Checkbox
The **Review Status** column contains a checkbox for each row:
- **Unchecked** (`not reviewed`) → Row appears at full opacity
- **Checked** (`reviewed`) → Row fades to reduced opacity; checkbox becomes non-interactive
- Toggling the checkbox sends an AJAX request to `/return-car-request/update-review-status`

### 2. View Odometer Photo
When the **New Odometer** value is clicked (if a photo exists), a modal opens showing:
- The odometer photo from S3
- **Download Photo** — Downloads the image from S3 to the user's device
- **Save To Post** — Copies the odometer photo into the post's image gallery (one-time action; button hides after move)

### 3. Navigate to Post
Clicking the **Post ID** link redirects to the Online Car detail page. If the return request `has_changed = false`, the redirect includes a `fromReturned` query parameter so the online car page can display the return context.

---

## Review Statuses (Return Requests)

| Status | Value | Meaning |
|--------|-------|---------|
| **Not Reviewed** | `"not reviewed"` | Return request is pending content team review |
| **Reviewed** | `"reviewed"` | Content team has acknowledged and processed the return |

---

# Section 3: Post Updates

> **What it is**: A moderation queue for **data changes** (cost, mileage, dealer) submitted by external systems (ERP, Photographer App) to **already-approved posts**. The Content team must approve or reject these changes before they take effect.

**Route**: `/pending-posts-updates`
**Controller**: `PendingPostsUpdatesController`
**Permission**: `"Content Approval"` required

## What Enters This Queue

When an external system needs to update a live post's key data fields, it creates a `PendingPostsUpdates` record instead of modifying the post directly. This ensures all critical changes are moderated.

| Source | Value | Description |
|--------|-------|-------------|
| **ERP** | `"erp"` | Changes pushed from the ERPNext system (e.g., cost update, dealer reassignment) |
| **Photographer App** | `"photographer_app"` | Changes submitted by photographers during re-photography sessions |

---

## Filters

| Filter | Type | Description |
|--------|------|-------------|
| **Change ID** | Text | Unique change request identifier |
| **Post ID** | Text | The affected listing's ID |
| **Change Source** | Dropdown | ERP / Photographer App |
| **Update Status** | Dropdown | Pending / Approved / Rejected |
| **Date Range** | Date Range | When the change was created |

---

## List Columns

| Column | Description |
|--------|-------------|
| **Change ID** | Unique identifier for the change request |
| **Post ID** | Clickable link → opens the Online Car detail page |
| **Post Type** | `أفراد` (Individual) / `معارض` (Dealer) / `مملوكة` (Syarah-Owned) — determined from the dealer's configuration |
| **Change Source** | `ERP` or `Photo App` |
| **Update By** | Admin/user who created the change |
| **Update Date** | When the change was submitted |
| **Update Type** | What fields are being changed: Cost, Odometer, Dealer (can be multiple) |
| **Update Status** | Current status: `PENDING` / `APPROVED` / `REJECTED` |
| **Status Changed By** | Admin who approved/rejected the update |
| **Action** | **Review** button (for pending) or **View** button (for already-processed) |

---

## User Actions

### 1. Review a Pending Update
Clicking **Review** opens a modal showing:

#### Details Table
| Field | Description |
|-------|-------------|
| Change ID | Unique change request ID |
| Post ID | Affected post |
| Car Title | Title of the vehicle |
| Post Type | Individual / Dealer / Owned |
| Change Source | ERP or Photo App |
| Change Date | When submitted |
| Change By | Who submitted it |

#### Change Comparison (Old vs. New)
The modal displays a side-by-side comparison:
- **Red border** (left column) = Old Value
- **Green border** (right column) = New Value

Fields that may appear:
- **Cost** — vehicle acquisition cost
- **Odometer** — mileage reading
- **Dealer** — dealer reassignment

#### Action Buttons
| Button | Action | What Happens |
|--------|--------|-------------|
| **Approved** (green) | Confirms the change | The new values are written to the post. Change status → `approved`. For cost updates: sets `cost_already_updated = 1`. For mileage updates: sets `milage_already_updated = 1`. For dealer updates: sets `dealer_already_updated = 1`. The `update_source` on the post is set to either `SRC_ERP` or `SRC_PHOTOGRAPHER_APP`. |
| **Rejected** (red) | Denies the change | The post is left unchanged. Change status → `rejected`. |

Both actions trigger a SweetAlert confirmation dialog before executing.

### 2. View a Processed Update
Clicking **View** on an already-processed update opens a read-only modal with the same details table and change comparison, but without the Approve/Reject buttons.

---

## Update Statuses

| Status | Value | Meaning |
|--------|-------|---------|
| **Pending** | `"pending"` | Awaiting content team decision |
| **Approved** | `"approved"` | Change was accepted and applied to the post |
| **Rejected** | `"rejected"` | Change was denied; post unchanged |

---

# Shared Integrations

| System | Integration Point |
|--------|-------------------|
| **CarCutter** | Background removal for exterior and interior images (Online Cars review) |
| **ERPNext** | Source of return car requests; source of pending post updates (cost, mileage, dealer) |
| **Syarah Ops App** | Photographers submit images → triggers Online Cars entry; photographers submit field updates → triggers Post Updates entry |
| **Inspection App** | Inspectors complete inspections → posts enter Online Cars queue |
| **Syarah.com** | Approved posts go live on the customer-facing website and mobile app |
| **AWS S3** | Media storage for post images and odometer photos |

---

# Business Rules

1. A post **cannot be approved** if its review status is anything other than "Pending" (code enforces `editable = review_status == PENDING_REVIEW`)
2. **Rejection requires a reason** — a pre-defined reason from the `Reason` model must be selected
3. Background removal display option **cannot be changed** to "Processed" if no processed image exists
4. Background removal display option **cannot be changed** to "Edited" if no edited image exists in MetaData
5. Only admins with **`"Activate Incomplete Post"`** permission can force-complete or force-activate posts
6. Image changes are **logged** with user ID and timestamp for audit trails
7. All image moderation actions are **tracked per-image** (not per-post), allowing granular review
8. Review action buttons are **disabled** when the post is under negotiation (`is_disabled = 1`) and the negotiation feature is enabled
9. Post Updates approval **atomically writes** all changed fields (cost, mileage, dealer) to the post in a single save operation
10. Return car odometer photo can only be **moved to the post once** (the `is_moved` flag prevents duplicate copies)

---

> **Parent**: [← Online Cars Admin](../README.md)

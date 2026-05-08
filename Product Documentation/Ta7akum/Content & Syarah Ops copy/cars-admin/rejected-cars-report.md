# Rejected Cars Report

## What This Page Does

The **Rejected Cars Report** shows a historical log of every car listing whose content review was rejected by the moderation team. When a moderator reviews a car in "Pending Inventory" and decides the photos, descriptions, or data are not up to standard, the car's review record moves to "Rejected" status. Each rejection event generates an entry in this report.

This report helps Content & Syarah Ops managers track rejection rates, identify common quality issues, and monitor individual photographer or moderator performance.

---

## Where to Find It

**Ta7akum → Cars Admin → Rejected Cars Report**

Internally, this renders via: `ReviewController → actionRejectReport → rejected_cars view`

---

## Who Can Access

| Role | View Report |
|------|-------------|
| Admin / New Admin | ✅ |
| Content Team | ✅ |
| Sales Team | ✅ (read-only) |

---

## What You See

### Search & Filter Bar

The report can be filtered by:

| Filter | Description |
|--------|-------------|
| **Photographer** | The photographer who originally created/submitted the listing (from admin list) |
| **Post Status** | The current status of the linked car post (Active, Inactive, Deleted, etc.) |
| **Rejection Date (From)** | Start of the date range for when the rejection occurred |
| **Rejection Date (To)** | End of the date range |

### Report Columns

Each row in the rejected cars report shows:

| Column | Description |
|--------|-------------|
| **ID** | Unique rejection record number |
| **Review ID** | The linked review record (clickable) |
| **Post ID** | The car listing ID (clickable link to the post) |
| **Car Title** | The vehicle make/model/year in Arabic |
| **Photographer** | Name of the admin/photographer who created the post |
| **Rejector** | Name of the moderator who rejected the review |
| **Rejection Reason** | The standardised reason selected from the Reasons list, or custom text if "Other" was chosen |
| **Post Status** | Current status of the car listing after rejection |
| **Rejection Date** | Timestamp when the rejection was recorded |

---

## How Rejection Works (Workflow)

```
Moderator opens car in Pending Inventory
        ↓
Clicks "Reject Review" button
        ↓
Selects a Rejection Reason from predefined list
  (or types custom reason if "Other" is selected)
        ↓
System creates a SolCarsRejectReview record
        ↓
Review status changes to "Rejected" (value = 2)
        ↓
Photographer receives a push notification on
  the Photographer App (SyarahOps Mobile)
        ↓
Appointment stage is updated in ERP (if applicable)
        ↓
Entry appears in this Rejected Cars Report
```

---

## Rejection Reasons

Rejection reasons are managed through the **Reasons** module in Ta7akum and are categorised as:

| Reason Type | Where It Appears |
|-------------|-----------------|
| **Delete** (type = 1) | "Delete Review" action — sets both review and post to "Deleted" |
| **Reject** (type = 2) | "Reject Review" action — sets review to "Rejected", post remains for re-work |
| **Comment** (type = 3) | "Approve with Comments" — approves but flags issues for photographer awareness |

Each rejection reason can have **sub-reasons** (parent-child hierarchy) for more granular categorisation.

If the selected reason is **"Other"** (Reason ID = special "Other" constant), the moderator must type a custom free-text explanation.

---

## What Happens After a Rejection

### To the Car Post
- The post status does **not** automatically change to "Deleted" on a rejection (that's a separate "Delete Review" action)
- The post remains in the review queue for re-work
- The photographer can re-submit the listing after fixing the issues

### To the Review Record
- Review status changes to `REJECTED_REVIEW` (value = 2)
- The rejection reason and free-text are stored in `sol_cars_reject_review` table

### Notifications
- A **push notification** is sent to the photographer's Syarah Ops mobile app using Firebase Cloud Messaging
- The notification uses the `REJECT_POST_TRIGGER` template configured in Notification Configurations

### ERP Integration
- If the car has a linked inspection appointment, the appointment stage is updated via `AppointmentStageService→sendReviewStage()`
- This keeps the ERP pipeline in sync with the content review outcome

---

## Delete vs. Reject — Key Difference

| Action | Review Status | Post Status | Notification | Use Case |
|--------|--------------|-------------|--------------|----------|
| **Reject Review** | Rejected (2) | Unchanged | Push to photographer | Photos need retake, data needs correction — photographer can fix and re-submit |
| **Delete Review** | Deleted (3) | Changed to "Deleted" (8) | Delete notification sent | Listing is permanently removed from the pipeline (e.g., duplicate, wrong car, policy violation) |

---

## Business Rules

1. **One Rejection Per Event** — Each "Reject Review" click creates a new `SolCarsRejectReview` record. If a moderator re-rejects the same review, the existing record is updated rather than duplicated
2. **Audit Trail** — Every rejection is timestamped and attributed to the moderator who performed it via `created_by` field
3. **Image Logging** — When a review is rejected, the system logs the current state of all images (`logImages`) for quality tracking
4. **Reason Required** — A rejection reason ID is mandatory. The free-text field is optional unless "Other" is selected
5. **Sort Order** — The report defaults to oldest-first sorting (ascending by rejection date) to help managers process unresolved rejections chronologically
6. **Pagination** — Results are paginated at 20 records per page

---

## Connected Systems

| System | Integration |
|--------|-------------|
| **Pending Inventory** | Rejections originate from the Pending Inventory review screen |
| **Reasons Module** | Provides the standardised rejection reasons dropdown |
| **Syarah Ops Mobile App** | Photographers receive rejection push notifications here |
| **ERP (ERPNext)** | Appointment stage is updated when a review is rejected |
| **MongoDB (mongolog)** | Post status changes triggered by deletions are logged |

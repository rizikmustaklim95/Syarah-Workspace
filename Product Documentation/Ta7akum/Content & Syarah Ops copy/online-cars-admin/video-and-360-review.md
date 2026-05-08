# Video & 360 Review

> **What it is**: The **video and 360° spin review queue** — every car listing that has an uploaded video or 360° spin must be **reviewed and approved** by the Content (Moderation) team before the media becomes visible to customers on Syarah.com.

> **Who uses it**: Content Moderation team (Ahmad Rabie's team)
> **Platform**: Ta7akum → Online Cars Admin → Video & 360 Review
> **Controller**: `VideoAndSpinController`

---

## Current Status

| Media Type | Status | Notes |
|-----------|--------|-------|
| **Video** | ⏸️ **Paused** | Video review is currently not active — video uploads are paused |
| **360° Spin** | ✅ **Active** | 360° spins are actively reviewed and approved through this module |

> ⚠️ The video review functionality **still exists in the system** and the UI remains visible, but no new videos are being uploaded or reviewed at this time. The documentation below covers both for completeness, with the understanding that **only 360° spin review is operational**.

---

## What Enters This Queue

A post appears in this queue when it has **at least one pending 360° spin** that needs review.

| Media Type | Source | How It Arrives |
|-----------|--------|---------------|
| **360° Spin** | Uploaded via **360 Dealer Connect** (third-party mobile app) | Spin uploaded with `spin_code` → `review_status` = Pending |
| **Video** *(paused)* | Previously uploaded by photographers | Video attached to post → `video_review_status` = Pending |

> ⚠️ 360° spins are **NOT** captured from the Syarah Ops (Photographer) app. They are uploaded via a **third-party mobile app called "360 Dealer Connect"** which generates a `spin_code` that links to the spin viewer.

---

## Review Statuses

Both videos and spins share the same status system:

| Status | Code | Meaning |
|--------|------|---------|
| **Rejected** | 0 | Reviewer rejected — reason is required |
| **Approved** | 1 | Media is visible to customers on Syarah.com |
| **Pending** | 2 | Waiting for review — not yet visible to customers |

> **Important**: Only **approved** 360° spins are shown on the car listing page. The system explicitly filters with `review_status = APPROVED` when loading spins for the customer-facing website.

---

## Page Layout

The page has two sections:
1. **Search Filters** — shared filters that apply to both the Video and Spin tabs
2. **Two Tabs** — "Video" tab (default active) and "Spin" tab, each with its own data grid

---

## List View Filters

All filters are shared across both tabs:

| Filter | Type | Description |
|--------|------|-------------|
| **Post ID** | Text | Search by post identifier |
| **Insert Date** | Date Range (From–To) | When the post was created |
| **Video Review Status** | Dropdown | All / Rejected / Approved / Pending |
| **Video Reviewed By** | Select2 (agent) | Filter by the admin who reviewed the video |
| **Video Review Date** | Date Range (From–To) | When the video was reviewed |
| **360 Review Status** | Dropdown | All / Rejected / Approved / Pending |
| **360 Reviewed By** | Select2 (agent) | Filter by the admin who reviewed the spin |
| **360 Review Date** | Date Range (From–To) | When the spin was reviewed |

---

## Video Tab (Paused)

> ⏸️ This tab remains in the UI but is **not actively used** since video uploads are paused.

### List Columns

| Column | Description |
|--------|-------------|
| **Post ID** | Clickable link → opens the Online Car detail page |
| **Description** | Car title (Make + Model + Trim + Year) — clickable → opens the Video & 360 Review detail view |
| **Inserted By** | Admin who created the record |
| **Date** | Post insertion date |
| **Status** | Video review status (Pending / Approved / Rejected) |
| **Reviewed By** | Admin who reviewed the video |
| **Review Date** | When the video was last reviewed |

---

## Spin Tab (Active)

### List Columns

| Column | Description |
|--------|-------------|
| **Post ID** | Clickable link → opens the Online Car detail page |
| **Description** | Car title (Make + Model + Trim + Year) — clickable → opens the Video & 360 Review detail view |
| **Inserted By** | Admin who created the record |
| **Date** | Post insertion date |
| **Status** | Spin review status (Pending / Approved / Rejected) |
| **Reviewed By** | Admin who reviewed the spin |
| **Review Date** | When the spin was last reviewed |

---

## The Review Detail View

When a reviewer clicks on a post description from either tab, they open the detail view (`/video-and-spin/view?id=`).

### Header
- **Car title**: Make + Model + Trim + Year
- **Post Details**: Clickable post ID → links to the Online Car detail page

### Video Section *(shown only if the post has a video)*

```
┌─────────────────────────────────────────────────────────┐
│  Video                                                   │
│  [Approve] [Reject]                                      │
│                                                          │
│  Reviewed By: <admin name>          ┌──────────────┐     │
│  Date: <review date>                │  Video Player │     │
│                                     │  (embedded)   │     │
│                                     └──────────────┘     │
│                                                          │
│  ┌── Reject Reason (if rejected) ──┐                     │
│  │  <reason text>                   │                     │
│  └──────────────────────────────────┘                     │
└─────────────────────────────────────────────────────────┘
```

#### Video Actions

| Action | Button | HTTP Method | Behavior |
|--------|--------|-------------|----------|
| **Approve** | Green "Approve" | GET | Sets `video_review_status = Approved (1)`, records `video_reviewed_date` and `video_reviewed_by`. Button is **disabled** when already approved. |
| **Reject** | Red "Reject" | GET (via modal) | Opens a modal requiring a reject reason (سبب الرفض). Sets `video_review_status = Rejected (0)`, saves `reject_reason`. Button is **disabled** (greyed out) when already rejected. |

> Video rejection reason is captured as free-text via a textarea (max 254 chars), and the reason is **required** by HTML validation.

---

### 360° Spin Section

A single post can have **multiple 360° spins**. Each spin is displayed as its own review card, rendered using the **InstaVid 360 spin viewer** (`spin360.lite.js`).

```
┌─────────────────────────────────────────────────────────┐
│  360 Spin : <status>                                     │
│  [Approve] [Reject]                                      │
│                                                          │
│  Reviewed By: <admin name>          ┌──────────────────┐ │
│  Date: <review date>                │  360° Spin       │ │
│                                     │  Interactive      │ │
│                                     │  Viewer           │ │
│                                     └──────────────────┘ │
│                                                          │
│  ┌── Reject Reason (if rejected) ──┐                     │
│  │  <reason text>                   │                     │
│  └──────────────────────────────────┘                     │
└─────────────────────────────────────────────────────────┘
```

#### Spin Actions

| Action | Button | HTTP Method | Behavior |
|--------|--------|-------------|----------|
| **Approve** | Green "Approve" | POST | Sets `review_status = Approved (1)`, records `reviewed_date` and `reviewed_by`. Button is **disabled** when already approved. |
| **Reject** | Red "Reject" | POST (via modal) | Opens a modal requiring a reject reason (سبب الرفض). Sets `review_status = Rejected (0)`, saves `reject_reason`. Button is **disabled** (greyed out) when already rejected. |

> Spin rejection reason is captured as free-text via a textarea (max 254 chars), and the reason is **required** by HTML validation.

---

## The Review Workflow

### 360° Spin Review (Active)

```
360° spin uploaded via 360 Dealer Connect app
    │
    ▼
Spin appears in Video & 360 Review queue (Spin tab)
(review_status = Pending)
    │
    ▼
Reviewer opens the detail view and interacts with the 360 viewer:
├── Smooth rotation (no jumps or missing frames)
├── Correct car shown (matches the post)
├── Complete 360° coverage
├── Proper lighting and background
    │
    ├── ✅ APPROVE
    │       └── review_status = Approved (1)
    │       └── reviewed_date = current timestamp
    │       └── reviewed_by = reviewer admin ID
    │       └── Spin visible on Syarah.com listing
    │
    └── ❌ REJECT
            └── review_status = Rejected (0)
            └── reject_reason = required (free text, max 254 chars)
            └── reviewed_date = current timestamp
            └── reviewed_by = reviewer admin ID
            └── Spin hidden from customers
```

### Video Review *(Paused)*

```
Video uploaded by photographer
    │
    ▼
Video appears in Video & 360 Review queue (Video tab)
(video_review_status = Pending)
    │
    ▼
Reviewer watches the video and checks:
├── Video quality (resolution, stability, lighting)
├── Correct car shown (matches the post)
├── Complete walkthrough (exterior + interior coverage)
├── No inappropriate content
    │
    ├── ✅ APPROVE
    │       └── video_review_status = Approved (1)
    │       └── video_reviewed_date = current timestamp
    │       └── video_reviewed_by = reviewer admin ID
    │       └── Video becomes visible on Syarah.com listing
    │
    └── ❌ REJECT
            └── video_review_status = Rejected (0)
            └── reject_reason recorded (free text, max 254 chars)
            └── video_reviewed_date = current timestamp
            └── video_reviewed_by = reviewer admin ID
            └── Video is hidden from customers
```

---

## Key Differences from Pending Inventory

| Aspect | Pending Inventory | Video & 360 Review |
|--------|------------------|-------------------| 
| **What's reviewed** | Images + post details + specs | 360° spins (and videos when active) |
| **Rejection** | Hierarchical reason system (parent/sub-reasons, weighted) | Simple free-text reason (max 254 chars) |
| **Approval** | Can approve with comments | Simple approve/reject only |
| **Granularity** | Per-image moderation tool | Per-video / per-spin |
| **Background removal** | CarCutter integration for images | Not applicable |

---

## Integrations

| System | Integration Point |
|--------|-------------------|
| **360 Dealer Connect** | Third-party mobile app that captures and uploads 360° spins — generates a `spin_code` for each spin |
| **InstaVid 360** | JavaScript spin viewer (`spin360.lite.js`) used to render interactive 360° previews in the review detail view |
| **Syarah.com** | Only approved spins (and videos when active) are displayed on car listing pages |
| **CDN / S3** | Media stored in S3, served via CDN to customers |

---

## Business Rules

1. **Rejection requires a reason** for both videos and 360° spins — the textarea enforces required validation (max 254 chars)
2. Every review action records **who** reviewed and **when** (audit trail via `reviewed_by` + `reviewed_date`)
3. A post **can have multiple 360° spins** — each is reviewed independently with its own approve/reject buttons
4. Only spins with **status = Approved** are loaded on the customer-facing listing page
5. Approve/Reject actions use **POST** HTTP method for spins (enforced by verb filter) — ensuring no accidental approvals via URL manipulation
6. **Approve button is disabled** when the media is already approved — prevents duplicate approvals
7. **Reject button is disabled** (greyed out, pointer-events: none) when the media is already rejected — prevents duplicate rejections
8. The spin reject modal dynamically updates its form action based on which spin's reject button was clicked (supports multiple spins per post)

---

> **Parent**: [← Online Cars Admin](../README.md)

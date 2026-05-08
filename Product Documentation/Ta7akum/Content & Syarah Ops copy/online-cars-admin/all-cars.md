# All Cars (Content View)

> **What it is**: The **master inventory view for the Content team** — a filterable list of every car listing in the system, giving content moderators the ability to search, filter, and perform bulk or individual moderation actions on any post.

> **Who uses it**: Content Moderation team (Ahmad Rabie's team)
> **Platform**: Ta7akum → Content → All Cars

---

## Purpose

Unlike "Pending Inventory" (which shows only posts awaiting review), **All Cars** provides a complete view across all review statuses. This allows the Content team to:

- Find any specific car listing by ID, VIN, dealer, or specs
- Re-review previously approved or rejected posts
- Track the status of all listings in the pipeline
- Perform administrative actions (activate, deactivate, delete)

---

## Post Statuses

Every post has a **listing status** and a **review status**. The Content team works primarily with the review status:

### Review Statuses
| Status | Code | Meaning |
|--------|------|---------|
| **Inactive** | 0 | Not yet submitted for review |
| **Pending** | 1 | Photography done — waiting in Pending Inventory |
| **Rejected** | 2 | Reviewer rejected — returned for re-work |
| **Approved** | 3 | Passed review — live on Syarah.com |
| **Deleted** | 4 | Permanently removed |
| **Excluded** | 5 | Excluded until updated — needs fixes |
| **Not Inspected** | 6 | Missing inspection — cannot fully review |

### Listing Statuses
| Status | Meaning |
|--------|---------|
| **Pending** | Post created but not yet active |
| **Active** | Live on Syarah.com |
| **Sold** | Car has been purchased |
| **Deleted** | Post removed from the platform |

---

## Searchable Filters

| Filter | Description |
|--------|-------------|
| Post ID | Unique listing identifier |
| VIN (Chassis Number) | 17-character Vehicle Identification Number |
| Make / Model / Year | Vehicle specifications |
| Trim | Vehicle trim level (extension) |
| Dealer Name | The dealer account that owns the listing |
| City | Vehicle location |
| Review Status | Filter by Pending / Approved / Rejected / Deleted / Excluded / Not Inspected |
| Listing Status | Filter by Active / Pending / Sold / Deleted |
| Agent | The admin assigned to the listing |
| Date Range | Filter by creation or modification date |
| Post Source | How the listing was created (agent, feed, individual). ⚠️ "Dealer Portal" option is legacy — dealer portal is no longer used |
| Owned by Syarah | Filter for Syarah-owned vs. dealer catalog vs. individual seller |
| Has Video | Whether the post has an uploaded video |
| Has 360° Spin | Whether the post has a 360° spin |

---

## Admin Actions Available

| Action | What It Does | Who Can Do It |
|--------|-------------|---------------|
| **View Details** | Open full post details including images, specs, sourcing | All content admins |
| **Edit Post** | Modify post specs, pricing, description | Content admins with edit permission |
| **Approve** | Change review status to Approved → post goes live | Moderators |
| **Reject** | Change review status to Rejected → returned with reason | Moderators |
| **Delete** | Change review status to Deleted → permanently removed | Moderators with delete permission |
| **Activate / Deactivate** | Toggle listing status (Active ↔ Pending) | Content admins |
| **View Sourcing** | See sourcing records (cost, price, wakeel, dealer) | Content admins |

---

## Sourcing Records (In Post Detail)

When viewing a post, the Content team can see linked **Sourcing records** — these track the sourcing history from the dealer:

| Field | Description |
|-------|-------------|
| Dealer | Which dealer the car was sourced from |
| Wakeel | Authorized dealer (required for new Saudi-origin cars) |
| Cost | What Syarah paid for the car |
| Price | Listed selling price |
| Note | Free-text notes from the sourcing agent |
| Created By / Updated By | Admin who created/modified the record |

---

## Integrations

| System | Integration Point |
|--------|-------------------|
| **Pending Inventory** | Posts with review_status = Pending also appear in the Pending Inventory queue |
| **Video & 360 Review** | Posts with pending videos/spins also appear in the Video & 360 Review queue |
| **Sourcing By Dealer** | Sourcing records linked to each post |
| **Syarah.com** | Only posts with listing_status = Active AND review_status = Approved are visible |
| **ERPNext** | Post lifecycle events trigger ERP updates (stock, accounting) |

---

## Business Rules

1. The Content "All Cars" view shows **every post regardless of status**, unlike Pending Inventory which is filtered to Pending only
2. Editing is controlled by **admin permissions** — not all moderators can edit all fields
3. Sourcing records are **soft-deleted** (not permanently removed) for audit trail purposes
4. VIN search validates the format (17 alphanumeric characters) before performing lookup
5. Posts from **individual sellers** have different image tag requirements than dealer or Syarah-owned posts

---

> **Parent**: [← Content](../README.md)

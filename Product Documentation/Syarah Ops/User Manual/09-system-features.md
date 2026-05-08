# System Features — Login, Notifications, Upload Queues & More

> **Audience**: All Users
> **Last Updated**: May 2026

---

## Overview

This guide covers the **system-wide features** shared across all three Syarah Ops apps (Inspection, Photography, ERP). These are the foundational features that support your daily work — login, profile management, notifications, upload management, and utilities.

---

## Login & Authentication

### Google Sign-In

**What is this?**
Syarah Ops uses Google Sign-In for authentication. You log in with your Syarah work Google account.

**How to log in:**
1. Open the Syarah Ops app
2. Tap **Sign in with Google**
3. Select your **Syarah work email** (e.g., yourname@syarah.com)
4. The app authenticates and loads your profile

**Important:**
- Only Syarah work Google accounts are accepted
- Personal Gmail accounts will be rejected
- If your account doesn't work, contact IT to verify your permissions

---

### Profile & Role Switching

**What is this?**
Your profile determines which app you see (Inspection, Photography, or ERP) and what features are available to you. If you have multiple roles, you can switch between them.

**How to switch roles:**
1. Tap the **profile icon** (top corner of the home screen)
2. You'll see all roles assigned to your account
3. Tap the role you want to switch to
4. The app reloads with the new role's dashboard and features

**Your profile includes:**

| Field | Description |
|-------|-------------|
| **Name** | Your display name |
| **Email** | Your Syarah work email |
| **Role(s)** | Inspector, Photographer, Warehouse, Workshop, etc. |
| **Branch** | Your assigned branch or location |
| **Active Role** | Which role you're currently using |

---

## The Insight Tab (Daily Metrics)

**What is this?**
The Insight tab shows your daily performance metrics and productivity data. It's a quick overview of what you've accomplished today.

**What you see:**

### For Inspectors:

| Metric | Description |
|--------|-------------|
| **Inspections Completed** | How many inspections you've finished today |
| **Inspections Pending** | Tasks still waiting |
| **Average Inspection Time** | How long your inspections are taking |
| **Upload Status** | Pending vs. completed uploads |

### For Photographers:

| Metric | Description |
|--------|-------------|
| **Tasks Completed** | Photography tasks finished today |
| **Tasks Pending** | Tasks remaining |
| **Photos Captured** | Total photos taken today |
| **Upload Progress** | Percentage of today's uploads completed |
| **Rejections** | Any rejected submissions needing attention |

---

## The More Tab (Utilities Menu)

**What is this?**
The More tab is your access point for tools and utilities that don't fit on the main navigation tabs.

**Common items across all apps:**

| Menu Item | What It Does |
|-----------|-------------|
| **VIN Check / VIN Scanner** | Look up a car by VIN (see [VIN Check & Scanning](07-vin-check-scanning.md)) |
| **Upload Queue** | View and manage pending uploads |
| **Network Monitor** | Check current connectivity status |
| **Settings** | App settings and preferences |
| **Sync** | Manually force a data sync with the server |
| **Customer Support** | Report a problem or request help |
| **About** | App version and build number |
| **Logout** | Sign out of the app |

**ERP App additional items:**

| Menu Item | What It Does |
|-----------|-------------|
| **Workshop** | Access workshop repair operations |
| **Auctions** | Browse and inspect auction cars |
| **QR Scanner** | Scan car QR codes |
| **VIN Scanner** | Scan VIN plates |
| **Inventory Taking** | Start a warehouse inventory audit |

---

## Upload Queue Management

**What is this?**
The Upload Queue is the most critical utility in the app. It manages the upload of inspection data, photos, and listing submissions to the backend servers.

### Two Types of Uploads

| Queue | What It Handles | Priority |
|-------|----------------|----------|
| **Inspection Upload Queue** | Completed inspection data (JSON — damage records, grades, notes) | **Highest** — this is processed first |
| **Photo Upload Queue** | Photos and videos (binary files) | Normal — processed after inspection data |

**Why inspection data uploads first:**
Inspection results are smaller in size but critical for operations. By prioritizing inspection data, the system ensures your findings reach the operations team even on slow connections. Photos (which are much larger) upload afterward.

### Managing Your Upload Queue

**How to check:**
1. Go to the **More** tab
2. Tap **Upload Queue**
3. View all pending uploads with their status

**Upload statuses:**

| Status | Meaning |
|--------|---------|
| **Queued** | Waiting to upload |
| **Uploading** | Currently transferring |
| **Completed** | Successfully uploaded |
| **Failed** | Upload failed — needs retry |
| **Paused** | Upload paused (usually due to no connection) |

**What to do with failed uploads:**
1. Check your internet connection
2. Connect to Wi-Fi if possible (especially for large photo batches)
3. Tap **Retry** on the failed upload
4. If it keeps failing, restart the app and try again
5. If still failing, contact IT support

> **Critical Warning**: Never uninstall the app, clear app data, or reset your device while uploads are pending. **You will lose all unsent data permanently.** Always check the Upload Queue first.

---

## Push Notifications

### Notification Types

| Notification | App | What It Means |
|-------------|-----|--------------|
| **New Task Assigned** | Inspector, Photographer | A new task has been assigned to you |
| **Task Updated** | Inspector, Photographer | Details of an existing task changed (time, location, notes) |
| **Task Cancelled** | Inspector, Photographer | A task was cancelled |
| **Listing Rejected** | Photographer | Your submitted listing was rejected — correction needed |
| **Listing Approved** | Photographer | Your listing was approved and is live on Syarah.com |
| **Listing Deleted** | Photographer | Your listing was deleted |
| **Waiver Approved/Rejected** | Workshop | A repair job waiver was decided |
| **Configuration Update** | All | Templates or settings were updated — app will sync |
| **Urgent Task** | Inspector | High-priority inspection needs immediate attention |

### Notification Filtering

You can filter notifications by type or read/unread status in the Notifications tab.

### Deep Link Navigation

When you tap a notification, the app navigates directly to the relevant screen:
- "New Task" → opens the task detail
- "Listing Rejected" → opens the rejected listing
- "Waiver Approved" → opens the repair job

---

## Network Monitor

**What is this?**
The Network Monitor shows your current connectivity status. Useful when working in warehouses, underground parking, or remote locations where connectivity may be spotty.

**Where to find it:**
More tab → Network Monitor

**What it shows:**
- Current connection type (Wi-Fi, mobile data, offline)
- Connection strength
- Last successful server sync timestamp

---

## Productivity Reports

**What is this?**
Productivity reports provide a summary of your work over a period (day, week, month). Available to both individual users and their managers.

**What's included:**
- Number of tasks completed
- Average task completion time
- Rejection rate (for photographers)
- Upload success rate
- Days active

---

## Logout & Pending Upload Warning

**How to log out:**
1. Go to More tab → Logout
2. The app checks for pending uploads
3. **If uploads are pending**, you'll see a warning:
   - "You have X pending uploads. Logging out will not delete them, but they won't upload until you log back in."
4. You can choose to log out anyway or go back and wait for uploads to complete

**Best practice:**
Always ensure all uploads are complete before logging out. Check the Upload Queue first.

---

## Manual Data Sync

**What is this?**
The app automatically syncs data when you open it and periodically during use. But you can also force a manual sync.

**When to use manual sync:**
- When you know templates were recently updated
- When your task list seems outdated
- After restoring connectivity from offline mode
- When instructed by IT support

**How to sync:**
1. Go to More tab → Sync
2. The app downloads the latest data from all backends
3. Wait for the sync to complete (you'll see a progress indicator)

---

## App Version & Build Information

**Where to find it:**
More tab → About

**What it shows:**
- App version number (e.g., 4.14.1)
- Build number (e.g., 239)
- Environment (Production, QA, etc.)
- Last sync timestamp

**When this matters:**
- When reporting bugs to IT (always include your version and build number)
- When IT asks you to confirm you have the latest version
- Version is managed via MDM — you don't update the app yourself

---

## Business Rules

| Rule | Description |
|------|-------------|
| **Google Sign-In only** | Only Syarah work Google accounts are accepted. No username/password login. |
| **Upload before logout** | Always complete pending uploads before logging out or ending your day. |
| **Don't clear app data** | Clearing app data or uninstalling with pending uploads will cause permanent data loss. |
| **MDM-managed updates** | App updates are pushed via MDM. You don't install or update the app manually. |
| **Inspection data priority** | The upload queue processes inspection data before photos. This is by design — don't try to change the order. |
| **Notification permissions** | Push notifications require notification permissions to be enabled in your device settings. If you're not receiving notifications, check your settings. |
| **Sync frequency** | The app syncs automatically, but in poor connectivity areas, use manual sync to ensure you have the latest data. |

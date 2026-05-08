# Syarah Ops — Mobile Application Guide

> **Audience**: All Field Staff (Inspectors, Photographers, Warehouse Staff, Workshop Technicians, Sales Support)
> **Last Updated**: May 2026

---

## What is Syarah Ops?

Syarah Ops is the mobile application used by Syarah's field operations teams. It is the primary tool for inspecting cars, photographing cars for listings, managing warehouse inventory, handling workshop repairs, and supporting auction operations.

The app is available on **Android** only and is distributed and managed through **MDM (Mobile Device Management)**, which means:

- Devices are company-issued and centrally managed
- App releases are pushed to devices automatically — you do not install or update the app yourself
- IT controls which apps and settings are available on the device

---

## The Three Apps Inside Syarah Ops

Syarah Ops is actually **three separate apps** bundled under one platform. Which app you use depends on your role:

| App | Who Uses It | What It Does |
|-----|------------|--------------|
| **Inspection App** | Inspectors | Inspect individual cars at customer locations or dealer sites. Manage appointments, record damage findings, and submit inspection reports. |
| **Photography App** | Photographers | Photograph cars for Syarah.com listings. Capture exterior, interior, 360° spin, and video. Create the car listing directly from the app. |
| **ERP App** | Warehouse Staff, Workshop Technicians, Showroom Staff, some Sales People | Handle warehouse check-in/check-out, workshop repairs, auction inspections, and other ERP-driven tasks. |

---

## How Permissions Work

| App | Where Permissions Are Managed |
|-----|------------------------------|
| **Inspection App** | Permissions are assigned in **Ta7akum** (the Syarah admin dashboard). Your manager grants you access to the inspection module and assigns you to a branch. |
| **Photography App** | Permissions are assigned in **Ta7akum**. Your manager grants you access to the photography module. |
| **ERP App** | Permissions are assigned in **ERPNext** (erp.ta7akum.com). Your manager creates your ERP user and assigns the appropriate roles (warehouse, workshop, showroom, etc.). |

---

## Logging In

**What is this?**
The login screen is the first thing you see when opening the app.

**How to log in:**
1. Open the Syarah Ops app
2. Tap **Sign in with Google**
3. Select your Syarah work email account
4. The app verifies your credentials and loads your profile

**What happens next?**
- The app downloads your assigned role(s) and configuration
- Your home screen loads based on your primary role
- If you have multiple roles, you can switch between them from the profile section

> **Note**: You must use your **Syarah work Google account**. Personal Google accounts will not work.

---

## Switching Between Roles

**What is this?**
If you have more than one role (for example, you are both an Inspector and a Photographer), you can switch between them without logging out.

**How to switch:**
1. Tap your profile icon
2. Select the role you want to switch to
3. The app reloads with the new role's home screen and features

---

## Home Screen & Navigation

Each app has its own home screen layout, but they all share a common structure:

### Inspection App Navigation
| Tab | What It Shows |
|-----|--------------|
| **Home** | Today's assigned inspections, quick stats (completed, pending, total) |
| **Tasks** | Full list of all assigned inspection tasks |
| **Insight** | Daily performance metrics and productivity data |
| **Notifications** | Push notifications about task changes, new assignments |
| **More** | Additional tools: VIN Check, Settings, Upload Queue, Support |

### Photography App Navigation
| Tab | What It Shows |
|-----|--------------|
| **Home** | Today's photography tasks, quick stats |
| **Tasks** | Full list of photography assignments |
| **Insight** | Completed vs. pending tasks, upload progress |
| **Notifications** | Notifications about rejections, new tasks, task changes |
| **More** | VIN Check, Camera Settings, Upload Queue, Support |

### ERP App Navigation
| Tab | What It Shows |
|-----|--------------|
| **Home** | Warehouse dashboard with active requests and quick actions |
| **More** | Access to Workshop, Auctions, VIN Scanner, QR Scanner, Settings |

---

## How the App Connects to Other Systems

Syarah Ops does not work in isolation. It communicates with three backend systems:

| System | What It Provides | Which Apps Use It |
|--------|-----------------|-------------------|
| **Syarah API** (Ta7akum) | Appointments, photography tasks, inspection assignments, content review, push notifications | Inspection App, Photography App |
| **ERPNext** (erp.ta7akum.com) | Warehouse operations, workshop repair jobs, auction data, ERP inspection tasks, car stock data | ERP App |
| **Firebase** | Inspection templates, site configuration, real-time settings sync | All apps |

**In plain terms:**
- When you **accept an inspection appointment** → the app talks to Ta7akum
- When you **check a car into a warehouse** → the app talks to ERPNext
- When you **load an inspection template** → the app reads from Firebase

You don't need to think about which system is involved — the app handles this automatically. But it's useful to know when troubleshooting why something isn't syncing.

---

## Offline Mode & Drafts

**What is this?**
Syarah Ops is designed to work in areas with poor or no internet connectivity.

**How it works:**
- Inspection templates, task data, and configuration are cached on your device
- You can complete inspections and photography sessions without internet
- Your work is saved as a **draft** on the device
- When connectivity restores, the app uploads your data automatically

**Important:**
- Always check the **Upload Queue** (in the More tab) before ending your day
- If uploads are stuck, connect to Wi-Fi and retry
- **Do not uninstall the app or clear app data** while uploads are pending — you will lose your work

---

## Push Notifications

**What is this?**
The app sends push notifications to keep you informed about task changes, new assignments, and important updates.

**Common notification types:**

| Notification | What It Means |
|-------------|--------------|
| **New Task Assigned** | A new inspection or photography task has been assigned to you |
| **Task Updated** | Details of an existing task have changed (time, location, notes) |
| **Task Cancelled** | A task has been cancelled by the customer or manager |
| **Rejection** | Your submitted listing or inspection was rejected — action required |
| **Configuration Update** | Inspection templates or camera settings have been updated |

**Tapping a notification** takes you directly to the relevant task or screen in the app.

---

## Getting Help

If you encounter issues with the app:

1. **Check your internet connection** — many issues are connectivity-related
2. **Check the Upload Queue** — pending uploads can cause sync issues
3. **Restart the app** — close and reopen to refresh data
4. **Contact your manager** — for permission issues or task assignment problems
5. **Use the Support option** in the More tab to report a technical problem

---

## Document Index

This user manual is organized into the following guides:

| # | Document | For Who |
|---|----------|---------|
| 1 | [Inspector App — Appointments & Customer Inspections](01-inspector-appointments.md) | Inspectors |
| 2 | [Inspector App — ERP Inspections](02-inspector-erp-inspections.md) | Inspectors (Warehouse/ERP) |
| 3 | [Photographer App — Tasks & Listing Creation](03-photographer-tasks.md) | Photographers |
| 4 | [ERP App — Warehouse & Stock Operations](04-warehouse-operations.md) | Warehouse Staff |
| 5 | [ERP App — Workshop & Repairs](05-workshop-operations.md) | Workshop Technicians |
| 6 | [ERP App — Auctions](06-auctions.md) | Auction Inspectors |
| 7 | [VIN Check & Scanning Tools](07-vin-check-scanning.md) | All Users |
| 8 | [Integration Guide — Ta7akum & ERPNext](08-integrations.md) | All Users / Managers |
| 9 | [System Features — Login, Notifications & Uploads](09-system-features.md) | All Users |

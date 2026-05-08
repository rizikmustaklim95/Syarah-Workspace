# Integration Guide — How the App Connects to Ta7akum & ERPNext

> **Audience**: All Users, Managers, IT Support
> **Last Updated**: May 2026

---

## Overview

Syarah Ops doesn't work in isolation — it connects to several backend systems to fetch data, submit reports, and synchronize operations. This guide explains **what each system does** and **how they connect to the app**, so you understand what's happening behind the scenes when something syncs, loads, or uploads.

This is not a technical API reference — it's an operational guide that helps you understand the data flow and troubleshoot common sync issues.

---

## The Three Systems

### 1. Syarah API (Ta7akum Backend)

**What is it?**
Ta7akum is the Syarah admin dashboard — the central system for managing car listings, appointments, photography tasks, content review, and user permissions.

**What the app gets from Ta7akum:**

| Data | Used By |
|------|---------|
| Inspection appointments | Inspector App |
| Photography tasks | Photographer App |
| Task statuses and assignments | Inspector & Photographer Apps |
| User permissions and roles | All apps |
| Camera configuration (photo angles, resolution, settings) | Photographer App |
| Rejection reasons and content review results | Photographer App |
| Push notification configuration | All apps |

**What the app sends to Ta7akum:**

| Data | From |
|------|------|
| Completed inspection reports | Inspector App |
| Photography submissions (photos, car details, listings) | Photographer App |
| Task status updates (accepted, in progress, completed) | All apps |
| Upload confirmations | All apps |

---

### 2. ERPNext (erp.ta7akum.com)

**What is it?**
ERPNext is the enterprise resource planning system that manages Syarah's inventory, warehouse operations, workshop, and financial operations. In the Syarah ecosystem, it's accessed through a custom middleware called **syarahconnector**.

**What the app gets from ERPNext:**

| Data | Used By |
|------|---------|
| Warehouse car stock and locations | ERP App (Warehouse) |
| Repair job statuses (Fixing Permits) | ERP App (Workshop) |
| ERP inspection tasks | Inspector App (ERP flow) |
| Auction car details | ERP App (Auctions) |
| QR code mappings | ERP App (Warehouse) |
| Dynamic form configurations (ErpSiteData) | ERP App |

**What the app sends to ERPNext:**

| Data | From |
|------|------|
| Car check-in/check-out records | ERP App (Warehouse) |
| QR code assignments | ERP App (Warehouse) |
| Repair job creation and completion | ERP App (Workshop) |
| ERP inspection results and grades | Inspector App (ERP flow) |
| Auction inspection results | ERP App (Auctions) |
| Inventory audit results | ERP App (Warehouse) |

---

### 3. Firebase

**What is it?**
Firebase is a cloud service used for two critical functions: storing inspection templates and providing real-time configuration updates.

**What the app gets from Firebase:**

| Data | Description |
|------|-------------|
| **Inspection templates** | The structured templates that define what inspectors check (groups, points, damage types, severities). Templates are cached locally so inspections can work offline. |
| **Site configuration** | General app settings, feature flags, and operational parameters. Called "SiteData" internally. |
| **ERP configuration** | Settings specific to ERPNext-integrated features. Called "ErpSiteData." Controls which form fields appear, which features are enabled, and how the ERP app behaves. |
| **Push notification tokens** | Firebase Cloud Messaging (FCM) handles push notification delivery. |

**How template updates work:**
1. Operations team updates a template in Ta7akum
2. The update is pushed to Firebase
3. Next time you open the app or perform a manual sync, the app downloads the latest templates
4. Updated templates apply to all future inspections

> **Tip**: If you notice your inspection template looks different or has new points, it's because the operations team updated it in Firebase. This is normal and expected.

---

## How Photos Are Uploaded

**What is this?**
Photos are the largest data the app handles. They follow a specific upload path for performance and reliability.

**The upload flow:**

```
Camera → Local Storage → Upload Queue → S3 (Cloud Storage) → Ta7akum/ERPNext
```

| Step | What Happens |
|------|-------------|
| 1. **Capture** | Photos are saved to your device's local storage |
| 2. **Queue** | When you submit, photos enter the upload queue |
| 3. **S3 Upload** | Photos are uploaded directly to Amazon S3 (cloud storage) for speed — they don't pass through the main server |
| 4. **Server notification** | After S3 upload, the app notifies Ta7akum or ERPNext that photos are ready |
| 5. **Processing** | Background removal, resizing, and optimization happen server-side |

**Why this matters:**
- Large photo uploads don't block other app operations
- If an upload fails, it stays in the queue and retries automatically
- You can continue working on other tasks while photos upload in the background

---

## Understanding ErpSiteData (Dynamic Configuration)

**What is this?**
ErpSiteData is a configuration system that controls which features, form fields, and options appear in the ERP App. It's managed by the operations team in ERPNext and synced to the app automatically.

**In practical terms, ErpSiteData controls:**
- Which inspection form sections appear for different car types
- Which repair categories are available in the workshop
- Which warehouse locations are shown
- Whether certain fields are required or optional
- Which VIN validation rules apply

**Why you should know about this:**
If a form field is missing, a feature doesn't appear, or a dropdown has different options than expected — it's likely because ErpSiteData was updated. Contact your manager if something looks wrong.

---

## Environments (What Field Staff Should Know)

The app connects to different backend servers depending on the version installed on your device:

| Environment | When Used | What It Means for You |
|------------|-----------|---------------------|
| **Production** | Your daily work | Live data, real cars, real operations. Everything you do here counts. |
| **Pre-Production** | Before releases | Used by QA team to test new features. You'll never use this unless asked by IT. |
| **QA** | Testing | Development testing. Never used by field staff. |
| **Dev** | Development | For engineers only. |

**Important:**
- The environment is determined by the app version installed on your device via MDM
- You cannot change the environment yourself
- If you see test data or things look wrong, your device may have a test version — contact IT

---

## Push Notifications — How They Work

**What is this?**
Push notifications keep you informed about task changes without having to open the app.

**The notification flow:**
1. An event occurs in Ta7akum or ERPNext (new task, status change, rejection, etc.)
2. The backend sends a notification to **Firebase Cloud Messaging (FCM)**
3. FCM delivers the notification to your device
4. Tapping the notification opens the app and navigates directly to the relevant screen

**Notification routing:**
The app uses **deep linking** to navigate you to the right screen when you tap a notification. For example:
- A "New Inspection Task" notification takes you to the task detail screen
- A "Rejection" notification takes you to the rejected listing
- A "Waiver Approved" notification takes you to the repair job

**If notifications aren't working:**
1. Check that notifications are enabled for Syarah Ops in your device settings
2. Check your internet connection
3. Restart the app
4. Contact IT if the issue persists

---

## Common Sync Issues & Troubleshooting

| Issue | Likely Cause | What to Do |
|-------|-------------|-----------|
| **Task list not updating** | Poor internet or server sync delay | Pull down to refresh. Check your connection. |
| **Photos stuck in upload queue** | Weak internet or large file size | Connect to Wi-Fi and retry from Upload Queue. |
| **"Cannot connect to server"** | No internet or server maintenance | Check internet. If working, the server may be under maintenance — try again in 30 minutes. |
| **Form fields missing** | ErpSiteData configuration change | Contact your manager. The configuration may have been updated. |
| **Wrong inspection template** | Template update in progress | Force-sync from settings (More → Sync). If still wrong, contact operations. |
| **QR code not recognized** | QR sticker damaged or unregistered | Try VIN Scanner as fallback. If the car is new, assign a QR code first. |
| **Notification not received** | FCM delivery issue | Check notification settings. Restart the app. Clear notification cache. |

---

## Business Rules

| Rule | Description |
|------|-------------|
| **System separation** | The Inspector/Photographer Apps talk to Ta7akum (Syarah API). The ERP App talks to ERPNext. They are separate systems with separate databases. |
| **Offline vs. online** | Inspection and photography tasks can work offline (data cached locally). Warehouse and workshop operations require an active connection to ERPNext. |
| **Data flow direction** | Data primarily flows FROM the app TO the backends. The app fetches tasks and configuration, then sends back results. |
| **Environment integrity** | Never mix environments. If you see test data in your production app, contact IT immediately. |
| **Upload priority** | Inspection data uploads take priority over photo uploads in the queue system. This ensures inspection results reach the backend even on slow connections. |

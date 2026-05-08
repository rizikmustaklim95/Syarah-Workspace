# Doc 10 — Platform Infrastructure & System Reference

> **Audience**: All Users, Technical Support, Operations Managers  
> **Last verified against**: `syarahops` codebase — `login/` (LogInScreen 34KB, SwitchProfileScreen 12KB), `deeplink/` (DeepLinkHandler 27KB), `notification/` (NotificationScreen 36KB), `home/dashboard/` (HomeScreen 25KB, more/HomeMoreTab 28KB, insight/HomeInsightTab 27KB, InspectionUploadQueueListScreen 49KB, UploadQueueListScreen 25KB), `splash/`, `customersupport/`, `productivity/`

---

## What This Document Covers

This document covers the infrastructure and system-level features of Syarah Ops — authentication, deep links, push notifications, upload queues, the home dashboard, network monitoring, and other system utilities. These are the foundational services that support all operational modules documented in Docs 02–08.

---

## 1. Login & Authentication (34 KB Screen, 21 KB ViewModel)

### The Login Screen

The **Login Screen** (`LogInScreen.kt` — 34 KB) is one of the most substantial screens in the app. It handles:

- **Google Sign-In**: Authentication uses Google OAuth via `webClientId` configured per environment (see Doc 09). Users sign in with their Syarah Google Workspace credentials.
- **Environment Selection**: In debug and test builds, a selector appears allowing developers to choose Dev, QA, PreProd, or Custom environments. In release builds, the app automatically connects to production.
- **Session Restoration**: If a valid session exists, the app attempts to restore it without requiring re-authentication.
- **Error Handling**: Network failures, invalid credentials, and session expiry each produce specific error messages with retry options.

### Profile Switching (12 KB Screen, 4 KB ViewModel)

The **Switch Profile Screen** allows users with multiple roles to change their active profile without logging out.

**How It Works**:
1. Access via the **More** tab → "Switch Profile."
2. A list of available profiles appears (e.g., "Photographer," "Inspector," "Warehouse Staff").
3. Tap a profile to switch.
4. The bottom navigation bar reconfigures to show the new role's tabs (see Doc 01, Section 4).
5. All data relevant to the new role is loaded.

**Why It Matters**: Field staff who perform multiple functions (e.g., an inspector who also does photography) can switch contexts without the overhead of logging out and back in.

---

## 2. Deep Links (27 KB Handler)

The **DeepLinkHandler** (`DeepLinkHandler.kt` — 27 KB) is the central routing engine for URL-based navigation. It allows Syarah Ops to respond to links from push notifications, emails, or external systems.

### Supported Deep Link Destinations

| Deep Link Path | Destination | Description |
|---------------|-------------|-------------|
| `Insights` | Insight Tab | Home dashboard |
| `Tasks` | Tasks Tab | Photography task list (and Inspection Tasks, shared path) |
| `Appointments` | Appointments Tab | Inspector's appointment schedule |
| `Inspections` | Inspections Tab | Inspection history |
| `Posts` | Posts Tab | Car posts by category |
| `Reports` | Reports Tab | Performance reports |
| `board` | Posts Tab | Alternative path for Posts (legacy) |
| Subpaths | Screen within tab | Navigate to specific sections (e.g., `Posts/completed`) |

### How Deep Links Work

1. **Link received**: Via push notification tap, URL scheme, or universal link.
2. **Parsing**: The handler extracts the path and sanitizes it (lowercase, splits on `/`).
3. **Tab matching**: Maps the path to a `HomeScreenTab` using the `fromName()` method.
4. **Navigation**: Opens the app to the correct tab and optional sub-screen.
5. **Subpath handling**: Paths like `Posts/rejected` navigate to the Posts tab with "rejected" category pre-selected.

### Deep Link Format

```
syarahops://navigate/{tab_name}/{optional_subpath}
```

For example:
- `syarahops://navigate/Posts` → Opens Posts tab
- `syarahops://navigate/Tasks/pending` → Opens Tasks tab, filtered to pending
- `syarahops://navigate/Appointments` → Opens Appointments tab

---

## 3. Push Notifications (36 KB Screen, 16 KB ViewModel)

### The Notification Screen

The **Notification Screen** (`NotificationScreen.kt` — 36 KB) provides a full notification center.

**What You See**:
- **Notification list**: All notifications in reverse chronological order.
- **Unread indicators**: Bold/highlighted text for unread notifications.
- **Notification card details**: Title, message, timestamp, and type icon.
- **Tap navigation**: Tapping a notification navigates to the relevant screen (deep link).

### Notification Filtering (9 KB Sheet, 8 KB ViewModel)

The **Notification Filter Bottom Sheet** provides advanced filtering:

| Filter | Description |
|--------|------------|
| **Type** | Task, Inspection, Appointment, System |
| **Status** | Read, Unread |
| **Date range** | Filter by notification date |

### Push Notification Infrastructure

Push notifications are delivered via **Firebase Cloud Messaging (FCM)**:
1. The app registers a device token with the Syarah REST API during login.
2. The backend sends push notifications to specific users based on events (task assigned, appointment scheduled, post rejected, etc.).
3. Notifications include deep link data so tapping navigates to the right screen.
4. The bell icon on the home screen shows an unread count badge.

---

## 4. The Home Dashboard (25 KB Screen, 8 KB ViewModel)

The **Home Dashboard** orchestrates the entire home screen experience, managing tab navigation, the bottom bar, and role-based rendering.

### Tab Orchestration

The dashboard dynamically renders different tab sets based on the user's role profile:

| Profile | Tabs Shown |
|---------|-----------|
| Photographer | Insight → Tasks → Posts → Reports → More |
| Inspector (with appointments) | Insight → Appointments → Inspection Tasks → Inspections → More |
| Inspector (no appointments) | Insight → Inspection Tasks → Inspections → More |
| Common | Insight → More |

Tab switching is instant — no network calls are needed to switch between tabs.

---

## 5. The Insight Tab (27 KB Tab, 10 KB ViewModel)

The **Insight Tab** is the default landing screen for all users. It shows performance metrics and quick actions relevant to the user's role.

### For Photographers
- Tasks completed today.
- Posts submitted and approved/rejected ratios.
- Photo upload counts.
- Quick action buttons (including "Add Car" shortcut).

### For Inspectors
- Inspections completed today.
- Pending appointments count.
- Inspection upload queue status.
- Completion rate metrics.

### Add Car Bottom Sheet

The Insight tab includes an **Add Car Option Modal Bottom Sheet** that provides a shortcut to the photography Add Car flow (Doc 04) directly from the dashboard, without navigating through the Tasks tab.

### Sticky Notifications (6 KB)

The **Sticky Notification Bottom Sheet** displays persistent announcements or alerts that the operations team needs to see. Unlike push notifications that can be dismissed, sticky notifications remain visible until acknowledged. Used for:
- System maintenance announcements.
- Policy changes.
- Critical operational alerts.

---

## 6. The More Tab (28 KB Tab, 24 KB ViewModel)

The **More Tab** is the system utilities hub, providing access to tools that don't have dedicated tabs.

### What's Available in More

| Item | Description |
|------|------------|
| **Upload Queue** | Photo upload queue management (see Section 7) |
| **Inspection Upload Queue** | Inspection data upload management (see Section 7) |
| **Switch Profile** | Change active role profile |
| **VIN Check** | Standalone VIN scanning tool (Doc 08) |
| **Car Stock** | Warehouse operations (Doc 05) |
| **Workshop** | Repair operations (Doc 06) |
| **Auctions** | Auction browsing and inspection (Doc 07) |
| **Productivity** | Performance metrics |
| **Network Monitor** | Real-time connectivity status |
| **Customer Support** | In-app help center |
| **Settings** | App preferences |
| **Logout** | Sign out (with pending upload warning) |

### Pending Upload Warning (6 KB)

When a user tries to log out while uploads are still pending, the **Pending Uploads Session Out Dialog** appears:

- Shows count of pending uploads (photos and inspection data).
- Warns that logging out may cause data loss.
- Options: "Wait" (cancel logout) or "Logout Anyway" (proceeds with data loss risk).

---

## 7. Upload Queues

Syarah Ops has **two separate upload queue systems**, each managing different types of data:

### Photo Upload Queue (25 KB Screen, 10 KB ViewModel)

The **Upload Queue List Screen** manages all pending photo uploads:

| Feature | Description |
|---------|------------|
| **Pending uploads** | Shows photos waiting to upload |
| **In-progress** | Upload progress indicator per photo |
| **Failed** | Photos that failed to upload, with retry option |
| **Completed** | Successfully uploaded photos |
| **Bulk retry** | Retry all failed uploads at once |
| **Individual retry** | Retry a specific failed photo |

Photos queue up when:
- Capturing evidence during inspections (damage photos).
- Taking car photos during photography tasks.
- Network connectivity is poor or unavailable.

### Inspection Upload Queue (49 KB Screen, 14 KB ViewModel)

The **Inspection Upload Queue** is the **largest single screen in the entire app** (49 KB). It handles inspection data submissions:

| Feature | Description |
|---------|------------|
| **Pending inspections** | Completed inspections awaiting upload |
| **Component tracking** | Individual tracking for each inspection component (data, each photo, each damage point) |
| **Granular status** | Each component shows its own upload status |
| **Automatic retry** | Failed uploads are retried when connectivity returns |
| **Progress indicators** | Visual upload progress for active uploads |
| **Session protection** | Warns before logout if inspections are pending |

### Why Two Queues?

Photos and inspection data have different characteristics:
- **Photos** are binary files uploaded to S3 via pre-signed URLs.
- **Inspection data** is a complex JSON payload submitted to the Syarah REST API.
- They need different retry strategies, error handling, and progress tracking.

---

## 8. Productivity Module (12 KB Screen, 7 KB ViewModel)

The **Productivity Screen** provides detailed performance analytics beyond what the Insight tab shows. It includes:

- Detailed task completion metrics over configurable time periods.
- Performance comparisons (today vs. yesterday, this week vs. last week).
- Efficiency metrics (average time per task/inspection).
- Links to detailed reports on Ta7akum.

**Screen Effects** (1 KB) handle navigation after user interactions (e.g., opening a specific report on Ta7akum).

---

## 9. Network Monitor (1 KB Screen)

The **Network Monitor Screen** provides real-time visibility into the app's connectivity status:

- **Connection type**: WiFi, cellular, or offline.
- **Backend reachability**: Whether the Syarah REST API and ERPNext can be reached.
- **Latency indicators**: Response time to each backend.

This is essential for field staff working in areas with poor connectivity (remote sites, underground parking).

---

## 10. Customer Support (3 KB Screen, 3 KB ViewModel)

The **Customer Support Web View** provides an embedded web-based help center:

- Opens an in-app web view to the Syarah support portal.
- Accessible from the **More** tab.
- Provides FAQs, contact methods, and issue reporting.

---

## 11. Splash Screen (4 KB)

The **Splash Screen** handles app initialization:

1. **Displays loading indicator** while the app starts.
2. **Environment detection**: Determines the current build type and selects appropriate environments for both REST and ERP backends.
3. **Session check**: Verifies if a valid authentication session exists.
4. **Routing**:
   - Valid session → Home Screen with role-appropriate tabs.
   - No session → Login Screen.
   - Custom environment mode → Environment selection prompt.

---

## 12. Microsoft Clarity Analytics

Syarah Ops integrates **Microsoft Clarity** for session recording and behavioral analytics:

| Setting | Value |
|---------|-------|
| **Project ID** | `u2yzf6qrx2` |
| **Scope** | All environments (same project ID across Dev/QA/PreProd/Prod) |
| **Capabilities** | Session recordings, heatmaps, click maps, scroll maps |

Clarity helps the product team understand:
- Which screens field staff spend the most time on.
- Where users encounter friction or confusion.
- How different roles navigate the app.
- Which features are most/least used.

---

## 13. Infrastructure Flow Map

```
App Launch
  └─→ Splash Screen (4KB)
       ├─→ Environment Detection (build type → REST + ERP env)
       ├─→ Session Check
       │     ├─→ Valid → Home Screen
       │     └─→ Invalid → Login Screen (34KB)
       │           ├─→ Google Sign-In
       │           ├─→ Environment Selection (debug/test builds)
       │           └─→ Success → Home Screen
       │
       └─→ Home Screen (25KB Dashboard)
            ├─→ Bottom Navigation (role-based tabs)
            │     ├─→ Insight Tab (27KB) — metrics, quick actions
            │     │     ├─→ Add Car Bottom Sheet → Photography (Doc 04)
            │     │     └─→ Sticky Notifications (6KB)
            │     │
            │     ├─→ [Role-specific tabs] → See Docs 02-07
            │     │
            │     └─→ More Tab (28KB)
            │           ├─→ Upload Queue (25KB) — photo uploads
            │           ├─→ Inspection Upload Queue (49KB) — inspection data
            │           ├─→ Switch Profile (12KB) → role change
            │           ├─→ VIN Check → Doc 08
            │           ├─→ Car Stock → Doc 05
            │           ├─→ Workshop → Doc 06
            │           ├─→ Auctions → Doc 07
            │           ├─→ Productivity (12KB) → reports
            │           ├─→ Network Monitor (1KB) — connectivity status
            │           ├─→ Customer Support (3KB) — help center
            │           └─→ Logout → Pending Upload Warning (6KB)
            │
            ├─→ Notification Bell
            │     └─→ Notification Screen (36KB)
            │           ├─→ Filter (9KB) — type, status, date
            │           └─→ Tap → Deep Link → Target Screen
            │
            └─→ Deep Link Handler (27KB)
                  └─→ URL → Parse → Tab Match → Navigate
                        ├─→ Insights, Tasks, Appointments
                        ├─→ Inspections, Posts, Reports
                        └─→ Subpaths → specific sections
```

---

## 14. Key System Rules

| Rule | Detail |
|------|--------|
| **Google OAuth** | Authentication uses Google Workspace credentials via the `webClientId` configured per environment. No username/password login. |
| **Profile switching preserves session** | Switching roles doesn't require re-authentication — only the tab configuration and data context change. |
| **Deep links support subpaths** | Links like `Posts/rejected` navigate to the tab AND pre-select a category, enabling targeted notification routing. |
| **49KB inspection queue** | The Inspection Upload Queue is the largest screen in the app — reflecting the complexity of tracking multi-component inspection submissions. |
| **Two queue systems** | Photos and inspection data use separate upload queues with different retry strategies, error handling, and tracking granularity. |
| **Logout protection** | Pending uploads trigger a warning dialog before allowing sign-out, preventing accidental data loss. |
| **Sticky ≠ push** | Sticky notifications persist on the Insight tab and cannot be swiped away. Push notifications appear in the notification center and can be read/dismissed. |
| **Clarity across environments** | The same Clarity project ID (`u2yzf6qrx2`) is used across all environments, meaning all session data flows to a single analytics project. |
| **Splash routing** | The splash screen determines whether to show Login or Home based on session validity — there's no "loading" state visible to users if a session exists. |
| **Network monitor for field ops** | The Network Monitor provides real-time connectivity feedback — critical for field staff in low-connectivity areas. |

---

*Verified against: `syarahops` repository — `login/` (LogInScreen.kt 34KB, LogInViewModel.kt 21KB), `login/switchprofile/` (SwitchProfileScreen.kt 12KB, SwitchProfileViewModel.kt 4KB), `deeplink/` (DeepLinkHandler.kt 27KB), `notification/` (NotificationScreen.kt 36KB, NotificationViewModel.kt 16KB, NotificationFilterBottomSheet.kt 9KB, NotificationFilterViewModel.kt 8KB), `home/dashboard/` (HomeScreen.kt 25KB, HomeViewModel.kt 8KB), `home/dashboard/insight/` (HomeInsightTab.kt 27KB, HomeInsightViewModel.kt 10KB, bottomsheets/AddCarOptionModalBottomSheet.kt), `home/dashboard/more/` (HomeMoreTab.kt 28KB, HomeMoreViewModel.kt 24KB, InspectionUploadQueueListScreen.kt 49KB, InspectionUploadQueueListViewModel.kt 14KB, UploadQueueListScreen.kt 25KB, UploadQueueListViewModel.kt 10KB, MoreScreen.kt 1KB, NetworkMonitorScreen.kt 1KB, PendingUploadsSessionOutDialog.kt 6KB), `home/dashboard/stickynotification/` (StickyNotificationBottomSheet.kt 6KB), `productivity/` (ProductivityScreen.kt 12KB, ProductivityViewModel.kt 7KB, HandleScreenEffects.kt 1KB), `splash/` (SplashScreen.kt 4KB), `customersupport/` (CustomerSupportWebViewScreen.kt 3KB, CustomerSupportWebViewModel.kt 3KB), `models/HomeScreenTab.kt` (4 tab configurations), `core/domain/models/AppEnvironment.kt` (CLARITY_PROJECT_ID="u2yzf6qrx2").*

# Set App Version (Android)

**What is this?**
The **Set Android Version** module allows you to control the update experience for the Syarah Ops mobile application. When the engineering team releases a new version of the app to the Google Play Store, this screen allows you to tell the backend how to handle users who are still on older versions. You can choose to show them an optional "Soft Update" prompt, or a mandatory "Force Update" screen that blocks them from using the app until they upgrade.

**When do I use this?**
*   When a new version of the Syarah Ops app is released to the Play Store and you want to encourage users to download it (Soft Update).
*   When a critical bug is fixed or a breaking backend API change occurs, and you *must* prevent users on older, broken versions from continuing to work (Force Update).

---

## Step-by-Step Guide

### 1. Updating App Version Thresholds
> [!IMPORTANT]
> **Coordinate with Engineering**
> Before changing these numbers, you must confirm with the engineering team that the new version is actually live and available for download on the Google Play Store. Forcing an update before the app is available will completely block your operations team from working.

1. Navigate to **Ta7akum > Site Settings > Set Android Version**.
2. **Review current settings:** You will see fields for the current version, minimum supported version, and thresholds.
3. **Set the Soft Update Version:**
    *   Enter the version number (e.g., `1.2.5`).
    *   *Result:* Any inspector using a version older than `1.2.5` will see a pop-up saying an update is available, but they can tap "Dismiss" and continue their work.
4. **Set the Force Update Version:**
    *   Enter the version number (e.g., `1.2.0`).
    *   *Result:* Any inspector using a version older than `1.2.0` will see a full-screen prompt telling them they *must* update. They will not be able to dismiss this screen and cannot use the app until they update via the Play Store.
5. Save your changes. The new rules take effect the next time an inspector opens the app.

---

## How It Works in the App

When the Syarah Ops app launches, it silently checks these settings:

| Inspector's App Version | What Happens |
|----------|---------------|
| **Equal to or higher** than current | Normal operation, no interruptions. |
| **Below Soft Update**, but above Force | Shows an optional update dialog. The inspector can dismiss it. |
| **Below Force Update** | Shows a mandatory update screen. The app is locked until updated. |

---

## Important Notes

> [!WARNING]
> **Business Impact of Force Updates**
> Use "Force Update" carefully. If inspectors are in the field with poor internet connection, forcing a large app update might stop them from completing an ongoing inspection. Only force updates for critical security patches or breaking API changes.

> [!NOTE]
> **Version Formatting**
> Version numbers must match the exact semantic versioning format provided by the engineering release notes (e.g., `2.1.0`).

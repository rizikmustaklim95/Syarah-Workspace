# Wakalat Management

**What is this?**
**Wakalat Management** is the module for managing authorized dealers (Wakeel / وكيل) in Saudi Arabia. A Wakeel is the official representative for a specific car brand (e.g., Abdul Latif Jameel for Toyota, Wallan for Hyundai). This module links the Wakeel to a specific Car Make, its Origin (e.g., Saudi, Gulf), and assigns the appropriate Syarah Warranty programs to them.

**When do I use this?**
*   When a new authorized dealer enters the market.
*   When Syarah launches a new warranty program and needs to link it to specific authorized dealers.
*   When a dealership loses its authorized status and needs to be deactivated.

---

## Step-by-Step Guide

### Adding a New Wakeel
1. Navigate to **Ta7akum > Site Settings > Wakalat Management**.
2. Click **Create Wakalat**.
3. Enter the **Name (Arabic)** and **Name (English)**. These names *must be unique* across the entire system.
4. Select the **Origin** (e.g., Saudi, Gulf, Chinese).
5. Select the **Make** (e.g., Toyota, Hyundai).
6. **Assign Warranties**: Based on the Origin you selected, the **Warranty** dropdown will populate with eligible Syarah warranty programs. Select all that apply.
7. Set **Status** to **Active**.
8. Click **Save**.

### Editing a Wakeel
1. Find the Wakeel in the list and click **Update**.
2. If you change the **Origin**, the **Warranty** dropdown will dynamically refresh to show only warranties that match the new origin.
3. Click **Save**.

---

## Important Notes

> [!WARNING]
> **Warranty Origin Filtering**
> The warranties available in the dropdown are strictly filtered by the car's Origin. You cannot attach a warranty meant for a "Saudi" origin car to a Wakeel marked as "Gulf" origin.

> [!IMPORTANT]
> **Offline Sync for Syarah Ops**
> Any changes made here (status, origin, names) are instantly synced to Firebase. This ensures that inspectors and photographers using the Syarah Ops mobile app always have the most up-to-date list of dealerships, even when working offline.

> [!CAUTION]
> **Avoid Deletion**
> While there is a "Delete" button on the detail page, **do not use it** unless a record was created by mistake just moments ago. Deleting a Wakeel that is already linked to active car listings or specs templates will corrupt the database. Always use the Status dropdown to Deactivate them instead.

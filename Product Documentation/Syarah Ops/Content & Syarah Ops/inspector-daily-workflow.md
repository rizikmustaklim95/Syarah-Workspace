# Inspector Daily Workflow

## Overview

This document describes the typical daily workflow of a Syarah inspector, from receiving tasks to completing inspections and uploading results.

---

## Daily Workflow

### 1. Start of Day — Login & Sync

1. Inspector opens the **Syarah Ops** app
2. Logs in with their inspection user credentials
3. App syncs latest data from Firebase:
   - Updated inspection templates
   - Updated inspection points and groups
   - Updated branch information
   - Any new configuration changes
4. App downloads the day's task queue from ERP

### 2. Task Queue Review

The inspector sees their assigned tasks for the day, including:

| Info | Description |
|------|-------------|
| **Car Details** | Make, Model, Year |
| **Dealer/Owner** | Dealer name or individual seller |
| **Location** | Branch, dealer address, or customer location |
| **Appointment Time** | Scheduled inspection time |
| **Priority** | Normal, High, Urgent |
| **Task Type** | Full Inspection, Quick Check, Re-Inspection |

### 3. Navigate to Location

- Inspector navigates to the car location (branch, dealer, or customer address)
- For individual sellers, the inspector calls the customer via **Ziwo** (number masking — neither party sees the other's real phone number)

### 4. Start Inspection

1. Inspector selects the task and taps "Start Inspection"
2. The inspection template loads with all groups and points
3. Inspector follows the template section by section:

   **a. Exterior Inspection**
   - Walk around the car, checking each exterior point
   - Record findings (Original, Repainted, Replaced, Damaged)
   - Attach severity levels to damages
   - Take photos of each damage found

   **b. Interior Inspection**
   - Check seats, dashboard, electronics, controls
   - Record condition findings
   - Take interior photos

   **c. Mechanical Inspection**
   - Check engine bay, fluids, belts
   - Listen for unusual sounds
   - Check transmission response

   **d. Road Test (if applicable)**
   - Test drive the vehicle
   - Evaluate braking, steering, acceleration
   - Check for vibrations or unusual behaviour

   **e. Documentation Check**
   - Verify registration card
   - Check insurance status
   - Record VIN and verify against documents

### 5. Complete Inspection

1. Inspector reviews all completed points
2. Ensures all required points have been filled
3. Ensures all required photos are attached
4. Taps "Submit Inspection"
5. Data is uploaded to the server:
   - Inspection results → MySQL database
   - Photos → S3 storage
   - Change logs → MongoDB

### 6. Post-Inspection

- ERP task status is updated to "Complete"
- The car's data feeds into **Pending Inventory** in Ta7akum
- Content moderator can now review the inspection and listing
- Inspector moves to the next task in their queue

---

## Offline Mode

If the inspector loses internet connectivity:

1. All inspection template data is available offline (cached from Firebase)
2. Inspector can continue filling out the inspection form
3. Photos are saved locally on the device
4. When connectivity is restored:
   - Queued data is automatically uploaded
   - Photos are batch-uploaded to S3
   - ERP is updated with the completed status

---

## End of Day

- All tasks should be either completed or rescheduled
- Any incomplete tasks remain in the queue for the next day
- The app syncs any remaining data

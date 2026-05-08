# Users Groups

**What is this?**
A **User Group** is a custom list of staff members (like a specific team of Photographers or Inspectors). It allows you to group people together so you can send push notifications to all of them at once, instead of selecting them one by one.

**When do I use this?**
- When you want to send a manual broadcast message to a specific team (e.g., "All Riyadh Inspectors").
- When you want to set up an automated alert that notifies a specific team whenever a certain event happens.

## Step-by-Step: How to Manage User Groups

### 1. Create a New Group
1. Go to **Ta7akum → Content → Notification → Users Groups**.
2. Click **Create Fcm Group**.
3. Fill in the details:
   - **Name**: Give the group a clear name (e.g., "Jeddah Photographers").
   - **Model Type**: Select which app the users belong to.
     - Select `Admin` for users using the **Photographer App**.
     - Select `InspectionUsers` for users using the **Inspection App**.
     > [!IMPORTANT]
     > You cannot mix Photographers and Inspectors in the same group.
   - **Users**: Select the specific users you want to add to the group. The list will update automatically based on the App you chose.
   - **Status**: Set to **Active** so the group can be used immediately.
4. Click **Save**.

### 2. Update an Existing Group
1. Find the group in the list and click the **Update** icon.
2. You can rename the group, add or remove users, or change its status.
> [!WARNING]
> **Do not change the Model Type** of a group if it is already being used in active notifications, as this will break the notification delivery.

### 3. Deactivate a Group
You cannot permanently delete a group to preserve historical records, but you can deactivate it so it can no longer be used.
1. Find the group in the list and click the **Delete** icon.
2. This will change the group's status to **Inactive**.
3. Inactive groups will no longer appear when setting up new notifications.

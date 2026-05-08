# Inspection Branches

**What is this?**
The **Inspection Branches** module manages the physical locations (branches) where Syarah performs car inspections.

**When do I use this?**
Use this module when you need to:
- Open a new inspection branch and add it to the system.
- Temporarily close or suspend operations at a specific branch.
- Ensure that field staff (inspectors and photographers) are assigned to the correct physical location for their daily tasks.

---

## Step-by-Step Guide

### How to Create a New Branch
1. Go to **Ta7akum**.
2. Navigate to **Inspection Module** in the sidebar.
3. Click on **Inspection Branches**.
4. Click the **Create** button.
5. Fill in the necessary details:
   - **ERP ID:** (Required) This links the branch to the main scheduling system.
   - **Name (AR):** (Required) The Arabic name of the branch.
   - **Name (EN):** (Optional) The English name.
   - **Status:** Set to **Active**.
6. Click **Save**.

### How to Deactivate a Branch
If a branch is temporarily closed, you should deactivate it rather than delete it.
1. Find the branch in the list and click **Update**.
2. Change the **Status** from Active to **Inactive**.
3. Click **Save**.
*(Note: Inactive branches will no longer receive new task assignments).*

### How to Delete a Branch
1. Find the branch in the list and click **Delete**.

> [!WARNING]
> This is a permanent action. If you delete a branch, any inspectors or photographers currently assigned to it will lose their branch assignment. It is usually safer to mark a branch as "Inactive" instead.

---

## Important Notes

> [!TIP]
> **Mobile App Sync**
> Active branches are automatically synced to the Syarah Ops mobile app so that field staff can select them even if their phones are temporarily offline.

> [!IMPORTANT]
> **ERP Connection**
> The ERP ID is crucial. Without a correct ERP ID, the branch cannot receive scheduled tasks from the main system.

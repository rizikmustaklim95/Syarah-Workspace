# Sub-Cities

**What is this?**
The **Sub-Cities** module manages satellite towns and distinct administrative sub-regions that fall under a main city's umbrella. While *Areas* represent neighborhoods within the city limits, *Sub-Cities* represent completely separate towns that belong to the larger city's region (e.g., Riyadh is the City; Kharj and Dawadmi are Sub-Cities).

**When do I use this?**
*   When Syarah expands services to satellite towns that don't need their own complex shipping matrix, but need to be distinct from regular city neighborhoods.

---

## Step-by-Step Guide

### Adding a Sub-City
1. Navigate to **Ta7akum > Site Settings > Cities Admin > Sub-City**.
2. Click **Create Sub-City**.
3. Select the parent **City** from the dropdown (e.g., Riyadh).
4. Enter the **Name (Arabic)** (e.g., الخرج).
5. Enter the **Name (English)** (e.g., Al-Kharj).
6. Set the status to **Active (1)**.
7. Click **Save**.

---

## Important Notes

> [!CAUTION]
> **Hard Deletion**
> Unlike Cities and Areas (which are only hidden/soft-deleted), deleting a Sub-City **permanently removes it from the database**. Do not delete a Sub-City if there are active cars or historical transactions linked to it.

> [!WARNING]
> **No Offline Mobile Sync**
> Unlike Areas, Sub-Cities are **not** synced to Firebase for the Syarah Ops mobile app. They are primarily used for web and administrative sorting.

> [!NOTE]
> **User Tracking**
> The system strictly logs which admin created and last updated each Sub-City for auditing purposes.

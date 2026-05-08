# Areas

**What is this?**
The **Areas** module manages the neighborhoods and districts within a city. This is the second level of the Syarah location hierarchy (City -> Area). Areas are used for precise location tagging of car listings and inspection appointments.

**When do I use this?**
*   When expanding Syarah's service coverage to new neighborhoods within an existing city.
*   When an inspector's operational zone changes and new areas need to be added to the system for them to cover.
*   When users report that their specific neighborhood is missing from the Syarah.com search filters or the sell-your-car form.

---

## Step-by-Step Guide

### Adding a New Area
1. Navigate to **Ta7akum > Site Settings > Cities Admin > Areas**.
2. Click **Create Area**.
3. Select the **City** from the dropdown. *Note: Only "Active" cities will appear in this list.*
4. Enter the **Name (Arabic)** (e.g., حي الملقا). This is required.
5. Enter the **Name (English)** (e.g., Al-Malqa). This is highly recommended for users browsing in English.
6. Ensure **Status** is set to **Active (1)**.
7. Click **Save**.

### Editing or Deactivating an Area
1. Find the Area in the list and click **Edit**.
2. To correct a typo, update the name fields.
3. To remove an area from public view, change the **Status** to **Inactive (0)**.
> [!IMPORTANT]
> **Soft Deletion**
> Areas are never permanently deleted (hard deleted). They are only hidden via the Inactive status to preserve historical data for past inspections and old car listings.
4. Click **Save**.

---

## Important Notes

> [!NOTE]
> **Immediate Cache Clearing**
> Whenever you create, edit, or deactivate an Area, the system automatically clears the cache. This ensures your changes are immediately visible on Syarah.com and the mobile app.

> [!WARNING]
> **Offline Sync for Inspectors**
> Areas are synced to the Syarah Ops mobile app so inspectors can use them offline. However, an Area will **only** sync to Firebase if its parent City is also eligible for syncing (i.e., the city is active and has assigned dealers). If an Area is missing in the Ops App, check the parent City's configuration first.

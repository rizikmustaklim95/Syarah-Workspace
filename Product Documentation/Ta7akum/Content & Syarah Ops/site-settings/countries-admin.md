# Countries Admin

**What is this?**
The **Countries Admin** module manages the list of manufacturing countries associated with car brands (Makers). For example, Toyota is linked to Japan, and Ford is linked to the USA. 

**When do I use this?**
*   When you are adding a brand-new car manufacturer to the platform, and their country of origin does not currently exist in the system.
*   When you need to fix a typo in a country's name.

---

## Step-by-Step Guide

### Adding a New Country
1. Navigate to **Ta7akum > Site Settings > Countries Admin**.
2. Click **Create C Make Country**.
3. Enter the **Name (Arabic)** (e.g., اليابان).
4. Enter the **Name (English)** (e.g., Japan).
5. Set the **Status** to **Active (1)**.
6. Click **Save**.

### Editing or Deactivating a Country
1. Find the country in the list and click the **Update** icon.
2. Fix any typos in the names.
3. To hide a country so it can no longer be assigned to new car makers, change the **Status** to **Inactive (0)**.
4. Click **Save**.

---

## Important Notes

> [!IMPORTANT]
> **Dropdown Visibility**
> The only purpose of this module is to populate the "Country" dropdown menu when you are creating a new Car Maker in the Makers & Models module. If a country is marked as Inactive (0), it will not appear in that dropdown.

> [!CAUTION]
> **No Permanent Deletion**
> You cannot permanently delete a country. You can only deactivate it. This prevents the system from breaking existing car brands that are already linked to that country.

> [!NOTE]
> **Duplicate Protection**
> The system does *not* automatically block you from creating duplicate country names. Always search the list first to ensure the country doesn't already exist before creating a new one.

# Colors Tool

**What is this?**
The **Colors Tool** manages the master list of car colors available across the Syarah platform. Every color that appears in car listings, filters, and search results on Syarah.com is defined here. Each color record includes both Arabic and English names, plus a hex color code to display a visual color swatch.

**When do I use this?**
*   When a new car model is released with a unique color that isn't currently available in the system.
*   When standardizing color names across the platform (e.g., changing "Light Blue" to just "Blue" or adding specific manufacturer colors).

---

## Step-by-Step Guide

### Adding a New Color
1. Navigate to **Ta7akum > Site Settings > Colors**.
2. Click the **Create Color** button.
3. Fill in the **Color Name (AR)** (e.g., أبيض, أسود).
4. Fill in the **Color Name (EN)** (e.g., White, Black).
5. Enter the **Hex Color** code (e.g., `#FFFFFF`). You can use the color picker or type the hex code manually.
6. **Status** is set to **Active (1)** by default.
7. Click **Save**.

### Editing an Existing Color
1. On the Colors list, click **Edit** next to the color you want to change.
2. The row will turn into an inline-editable form.
3. Update the names, hex code, or status directly in the row.
4. Click **Save** to apply the changes immediately.

### Deactivating a Color
> [!IMPORTANT]
> **No Deletion Allowed**
> Colors cannot be permanently deleted because they are tied to existing car listings. Deleting them would break historical data and active cars on the site.

1. Click **Edit** on the color row.
2. Change the **Status** to **Inactive (0)**.
3. Click **Save**. The color will no longer appear as an option when creating new car listings.

---

## Important Notes

> [!WARNING]
> **Hex Code Format**
> Ensure that the hex color code always includes the `#` prefix (e.g., `#FF5733`). Missing the prefix will cause the visual color swatch to break on the website and mobile app.

> [!NOTE]
> **Platform-Wide Impact**
> Colors are used extensively across the platform. Changing a color's name will update it retroactively for all cars currently associated with that color ID.

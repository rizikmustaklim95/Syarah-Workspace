# Inspection Groups

**What is this?**
**Inspection Groups** act as "folders" or sections that organize individual inspection points. Because a full car inspection can have over 100 points, groups break the checklist down into manageable sections like "Exterior," "Interior," "Engine Bay," and "Test Drive." Groups appear as tabs or sections in the Syarah Ops mobile app, guiding the inspector through a logical physical flow around the vehicle.

**When do I use this?**
*   When you are building a new inspection template and need to structure the checklist into logical sections.
*   When you want to enable the "Visual Damage Canvas" (the 2D car diagram where inspectors tap to mark damage locations) for a specific set of points (e.g., enabling it for the "Exterior" group).
*   When you need to reorder sections in the mobile app to improve the inspector's speed and efficiency.

---

## Step-by-Step Guide

### 1. Creating a New Group
1. Navigate to **Content Dashboard > Inspection Settings > Groups**.
2. Click **Create New**.
3. **Fill in the basic details:**
    *   **Name (Arabic/English):** e.g., "Exterior Front" / "الهيكل الخارجي الأمامي".
    *   **Description (Optional):** Add instructions or context for the inspector.
4. **Set the Hierarchy (Parent/Child):**
    *   **Parent Group:** If this is a main section (e.g., "Exterior"), leave it blank. If this is a sub-section (e.g., "Front" under "Exterior"), select the appropriate Parent Group.
    *   *Note: Points can only be assigned to "Child" (leaf) groups, not Parent groups.*
5. **Configure the Damage Canvas:**
    *   **Show Canvas:** Turn this ON if you want inspectors to see a car diagram to visually tap and mark damage locations.
    *   **Sides:** If the Canvas is ON, select which sides of the car diagram apply to this group (e.g., `Front`, `Back`, `Left`, `Right`, `Top`).
6. **Set Order and Icon:**
    *   **Order:** Set a number to control where this group appears in the sequence on the mobile app.
    *   **Icon:** Upload an icon to be displayed next to the group name.
7. Click **Save**.

### 2. Navigating the Group Hierarchy
The dashboard provides specific views to help you manage nested groups easily:
*   **Parents Listing:** Shows only the main, top-level "container" groups (e.g., "Exterior"). 
*   **Leafs Listing:** Shows only the child sub-groups (e.g., "Exterior Front"). *This is where you actually assign the inspection points.*

---

## Important Notes

> [!WARNING]
> **Affected Templates Warning**
> Before renaming, changing canvas settings, or deleting a group, always check the "Affected Templates" list. Changes made to a group will immediately propagate to ALL templates that currently use it.

> [!CAUTION]
> **Deleting Groups (Cascade Delete)**
> If you delete a Parent Group (e.g., "Exterior"), the system will automatically soft-delete **ALL** its child groups (e.g., "Front," "Back," "Left") along with it. Be absolutely certain before deleting a parent group.

> [!NOTE]
> **Historical Versioning**
> Every time you edit a group, the system takes a snapshot (version). For example, if you change the name of "Engine Bay" to "Under the Hood", past completed inspection reports will still correctly display the old name.

> [!TIP]
> **Empty Groups**
> A leaf group must contain active inspection points to be useful. If an inspector opens a template and a group has zero active points inside it, it serves no purpose in the mobile flow. Always ensure your leaf groups are populated with points.

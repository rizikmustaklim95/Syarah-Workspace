# Specs Template

**What is this?**
The **Specs Template** module manages pre-configured car specification profiles. A single template defines everything about a specific car variant—its make, model, trim, engine specs, features checklist, and available exterior/interior colors. 

Instead of manually typing out the specs for every single "Toyota Camry GLE 2024" that arrives in inventory, the Content Team creates *one* template. This template is then used to instantly generate hundreds of identical, perfectly standardized car listings for the Syarah Catalogue.

**When do I use this?**
*   When a new car year or trim level arrives in the market and you need to build its profile.
*   When you need to bulk-create new car posts for the Syarah Catalogue.
*   When you need to correct a spec (e.g., horsepower) across all future listings of a specific car variant.

---

## Step-by-Step Guide

### 1. Creating the Base Template
1. Navigate to **Ta7akum > Site Settings > Specs Template**.
2. Click **Create Specs Template**.
3. **Pro-Tip (Pulling Data):** If a car of this exact type already exists on the site, paste its Post ID into the "Post ID" field and click **Update**. This will magically auto-fill the entire form!
4. **Fill in Car Identity:** Select Make, Model, Extension (Trim), Year, Options (Full/Standard), and Origin.
5. **Fill in Mechanical Specs:** Enter engine size, transmission, fuel type, etc. 
    * *Note: If you select "Electric" as the fuel type, engine fields will disappear and Battery Capacity fields will appear.*
6. **Select Features:** Check the boxes for all applicable features. You *must* select at least one feature from every category (Comfort, Safety, etc.).
7. **Highlight Features:** Check the "Star" icon next to a maximum of **3** features to highlight them on the website.
8. Click **Save**.

### 2. Managing Colors & Images
> [!NOTE]
> The color and image management sections only appear *after* you have created and saved the base template.

1. **Re-open the template** in Edit mode.
2. Scroll to the **Exterior Colors** section.
3. Select the available colors from the dropdown. A tab will appear for each color.
4. Inside each color tab:
    * Upload the official car images.
    * Tag each image (e.g., "Front", "Side"). *Images cannot be saved without tags.*
    * Drag and drop to reorder. The first image automatically becomes the main thumbnail.
    * Click the **Remove Background** button to send the images to the AI processing queue.
5. Repeat the process for **Interior Colors**.

### 3. Bulk Creating Live Car Posts
Once your template and images are perfect, you can generate live listings:
1. Open the template in Edit mode.
2. Click the **Create Posts** button at the very top of the page.
3. The system will look at the exterior colors you selected and automatically open a new browser tab for *every single color*. 
4. Each tab will be a fully populated "Create Car Post" screen, ready for final review and publishing to the live site.

---

## Important Notes

> [!WARNING]
> **Strict Uniqueness Rule**
> The system will not allow you to create two templates with the exact same combination of Make, Model, Extension, Year, Origin, and Engine specs. If you try, it will block you and give you the ID of the existing template.

> [!CAUTION]
> **Saving Resets Colors**
> Whenever you click "Save" on the main template form, the system briefly deletes and recreates all the color links in the background. Ensure you aren't doing this while someone else is actively uploading images to the same template.

> [!TIP]
> **Electric Vehicles (EVs)**
> The form is smart. Choosing "Electric" hides irrelevant fields like Cylinders and shows Battery Capacity. Choosing a Truck model shows Cabin Size. Pay attention to how the form changes based on your selections.

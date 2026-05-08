# Makers & Models

**What is this?**
The **Makers & Models** module (also known as Make Admin) manages the master catalogue of car manufacturers (makes) and their associated models. This is one of the most critical foundational datasets in Syarah. Every car listing, search filter, specs template, and pricing tool relies on this data being accurate.

**When do I use this?**
*   When a new car brand enters the market and needs to be added to Syarah.
*   When an existing manufacturer releases a completely new model.
*   When a manufacturer is no longer supported and needs to be hidden from search filters and forms.

---

## Step-by-Step Guide

### Adding a New Car Maker (Brand)
1. Navigate to **Ta7akum > Site Settings > Makers**.
2. Click **Create Make**.
3. Enter the **Name** (Arabic) and **Name (EN)** (English).
4. Select the **Country** of origin from the dropdown (e.g., Japan, Germany). *Note: Only Active countries from the Countries Admin module will appear here.*
5. **Upload a Logo Image**. 
6. Ensure **Active** is checked.
7. Click **Save**.

### Adding a New Model to a Maker
1. From the Makers list, find the brand and click the **View** icon.
2. Inside the Maker's detail page, scroll to the Models section and click **Create Model**.
3. Enter the Arabic and English names.
4. Select the **Shape ID** (Body Type). This is critical because the chosen shape determines what fields (like 4x4 options, bed size for trucks) will be required when a car of this model is listed.
5. Ensure **Active** is checked.
6. Click **Save**.

### Deactivating a Maker or Model
1. Click **Update** on the Maker or Model.
2. Uncheck the **Active** box.
3. Click **Save**.

---

## Important Notes

> [!WARNING]
> **Logo Image is Mandatory**
> You **cannot** create or update a car maker without uploading a valid logo image. The system will reject any save attempts if the logo is missing.

> [!IMPORTANT]
> **Soft Deletion**
> Makers are never permanently deleted from the database to protect historical car listings. Deactivating them simply hides them from new dropdown menus and public search filters.

> [!NOTE]
> **Cascading Effects of Car Shapes**
> When adding a new model, pay close attention to the "Shape" you select. The shape directly dictates whether inspectors and sellers will be asked for specific specs like "Cabin Size" (for trucks) or "Drivetrain" (4WD/AWD) later in the process.

# Dealers Types

**What is this?**
The **Dealers Types** module manages the categories for dealerships (e.g., Showroom, OEM Agency, Auction). Every dealer must have a type, as it determines how they appear on the website and what features they get (like uploading header images for OEM agencies).

**When do I use this?**
Use this module to view existing dealer types, create a new classification, or update the name of an existing type. 

---

## Step-by-Step Guide: Managing Dealer Types

### Creating a New Dealer Type
1. Go to **Ta7akum → Dealers Admin → Dealers Types**.
2. Click **Create Dealer Type**.
3. Fill in the **Name** (Arabic name, required).
4. Optionally, fill in the **Name (EN)** (English name).
5. Click **Save**.

### Updating a Dealer Type
1. From the Dealers Types list, click **Edit** next to the type you want to change.
2. Modify the Arabic or English name.
3. Click **Update**.

### Deleting a Dealer Type
1. From the list, click **Delete** next to the type.
2. Confirm the deletion. 

---

## Important Notes

> [!CAUTION]
> **Hard Deletions**
> Deleting a dealer type performs a **hard delete**. It is permanently removed from the database. 

> [!WARNING]
> **Foreign Key Protection**
> You cannot delete a dealer type if there are dealers currently assigned to it. You must reassign those dealers to a different type first.

> [!NOTE]
> **OEM Special Features**
> Dealers assigned the "وكالة" (OEM) type unlock special image upload fields on their dealer profile (header image and logo).

> [!TIP]
> **Bilingual Display**
> If your dashboard is set to English, the system will use the `Name (EN)` field. If it's blank, it will safely fall back to the Arabic name.

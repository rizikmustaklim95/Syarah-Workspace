# Dealer Admin

**What is this?**
The **Dealer Admin** is the master dashboard for managing all car dealerships registered on the Syarah platform. This includes physical showrooms, OEM agencies (وكالة), and virtual entities. 

**When do I use this?**
Use this page to edit a dealer's profile, manage their visibility on Syarah.com, configure their financial and operational settings, or suspend a dealer by putting them on hold.

---

## Step-by-Step Guide: Editing a Dealer

1. Go to **Ta7akum → Dealers Admin → Dealer Admin**.
2. Find the dealer in the list and click **Edit**.
3. Update their **Basic Information** (Name, City, Area, Bio).
4. Update **Location & Images**:
   - Use the **Get My Location** button to easily capture GPS coordinates.
   - Upload a new **Dealer Image** (showroom photo).
   - *If the dealer is an OEM (وكالة)*: Upload the Header OEM Image and Logo OEM Image.
5. Configure the **Checkboxes & Dropdowns** based on operational needs.
6. Click **Update** to save changes.

---

## Important Notes

### Dealer Status & Visibility

> [!WARNING]
> **Putting a Dealer On-Hold**
> If you change a dealer's status to **On-Hold (3)**, an SMS warning is immediately sent to all active owner phone numbers registered for this dealer. All of their cars will remain in the database but will be instantly hidden from Syarah.com.

> [!IMPORTANT]
> **Show Online**
> The `Show Online` checkbox is what actually makes the dealer and their cars visible on Syarah.com. Ensure all dealer info (photos, location, phones) is complete before checking this box.

### Finance Settings (Don't Confuse These Two!)

> [!CAUTION]
> **Enable SOL Finance vs. Enable Finance Email**
> - **Enable SOL Finance**: This is the actual gate! Toggling this determines if the dealer's used cars are eligible for financing. Turning it on calculates all finance equations.
> - **Enable Finance Email**: This just means "send an email notification when someone requests financing". It does NOT enable financing for the cars.

### Individual Sellers Settings

> [!NOTE]
> **Individuals (معروض أفراد)**
> Checking this box changes how the dealer's cars look on Syarah.com. It moves all their active posts into the "Individual Sellers" category on the website.

> [!NOTE]
> **Is Individuals Dealer (البيع بهامش ربح)**
> This is a backend financial setting for Syarah-owned dealers selling consignment cars. It auto-switches the invoice type to "Profit Margin" and routes orders to specific ERP departments.

### Irreversible Actions

> [!WARNING]
> **Can Reserve New Cars**
> Once you check the "Can Reserve New Cars" box, it is permanently locked and cannot be unchecked. This setting forces the system to check actual ERP inventory quantities before confirming a reservation.

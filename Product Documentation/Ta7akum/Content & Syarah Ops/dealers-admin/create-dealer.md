# Create Dealer

**What is this?**
The **Create Dealer** page is where you register a new dealership (showroom, OEM agency, auction house, or individual seller) in the Syarah platform. This is the first step to onboarding a new dealer so their cars can be listed on Syarah.com.

**When do I use this?**
Use this page whenever the Content & Syarah Ops team needs to onboard a new dealer. 

---

## Step-by-Step Guide: Creating a New Dealer

### Step 1: Fill Basic Information
1. Go to **Ta7akum → Dealers Admin → Create Dealer**. (You can also click the "Create" button from the Dealer Admin list).
2. Enter the **Company Name** (Arabic name of the dealership).
3. Select the **Dealer Type**. (Defaults to "معرض" for new records).
4. Select the **City**.
5. Select the **Area**. (This dropdown only appears after you select a city that has areas defined).

### Step 2: Fill Business Details
1. Enter the **ERP Supplier ID** (leave empty if not yet created in ERPNext).
2. Fill in the **Tax Number**, **Trade Name** (official commercial registration name), and **Email**.
3. Add the physical **Address** and a **Bio** (this description shows on the dealer's Syarah.com profile).
4. Set a custom **Domain Name** (e.g., "dealer-name" will make their URL syarah.com/dealer/dealer-name).

### Step 3: Configure Operational Settings
Review the checkboxes and dropdowns. For new dealers, many default settings are already applied.
1. **Show Online**: Leave unchecked for now. Do not check this until the dealer's profile is fully set up.
2. **Show Cash Bids & Show Installment Bids**: These are checked by default.
3. Review other specific settings based on the dealer's contract (e.g., "Owned by Syarah", "Is Individuals Dealer", "Enable Hide Price").

### Step 4: Save
1. Click **اضافه** (Add) to save the new dealer. 
2. The system will redirect you to the dealer's view page.

---

## Important Notes

> [!IMPORTANT]
> **After Creation Checklist**
> Creating the dealer record is just the first step. You must complete the following from the Dealer Edit page:
> 1. **Add Phone Numbers:** Go to the dealer's phone section and add at least one active owner phone.
> 2. **Upload Dealer Image:** Edit the dealer and upload a showroom photo.
> 3. **Set Location:** Edit the dealer and set GPS coordinates (manually or via "Get My Location").
> 4. **Enable Show Online:** Only check "Show Online" once all information is complete.

> [!NOTE]
> **Missing Fields on Creation**
> Some fields (like Status, Location coordinates, and Image uploads) are **not available** when creating a dealer. You must save the dealer first, then click "Edit" to access these fields.

> [!WARNING]
> **Can Reserve New Cars**
> If you enable the "Can Reserve New Cars" checkbox, it is permanent! Once checked, it becomes greyed out and cannot be turned off. This forces the system to check ERP inventory quantities instead of just reserving the car.

> [!TIP]
> **Invoice Type Auto-Logic**
> The "Invoice Type" field automatically changes based on what you check for "Owned by Syarah" or "Is Individuals Dealer". A warning banner will appear to inform you if the system automatically changed this for you.

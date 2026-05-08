# Car Shapes (Body Types)

**What is this?**
**Car Shapes** (or Body Types) are the core classifications for vehicles (e.g., Sedan, SUV, Hatchback, Pickup). In Syarah, the "Shape" doesn't just categorize the car for customer search filters; it actively controls which technical specifications need to be filled out when adding a car to the inventory.

**When do I use this?**
*   When the market introduces a new category of vehicle body type that needs to be supported on Syarah.
*   When you need to change whether a specific body type (like "Truck") requires the dealer or content team to specify the "Cabin Type" or "Cylinders" during data entry.
*   When you want to reorder how body types appear in customer search filters on the Syarah app and website.

---

## Step-by-Step Guide

### 1. Adding a New Car Shape
1. Navigate to **Ta7akum > Site Settings > Car Shapes**.
2. Click **Add New**.
3. **Enter the Names:**
    *   Provide the **Name (Arabic)** and **Name (English)** (e.g., "سيدان" / "Sedan").
4. **Set the Form Rules (Crucial Step):**
    These toggles determine what extra questions are asked when someone uploads a car of this shape.
    *   **Have Cabin:** Turn this ON if this shape requires a cabin type (e.g., Pickups need to specify "Single Cab" or "Double Cab"). Turn OFF for standard cars.
    *   **Have Drivetrain:** Turn this ON if cars of this shape typically require specifying FWD, RWD, AWD, or 4WD.
    *   **Have Cylinders:** Turn this ON if you need to track the engine cylinder count for this shape.
5. **Set the Display Order:**
    *   Select a number from the **Order** dropdown. *Note: The system automatically suggests the next 5 unused numbers so you don't accidentally overwrite another shape's position.*
6. **Activate and Save:**
    *   Ensure **Active** is checked.
    *   Click **Save**.

### 2. Editing an Existing Shape
1. On the Car Shapes list, search for the shape you want to modify.
2. Click the **Edit** icon next to the shape.
3. You can update names, change the display order, or adjust the "Have Cabin / Drivetrain / Cylinders" toggles.
4. Click **Save** to apply changes instantly across the platform.

---

## Important Notes

> [!WARNING]
> **Form Impact Warning**
> Changing the "Have Cabin", "Have Drivetrain", or "Have Cylinders" toggles will immediately change the car upload form for the Content Team and Dealers. If you turn one of these OFF, users will no longer be able to input that specific data for any car of this shape.

> [!CAUTION]
> **No Soft Delete**
> Deleting a Car Shape from the system is a permanent hard delete. Do not delete a shape if there are currently cars in the inventory using it. If you want to hide a shape from future use without breaking historical data, simply uncheck the **Active** toggle instead of deleting it.

> [!NOTE]
> **Model Inheritance**
> When the content team creates a specific Car Model (like "Toyota Camry"), they link that model to a Shape (like "Sedan"). Because "Sedan" has the "Have Drivetrain" flag turned ON, the system automatically knows to ask for the drivetrain when someone lists a Camry.

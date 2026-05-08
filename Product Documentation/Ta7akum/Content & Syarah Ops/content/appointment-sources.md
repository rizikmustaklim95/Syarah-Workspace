# Appointment Sources

**What is this?**
The **Appointment Sources** page is used to configure where car inspection requests originate from. 
For example, an inspection request might come from an individual seller (Afrad), a cooperative insurance partner (Ta3awonya), or a vehicle history report partner (Mojaz).

Each source gets its own name and color tag so it is easy to visually identify in the appointments list.

**Why is this important?**
The "source" of an appointment tells the system:
- **Where the car came from**.
- **What workflow to follow**.
- **What color badge** to show in the dashboard to help the ops team quickly sort through appointments.

## Step-by-Step: How to Manage Sources

### 1. Create a New Source
1. Go to **Ta7akum → Content → Appointment Sources**.
2. Click **Create Appointment Source**.
3. Fill in the details:
   - **ID & Slug**: These are unique system identifiers (e.g., ID: `4`, Slug: `PARTNER_X`). *Ask your manager if you are unsure what ID/Slug to use.*
   - **Name**: The Arabic display name (e.g., "أفراد").
   - **Name (English)**: The English display name.
   - **Color Hex**: A hex color code for the UI badge (e.g., `#FF0000` for red).
   - **Is Active**: Check this to make the source available immediately.
4. Click **Save**.

### 2. Update an Existing Source
1. Find the source in the list and click the **Update** icon.
2. You can change the name, color, or active status.
3. *Note:* Changing a source will automatically update the Inspectors' mobile app in the background.

### 3. Deactivate a Source
If a partnership ends or a source is no longer used, you should deactivate it instead of deleting it.
1. Find the source in the list and click the **Update** icon.
2. Change the **Is Active** status to Inactive.
3. Click **Save**.
4. The source will disappear from the mobile app and dropdown filters, but old appointments will keep their historical data.

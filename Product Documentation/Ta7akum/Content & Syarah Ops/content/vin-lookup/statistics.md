# VIN Statistics

**What is this?**
The **VIN Statistics** page gives you a bird's-eye view of how well the VIN Decoder is working across the entire company.

**When do I use this?**
Use this page to spot problems before they become big issues. For example:
- If you notice a huge spike in **Failed Lookups** for a specific car brand (like Hyundai), it probably means Hyundai changed their VIN format for the new year, and you need to update the decoder rules.
- If you see a high number of **Partial Decodes**, it means the system knows the car Make and Model, but might be missing rules for specific engine types or trims.

## Step-by-Step Guide
1. Go to **Ta7akum → Content Dashboard → VIN Lookup → Statistics**.
2. Use the **Date Range** filter to look at today, this week, or this month.
3. Review the key metrics:
   - **Total Lookups**: How many times someone tried to scan or type a VIN.
   - **Successful Decodes**: The system recognized the car perfectly.
   - **Failed Lookups**: The system didn't recognize the car at all.

## Important Notes

> [!NOTE]
> This page is view-only. You cannot click or edit the numbers, but you can use this information to decide if you need to update rules on the Decoder Configuration page.

# VIN Import & Export

**What is this?**
The **Import / Export** page is a bulk-processing tool. It allows you to upload large spreadsheets of VIN data into the system, or download data out of the system for reports.

**When do I use this?**
Use this when you need to bulk check hundreds of VINs from a dealership, upload new decoder rules provided by the technical team for a new year, or download lists of rejected/validated VINs for reporting.

## Step-by-Step Guide

### Bulk VIN Check
1. Go to **Ta7akum → Content Dashboard → VIN Lookup → Import / Export**.
2. Select the **Bulk VIN Query** option.
3. Upload your `.csv` or `.xlsx` file containing the raw VINs.
4. The system will scan the file to make sure it is formatted correctly.
5. If the file is valid, the system will process the VINs in the background. You will receive a notification when it's done.

### Update Decoder Rules
1. Select the **Decoder Patterns** import option.
2. Upload the file provided by the engineering or data team.
3. The system will pre-validate the rows. If any rows have errors (like missing data), it will flag them for you to fix.
4. Click **Confirm** to save the new rules.

### Export Data
1. Navigate to the Export section of the page.
2. Select what you want to download:
   - **Validated VINs Log**: Downloads a spreadsheet of successful VIN checks for your reports.
   - **Rejected VINs Log**: Downloads a spreadsheet of failed VIN checks.
   - **Decoder Library**: Downloads the raw rules the system currently uses.
3. Click **Export**. A spreadsheet file will download to your computer.

## Important Notes

> [!NOTE]
> When importing Decoder Patterns, always review the pre-validation errors before clicking Confirm to prevent incorrect rules from entering the system.

# VIN Import & Export

## What is this?
The **Import / Export** page is a bulk-processing tool. It allows you to upload large spreadsheets of VIN data into the system, or download data out of the system for reports.

## When do I use this?
- You receive a spreadsheet of 500 VINs from a dealership and need to check what cars they are without typing them in one by one.
- A technical team member provides you with an Excel file of new car formats for the new year, and you need to upload them so the system recognizes 2024 models.
- You want to download a list of all rejected VINs this month to send to a branch manager.

## Step-by-Step: How to Import Data

### Bulk VIN Check
1. Go to the **Import / Export** page.
2. Select the **Bulk VIN Query** option.
3. Upload your `.csv` or `.xlsx` file containing the raw VINs.
4. The system will scan the file to make sure it is formatted correctly.
5. If the file is valid, the system will process the VINs in the background. You will receive a notification when it's done.

### Update Decoder Rules
1. Select the **Decoder Patterns** import option.
2. Upload the file provided by the engineering or data team.
3. The system will pre-validate the rows. If any rows have errors (like missing data), it will flag them for you to fix.
4. Click **Confirm** to save the new rules.

## Step-by-Step: How to Export Data
1. Navigate to the Export section of the page.
2. Select what you want to download:
   - **Validated VINs Log**: Downloads a spreadsheet of successful VIN checks for your reports.
   - **Rejected VINs Log**: Downloads a spreadsheet of failed VIN checks.
   - **Decoder Library**: Downloads the raw rules the system currently uses.
3. Click **Export**. A spreadsheet file will download to your computer.

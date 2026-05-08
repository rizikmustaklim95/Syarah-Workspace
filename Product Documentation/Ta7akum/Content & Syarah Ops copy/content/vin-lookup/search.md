# Decoder Search

## What is this?
The **Decoder Search** page allows you to browse the system's database to see if it knows how to recognize specific cars.

Instead of searching by a 17-character VIN, you use this page to search by **Make**, **Model**, and **Year** to confirm whether the system is ready to decode that specific type of car.

## When do I use this?
- To check if the system is ready for the new model year (e.g., "Can the system recognize a 2024 Toyota Camry yet?").
- To troubleshoot a PatternNotMatched error from the Rejected VINs page. You can check here if the car pattern is simply missing from our database.

## Step-by-Step: How to Use the Search

1. Go to **Ta7akum → Content Dashboard → VIN Lookup → Decoder Search**.
2. Use the dropdown filters:
   - Select the **Make** (e.g., Toyota).
   - Select the **Model** (e.g., Camry). *(This dropdown only shows models for the Make you selected).*
   - Select the **Trim** (e.g., LE).
   - Select the **Year** (e.g., 2024).
3. Review the Results Table below.

## Understanding the Results

If the table is **empty**, it means the system does not know how to decode that specific car yet. Any VIN for that car will fail. You will need to ask the technical team to import the new patterns.

If the table has results, you will see:
- **WMI Codes**: The first 3 letters of a VIN that identify the factory. 
- **VDS Codes**: The middle letters of a VIN that identify the engine and body style.
- **Patterns**: How many distinct rule combinations we have for this car.
- **Samples**: How many *real* VINs have successfully matched this car in the past. If the sample count is 0, we have the rules, but we haven't actually scanned one of these cars yet.

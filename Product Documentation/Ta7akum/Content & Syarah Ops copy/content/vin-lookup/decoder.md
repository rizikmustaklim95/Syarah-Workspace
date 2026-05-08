# VIN Decoder Configuration

## What is this?
The **VIN Decoder** page is where you configure the "rules" that tell the system how to read a VIN. 

Because every car manufacturer (like Toyota or Hyundai) uses a slightly different code format, this page allows the Content Team to set up specific rules for each manufacturer so our system knows exactly how to decode their VINs.

## When do I use this?
- If a new car model comes out and our system doesn't know how to read its VIN yet, you add a new rule here.
- If the system is incorrectly reading a specific part of a VIN, you can fix the rule.

## Step-by-Step: How to Manage Decoder Rules

### 1. View Existing Rules
When you open this page, you will see a list of active decoding rules. Each rule explains how to read a specific part of a VIN.
- **VIN Position**: Which character in the 17-character VIN we are looking at (e.g., characters 4-8 usually define the car model).
- **Make**: Which car brand this rule applies to.
- **Value**: The specific letter or number in the VIN.
- **Decoded Attribute**: What that letter/number means (e.g., "Camry" or "V6 Engine").

### 2. Update or Add Rules
1. Select the **Make** you want to add a rule for.
2. Specify the **VIN Position** and the **Value** you want to map.
3. Choose the **Decoded Attribute** it translates to.
4. Set the **Status** to Active.

*(Note: If you need to upload hundreds of rules at once for a new year, it is much faster to use the Import / Export tool instead of doing it manually here).*

## What happens if there is no rule?
If a user scans a VIN and our system doesn't have a matching rule on this page, the system will return a "Not Found" error for that part of the car, or the entire VIN might be rejected.

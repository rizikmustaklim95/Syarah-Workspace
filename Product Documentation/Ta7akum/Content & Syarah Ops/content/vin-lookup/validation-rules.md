# VIN Validation Rules

**What is this?**
The **Validation Rules** page explains the strict rules that every Vehicle Identification Number (VIN) must pass before the system accepts it. 

A VIN is like a car's fingerprint. To prevent typos and fake data from entering the Syarah platform, we automatically check every VIN against international standards.

**When do I use this?**
Use this reference to understand why a user's VIN input might be rejected, or to explain the strict formatting requirements to inspectors and data entry personnel.

## Step-by-Step Guide

### The Standard Rules
Whenever someone (like an Inspector or a Photographer) types a VIN into the app or dashboard, it must pass these checks:
1. **Length**: It must be exactly 17 characters long. Not 16, not 18.
2. **Letters and Numbers Only**: No spaces, dashes, or special characters (`@`, `#`, etc.) are allowed.
3. **Restricted Letters**: The letters `I`, `O`, and `Q` are completely banned in standard VINs (because they look too much like the numbers `1` and `0`).
4. **Not Empty**: The field cannot be left blank.

### What happens if a rule is broken?
If a user tries to submit a VIN that breaks one of these rules:
1. They will see an error on their screen immediately (e.g., "Invalid Length" or "Contains Invalid Letters").
2. The system blocks the submission.
3. The failed attempt is logged in the **Rejected VINs** page so the operations team can see who is making mistakes or what went wrong.

## Important Notes

> [!NOTE]
> These are strict international standards. If an inspector insists the VIN on the car is 16 characters or contains a 'Q', they need to re-check the physical vehicle, as they have misread the VIN plate.

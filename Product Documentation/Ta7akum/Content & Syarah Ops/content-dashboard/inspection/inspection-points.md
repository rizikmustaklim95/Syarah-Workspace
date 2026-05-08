# Inspection Points

**What is this?**
**Inspection Points** are the individual, specific items that an inspector must check on a car. For example: "Engine oil level," "Front bumper condition," or "Tire tread depth." Multiple points are gathered together into an "Inspection Group" (like "Exterior" or "Engine") to form a complete checklist.

**When do I use this?**
Use this module when you need to:
- Create a brand new item for inspectors to check.
- Change the wording or instructions for an existing check.
- Decide what kind of answer the inspector must give (e.g., a photo, a score, or a simple pass/fail).
- Control which specific damage types or severity levels the inspector is allowed to choose if they find a problem with this point.

---

## Step-by-Step Guide

### How to Create or Edit an Inspection Point
1. Go to **Ta7akum**.
2. Navigate to **Content Dashboard** → **Inspection Settings**.
3. Click on **Inspection Points**.
4. Click **Create** to make a new point, or **Edit** next to an existing one.
5. Fill out the details (see the section below to understand what each field means).
6. Click **Save**.

### Understanding Point Settings
When setting up an inspection point, you will see several options:

- **Name & Description:** The actual text the inspector reads on their mobile app (in Arabic and English). Use the description field to give them specific instructions on *how* to check this item.
- **Input Type:** This dictates how the inspector answers.
  - *Pass/Fail:* A simple yes or no.
  - *Score:* A numerical rating (e.g., 1-10).
  - *Photo:* Forces the inspector to take a picture.
  - *Text:* Allows them to type an observation.
- **Is Required:** If checked, the inspector cannot finish the inspection without answering this point.
- **Can Add Damage:** If checked, the inspector is allowed to flag this point as damaged and record specific details about the problem.

### Linking Points to Groups, Damages, and Severities
A point by itself doesn't do much until it is linked:
- **Groups:** You must assign the point to an Inspection Group (like "Interior") so it actually shows up on a checklist.
- **Damages:** You can link specific *Damage Types* to a point. For example, a "Tire" point might only show damage options like "Punctured" or "Worn out," but not "Scratched."
- **Severities:** You can restrict which *Severity Levels* apply. A tiny scratch on the bumper might only allow a "Minor" severity, while a cracked engine block could allow "Critical."

---

## Important Notes

> [!WARNING]
> **Affected Templates Warning:** Before you edit a point, check the "Affected Templates" list. Changing a point will alter the checklist for *every* template that uses it.

> [!NOTE]
> **Version Tracking:** Every time you edit a point, the system saves a history of the change. We do this so older inspection reports aren't ruined if you change the name or rules of a point today.

> [!TIP]
> **Instant Mobile Sync:** Any changes you make will instantly sync to the Syarah Ops app for inspectors in the field.

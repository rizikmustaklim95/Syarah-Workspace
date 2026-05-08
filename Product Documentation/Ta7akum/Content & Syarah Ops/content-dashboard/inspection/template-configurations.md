# Template Configurations

**What is this?**
**Template Configurations** are special settings applied to **Template Types** in the Content Dashboard. These settings directly control how an inspection behaves on the inspector's mobile app (Syarah Ops) and what kind of final report is generated.

**When do I use this?**
Use this module when you need to:
- Change how the inspector views the checklist (e.g., grouped by categories vs. a flat list).
- Require the inspector to give a final "Pass" or "Fail" recommendation.
- Decide if the car gets a public-facing inspection report or a numerical score (out of 10).
- Allow the inspector to see a previous inspection while performing a new one.

---

## Step-by-Step Guide

### How to Edit a Template Type Configuration
1. Go to **Ta7akum**.
2. Navigate to **Content Dashboard** → **Inspection Settings**.
3. Click on **Template Types**.
4. Find the template type you want to modify and click **Edit**.
5. Toggle the desired configuration flags (detailed below) on or off.
6. Click **Save**.

### Understanding the Settings

Here is a breakdown of what each setting does when you turn it on:

#### 1. Accept Categorization
- **What it does:** Organizes the inspection checklist into groups/categories (e.g., "Engine", "Exterior") on the mobile app.
- **When to use:** Turn this on for long, detailed inspections so the inspector isn't overwhelmed by a massive, unorganized list.

#### 2. Has Recommendation Step
- **What it does:** Forces the inspector to choose a final verdict at the very end of the inspection.
- **When to use:** Turn this on when the business needs a clear, bottom-line decision from the inspector before proceeding (e.g., before buying a car).
- **Recommendation Options:** If this is turned on, you must also define the choices (e.g., "Pass", "Fail", "Pass with Issues").

#### 3. Has Car Rating
- **What it does:** The system will automatically calculate a final score out of 10 for the car based on the inspector's answers.
- **When to use:** Turn this on if the car will be sold online and needs a visible quality score for customers to see.

#### 4. Has Customer Report
- **What it does:** Takes the inspector's internal findings and generates a clean, public-facing report.
- **When to use:** Turn this on for any inspection that a customer is allowed to see. Keep it off for internal workshop checks that shouldn't be published.

#### 5. Show Previous Inspection
- **What it does:** Displays the car's last inspection side-by-side with the current one on the inspector's mobile app.
- **When to use:** Turn this on for "Post-Refurbishment" checks so the inspector can easily verify if the workshop actually fixed the issues found in the first check.

---

## Template-Level Settings
*Note: These two settings are found when editing a **Template**, not a Template Type.*

- **Is Appointment:** Marks the inspection as requiring a scheduled appointment. Used for cars located at the seller's house rather than our warehouse.
- **Comparable Version ID:** Used by the technical team to link different versions of a template together so they can still be compared side-by-side.

---

## Important Notes

> [!TIP]
> **Instant Mobile Sync:** The moment you save these configurations, the Syarah Ops mobile app is updated. Any new inspection started by an inspector will immediately follow your new rules.

> [!NOTE]
> **Type vs. Template:** Remember that most of these rules apply to the **Template Type** (e.g., ALL "Pre-Purchase" inspections behave this way), which means it affects every template categorized under that type.

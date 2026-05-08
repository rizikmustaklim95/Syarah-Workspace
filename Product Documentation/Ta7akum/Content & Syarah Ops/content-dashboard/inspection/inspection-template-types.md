# Template Types

**What is this?**
**Template Types** are the different categories of inspections based on *why* the inspection is happening. For example: Is this a car we just bought that needs a first look? Is it a car that just finished getting polished? Is it a car a customer returned? 

The Template Type tells the system which checklist to use and which inspectors are allowed to do the job.

**When do I use this?**
You will rarely need to edit this page. The system handles Template Types automatically. However, you use this module when you need to:
- See the full list of business triggers that cause an inspection.
- Change the display name of a template type (e.g., translating it differently in Arabic).
- Deactivate a template type that is no longer used by the business.

---

## Step-by-Step Guide

### How to Edit a Template Type Name
1. Go to **Ta7akum**.
2. Navigate to **Content Dashboard** → **Inspection Settings**.
3. Click on **Template Types**.
4. Click **Edit** next to the type you want to change.
5. Update the Arabic or English name.
6. Click **Save**.

### Understanding How the System Uses Template Types

You do not manually assign a Template Type to a car. The system does it automatically based on events in the ERP or the Content Dashboard. 

Here is how the automatic assignment works:
- **Owned Pre-Refurbishment:** Automatically assigned when the ERP says a newly purchased Syarah car has arrived at the workshop for its very first check.
- **Owned Post-Refurbishment:** Automatically assigned when the ERP says the workshop is finished polishing/repairing the car and it needs a final check before selling.
- **Online Post:** Automatically assigned when a Content team member creates a new car listing online and checks the "Needs Inspection" box.
- **Returned:** Automatically assigned when a customer returns a car and the returns team processes it.

### How Template Types Route Work to Inspectors
Not all inspectors do all types of inspections. 
- Some inspectors only do "Pre-Purchase" checks at customer homes.
- Some inspectors only do "Post-Refurbishment" checks inside our workshop.

The **Template Type** ensures the right task goes to the right person. An inspector will only see tasks on their mobile app if their user profile has been given permission for that specific Template Type. (See the [Users](../../inspection-module/users.md) manual to learn how to give an inspector permission).

---

## Important Notes

> [!WARNING]
> **Do Not Change Meaning:** Because the system relies on the underlying code (e.g., `OWNED_POST_REFURBISHMENT`) to trigger automatic workflows, you should never rename a template type to mean something completely different. If you need a completely new workflow, you must request it from the tech team.

> [!NOTE]
> **Configurations:** Template Types hold powerful configuration rules (like whether to show a final score or generate a public report). To learn how to change those rules, read the [Template Configurations](./template-configurations.md) manual.

# Inspector App — ERP Inspections (Warehouse & Owned Cars)

> **Audience**: Inspectors (ERP/Warehouse Inspections)
> **Last Updated**: May 2026

---

## Overview

This guide covers **ERP-based inspections** — inspections that are created and managed through ERPNext rather than through Ta7akum appointments. These inspections are used for Syarah-owned cars that are already in a warehouse, workshop, or dealership — not for customer-facing appointments.

ERP inspections differ from appointment inspections in several important ways:

| Feature | Appointment Inspection | ERP Inspection |
|---------|----------------------|----------------|
| **Created by** | Ta7akum (appointment system) | ERPNext (operations team) |
| **Location** | Customer's location or dealer | Syarah warehouse or workshop |
| **Car ownership** | Individual seller or dealer | Syarah-owned inventory |
| **Template source** | Firebase templates | Firebase templates + dynamic forms from ERPNext |
| **Results go to** | Ta7akum for content review | ERPNext for operations processing |
| **AI assistance** | Not available | Voice-to-damage (AI-assisted) available |

---

## How ERP Inspection Tasks Reach You

1. **Operations team** creates an inspection task in ERPNext (erp.ta7akum.com)
2. The task is assigned to a specific inspector or made available in the queue
3. The task appears in your **ERP Inspection Tasks** list in the app
4. You receive a push notification about the new assignment

> **Note**: ERP inspection tasks are created for individual cars — each car gets its own task. Tasks are created when a car needs inspection as part of the intake process (e.g., purchased from an auction, received from a customer for trade-in, or moved to a new warehouse).

---

## Viewing ERP Inspection Tasks

**What is this?**
Your ERP inspection task queue shows all inspections assigned to you through ERPNext.

**What you see for each task:**

| Field | Description |
|-------|-------------|
| **Car Details** | Make, model, year, VIN |
| **Location** | Warehouse, workshop, or branch where the car is located |
| **Task Status** | New, In Progress, Completed |
| **Priority** | Normal, High, Urgent |
| **Source** | Which ERP workflow created this task (e.g., vehicle intake, auction, workshop) |
| **Due Date** | When the inspection should be completed |

---

## Starting an ERP Inspection

**Step-by-step:**
1. Open the ERP inspection task from your queue
2. Verify the car identity (VIN, plate number, or QR code)
3. Tap **Start Inspection**
4. The app loads the inspection form — which may include both **static** and **dynamic** sections

### Static vs. Dynamic Forms

**Static forms** are the standard inspection template — the same groups and points structure used in appointment inspections (Exterior, Interior, Mechanical, etc.).

**Dynamic forms** are additional form sections that come from ERPNext configuration. These are customized based on:
- The type of car (new vs. used)
- The inspection purpose (intake, auction grading, workshop check)
- The specific warehouse or branch

Dynamic forms appear as additional sections within the inspection and may include fields like:
- Car condition categories
- Cost estimation fields
- Grading fields (A/B/C/D)
- Special notes or checklists required by the operations team

> **Note**: You don't choose between static and dynamic — the app automatically presents the right combination based on the task configuration.

---

## Recording Damage in ERP Inspections

Damage recording works the same as appointment inspections:

1. Navigate to the inspection point
2. Tap **Add Damage**
3. Select damage type, severity, finding type, and body part
4. Take a photo of the damage
5. Add optional notes
6. Save

### Car Diagram
The damage diagram is also available in ERP inspections for body damage mapping.

---

## AI-Assisted Voice Inspection

**What is this?**
For certain ERP inspection types, the app offers **AI-assisted voice inspection** — a feature that lets you speak your damage findings instead of manually tapping through menus.

**How it works:**
1. When available, a **microphone icon** appears on the inspection screen
2. Tap the microphone and describe the damage verbally (e.g., "Scratch on the left front door, moderate severity, needs repainting")
3. The AI processes your speech and automatically fills in:
   - Damage type
   - Severity
   - Body location
   - Finding type
4. Review the auto-filled data
5. Correct anything the AI got wrong
6. Confirm and save

**When to use it:**
- When you want to speed up inspections on cars with many damage points
- When your hands are occupied (e.g., holding a flashlight in a dark warehouse)
- During high-volume inspection days

> **Note**: AI voice inspection is currently available only for ERP-type inspections. It is not available for appointment-based inspections.

---

## Car Grading & Categorization

**What is this?**
After completing the inspection, you may be asked to assign a **grade** and **category** to the car. This is used by the operations team to determine pricing, listing priority, and required repairs.

**Common grading scales:**

| Grade | Meaning |
|-------|---------|
| **A** | Excellent condition — ready for immediate listing |
| **B** | Good condition — minor issues that don't affect listing |
| **C** | Fair condition — requires some repairs or reconditioning before listing |
| **D** | Poor condition — significant work needed, may go to auction |

**Cost estimation:**
For cars requiring repairs, you may be asked to estimate repair costs per category (bodywork, mechanical, interior, paint). These estimates feed into the operations team's pricing decisions.

**Recommendations:**
You can also add recommendations for next steps:
- Ready for photography
- Needs workshop repair first
- Recommended for auction
- Not suitable for sale

---

## Submitting an ERP Inspection

**Step-by-step:**
1. Complete all required groups and points
2. Fill in grading and categorization (if required)
3. Add any overall notes or recommendations
4. Review the summary screen
5. Tap **Submit**
6. The app uploads all data and photos to ERPNext

**What happens next:**
1. **ERPNext receives the report** — The inspection results update the car's record in ERPNext
2. **Operations team reviews** — Managers can view the inspection results on erp.ta7akum.com
3. **Next steps are triggered** — Depending on the grade and recommendations:
   - Grade A/B → Photography task may be created automatically
   - Grade C → Workshop repair task may be created
   - Grade D → Car may be routed to auction
4. **Inspection data feeds into pricing** — Cost estimates and condition data help the pricing team set the selling price

---

## Offline Mode

ERP inspections support the same offline capabilities as appointment inspections:

- Templates and forms are cached locally
- You can complete inspections without internet
- Data is queued for upload when connectivity restores
- Check the **Upload Queue** before ending your day

---

## Business Rules

| Rule | Description |
|------|-------------|
| **Task source** | ERP inspections can only be created in ERPNext — you cannot create them from the app. |
| **Dynamic forms** | Additional form sections are controlled by ERPNext configuration (ErpSiteData). If a field is missing, contact your manager to check the ERP configuration. |
| **AI voice** | Voice inspection accuracy depends on clear speech and correct terminology. Always review AI-generated entries before saving. |
| **Grading** | Car grades are advisory — the final classification decision is made by the operations team in ERPNext. |
| **Cost estimates** | Your repair cost estimates are used as input for pricing, but the final repair budget is approved by management. |
| **Photo requirements** | ERP inspections may have different photo requirements than appointment inspections, controlled by the dynamic form configuration. |
| **Submission destination** | Unlike appointment inspections (which go to Ta7akum), ERP inspection results go directly to ERPNext. |

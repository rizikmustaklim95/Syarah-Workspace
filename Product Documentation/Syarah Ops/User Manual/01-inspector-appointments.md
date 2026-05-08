# Inspector App — Appointments & Customer Inspections

> **Audience**: Inspectors
> **Last Updated**: May 2026

---

## Overview

This guide covers the **appointment-based inspection workflow** — the primary workflow for inspectors who visit customers or dealers to inspect individual cars. It covers everything from receiving a task to submitting a completed inspection report.

Appointment-based inspections are managed through **Ta7akum** (the Syarah admin dashboard). ERP creates the inspection task, and it appears in your app as an appointment.

---

## Your Daily Workflow

Here is the typical flow for an inspector's workday:

1. **Login** → Open the app and sign in
2. **Sync** → App downloads today's tasks and latest templates
3. **Review Tasks** → Check your assigned appointments for the day
4. **Contact Customer** → Call the customer to confirm the appointment
5. **Travel** → Navigate to the inspection location
6. **Inspect** → Complete the inspection using the template
7. **Submit** → Upload the completed inspection report
8. **Repeat** → Move to the next task

---

## Viewing Your Inspection Tasks

**What is this?**
Your task list shows all inspection appointments assigned to you — past, current, and upcoming.

**What you see for each task:**

| Field | Description |
|-------|-------------|
| **Car Details** | Make, model, year, and colour of the car to inspect |
| **Customer / Seller** | Name and contact information |
| **Appointment Time** | Scheduled date and time |
| **Location** | Where the inspection will take place |
| **Status** | New, Accepted, In Progress, Completed, Cancelled |
| **Priority** | Normal or Urgent |

**How to filter tasks:**
- Use the status tabs at the top to filter by Pending, In Progress, Completed, etc.
- Pull down to refresh and load the latest assignments

---

## Calling the Customer (Ziwo Integration)

**What is this?**
Before travelling to an inspection, you often need to call the customer to confirm the appointment, verify the location, or reschedule. The app uses **Ziwo** — a VoIP service that masks phone numbers for privacy.

**How it works:**
1. Open the task details for the appointment
2. Tap the **Call Customer** button
3. The call is placed through Ziwo — **neither you nor the customer sees the other's real phone number**
4. The call is connected normally — speak as you would on a regular phone call
5. The call is logged for quality assurance

**When a customer calls you:**
- Incoming calls from customers also route through Ziwo
- The system identifies which inspector has the active task for that customer's vehicle
- The call is routed to the correct inspector automatically

> **Important**: The Call Customer button is a configurable feature managed from Ta7akum. It appears based on the task type and your branch settings.

---

## Scheduling & Rescheduling Appointments

**What is this?**
You can schedule or reschedule an inspection appointment directly from the app.

**How to schedule/reschedule:**
1. Open the task
2. Tap **Schedule Appointment** or **Reschedule**
3. Select a new date and time
4. Add a reason if rescheduling (optional)
5. Tap **Confirm**

**What happens next:**
- The customer receives a notification about the scheduled/changed time
- The appointment time updates in Ta7akum
- Your task list refreshes to show the new time

> **Note**: Schedule/Reschedule functionality is configurable from Ta7akum. Not all task types allow rescheduling.

---

## Starting an Inspection

**What is this?**
When you arrive at the location and are ready to begin, you start the inspection from the task screen.

**Step-by-step:**
1. Open the assigned task
2. Verify the car matches the task details (make, model, colour, VIN if available)
3. Tap **Start Inspection**
4. The app loads the appropriate **inspection template** for this car type

**What is an inspection template?**
An inspection template is a structured checklist that defines exactly what you need to inspect. Templates are configured in Firebase and managed by the operations team. You don't choose the template — it's automatically assigned based on the car type and task source.

---

## Working Through the Inspection Template

**What is this?**
The inspection template is organized into **groups**, and each group contains **inspection points**. You work through each group systematically.

### Template Structure

```
Template
├── Group 1: Exterior Body
│   ├── Point: Front Bumper
│   ├── Point: Hood
│   ├── Point: Left Front Fender
│   └── ... more points
├── Group 2: Interior
│   ├── Point: Dashboard
│   ├── Point: Seats
│   └── ... more points
├── Group 3: Mechanical
│   ├── Point: Engine
│   ├── Point: Transmission
│   └── ... more points
└── Group 4: Documents
    ├── Point: Registration
    └── ... more points
```

### How to inspect each point:

1. Select a group from the group list
2. For each point in the group:
   - **Assess the condition** — Is it in good condition, or is there damage?
   - **If good** — Mark as OK and move to the next point
   - **If damaged** — Add a damage record (see next section)
   - **Take required photos** — Some points require photo evidence
3. A progress bar shows how far through each group you are
4. Required points cannot be skipped — you must complete them before submitting

### Auto-Save
The app **saves your progress automatically** after each point. If the app closes unexpectedly or your battery dies, you can resume exactly where you left off when you reopen the app.

---

## Recording Damage

**What is this?**
When you find damage on an inspection point, you record it with detailed information so the content team can generate an accurate inspection report.

**How to record damage:**
1. On the inspection point, tap **Add Damage**
2. Fill in the damage details:

| Field | What to Enter |
|-------|--------------|
| **Damage Type** | Select from the list: scratch, dent, crack, chip, rust, tear, stain, etc. |
| **Severity** | Select the severity level: Minor, Moderate, Severe, or Critical |
| **Finding Type** | What happened: Repainted, Replaced, Worn, Original, etc. |
| **Body Part** | Where on the car: front bumper, left door, roof, etc. |
| **Photo** | Take a photo of the damage (required) |
| **Notes** | Optional text description for additional context |

3. You can add **multiple damages** to a single inspection point
4. Tap **Save** to record the damage

### Using the Damage Diagram

**What is this?**
For body damage, the app provides a **car diagram** (canvas) where you can tap on the exact location of the damage. This creates a visual map of all damage on the car.

**How to use it:**
1. When adding body damage, the diagram screen appears
2. Tap on the area of the car where the damage is located
3. A marker appears at that position
4. Fill in the damage details (type, severity, photo)
5. The diagram builds up a complete damage map as you add more findings

---

## Saving Drafts vs. Submitting

**What is this?**
You have two options when you've completed your inspection work:

### Save as Draft
- Your inspection is saved **locally on your device**
- You can return to it later to add more findings or review your work
- The inspection is **not sent** to Ta7akum
- Use this when you need to pause and continue later

### Submit Inspection
- Your completed inspection is uploaded to Ta7akum
- Photos are uploaded to the server
- The inspection report becomes available to the content review team
- **You cannot edit the inspection after submission**

**Step-by-step to submit:**
1. Complete all required groups and points
2. Review your findings in the summary screen
3. Tap **Submit Inspection**
4. The app uploads all data and photos
5. A confirmation screen shows the submission was successful

---

## What Happens After You Submit

Once you submit an inspection:

1. **Data arrives in Ta7akum** — The inspection report appears in the Inspections List in Ta7akum
2. **Content team reviews** — A content reviewer examines your inspection report, photos, and damage findings
3. **Report is attached to the car listing** — The inspection findings become part of the car's listing page on Syarah.com
4. **If rejected** — You receive a push notification explaining what needs to be corrected. Open the rejection, review the feedback, and resubmit.

---

## Offline Mode

**What is this?**
Inspections often happen at remote locations with poor internet. The app is designed to work fully offline.

**What works offline:**
- Viewing your task list (cached from last sync)
- Starting and completing an inspection
- Taking photos
- Recording damage
- Saving drafts

**What requires internet:**
- Receiving new task assignments
- Submitting completed inspections
- Calling customers via Ziwo
- Syncing latest templates

**How to check your upload status:**
1. Go to the **More** tab
2. Tap **Upload Queue**
3. View pending uploads and their status
4. If an upload failed, tap **Retry**

> **Important**: Always check the Upload Queue before ending your day. Make sure all inspections have been successfully uploaded.

---

## Business Rules

| Rule | Description |
|------|-------------|
| **Template assignment** | Templates are automatically assigned based on the car type and task configuration. You cannot choose or change the template. |
| **Required points** | Groups with required points must be completed before you can submit the inspection. |
| **Photo requirements** | Some inspection points require photo evidence. You cannot submit without taking the required photos. |
| **Draft persistence** | Drafts are stored on your device. If you uninstall the app or clear data, drafts are lost. |
| **One active inspection** | You can only have one inspection in progress at a time. Complete or save the current one before starting another. |
| **Call routing** | Customer calls are routed through Ziwo based on the active task assignment. If the task is reassigned, calls route to the new inspector. |
| **Submission is final** | Once submitted, an inspection cannot be edited. If corrections are needed, the content team will reject it back to you. |

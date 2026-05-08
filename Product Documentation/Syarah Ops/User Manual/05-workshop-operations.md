# ERP App — Workshop & Repair Operations

> **Audience**: Workshop Technicians, Warehouse Staff
> **Last Updated**: May 2026

---

## Overview

This guide covers the **workshop module** in the ERP App — used to create, track, and complete repair jobs for Syarah-owned cars. When a car needs repairs before it can be listed for sale (bodywork, mechanical fixes, paint touch-ups), the workshop module manages the entire process.

Workshop operations are **ERPNext-driven**. Every repair job you create or update syncs with ERPNext as a **Fixing Permit** — the ERPNext document type that tracks vehicle repairs.

---

## Accessing the Workshop

**Where to find it:**
1. Open the ERP App
2. Tap the **More** tab
3. Select **Workshop**

---

## Creating a Repair Job

**What is this?**
A repair job is a request to fix something on a car. You create it when you identify an issue that needs to be resolved before the car can be photographed, listed, or delivered.

**Step-by-step:**

### Step 1: Identify the Car
- Scan the car's **QR code** or **VIN**
- The app fetches the car's details from ERPNext
- Verify you have the correct car

### Step 2: Describe the Repair
- Select the **repair category** (Bodywork, Mechanical, Electrical, Paint, Interior, Tires, Glass)
- Describe the issue in the notes field
- Select the severity/urgency

### Step 3: Take Photos
- Capture photos of the issue that needs repair
- Photos are required as evidence and for tracking the before/after state

### Step 4: Submit the Job
- Review all details
- Tap **Submit**
- The repair job is created in ERPNext as a Fixing Permit

---

## Three Possible Outcomes After Submission

When you submit a repair job, the system evaluates the request and returns one of three outcomes:

### ✅ Outcome 1: Success — Job Created
The repair job is accepted and created in ERPNext. It appears in the Jobs List with status "Pending" and awaits assignment to a workshop technician.

### ⚠️ Outcome 2: Waiver Required
The repair exceeds certain thresholds (cost, scope, or type) and requires management approval before proceeding.

**What happens:**
- The app displays a "Waiver Required" message
- The repair job is created but in a "Pending Waiver" status
- A manager must approve the waiver on **erp.ta7akum.com** (the ERPNext web interface)
- Once the waiver is approved, the job moves to "Pending" and work can begin
- You receive a notification when the waiver is approved or rejected

**When waivers are needed:**
- Repair cost exceeds a configured threshold
- The repair type requires special authorization (e.g., major mechanical work)
- The car's value relative to repair cost triggers the waiver rule

> **Note**: You cannot approve waivers from the mobile app. Waivers are handled exclusively on erp.ta7akum.com by authorized managers.

### 🚫 Outcome 3: Car Registration Required
The car's registration status prevents the repair from being created. The car must be registered (plated) before certain types of work can proceed.

**What happens:**
- The app displays a "Registration Required" message
- No repair job is created
- The car must first go through the registration process
- Once registered, you can re-submit the repair job

---

## Tracking Repair Jobs (Jobs List)

**What is this?**
The Jobs List shows all repair jobs created by you or assigned to your workshop.

**What you see:**

| Field | Description |
|-------|-------------|
| **Car** | Make, model, year, VIN of the car |
| **Repair Category** | Bodywork, Mechanical, Electrical, etc. |
| **Status** | Pending, In Progress, Completed, Pending Waiver, Rejected |
| **Created Date** | When the job was submitted |
| **Assigned To** | Which technician or team is handling it |
| **Priority** | Normal, High, Urgent |

**Status lifecycle:**

```
Submitted → Pending → In Progress → Completed
              ↓
        Pending Waiver → Approved → In Progress → Completed
              ↓
           Rejected
```

---

## Finishing a Repair Job

**What is this?**
When the repair work is complete, you close the job from the app.

**Step-by-step:**
1. Open the repair job from the Jobs List
2. Tap **Complete Job**
3. Take **completion photos** showing the repaired area
4. Add completion notes describing what was done
5. Tap **Submit Completion**

**What happens next:**
- The Fixing Permit status updates to "Completed" in ERPNext
- The car becomes eligible for the next step (photography, listing, delivery)
- Completion photos are stored for quality tracking and audit

---

## Workshop Search

**What is this?**
You can search for repair jobs across the workshop to find specific cars or check the status of a repair.

**Search by:**
- Car VIN or QR code
- Repair job status
- Repair category
- Date range
- Assigned technician

---

## How Workshop Operations Sync with ERPNext

| App Action | ERPNext Update |
|-----------|---------------|
| Repair job created | Fixing Permit created in ERPNext |
| Waiver triggered | Fixing Permit status → "Pending Waiver" |
| Job started | Fixing Permit status → "In Progress" |
| Job completed | Fixing Permit status → "Completed," completion evidence attached |
| Job rejected (via waiver) | Fixing Permit status → "Rejected" |

---

## Business Rules

| Rule | Description |
|------|-------------|
| **ERPNext link** | Every repair job in the app corresponds to a Fixing Permit in ERPNext. |
| **Waiver authority** | Waivers can only be approved or rejected by authorized managers on erp.ta7akum.com — not from the mobile app. |
| **Registration requirement** | Certain repair types require the car to be registered (plated) first. This is determined by ERPNext business rules. |
| **Photo evidence** | Photos are required at both creation (showing the problem) and completion (showing the fix). |
| **Cost tracking** | Repair costs are tracked in ERPNext and feed into the car's total cost calculation for pricing purposes. |
| **One job per issue** | Create separate repair jobs for each distinct issue (e.g., one for bodywork, one for mechanical). Don't combine unrelated repairs into a single job. |

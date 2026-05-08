# Inspections List

**What is this?**  
The **Inspections List** is the master registry of all car inspections performed by Syarah's field inspection team. Every time an inspector checks a car, a record appears here. 

**When do I use this?**  
Use this page to monitor inspection progress, check inspection scores and damages, request re-inspections, or deactivate old/duplicate inspections. 

> [!TIP]
> There are two versions of this page in the menu. We highly recommend using the new version located at **Content & Syarah Ops** → **Inspection List** as it contains more accurate data and advanced filters.

---

## Step-by-Step Guide

### 1. Find an Inspection
1. Go to **Content & Syarah Ops** > **Inspection List**.
2. Use the search filters at the top to find what you need. You can search by:
   - **Post ID** or **Syarah Inspection ID**
   - **VIN Number** or **Plate Number** (You can also use the 🔍 quick-filter icons next to these in the list)
   - **Inspector Name**
   - **Inspection Status** (Pending, Complete, Drafted, etc.)
   - **Template Type** (e.g., Dealer Pre Purchase, Owned Post Refurbishment)
3. Click the search button to filter the list.

### 2. View Inspection Details
1. Find a **Complete** or **Updated** inspection in the list.
2. Click the **Syarah Inspection ID** (or the Service ID link) to open the detail page.
3. On the detail page, you can review:
   - **Car Details**: Make, model, mileage, and condition.
   - **Inspection Damages**: A list of all recorded damages and their severity.
   - **Body Check**: An interactive diagram showing exactly where the car has exterior damage.
   - **Notes**: Any additional comments left by the inspector.
4. You can also click the buttons at the top to download the **Inspection Report (PDF)** or the **Mojaz Report** if available.

### 3. Request a Re-Inspection (Managers Only)
If an inspection was done incorrectly or the car needs to be checked again:
1. Find the **Complete** or **Deleted** inspection in the list.
2. Look at the Actions column and click the button to **Request Re-Inspection**.
3. The system will create a new "Pending" inspection for the car and send it to the inspector's mobile app.

### 4. Deactivate an Inspection (Managers Only)
Sometimes inspections get stuck or duplicated. To clean them up:
1. Find the inspection in the list. You can only deactivate inspections that are **Drafted** or **Pending** (and only if a completed inspection already exists for that car).
2. Click the **Inactivate** button in the Actions column.
3. The status will change to "Inactive", removing it from the inspector's queue.

## Important Notes

> [!NOTE]
> **Statuses**: 
> - **Drafted (مسودة)**: The inspector started the inspection on their app but hasn't submitted it yet.
> - **Pending (قيد الانتظار)**: Assigned to an inspector but not started.
> - **Complete (مكتمل)**: Finished and submitted.

> [!WARNING]
> **NAAA Score**: You may see references to an "NAAA Score" or "Car Grading Score". This grading system is currently not actively used in production and is informational only.

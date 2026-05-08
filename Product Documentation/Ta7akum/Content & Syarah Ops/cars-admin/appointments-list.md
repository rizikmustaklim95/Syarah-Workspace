# Appointments List

**What is this?**  
The **Appointments List** is the master view of all car inspection appointments. Every time someone requests an inspection (whether it's from Mojaz, an individual seller, or a corporate partner), it is scheduled and tracked here.

**When do I use this?**  
Use this page to check the schedule of inspections, see which inspector is assigned to which car, and track the status of an appointment from start to finish (Pending → Inspected → Photographed). You can also use this page to view call logs between inspectors and sellers.

---

## Step-by-Step Guide

### 1. Track an Appointment
1. Go to **Content** > **Appointments List**.
2. Use the filters at the top to find specific appointments by:
   - **Appointment ID**
   - **Seller Name** or **Mobile Number**
   - **Inspector Name**
   - **Status** (Pending, Canceled, Inspected, Photographed, etc.)
   - **Date Range**
3. Review the list to see the current status of each appointment.

### 2. Check Appointment Details & Call Logs
1. Click on an appointment in the list to open its details.
2. Here you can see all the vehicle information, location details, and the assigned inspector.
3. **Ziwo Call Logs**: Scroll to the call logs section. Whenever an inspector calls a seller through the Syarah Ops app, the call is recorded here. You can see:
   - Call status (Connected, Missed, Busy)
   - Call duration
   
> [!NOTE]
> For privacy, phone numbers are masked during these calls so neither the inspector nor the seller sees the other's real number.

### 3. Understand the Appointment Lifecycle
Appointments move through several statuses automatically as work is done in the field:
1. **Pending**: The appointment is created and assigned to an inspector.
2. **Inspected**: The inspector has visited the car and completed the inspection report on their app.
3. **Photographed**: The photographer has taken all required photos. (The car is now sent to the Pending Inventory queue for content review).
4. **Approved** *(Mojaz appointments only)*: The final Mojaz report has been approved.

## Important Notes

> [!NOTE]
> **ERP Sync**: Every time an appointment changes status (e.g., from Pending to Inspected), the system automatically updates the ERP system in the background. You do not need to manually sync anything.

> [!IMPORTANT]
> **Cancellations**: If an appointment is canceled or rejected, the system automatically disables the secure call room so the inspector and seller can no longer contact each other.

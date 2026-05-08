# Service Logs

**What is this?**
The **Service Logs** provide a complete audit trail of system-level events and changes made across the Ta7akum dashboard. It tracks who changed what, and when.

**When do I use this?**
Use this section when you need to audit compliance, debug unexpected data changes, or verify who made a specific operational change (e.g., who deleted a car photo, or who put a dealer on hold).

---

## Step-by-Step Guide: Viewing Logs

1. Go to **Ta7akum → Dashboard Admins → Logs**.
2. Select the log type you need:
   - **MongoLog**: Use this for general-purpose changes across the entire dashboard (e.g., finding out who deleted an image or assigned an appointment).
   - **MongoSpecifiedLog**: Use this for detailed, field-level changes on high-priority items like dealers, posts, and orders (e.g., tracking when a car's status changed, or when a dealer's city was updated).
   - **Mongo Specified Finance Log**: Use this specifically for auditing financial data changes (payments, pricing, finance apps).
3. Search or filter by the Record ID or Admin name to find the specific change.

---

## Important Notes

> [!IMPORTANT]
> **Logs are Automatic and Permanent**
> Log entries are created automatically by the system whenever a change occurs. They are write-only, meaning no one (not even a Super Admin) can edit or delete a log entry through the dashboard.

> [!NOTE]
> **Access Restrictions**
> Because logs contain sensitive audit data, only users with the **Admin** or **New Admin** roles can access the Logs section.

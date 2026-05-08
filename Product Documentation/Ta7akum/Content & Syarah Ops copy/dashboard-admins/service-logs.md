# Service Logs

## What This Page Does

The **Service Logs** section provides visibility into system-level events and changes that occur across the Ta7akum dashboard. These logs are essential for:

- **Audit compliance** — tracking who changed what, when
- **Debugging** — identifying the source of unexpected data changes
- **Accountability** — ensuring content and operational changes have a paper trail

---

## Where to Find It

**Ta7akum → Dashboard Admins → Logs**

---

## Types of Logs

### 1. MongoDB Change Log (MongoLog)

General-purpose change log that records all CRUD operations across the dashboard.

| Field | Description |
|-------|-------------|
| **Model** | The database table/model that was changed |
| **Model ID** | The ID of the specific record |
| **Action** | Create, Update, or Delete |
| **Old Value** | Previous field values (JSON) |
| **New Value** | Updated field values (JSON) |
| **Admin** | The admin user who made the change |
| **Timestamp** | When the change occurred |
| **IP Address** | The admin's IP address |

### 2. MongoDB Specified Log (MongoSpecifiedLog)

A more detailed, field-level log for specific high-priority entities (dealers, posts, orders):

| Field | Description |
|-------|-------------|
| **Table Name** | The specific table (e.g., `c_dealer`, `c_post_online`) |
| **Record ID** | The specific record ID |
| **Field Name** | Individual field that changed |
| **Old Value** | Previous value |
| **New Value** | Updated value |
| **Admin** | Who made the change |
| **Timestamp** | When |

### 3. MongoDB Specified Finance Log

Dedicated log for financial data changes (order payments, pricing, finance applications).

---

## How Logs Are Used by Content & Syarah Ops

| Use Case | Log Type | Example |
|----------|----------|---------|
| Track who changed a car's status | MongoSpecifiedLog | "Post #12345 status changed from Pending to Active by Admin Ahmad" |
| Audit dealer information changes | MongoSpecifiedLog | "Dealer #567 city changed from Riyadh to Jeddah" |
| Investigate missing car photos | MongoLog | "Image record deleted at 14:30 by Admin X" |
| Verify inspection assignment | MongoLog | "Appointment #890 assigned to Inspector Y" |
| Track dealer on-hold events | MongoSpecifiedLog | "Dealer #567 status changed to On-Hold, SMS sent" |

---

## Business Rules

1. **Write-Only** — Logs are write-only; they cannot be edited or deleted through the dashboard
2. **Automatic Capture** — Log entries are created automatically by the system whenever a tracked model is modified
3. **MongoDB Storage** — Logs are stored in MongoDB (not MySQL) for scalability and fast write performance
4. **Retention** — Logs are retained indefinitely unless a cleanup policy is applied
5. **Access Restricted** — Only Admin and New Admin roles can view the full logs section

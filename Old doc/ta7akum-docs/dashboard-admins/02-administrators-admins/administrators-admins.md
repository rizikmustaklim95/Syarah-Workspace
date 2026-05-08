# Administrators (Admin Users)

> **What it is**: The **master user management panel** — create, edit, and manage all dashboard admin accounts, their roles, capabilities, and assignments.

---

## Admin Profile Fields

| Field | Description |
|-------|-------------|
| **Name** | Admin's display name |
| **Email** | Login email |
| **Password** | Authentication (can be reset by super admin) |
| **Job Roles** | Multi-select — what roles this admin performs (comma-separated internally) |
| **User Teams** | Multi-select — which teams they belong to |
| **Languages** | Which languages the admin works with (AR, EN) |
| **Car Source** | Which car sources they handle (multi-select) |
| **Inspection Branches** | Which physical branches they're assigned to |
| **Dealers** | Which dealers they're associated with |
| **City/Area** | Geographic assignment |
| **Status** | Active / Inactive / Suspended |

---

## Admin Actions

| Action | Description |
|--------|-------------|
| **Create** | Add a new dashboard user |
| **Update** | Edit profile, roles, and assignments |
| **View** | See admin details and activity |
| **Delete** | Remove the admin account |
| **Force Logout** | Immediately end a specific admin's session |
| **Force Logout All** | End all admin sessions (emergency action) |

---

## Access Control

> Only users with the **Admin** role can manage other admin accounts. All changes are logged in `AdminLogs` with full before/after tracking.

---

## Change Tracking

Every edit to an admin account is logged:
- **Who** made the change
- **What** was changed (field-level diff)
- **When** the change was made
- **Action type** (Create / Update / Delete)

---

> **Parent**: [← Dashboard Admins](../README.md)

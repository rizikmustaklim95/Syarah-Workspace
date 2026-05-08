# Administrators (Admins Management)

## What This Page Does

The **Administrators** module manages all admin users who have access to the Ta7akum dashboard. This includes creating new admin accounts, assigning roles, activating/deactivating accounts, and managing admin permissions. Every person who logs into Ta7akum — whether a content moderator, sales agent, inspector coordinator, or system administrator — is managed through this module.

---

## Where to Find It

**Ta7akum → Dashboard Admins → Administrators**

---

## Who Can Access

| Role | View List | Create | Update | Deactivate |
|------|-----------|--------|--------|------------|
| Admin (Super Admin) | ✅ | ✅ | ✅ | ✅ |
| New Admin | ✅ | ✅ | ✅ | ✅ |
| Other Roles | ❌ | ❌ | ❌ | ❌ |

> Only super admin and new admin roles can manage other administrators.

---

## Admin Account Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Username** | Text | ✅ | Login username (unique) |
| **Email** | Email | ✅ | Admin email address (unique) |
| **Password** | Password | ✅ (Create only) | Login password. Only required on creation; on update it can be left blank to keep the existing password |
| **Status** | Dropdown | ✅ | Active (10) or Inactive (0) |
| **Role** | Dropdown | ✅ | Assigns the admin's permissions group |

---

## Available Roles

These roles determine which Ta7akum modules the admin can access:

| Role | Primary Access |
|------|---------------|
| **Admin** | Full access to all modules (super admin) |
| **New Admin** | Full access to all modules (secondary admin tier) |
| **New Content** | Content-related modules (Pending Inventory, All Cars, Appointments, etc.) |
| **New Content-Inventory** | Inventory-specific content modules |
| **New Inspector** | Inspection-related modules |
| **New Photographer** | Photography-related modules |
| **New Sales** | Sales and dealer management |
| **New Sales-Dealer** | Dealer-focused sales modules |
| **Editor** | Limited editing access |
| **Telesales** | Telesales and call center modules |

---

## Get Active Admins API

The SiteController provides an endpoint (`actionGetActiveAdmins`) that returns a list of all currently active admins. This is used by:
- Dropdown selectors across the dashboard (e.g., "Assign to Admin" fields)
- The appointment module for inspector assignment
- The review module for moderator assignment

The endpoint returns admins grouped by their role for easy selection.

---

## Business Rules

1. **Unique Username & Email** — Each admin must have a unique username and email address
2. **Password on Create Only** — Password is required when creating a new admin. On update, leaving the password blank keeps the existing password
3. **Status Controls Access** — Setting an admin to Inactive (0) immediately revokes their login access
4. **Role Determines Module Access** — The role field controls which menu items and pages the admin can see and interact with
5. **Audit Trail** — All admin actions (create, update, login) are tracked in the system logs
6. **Active Admin List** — Multiple modules across Ta7akum query the active admins list for assignment dropdowns

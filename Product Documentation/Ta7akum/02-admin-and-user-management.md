# Ta7akum — Admin & User Management

> **Audience**: IT Administrators, Team Leads, HR Operations  
> **Last Verified**: April 2026 (code-verified via Admin model, AuthItem permissions, LoginForm, auth_assignment)

---

## Overview

Ta7akum's Admin & User Management module controls who can access the dashboard, what they can see, and what actions they can perform. The system uses a Role-Based Access Control (RBAC) model where each admin user is assigned one or more roles, and each role grants specific permissions.

---

## 1. Admin Users

### Admin Account Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Username** | Text | ✅ Yes | Login username for the admin. |
| **Email** | Email | ✅ Yes | Used for password recovery and system notifications. |
| **Password** | Password | ✅ Yes (on create) | Account password. Hashed before storage. |
| **Active** | Toggle | No | Whether the account is active. Inactive accounts cannot log in. |
| **Role(s)** | Multi-select | ✅ Yes | One or more roles assigned to the user via the `auth_assignment` table. |

### Login Process

When an admin logs in:
1. The system verifies the username/email and password.
2. Checks the `auth_assignment` table to load the user's roles.
3. Redirects to the dashboard with the appropriate menu items and permissions.

---

## 2. Roles & Permissions (RBAC)

The platform uses Yii2's built-in RBAC system. Permissions are grouped into **roles**, and roles are assigned to individual admin users.

### Key Permission Constants

The following are the named permissions defined in the system. Each controls access to a specific feature or capability:

| Permission Name | What It Controls |
|----------------|-----------------|
| **Create Used Order Request** | Ability to create new used car order requests. |
| **Insert New Translation** | Permission to add new translation entries to the system. |
| **Reserve Car Manually** | Ability to manually reserve a car for a customer outside the normal flow. |
| **Add Warranty to Used Cash Orders** | Permission to attach a warranty package to an existing used car cash order. |
| **Delete Syarah Warranty** | Ability to remove a warranty from an order. |
| **Only Show His Own Orders** | Restricts the finance order list to only show orders assigned to the current user. |
| **Only Show His Own Orders - Cash** | Same restriction but for cash orders. |
| **Modify Used Finance Car Price** | Ability to change the car price on a used car finance order. |
| **Only Show Order Document Configuration Page** | Limits the user to only the document configuration section. |
| **Change Customer's Phone Number** | Permission to modify a customer's registered phone number. |
| **Show Cost For Online Post** | Ability to view Syarah's internal cost data on car listings. |
| **Only Show Taqeeb Batch Payment** | Restricts visibility to only Taqeeb batch payment pages. |
| **Only show Admin** | Restricts the admin list to only show certain users. |
| **Only Show Request Moaqib Payment** | Limits access to only Moaqib payment request pages. |
| **Send Card Id To Google Ai** | Ability to submit customer ID cards for AI-based data extraction. |
| **Referral Code Employ Finance** | Permission to use employee referral codes on finance orders. |
| **Automated Messaging Control** | Access to configure automated WhatsApp/SMS messaging. |
| **NAAA Admin** | Full administrative access. |
| **Has Access to Down-Payment Report** | View the down payment tracking report. |
| **Has Access to Down-Payment Report Agent** | Agent-level view of the down payment report (own orders only). |
| **Contact ALJ Portal** | Ability to interface with the Abdul Latif Jameel (ALJ) dealer portal. |
| **Product Administrator (Configurations)** | Access to system-wide configuration pages. |
| **Access to Logs** | Ability to view system audit logs. |
| **Technical Pages** | Access to developer-facing diagnostic pages. |
| **Allow Modifying Price Below Cash Price** | Permission to set a finance price lower than the cash price. |
| **Convert Non-Financeable Cars** | Ability to mark a non-financeable car as eligible for finance. |
| **Send Review Link Manually** | Permission to manually trigger a customer review request. |
| **Can View Bank Emails** | Ability to read emails from banking partners. |
| **Can Reply to Bank Emails** | Ability to respond to banking partner emails. |
| **Has Access to Auto Assign Pages** | Access to configure the automatic agent assignment system. |
| **Refund Application Fees - Finance Orders** | Permission to process refunds of finance application fees. |
| **Change Car - Used Cash Orders** | Ability to swap the car on an existing used cash order. |
| **After Sales - Used Finance** | Access to after-sales operations on used car finance orders. |
| **Add Permitted Finance Campaigns** | Permission to create finance campaigns that bypass normal restrictions. |
| **Can Edit New Inspection** | Ability to modify new inspection records. |
| **Allow Warranty Discount** | Permission to apply discounts to warranty packages. |
| **Allow Shipping Discount** | Permission to discount shipping fees. |
| **Assign/Modify Moaqib - Used Finance** | Ability to assign or change field agents on used finance orders. |
| **Modify Selling Price Used Cash Orders** | Permission to change the selling price on used car cash orders. |
| **Generate Sadad Link – Cash Order** | Ability to generate SADAD payment links for cash orders. |
| **Cancel Discount Code - Cash Orders** | Permission to remove a discount code from a cash order. |
| **Edit Shipping Prices** | Ability to modify shipping fee configurations. |

### How Permissions Work in Practice

When a user performs an action (e.g., trying to change a car's price), the system checks:
```
Yii::$app->user->can('Modify Selling Price Used Cash Orders')
```
If the user's assigned role(s) include this permission, the action is allowed. If not, the feature button/page is hidden or the action is blocked.

---

## 3. Team-Based Access Patterns

The RBAC system supports common organizational patterns:

| Team | Typical Permissions |
|------|-------------------|
| **Sales Agents** | Own orders only, basic order actions, no pricing modifications. |
| **Sales Team Leads** | All team orders, pricing modifications, agent assignment. |
| **Finance Team** | Finance order access, bank communications, refund processing. |
| **Operations** | Shipping, registration, Moaqib management, Taqeeb payments. |
| **Product/Marketing** | Configurations, campaigns, warranty management, content editing. |
| **System Admin** | Full access including logs, technical pages, and user management. |

---

## 4. Admin Audit Trail

Every action performed by an admin user is traceable:

| What's Tracked | Where |
|---------------|-------|
| **Login events** | Session logs. |
| **Data changes** | MongoDB change logs with admin ID, before/after values, and timestamps. |
| **Configuration changes** | `record_update_by` and `record_update_date` fields on the configuration record. |
| **Order actions** | Order status change log with the admin who performed the action. |

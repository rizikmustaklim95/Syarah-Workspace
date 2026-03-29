# Ta7akum — User Roles & Access Control

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)

---

## Overview

Ta7akum uses a **role-based access control (RBAC)** system. Every admin user is assigned one or more roles, and each role determines which menus, pages, and actions that user can access. This ensures each team only sees the tools relevant to their work.

---

## How Access Control Works

```mermaid
graph TD
    A["System Administrator<br/>creates admin account"] --> B["Assigns Role(s)<br/>to the admin user"]
    B --> C["Role defines:<br/>• Which menus are visible<br/>• Which pages can be accessed<br/>• Which actions are allowed"]
    C --> D["Admin logs in and sees<br/>only their permitted sections"]
```

### Three Layers of Access Control

| Layer | What It Controls | Managed In |
|-------|-----------------|------------|
| **Menus** | Which sidebar navigation items are visible to each role | Dashboard Admins → Menus |
| **Permissions** | Which specific pages and actions each role can perform (view, create, edit, delete) | Dashboard Admins → Permissions |
| **Administrator Accounts** | Individual admin user profiles with assigned roles | Dashboard Admins → Administrators |

---

## User Types & Their Access

### Operations Team

| Role | Primary Sections | Key Actions |
|------|-----------------|-------------|
| **Sales Agent (Cash)** | My Tasks, All Cars, All Orders → Cash Orders | View assigned orders, update order status, communicate with customers |
| **Sales Agent (Finance)** | My Tasks, All Finance Orders | Process finance applications, gather documents, coordinate with banks |
| **Operations Manager** | All Cars, All Orders, Settings, Reports | Full order management, configure auto-assignment rules, monitor team |
| **Back-office Agent** | All Orders, Returned Orders | Process returns, post-delivery support |
| **Aftersales Agent** | Returned Orders, Update Returned Car | Handle warranty claims, return inspections |

### Content Team

| Role | Primary Sections | Key Actions |
|------|-----------------|-------------|
| **Content Reviewer** | Content → All subtabs | Review car photos, approve/reject listings, manage descriptions |
| **Content Manager** | Content, Content Dashboard | Monitor team performance, manage content pipeline, configure image settings |
| **Photography Coordinator** | Photography Tasks, Photography Submissions | Assign photography tasks, review photo submissions |

### Marketing Team

| Role | Primary Sections | Key Actions |
|------|-----------------|-------------|
| **Marketing Manager** | Marketing → All subtabs, Site Settings | Create campaigns, banners, landing pages, popup ads, referral codes |

### Finance Team

| Role | Primary Sections | Key Actions |
|------|-----------------|-------------|
| **Finance Manager** | Finance Applications, Reports → Finance Orders | Review finance pipeline, configure finance settings |
| **Accounting** | Reports → Accounting | Access financial reports and reconciliation data |

### System Administration

| Role | Primary Sections | Key Actions |
|------|-----------------|-------------|
| **System Admin** | Dashboard Admins → All subtabs | Create admin accounts, manage roles and permissions, configure menus |
| **Technical Admin** | Dashboard Admins → Technical Pages, Logs | Manage integrations (Five9, Maqsam, Yasmina), view system logs |
| **NAAA Admin** | Inspection → NAAA Categories/Grades | Manage NAAA car condition grading framework |
| **Product Administrator** | Dashboard Admins → Product Configuration | Configure product-level settings and feature flags |

---

## Menu Structure

The Ta7akum sidebar is organized into these main sections. Access to each section is controlled by the admin's assigned role:

| Main Menu | Who Typically Accesses | Purpose |
|-----------|----------------------|---------|
| **Online Cars Admin** | Operations, Content, Sales | Car listing management, orders, settings |
| **Content** | Content Team | Photo management, notifications, VIN lookups, sourcing |
| **Cars Admin** | Operations, Content | Inspection requests, sell-to-Syarah config |
| **Inspection** | Operations, System Admin | Inspector users, damage definitions, grading |
| **Photographer** | Content, Operations | Photography reports and task management |
| **Reports** | Management, Finance | Error logs, finance reports, accounting |
| **Site Settings** | Marketing, System Admin | Platform-wide configuration (30 subtabs) |
| **Dashboard Admins** | System Admin | Admin users, permissions, product config, logs |
| **Dealers Admin** | Operations | Dealer account management |
| **Finance Applications** | Finance Team | Finance application pipeline |
| **Users Admin** | Customer Service | Customer account management |
| **Policy Management** | Operations, Legal | Business policies (return, warranty, privacy) |
| **Looker Dashboards** | Management | Embedded BI analytics dashboards |
| **Content Dashboard** | Content Management | Content pipeline health metrics |
| **Survey Tool** | Customer Service, Marketing | Customer satisfaction surveys |
| **URL Shortener** | Marketing | Short link creation and tracking |

---

## Key Business Rules

1. **Separation of duties** — Sales agents handling cash orders cannot typically access finance order management, and vice versa
2. **Manager escalation** — Some actions (e.g., price changes, bulk operations) may require manager-level permissions
3. **Audit logging** — All significant actions by any admin user are logged with timestamps and user identity
4. **Dealer app login tracking** — External dealer partner logins to their dealer portal are monitored via Dashboard Admins → Dealer App Login logs
5. **Menu customization** — The sidebar menu itself is configurable — system admins can add, remove, reorder, and group menu items

---

## Granular Permissions (Code-Verified)

Beyond role-based access, Ta7akum uses **30+ fine-grained permissions** that can be assigned individually to any user:

| Permission | Business Purpose |
|-----------|------------------|
| **Reserve Car Manually** | Override auto-reservation system |
| **Add Warranty to Used Cash Orders** | Attach warranty to existing orders |
| **Delete Syarah Warranty** | Remove warranty from orders |
| **Only Show His Own Orders** | Restrict agent to their assigned orders only |
| **Only Show His Own Orders - Cash** | Same restriction, cash orders specifically |
| **Modify Used Finance Car Price** | Change pricing on used car finance orders |
| **Allow Modifying Price Below Cash Price** | Override minimum price guard-rails |
| **Change Customer's Phone Number** | Edit customer contact information |
| **Show Cost For Online Post** | View car cost/margin data (sensitive) |
| **Send Card Id To Google AI** | Trigger Gemini AI processing on car data |
| **Automated Messaging Control** | Control automated WhatsApp/SMS messaging |
| **Convert Non-Financeable Cars** | Make ineligible cars available for financing |
| **Can View Bank Emails** | Read bank correspondence (finance orders) |
| **Can Reply to Bank Emails** | Respond to bank correspondence |
| **Contact ALJ Portal** | Access Abdul Latif Jameel partner portal |
| **Send Review Link Manually** | Send customer review requests manually |
| **Has Access to Down-Payment Report** | View deposit/payment analytics |
| **Only Show Taqeeb Batch Payment** | Restricted to inspector payment processing |
| **Only Show Request Moaqib Payment** | View Moaqib payment requests only |
| **Referral Code (Finance)** | Manage employee finance referral codes |
| **Create Used Order Request** | Create used car cash orders manually |
| **Insert New Translation** | Add new language translations |

---

## Admin Account Management

### Creating an Admin User

When a new team member joins, a system administrator:

1. Creates their admin account (name, email, credentials)
2. Assigns the appropriate role(s)
3. The user can then log in and access only their permitted sections

### Admin Account Fields

| Field | Description |
|-------|-------------|
| **Name** | Admin's full name |
| **Email** | Login credential |
| **Role(s)** | One or more roles defining access |
| **Status** | Active / Inactive / Suspended |
| **Last Login** | When they last accessed the platform |
| **Created By** | Which admin created this account |

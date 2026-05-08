# Permissions

> **What it is**: The **role-based access control (RBAC) system** — define what each role can see and do across the entire dashboard.

---

## How Permissions Work

```
Admin User → Has Roles → Each Role Has Permissions → Permissions Control Access
```

### Key Roles

| Role | Access Level |
|------|-------------|
| **Admin** | Full super-admin access (manage other admins, all settings) |
| **Accounting Team** | Financial reports, invoices approval, QB reports |
| **Content Approval** | Photography submissions, image approve/delete |
| **Product Administrator Configurations** | System settings, car return rules, customer scoring |
| **Sales Agent** | Order management, customer interaction |
| **Finance Agent** | Finance-specific orders and bank coordination |

---

## Permission Configuration

| Setting | Description |
|---------|-------------|
| **Role Name** | Role identifier |
| **Allowed Actions** | Which controller actions this role can access |
| **Menu Visibility** | Which menu items this role sees |
| **Data Scope** | What data range the role can view (own orders vs. all orders) |

---

## Business Impact

- Adding a permission → immediately grants access to all users with that role
- Removing a permission → immediately revokes access
- Permission changes are system-wide — test carefully

---

> **Parent**: [← Dashboard Admins](../README.md)

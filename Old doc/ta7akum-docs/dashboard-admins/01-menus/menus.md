# Menus

> **What it is**: Configure the **dashboard sidebar menu structure** — which menu items appear, their order, and which user roles can see them.

---

## What Gets Managed

| Field | Description |
|-------|-------------|
| **Menu Name** | Display label (e.g., "All Orders", "Reports") |
| **URL/Route** | Where the menu links to (controller/action) |
| **Parent** | Which menu this is a child of (for nested menus) |
| **Icon** | Menu item icon |
| **Sort Order** | Display position in the sidebar |
| **Visibility** | Which roles can see this menu item |
| **Status** | Active / Inactive |

---

## Menu Hierarchy

```
Top-Level Menu (e.g., "Online Cars Admin")
├── Sub-Menu (e.g., "All Orders")
│   ├── Child (e.g., "Cash Orders")
│   ├── Child (e.g., "My Queue")
│   └── Child (e.g., "Finance Orders")
├── Sub-Menu (e.g., "Settings")
│   ├── Child (e.g., "Price Configuration")
│   └── ...
```

---

## Business Context

- Menu structure defines the **navigation experience** for all dashboard users
- Role-based visibility ensures admins only see what they have access to
- Changes affect all dashboard users immediately

---

> **Parent**: [← Dashboard Admins](../README.md)

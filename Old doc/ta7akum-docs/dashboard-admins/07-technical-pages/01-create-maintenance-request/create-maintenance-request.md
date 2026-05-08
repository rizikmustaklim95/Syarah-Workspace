# Create Maintenance Request

> **What it is**: Schedule and manage **system maintenance windows** — notify users about planned downtime and coordinate maintenance activities.

---

## What Gets Configured

| Field | Description |
|-------|-------------|
| **Title** | Maintenance window name |
| **Description** | What work will be done |
| **Start Time** | When maintenance begins |
| **End Time** | Expected completion |
| **Affected Services** | Which parts of the system will be down |
| **Notification** | Whether to show a banner to users |
| **Status** | Scheduled / In Progress / Completed / Cancelled |

---

## How It Works

```
Admin creates maintenance request
    │
    ▼
Optional: Banner shown to dashboard users
    │
    ▼
Maintenance window starts → System may be partially/fully unavailable
    │
    ▼
Maintenance completes → Status updated → Banner removed
```

---

> **Parent**: [← Technical Pages](../technical-pages.md)

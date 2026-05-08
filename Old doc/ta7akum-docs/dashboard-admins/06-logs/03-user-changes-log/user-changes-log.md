# User Changes Log

> **What it is**: **Audit trail of all admin profile changes** — who changed what on which admin account, and when.

---

## What Gets Tracked

| Field | Description |
|-------|-------------|
| **Admin Affected** | Which admin account was modified |
| **Changed By** | Who made the change |
| **Field Changed** | Which field (role, team, status, etc.) |
| **Old Value** | Previous value |
| **New Value** | Updated value |
| **Action** | Create / Update / Delete |
| **Timestamp** | When the change was made |

---

## Business Value

- **Security**: Track unauthorized access or role escalation attempts
- **Accountability**: Know who granted what permissions to whom
- **Troubleshooting**: "When did this agent lose access?" → check the log

---

> **Parent**: [← Logs](../logs.md)

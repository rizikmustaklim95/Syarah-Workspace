# Service Logs

> **What it is**: **General system service logs** — background jobs, scheduled tasks, and batch processes execution history.

---

## What Gets Tracked

| Service | Description |
|---------|-------------|
| **SADDAD polling** | Checking for new SADDAD payments |
| **Auto-assign** | Order assignment job execution |
| **Photo processing** | Background removal batch processing |
| **Data sync** | ERP/dealer feed sync jobs |
| **SLA checks** | SLA monitoring cron results |
| **Notification dispatch** | Scheduled notification sending |
| **Cache refresh** | System cache clearing/rebuilding |

---

## Log Entry

| Field | Description |
|-------|-------------|
| **Service Name** | Which background service ran |
| **Start/End Time** | Execution duration |
| **Status** | Success / Failed / Partial |
| **Records Processed** | How many items were handled |
| **Errors** | Any failures during execution |

---

> **Parent**: [← Logs](../logs.md)

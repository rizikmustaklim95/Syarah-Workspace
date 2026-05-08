# Third-Party Logs

> **What it is**: Track **all external API integration events** — a centralized log of requests/responses to and from third-party services.

---

## Third-Party Integrations Tracked

| Service | Purpose |
|---------|---------|
| **Banks** | Finance application submissions and responses |
| **Insurance Companies** | Insurance quote requests and policies |
| **Mojaz** | Vehicle history report requests |
| **SADDAD** | Payment notifications |
| **SMS Gateway** | Text message delivery |
| **WhatsApp** | Message delivery and read receipts |
| **Background Removal** | AI image processing requests |
| **Api2Pdf** | PDF generation for inspection reports |

---

## Log Entry Fields

| Field | Description |
|-------|-------------|
| **Service** | Which third-party |
| **Endpoint** | API URL called |
| **Method** | GET / POST / PUT / DELETE |
| **Request** | Payload sent |
| **Response** | Data received |
| **HTTP Status** | 200, 400, 500, etc. |
| **Duration** | How long the call took (ms) |
| **Timestamp** | When |

---

> **Parent**: [← Logs](../logs.md)

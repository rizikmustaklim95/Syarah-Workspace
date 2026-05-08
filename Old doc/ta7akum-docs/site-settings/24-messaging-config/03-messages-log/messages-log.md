# Messages Log

> **What it is**: **Delivery log for all SMS and WhatsApp messages** — track every message sent, its delivery status, and any failures.

---

## What Gets Logged

| Field | Description |
|-------|-------------|
| **Message ID** | Unique identifier |
| **Channel** | SMS or WhatsApp |
| **Recipient** | Phone number |
| **Content** | Message text |
| **Template** | Which template was used |
| **Status** | Queued / Sent / Delivered / Failed / Read (WhatsApp only) |
| **Sent At** | Timestamp |
| **Provider** | Which gateway handled delivered |
| **Error** | Failure reason if applicable |

---

> **Parent**: [← Messaging Config](../messaging-config.md)

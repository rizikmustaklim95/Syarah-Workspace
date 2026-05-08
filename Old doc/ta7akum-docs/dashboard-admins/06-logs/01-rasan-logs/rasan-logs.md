# Rasan Logs

> **What it is**: Track **Rasan integration events** — Rasan is Saudi Arabia's government services platform used for SADDAD payments, Absher (Ministry of Interior), and other government integrations.

---

## What Gets Logged

| Field | Description |
|-------|-------------|
| **Request Type** | Which Rasan service was called (SADDAD, Absher, etc.) |
| **Request Data** | What was sent to Rasan |
| **Response** | What Rasan returned |
| **Status** | Success / Failed / Timeout |
| **Order** | Which order triggered the call |
| **Timestamp** | When the call was made |
| **Error Details** | If failed, what went wrong |

---

## Common Rasan Services

| Service | Used For |
|---------|---------|
| **SADDAD** | Bill payment verification |
| **Absher** | Identity verification, ownership transfer |
| **Muqeem** | Residency/Iqama verification |

---

> **Parent**: [← Logs](../logs.md)

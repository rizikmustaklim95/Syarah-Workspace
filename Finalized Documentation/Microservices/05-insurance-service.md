# Insurance Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The Insurance Service manages **car insurance policy requests** through Yasmina, a Saudi insurance provider. When a car is sold through Syarah, this service handles the insurance transfer process — creating policy requests, tracking approvals, and delivering policy documents.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Automates insurance policy management during car ownership transfers |
| **Who uses it?** | ERPNext (initiates policies), Ta7akum (monitors status) |
| **What problem does it solve?** | Eliminates manual insurance paperwork — API-driven policy creation with automatic status updates |

---

## Insurance Policy Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending : Policy request created
    Pending --> Approved : Yasmina approves
    Pending --> Rejected : Yasmina rejects
    Approved --> DocumentReady : Policy & invoice documents received
```

| Status | Meaning |
|--------|---------|
| **Pending** | Request sent to Yasmina, awaiting review |
| **Approved** | Insurance policy approved |
| **Rejected** | Policy request denied |
| **Document Ready** | Policy PDF and invoice available for download |

---

## Policy Request Data

When creating a policy, the following car and owner information is sent:

| Data | Purpose |
|------|---------|
| **VIN** | Vehicle Identification Number |
| **Car sequence number** | Unique car identifier |
| **Current car owner ID** | National ID of current owner |
| **New owner ID** | National ID of buyer |

---

## How It Communicates

### Inbound (Other Systems → Insurance Service)

| Source | Action | When |
|--------|--------|------|
| **ERPNext** | Create policy request | When car sale is finalized |
| **ERPNext** | List all policies | For status monitoring |

### Outbound (Insurance Service → Other Systems)

| Destination | Action | When |
|-------------|--------|------|
| **Yasmina** | Submit policy request | On creation |
| **Client webhook** | Status update notification | When Yasmina approves/rejects |
| **Client webhook** | Document update notification | When policy/invoice PDFs ready |

---

## Webhook Notifications

The service automatically notifies registered clients when policy status changes:

| Event Type | What's Sent |
|------------|------------|
| **`status_updated`** | Policy ID + new status (Approved/Rejected) |
| **`document_updated`** | Policy ID + policy PDF URL + invoice PDF URL |

Webhook delivery includes:
- **Retry logic** with exponential backoff
- **Signature verification** for security
- **Delivery logging** for debugging

---

## Multi-Client Architecture

Like the Payment Service, the Insurance Service supports multiple clients:

| Setting | Description |
|---------|-------------|
| **Webhook URL** | Where to send notifications |
| **Webhook secret** | For signature verification |
| **Retry attempts** | How many retries on failure (default: 1) |
| **Timeout** | Request timeout in seconds (default: 30) |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Provider dependency** | Single provider (Yasmina) — no fallback |
| **KSA-only** | Currently only supports Saudi insurance |
| **Processing time** | Yasmina approval is async — can take hours/days |
| **Document storage** | Policy PDFs stored at provider-hosted URLs |

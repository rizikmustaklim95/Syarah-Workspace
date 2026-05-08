# Client API Management

> **What it is**: Manage **API keys and access tokens** for external clients that integrate with Syarah's APIs.

---

## What Gets Managed

| Field | Description |
|-------|-------------|
| **Client Name** | Who the API consumer is (dealer portal, mobile app, partner) |
| **API Key** | Authentication credential |
| **Rate Limit** | Maximum requests per minute/hour |
| **Allowed Endpoints** | Which APIs this client can access |
| **IP Whitelist** | Allowed IP addresses (optional) |
| **Status** | Active / Suspended / Revoked |
| **Created** | When the key was issued |
| **Last Used** | Most recent API call |

---

## Business Context

- **Dealer integrations**: Dealers with their own systems call Syarah APIs
- **Mobile apps**: iOS/Android apps authenticate via API keys
- **Partner feeds**: Third-party aggregators pull listing data

---

> **Parent**: [← Site Settings](../README.md)

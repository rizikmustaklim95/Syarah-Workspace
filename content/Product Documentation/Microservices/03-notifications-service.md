# Notifications Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The Notifications Service is Syarah's **central messaging hub**. It delivers OTP codes for user registration/login and handles SMS and WhatsApp message delivery across all platforms.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Centralizes all outbound messaging (OTP, SMS, WhatsApp) so every platform uses the same delivery infrastructure |
| **Who uses it?** | Every Syarah platform — Syarah.com, KMP, Mazad, Ta7akum, Syarah Ops, ERPNext |
| **What problem does it solve?** | One service manages vendor relationships, delivery tracking, and OTP verification instead of each platform building its own |

---

## Capabilities

### OTP Delivery

The primary function — sending one-time passwords for authentication.

| Feature | Details |
|---------|---------|
| **Send OTP** | Generates and sends a verification code via SMS |
| **Verify OTP** | Validates the code entered by the user |
| **Rate limiting** | Prevents abuse by limiting OTP requests |
| **Expiry** | OTP codes expire after a configured time window |

### Multi-Vendor SMS

The service supports **multiple SMS vendors** and can route messages based on configuration.

| Capability | Details |
|------------|---------|
| **Vendor settings** | Each client can configure preferred SMS vendors |
| **Authorized domains** | Controls which domains/IPs can send messages |
| **Job queue** | Messages are queued and processed asynchronously |
| **Delivery reports** | Track message delivery status |

---

## Who Calls This Service

| Platform | Use Case |
|----------|----------|
| **Syarah.com / KMP** | User registration & login OTP |
| **Mazad** | Bidder registration OTP, winner notifications |
| **Ta7akum** | Admin login verification |
| **Syarah Ops** | Inspector/photographer login |
| **ERPNext** | Sadad invoice SMS notifications |

---

## Administration

| Feature | Details |
|---------|---------|
| **Vendor settings management** | Configure SMS providers per client (17.0KB controller) |
| **Authorized domains** | Restrict which sources can trigger notifications |
| **Reports** | Delivery reports and analytics (13.4KB controller) |
| **Job monitoring** | Track queued message processing |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Cost** | Each SMS/WhatsApp message has per-message vendor cost |
| **Delivery rate** | Track SLA for OTP delivery speed (critical for user experience) |
| **Vendor redundancy** | Multiple vendors ensure failover if one goes down |

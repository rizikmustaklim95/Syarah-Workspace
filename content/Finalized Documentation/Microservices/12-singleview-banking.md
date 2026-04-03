# SingleView — IBAN Validation & Banking Hub

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP — 13 models, 106.8KB admin routes)
> **Team**: ERP 1 Squad

---

## What Is SingleView?

SingleView is an **internal banking and IBAN management platform** that centralizes bank account management, IBAN validation, and webhook notifications for financial operations across Syarah.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Centralizes bank account and IBAN management across all Syarah platforms |
| **Who uses it?** | ERP teams (financial operations), other platforms via API |
| **What problem does it solve?** | One place to manage all bank accounts, validate IBANs, and track banking notifications instead of each platform handling it separately |

---

## Core Capabilities

### Bank Account Management

| Feature | Description |
|---------|-------------|
| **Bank registry** | Master list of all supported banks |
| **Bank accounts** | Manage company and customer bank accounts (6.3KB model) |
| **Virtual bank accounts** | Track virtual accounts for payment collection (5.6KB model) |
| **IBAN validation** | Validate Saudi IBAN numbers |

### Multi-Company Support

| Feature | Description |
|---------|-------------|
| **Company management** | Manage multiple Syarah entities with separate banking |
| **Service consumers** | Register platform clients that call SingleView APIs |
| **Permissions** | Role-based access control for API consumers |

### Webhook Notifications

| Feature | Description |
|---------|-------------|
| **Webhook settings** | Configure notification endpoints per consumer |
| **Notification logging** | Full log of all webhook deliveries |
| **Banking event alerts** | Notify platforms when banking events occur |

### Administration

| Feature | Description |
|---------|-------------|
| **Admin dashboard** | Comprehensive admin panel (106.8KB of routes) |
| **API logging** | All API calls logged for auditing |
| **User management** | Internal user accounts with role-based access |
| **Background jobs** | Async processing via job queue |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Centralized banking** | Single source of truth for all IBAN and bank data |
| **Audit trail** | Complete logging of all financial API interactions |
| **Multi-tenant** | Serves multiple Syarah business entities |

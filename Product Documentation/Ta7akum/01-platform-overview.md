# Ta7akum — Platform Overview

> **Audience**: All Internal Teams, New Hires, Stakeholders  
> **Last Verified**: April 2026

---

## What is Ta7akum?

Ta7akum (تحكّم — "Control") is Syarah's internal operations dashboard. It is the central command center used by every department to manage the full lifecycle of car sales — from the moment a dealer lists a car through photography, pricing, marketing, order processing, delivery, and post-sale support.

Every internal operation at Syarah touches Ta7akum. If a car appears on syarah.com, it was configured here. If a customer places an order, it's processed here. If a deal banner runs on the homepage, it was created here.

**Access URL**: `ta7akum.com` (production) | `qa.ta7akum.com` (staging)

---

## Platform Architecture

Ta7akum is built on the Yii2 PHP framework and follows a monolithic architecture. Key architectural characteristics:

| Component | Technology |
|-----------|-----------|
| **Backend** | PHP (Yii2 Framework) |
| **Database** | MySQL (primary), MongoDB (audit logs, change history) |
| **File Storage** | Amazon S3 (images, documents) |
| **Financial System** | ERPNext (accounting, invoicing, supplier management) |
| **Cache** | Redis/Application cache with automatic invalidation |
| **Notifications** | Notification Service (microservice), Infobip, FCM |
| **Payments** | SADAD, GoPay, Tamara, Tabby, Amwal |
| **Field Apps** | Photographer App (Android), Inspection App (Android) |

---

## Module Map

Ta7akum is organized into 10 operational modules, each documented in detail in its own guide:

| # | Module | What It Manages | Key Users |
|---|--------|----------------|-----------|
| **02** | [Admin & User Management](02-admin-and-user-management.md) | User accounts, roles, permissions (RBAC), access control | IT Admins, Team Leads |
| **03** | [Inventory Management](03-inventory-management.md) | Car listings, images, review workflow, dealer feeds, status lifecycle | Content Team, Dealers, Operations |
| **04** | [Order Management](04-order-management.md) | Cash orders, finance orders, agent assignment, delivery workflow | Sales, Finance, Operations |
| **05** | [Pricing & Finance Configuration](05-pricing-and-finance-configuration.md) | Pricing rules, finance calculator, warranties, BNPL providers | Finance, Pricing Team |
| **06** | [Marketing & Campaigns](06-marketing-and-campaigns.md) | Hero banners, popups, deals, referral codes, promo codes | Marketing, Campaigns |
| **07** | [Content & SEO Management](07-content-and-seo-management.md) | Meta data, translations, image editing rules, notification templates | Content, SEO, Digital Marketing |
| **08** | [Customer & Dealer Management](08-customer-and-dealer-management.md) | Dealer onboarding, configuration, customer profiles | Operations, Partner Relations |
| **09** | [Photography & Inspection Tools](09-photography-and-inspection-tools.md) | Camera settings, image tags, field app notifications | Photography, Inspection Teams |
| **10** | [System Configuration & Integrations](10-system-configuration-and-integrations.md) | All settings, third-party services, ERPNext sync, payment gateways | System Admin, DevOps |
| **11** | [Reporting & Analytics](11-reporting-and-analytics.md) | Order reports, audit logs, financial reports, access-controlled dashboards | BI, Operations, Management |

---

## Core Workflows

### The Car Listing Lifecycle

```
Dealer Feeds Car Data → Ta7akum Creates Listing → Photography Task Assigned →
Images Captured & Uploaded → Content Review → Listing Goes Active on Syarah.com →
Customer Browses & Orders → Order Processed → Car Delivered → Post-Sale Support
```

### Cash Order Flow (Simplified)

```
Customer Places Order → Agent Assigned → Payment Collected → Registration Initiated →
Taqeeb Agent Handles Paperwork → Shipping Arranged → Car Delivered → Order Closed
```

### Finance Order Flow (Simplified)

```
Customer Applies for Finance → Documents Collected → Bank Selection → 
Bank Reviews Application → Approval/Rejection → Contract Signing → 
Moaqib (Field Agent) Assigned → Car Delivered → Order Closed
```

---

## Key Concepts

### Status-Driven Operations

Nearly everything in Ta7akum is driven by status. Cars, orders, dealers, campaigns, and warranties all have status fields that:
- Control **visibility** (what customers see on the website).
- Gate **actions** (what operations can be performed).
- Trigger **automation** (what happens automatically when a status changes).

### Bilingual by Default

Every customer-facing element has separate Arabic and English fields. Arabic is always required; English is optional but recommended. The system falls back to Arabic when English content is not provided.

### Audit Everything

Ta7akum maintains comprehensive change logs:
- **MySQL**: Standard `created_at`, `updated_at`, `created_by`, `updated_by` on every record.
- **MongoDB**: Detailed before/after change logs for high-value entities (orders, dealers, listings, finance data).
- **Third-Party Logs**: Every external API call is logged with request/response payloads.

### ERPNext as Financial Source of Truth

While Ta7akum manages the operational workflow, ERPNext is the financial system of record. Key financial events (order creation, payment collection, warranty activation) trigger ERPNext synchronization to maintain accurate accounting.

---

## Access & Security

### Role-Based Access Control (RBAC)

The platform uses Yii2's RBAC system with 40+ named permissions. Users are assigned roles, and roles bundle permissions. Common patterns:

| Role Level | What They See |
|-----------|-------------|
| **Agent** | Own assigned orders only, no pricing or configuration access. |
| **Team Lead** | Full team view, pricing modifications, agent management. |
| **Manager** | Cross-team visibility, reports, campaign management. |
| **Admin** | Full access including configurations, logs, and user management. |

### Permission Examples

- A sales agent can process an order but **cannot** change its price.
- A finance officer can view bank emails but **cannot** reply unless specifically permitted.
- A marketing manager can create campaigns but **cannot** modify system configurations.

---

## Getting Help

| Need | Where to Go |
|------|------------|
| **"How do I create a listing?"** | [Inventory Management Guide](03-inventory-management.md) |
| **"How do I process an order?"** | [Order Management Guide](04-order-management.md) |
| **"How do I set up a campaign?"** | [Marketing & Campaigns Guide](06-marketing-and-campaigns.md) |
| **"How do I add a new warranty?"** | [Pricing & Finance Configuration](05-pricing-and-finance-configuration.md) |
| **"How do I create a new user?"** | [Admin & User Management](02-admin-and-user-management.md) |
| **"How do I configure camera settings?"** | [Photography & Inspection Tools](09-photography-and-inspection-tools.md) |
| **"Where are the system settings?"** | [System Configuration & Integrations](10-system-configuration-and-integrations.md) |

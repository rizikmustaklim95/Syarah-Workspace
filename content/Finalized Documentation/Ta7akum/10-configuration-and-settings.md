# Ta7akum — Configuration & Settings

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Ta7akum's Site Settings section contains **30 configuration categories** that control platform-wide behavior. These settings affect what customers see, how the platform operates, and how external services behave. This document groups them by business impact rather than by menu position.

---

## Customer-Facing Configuration

### Homepage & Content

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Homepage Content** | 10 subtabs covering all homepage sections | Controls what customers see on the Syarah.com homepage |
| **Instagram/Testimonial Feed** | Video testimonials on the homepage | Social proof for potential buyers |
| **Footer Links** | Website footer navigation | Affects site navigation and SEO |
| **Search Brief Content** | Informational content alongside search results | Helps customers during car discovery |
| **Deal Search Listing Management** | How deal search results are displayed | Affects promotional search experience |
| **Search Feed Management** | How cars appear in search results | Controls search result presentation |

### SEO & Metadata

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Meta Data** | SEO meta titles and descriptions | Affects Google search ranking and click-through rates |
| **Structured Data** | JSON-LD structured data | Enables rich search results (car images, prices in Google) |

### Customer Communication

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Support Numbers** | Customer support phone numbers | What number customers call for help |
| **Customer Care Working Hours** | When support is available | Sets customer expectations for response times |
| **SMS Priority Settings** | Which SMS provider is used first (Infobip vs. Rasan) | Ensures SMS delivery reliability |
| **Messaging Config** | SMS templates, WhatsApp config, message logs | Controls all automated customer messaging |

### Mobile App Configuration

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Set iOS Version** | Minimum required iOS app version | Forces customers to update to latest app |
| **Set Android Version** | Minimum required Android app version | Forces customers to update to latest app |

---

## Product & Data Configuration

### Vehicle Data Management

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Makers and Models Admin** | Car makes, models, years, and extensions | Master data for all car listings — if a new car brand enters the market, it's added here |
| **Colors Tool** | Car color definitions | Available color options for listings |
| **Car Shape Admin** | Body type categories (sedan, SUV, hatchback, etc.) | Used in search filters and car categorization |
| **Specs Template** | Pre-configured specification templates | Speeds up listing creation and ensures consistency |
| **Countries Admin** | Car manufacturer countries | Used for car origin display |
| **Cities Admin** | City management (areas and sub-cities) | Used for location-based features (delivery, showrooms, search) |

### Payment & Finance Settings

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Finance Settings** | Finance rejection criteria | Rules for when a finance application is auto-rejected |
| **Saddad Setting** | Saddad payment gateway configuration | Controls the national bill payment integration |
| **Edit Packages Prices** | Service package pricing (warranty, road service, etc.) | Affects checkout add-on pricing |

---

## Operational Configuration

### Popup Campaigns

Promotional popup campaigns (also accessible from Marketing):
- Create and manage site-wide popups
- Configure sticky bar messages
- Set targeting rules

### Elasticsearch Management

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Elastic Search** | Search index management | Affects search performance and accuracy on Syarah.com |

### Sell-to-Syarah Lead Scraping

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Sell Syarah Scrape Leads** | Lead scraping configuration | Sources potential car sellers from external platforms |

### Wakalat (Power of Attorney) Management

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Wakalat Management** | Power of attorney document tracking | Manages legal authorization documents for vehicle transactions |

### Phone Type Configuration

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Phone Type** | Phone number type definitions | Categorizes phone numbers (mobile, landline, etc.) |

---

## API & System Configuration

### Client API Management

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Client API Management** | API keys and client integrations | Controls which external systems can access Syarah's APIs |

### Service Configurations

| Setting | What It Controls | Business Impact |
|---------|-----------------|-----------------|
| **Service Configurations** | System service toggles and parameters | Controls behavior of background services and integrations |

---

## Product Configuration (Under Dashboard Admins)

Beyond Site Settings, the **Dashboard Admins → Product Configuration** section contains **18 subtabs** of product and order configuration:

| Category | What It Covers |
|----------|---------------|
| **Order configuration** | Rules for order processing and validation |
| **Customer scoring** | Customer risk assessment and blocking rules |
| **Feature toggles** | Enable/disable specific platform features |
| **Price rules** | Advanced pricing logic beyond basic price config |
| **Inventory rules** | Automated inventory management parameters |

---

## Configuration Change Management

### Audit & Logging

All configuration changes are tracked:

| Log Type | What It Records |
|----------|----------------|
| **System logs** | Technical events and errors |
| **Integration logs** | External API call history |
| **Price configuration logs** | All pricing changes with before/after values |
| **Translation manager logs** | All text/translation changes |
| **Activity logs** | Per-car listing change history |

### Log Categories (Dashboard Admins → Logs)

| Log | What It Tracks |
|-----|---------------|
| **Error Logs** | System errors and exceptions |
| **Yasmina Insurance Logs** | Insurance API interactions |
| **Rasan Logs** | SMS gateway activity |
| **Service Logs** | General service call history |
| **Five9/Maqsam Logs** | Call center activity |
| **Nylas Logs** | Email/calendar API calls |
| **Dealer App Login Logs** | Dealer partner access activity |

---

## Technical Integration Pages (Dashboard Admins)

The **Dashboard Admins → Technical Pages** section provides configuration for specific service integrations:

| Page | Service | Purpose |
|------|---------|---------|
| **Five9 Configuration** | Five9 Call Center | Auto-dialer settings, agent management |
| **Maqsam Configuration** | Maqsam Telephony | Call tracking and recording settings |
| **Yasmina Configuration** | Yasmina Insurance | Insurance service settings |
| **Looker Dashboard Configuration** | Looker BI | Which dashboards are visible and to whom |
| **Nylas Configuration** | Nylas Email/Calendar | Email service enable/disable and action settings |
| **PostHog Configuration** | PostHog Analytics | Moaqib platform analytics settings |
| **Notification Configuration** | Push Notifications | FCM notification templates and rules |

# Ta7akum — System Configuration & Integrations

> **Audience**: System Administrators, DevOps, Engineering Leads  
> **Last Verified**: April 2026 (code-verified via CConfigurations settings types, third-party integrations, ERPNext sync)

---

## Overview

Ta7akum's System Configuration section houses all platform-wide settings, third-party integrations, and operational controls that don't fit neatly into a single business domain. This is the "settings backbone" of the platform.

---

## 1. Configuration Architecture

All system settings are stored in the `c_configurations` table using a **key-value JSON** architecture:

| Column | What It Stores |
|--------|---------------|
| `setting_type` | The configuration category (e.g., "price_configurations", "sms_setting"). |
| `setting_data` | A JSON blob containing all settings for that category. |
| `record_create_date` | When the configuration was first created. |
| `record_update_date` | When it was last modified. |
| `record_update_by` | Which admin user made the last change. |

### Active Configuration Categories

The system recognizes the following setting types:

| Setting Type | What It Controls |
|-------------|-----------------|
| `cars_feeding_rules` | Quality criteria for auto-imported dealer inventory. |
| `price_configurations` | Tax rates, registration fees, shipping margins, down payments. |
| `criteria_configuration` | Custom criteria rules for car listings. |
| `rejection_configuration` | Bank-specific rejection reasons and rules. |
| `escalation_setting` | Time-based order escalation rules. |
| `sms_setting` | SMS gateway configurations (Mobily, Unifonic, Nexmo). |
| `saddad_setting` | SADAD/GoPay payment gateway settings. |
| `automated_messaging_control` | WhatsApp/SMS automation toggles per order type. |
| `reward_setting` | Referral reward program parameters. |
| `dealers_packages_sort` | How dealer packages are sorted in listings. |
| `order_team_count` | Cash order team capacity settings. |
| `finance_order_team_count` | Finance order team capacity settings. |
| `tenting_option` | Cities where car tenting service is available. |
| `customer_care_working_hours` | Support team operating hours (weekday + weekend schedules). |
| `meta_data` | SEO meta title and description for key pages. |
| `finance_config` | Finance calculator parameters (installments, rates, payments). |
| `accessories` | Accessories shipping base cost. |
| `image_editor_rules` | Controls for the in-dashboard image editing tools. |
| `period_rejected_post` | How long a rejected listing remains visible to the dealer. |
| `disable_review_logic` | Kill switch for the listing review workflow. |
| `ocr_setting` | Which OCR provider to use for ID card scanning. |
| `sima_auto_cancellation_setting` | Auto-cancellation rules for SIMA finance orders. |
| `personalized_promo_code_settings` | Personalized promo code generation parameters. |
| `moaqib_portal_setting` | Moaqib (field agent) portal visibility conditions. |
| `dhamen_setting` | Dhamen (insurance) integration settings. |
| `arib_config` | Arib payment configuration. |
| `tamara_eligibility` | Tamara BNPL provider settings. |
| `tabby_eligibility` | Tabby BNPL provider settings. |
| `amwal_eligibility` | Amwal BNPL provider settings. |
| `marketing_theme_campaign_labels` | Seasonal marketing campaign label text. |
| `customer_scoring_setting` | Customer scoring algorithm parameters. |
| `tamara_feature_flag` | Tamara feature toggle. |
| `tamara_rule_mode` | Tamara eligibility rule mode. |

---

## 2. SMS Gateway Configuration

The platform supports three SMS providers, each with independent configuration:

### Provider Settings

| Provider | Use Case |
|----------|----------|
| **Mobily** | Primary SMS gateway for Saudi numbers. |
| **Unifonic** | Secondary/backup SMS provider. |
| **Nexmo** | International SMS for non-Saudi numbers. |

Each provider has credentials (API key, sender ID, etc.) stored in the `sms_setting` configuration.

---

## 3. Payment Gateway Settings

### SADAD Configuration

| Setting | What It Controls |
|---------|-----------------|
| **GoPay Status** | Master toggle for the GoPay payment gateway. |
| **SADAD Cash** | Enable/disable SADAD for cash order payments. |
| **SADAD Cash API** | Enable the automated API flow (vs. manual bill generation). |
| **SADAD Finance** | Enable/disable SADAD for finance order application fee payments. |
| **Days Not Work** | Blocked dates (holidays, maintenance windows) when payments are not processed. |

---

## 4. ERPNext Integration

Ta7akum maintains deep integration with ERPNext for financial operations:

### Synced Entities

| Entity | What Syncs |
|--------|-----------|
| **Dealers** | New dealer creation triggers an ERPNext Supplier record. |
| **Orders** | Order financial data syncs to ERPNext Sales Orders. |
| **Warranties** | Active private warranties sync to ERPNext product catalog. |
| **Registration Fees** | Mapped to ERPNext item IDs (`erp_next_registration_id`). |
| **Taqeeb Fees** | Mapped to ERPNext item IDs (`erp_next_taqeeb_id`). |

### Sync Mechanism

- **Dealer sync**: Triggered on `afterSave` when a new dealer is created. Creates a Supplier record in ERPNext.
- **Warranty sync**: Only private warranties for new cars actively sync to ERPNext/Firebase. Changes to status, name, kilometers, or car origin trigger a re-sync.
- **Order sync**: Financial data (invoices, payments) syncs via background jobs.

---

## 5. Third-Party Service Integrations

Ta7akum connects to numerous external services, all monitored through MongoDB logging:

| Service | Purpose |
|---------|---------|
| **Car Cutter** | AI-powered car image background removal and enhancement. |
| **Mojaz** | Vehicle history report provider. |
| **Tamara** | Buy-now-pay-later payment provider. |
| **Tabby** | Alternative BNPL provider. |
| **Amwal** | Installment payment provider. |
| **Edaat** | Payment gateway integration. |
| **Infobip** | Multi-channel messaging (SMS, WhatsApp). |
| **Five9** | **Active** cloud call center for **sales agents**. Powers outbound auto-dialer, call recordings, and CRM sync. See [Order Management — Five9 Auto-Dialer](04-order-management.md). |
| **Ziwo (Jorel widget)** | **Legacy / Disabled**. The Jorel VoIP widget was previously embedded in the Ta7akum dashboard layout for sales agent calls. It is now **fully commented out** in the code. Not to be confused with the Call Forwarding Service below. |
| **Call Forwarding Service** | **Active** microservice that routes **inspector-to-customer calls** through Ziwo VoIP for number masking. Inspectors call customers about inspection appointments; the customer sees a Syarah DID number, never the inspector's personal number. Currently UAE market only. See [Call Forwarding Service](../Microservices/09-call-forwarding-service.md). |
| **Google AI** | ID card OCR and data extraction. |
| **Notification Service** | Internal microservice for push notifications. |

### Third-Party Log Monitoring

All external API interactions are logged in MongoDB:
- **Request logs**: What data was sent to the service.
- **Response logs**: What data came back.
- **Webhook logs**: Incoming callbacks from external services.
- **Error tracking**: Failed requests with response codes and error messages.

These logs can be queried by service name, type (request/response/webhook), and date range.

---

## 6. OCR Configuration

| Setting | What It Controls |
|---------|-----------------|
| **Provider** | Selects which OCR provider processes customer ID cards (Google AI or other). |

The OCR system extracts customer information from uploaded National ID or Iqama images, auto-populating order forms.

---

## 7. Escalation & SLA Configuration

### Escalation Rules

Escalation settings define maximum time limits for each order stage:

- **Per status**: Each order status has a configurable maximum hours before escalation.
- **Escalation action**: When time exceeds the threshold, the order is flagged for team lead review and potentially reassigned.
- **Config structure**: `max_hour` defines per-status limits; `escalation_time` defines the escalation schedule.

### Customer Care Hours

Two schedule slots are supported (e.g., weekday and weekend hours):
- Each slot defines start and end times per day.
- The system uses these hours to determine when automated messages can be sent and when to show "offline" status.

---

## 8. Cache Management

Every configuration change triggers automatic cache invalidation via `CustomFunc::clearSiteDataCacheKeys()`. This ensures:

- Configuration changes are **instantly visible** across all application servers.
- No manual cache clearing is needed.
- All dependent calculations (pricing, eligibility, etc.) use the latest values.

---

## 9. Review Logic Configuration

| Setting | What It Does |
|---------|-------------|
| **Disable Review Feature** | Kill switch that bypasses the entire car listing review workflow. When enabled, listings go directly from "New" to "Active" without human review. |
| **Rejected Post Period** | How many days a rejected listing remains visible to the dealer before being cleaned up. |

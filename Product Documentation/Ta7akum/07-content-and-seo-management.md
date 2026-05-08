# Ta7akum — Content & SEO Management

> **Audience**: Content Team, SEO Specialists, Digital Marketing  
> **Last Verified**: April 2026 (code-verified via CConfigurations meta_data, DealSearchListing SEO, HeroAreaV2 search filter integration)

---

## Overview

Ta7akum provides centralized tools for managing the content layer of Syarah.com — including SEO metadata, bilingual translations, image editing rules, and content-level configurations that impact how cars and pages appear to customers and search engines.

---

## 1. SEO Meta Data Configuration

The platform-wide SEO settings are managed through the **Configurations → Meta Data** section.

### Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Meta Title (AR)** | Text | ✅ Yes | The Arabic `<title>` tag for the Syarah.com homepage. Must be 10–300 characters. |
| **Meta Title (EN)** | Text | No | English override for the homepage title tag. |
| **Meta Description (AR)** | Text | ✅ Yes | The Arabic `<meta description>` for the homepage. Must be 30–360 characters. |
| **Meta Description (EN)** | Text | No | English override for the homepage description. |
| **Meta Title Search (AR)** | Text | ✅ Yes | The `<title>` tag for car search results pages in Arabic. |
| **Meta Title Search (EN)** | Text | No | English override for search results title. |
| **Meta Description Search (AR)** | Text | ✅ Yes | The `<meta description>` for search results pages in Arabic. |
| **Meta Description Search (EN)** | Text | No | English override for search results description. |

### Character Limits

| Field Type | Minimum | Maximum |
|-----------|---------|---------|
| Title fields | 10 characters | 300 characters |
| Description fields | 30 characters | 360 characters |

### How Language Switching Works

The system serves Arabic content by default. When the user's language is English (`en-US`), the system checks for English versions of each field. If the English version exists, it's used; otherwise, the Arabic version is displayed. This means **Arabic content is always required** and English content is optional but recommended.

---

## 2. Deal Search SEO

Each Deal Search Listing (managed in Marketing) generates SEO-friendly URLs automatically. The system builds structured URLs from the deal's filter criteria:

| Filter | SEO URL Component |
|--------|------------------|
| **Car Condition** | "جديدة" (new) or "مستعملة" (used) |
| **Online Status** | "سيارات-اونلاين" (online cars) or "حراج-سيارات" (classified) |
| **Make** | Car make name (e.g., "toyota") |
| **Model** | Car model name (e.g., "camry") |
| **Extension** | Trim/extension name |
| **Year** | Year value |
| **City** | City name |

These components are hyphenated together to create a human-readable, search-engine-optimized URL. Additional filter parameters that don't have SEO mappings (like price range or mileage) are appended as query string parameters.

### Alt Text Management

Each deal requires **Image Alt Text** (Arabic and English) for accessibility and SEO. For Syarah-owned inventory deals, the Arabic alt text is mandatory.

---

## 3. Translation Management

The platform supports bilingual content (Arabic and English). Every customer-facing element has independent AR/EN fields:

### Content Elements with Translations

| Feature | Arabic Fields | English Fields |
|---------|--------------|----------------|
| **Hero Banners** | CTA Text AR | CTA Text EN |
| **Deal Cards** | Deal Box Title AR | Deal Box Title EN |
| **Deal Page Titles** | Title AR, Section Title AR | Title EN, Section Title EN |
| **USP Sliders** | Text AR | Text EN |
| **Popup Campaigns** | Title, Description (per language) | Separate language-specific popups |
| **WhatsApp Offers** | Title AR, Description AR, URL AR | Title EN, Description EN, URL EN |
| **Referral Codes** | Description Line AR, Popup AR | Description Line EN, Popup EN |
| **Warranty Packages** | Name AR, Terms AR | Name EN, Terms EN |

### Translation Permission

The `Insert New Translation` permission controls who can add new translation entries. This prevents unauthorized users from modifying customer-facing text.

---

## 4. Image Editor Rules

The image editor used by the photography and content teams has configurable rules managed in Configurations.

### Settings

| Setting | What It Controls |
|---------|-----------------|
| **Gallery Tab** | Enables/disables the gallery editing tools. |
| **Feature Tab** | Enables/disables the feature image tools. |
| **Adjust Tab** | Controls brightness, contrast, saturation adjustments. |
| **Filters Tab** | Enables/disables preset image filters. |
| **Watermark Tab** | Controls watermark overlay options. |
| **Annotate Tab** | Enables/disables annotation tools (arrows, text, shapes). |
| **Resize Tab** | Controls image resize options. |
| **Finetune Tab** | Enables/disables fine-tuning controls. |

These settings allow the operations team to restrict which editing tools are available to photographers, ensuring brand consistency.

---

## 5. Marketing Theme Campaign Labels

Configurable banner labels that appear during themed marketing campaigns (e.g., Ramadan, National Day, White Friday):

| Field | What It Controls |
|-------|-----------------|
| **Campaign Labels (AR)** | Arabic text for the general campaign label. |
| **Campaign Labels (EN)** | English text. |
| **New Car Labels (AR/EN)** | Labels shown specifically on new car listings during campaigns. |
| **Used Car Labels (AR/EN)** | Labels shown specifically on used car listings during campaigns. |
| **Campaign Duration (ms)** | How long the campaign label animation cycles (default: 8000ms = 8 seconds). |

---

## 6. Notification Templates

Content for push notifications sent to field teams (photographers and inspectors) is managed through configurable templates.

### Template Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Name** | Text | ✅ Yes | Unique name identifier. English characters only, must be unique across all templates. |
| **Slug** | Auto | No | Auto-generated from the name. |
| **Title** | Text | ✅ Yes | The notification title shown to the recipient (max 255 chars). |
| **Body** | Rich Text | ✅ Yes | The notification message body. Supports dynamic placeholders. |
| **App** | Dropdown | ✅ Yes | Inspection App or Photographer App. |
| **Per** | Dropdown | ✅ Yes | Trigger context: Post, Inspection, Appointment, Photography Task, Inspection Task, or Push. |
| **Active** | Toggle | ✅ Yes | Whether the template is currently being used. |
| **Reminder** | Toggle | No | Whether this notification repeats as a reminder. |
| **Deep Link** | URL | No | Android deep link that opens a specific screen when the notification is tapped. |
| **Image** | File | No | Optional notification image, uploaded to S3. |

### Dynamic Placeholders

Templates support placeholders that are replaced with real data at send time:

**For Post notifications**: `%post_id%`, `%car_title%`, `%post_creator%`, `%post_rejector%`, `%rejection_date%`, `%reject_reason%`, `%delete_reason%`

**For Appointment notifications**: `%appointment_id%`, `%source%`, `%inspector_name%`, `%car_title%`, `%appointment_date%`, `%location%`, `%branchName%`, `%seller_name%`

**For Photography Task notifications**: `%taskId%`, `%taskName%`, `%dealerName%`, `%cityName%`, `%areaName%`, `%exteriorColorName%`, `%priorityName%`

**For Inspection Task notifications**: `%taskId%`, `%inspectionType%`, `%carName%`, `%inspectionCreatedBy%`

### Deep Links by Context

| Context | Example Deep Link |
|---------|------------------|
| Post Rejection | `android://photographher.app/post/reject/%post_id%` |
| Post Draft | `android://photographher.app/post/draft/%post_id%` |
| Appointment Review | `android://inspection.app/appointment/report/review/%appointment_id%` |
| Photography Task | `android://photographher.app/photography-task/%taskId%` |
| Inspection Task | `android://inspection.app/task/%taskId%` |

---

## 7. Content Audit & Governance

All content changes maintain audit trails:
- **Who** created/edited the content (linked to Admin user).
- **When** the change was made (timestamps).
- **What** changed (for warranty configurations, dedicated `CarWarrantyLog` entries are created with before/after values).
- **Cache impact** — All content changes trigger cache invalidation to ensure immediate visibility.

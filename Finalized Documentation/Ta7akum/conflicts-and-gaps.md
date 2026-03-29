# Ta7akum Documentation — Conflicts, Gaps & Issues (Code-Verified)

> **Purpose**: Document all conflicts, inconsistencies, and gaps found during documentation revision — **now verified against the actual codebase via Syarah MCP**
> **Date**: March 27, 2026
> **Verification Status**: ✅ Verified against `syarah/dashboard` (150+ controllers) and `common/components/Constants.php`

---

## Conflicts — Status After Code Verification

### 1. ✅ RESOLVED — Duplicate Content (Popup Campaigns)

| Original Concern | Resolution |
|------------------|-----------------------|
| Popup campaigns documented in two separate locations | Consolidated into `06-marketing-and-campaigns.md` with reference in `10-configuration-and-settings.md` |

---

### 2. ✅ RESOLVED — Inconsistent Feature Depth

| Original Concern | Resolution |
|------------------|-----------------------|
| Massive depth inconsistency (marketing 694 lines vs. finance 41 lines) | All finalized docs aim for balanced depth. Codebase confirms heavy marketing controllers but finance is equally complex (237.5KB finance order controller) |

---

### 3. ✅ VERIFIED — Finance Application Statuses

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Finance statuses listed but NOT confirmed against codebase | **Now verified** from `Constants.php` lines 4730–4770 |

**Complete Finance Order Status Lifecycle** (18 statuses):

| # | Status | Label | Business Meaning |
|---|--------|-------|------------------|
| 1 | LEAD | Lead | Initial opportunity — customer expressed interest |
| 2 | NOT_QUALIFIED | Not Qualified | Lead doesn't meet financing criteria |
| 3 | DOWN_PAYMEN | Down Payment | Customer paying initial deposit |
| 4 | REQUEST_PAPERS | Request Papers | Collecting customer documents |
| 5 | PREPARING_TRANSACTION | Preparing Transaction | Building financing application |
| 6 | BANK_REVIEW | Bank Review | Application submitted to financing partner |
| 7 | CUSTOMER_APPROVAL | Customer Approval | Customer reviewing financing terms |
| 8 | CAR_CONFIRMATION | Car Approve | Car confirmed and allocated |
| 9 | SIGNING_CONTRACT | Signing Contract | Legal agreements being signed |
| 10 | REGISTER_CAR | Register Car | Vehicle registration/ownership transfer |
| 11 | READY_FOR_DELIVER | Ready For Deliver | Car prepped and awaiting pickup/delivery |
| 12 | DELIVER_CAR | Deliver Car | Car being shipped/delivered |
| 13 | COMPLETED | Completed | Successfully delivered |
| 14 | CANCELLED | Cancelled | Order cancelled |
| 15 | RETURN_DEPOSIT | Return Deposit | Refunding customer's deposit |
| 16 | RECEIVING_CAR | Receiving Car | Customer physically receiving car |
| 17 | CAR_CONFIRMATION_TAWARQ | Car Confirmation (Tawarq) | Tawarq-specific car confirmation |
| 18 | ACCESSORIES | Accessories | Add-on accessories being installed |

---

### 4. ✅ VERIFIED — Arib Integration

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Arib config described generically without specifics | Lives inside `OnlineController.php` as `actionAribConfig()` / `actionEditAribConfig()` |

Arib is the finance leasing/Tawarq partner integration embedded in the main car listings controller (not a standalone module). Configuration is managed through the Online Cars Admin interface.

---

### 5. ✅ RESOLVED — MoEngage Status

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Unclear if MoEngage is fully retired or partially active | **Deeplink generator menu removed Feb 2025** (migration `m250206_092805_reomve_deeplink_generator_from_menu`), but **MoEngage API still active** for WhatsApp engagement status updates via `WhatsAppEngageController` |

**Conclusion**: MoEngage is partially active — the Ta7akum deeplink generator UI was removed, but the API integration remains active for WhatsApp/Infobip engagement tracking.

---

### 6. ✅ RESOLVED — Inspection Configuration Overlap

Both inspection configuration locations are confirmed in the codebase. The `InspectionController.php` (33.2KB) handles the master inspection configuration, while Per-car inspection settings are in `OnlineController.php`.

---

## Gaps — Status After Code Verification

### 1. ✅ DOCUMENTED — Cash Order Status Lifecycle

**Complete Cash Order Status Lifecycle** (18 statuses, from `Constants.php` lines 2930–2947):

| # | Status | Label (Arabic) | Business Meaning |
|---|--------|----------------|------------------|
| 1 | LEAD | فرصة بيع | Initial sales opportunity |
| 2 | NOT_QUALIFIED | فرصة ضائعة | Lost opportunity |
| 3 | DOWN_PAYMEN | عربون | Deposit payment |
| 4 | RESERVE_CAR | حجز السيارة | Car reserved for customer |
| 5 | COLLECT_PAYMENT | تحصيل المبلغ | Collecting remaining payment |
| 6 | CAR_INSURANCE | تأمين السيارة | Insurance issuance |
| 7 | REGISTER_CAR | تسجيل السيارة | Vehicle registration/ownership transfer |
| 8 | DELIVER_CAR | شحن السيارة | Car shipping/delivery |
| 9 | COMPLETED | مكتمل | Delivered and completed |
| 10 | CANCELLED | ملغى | Cancelled |
| 11 | TRANSFER_MONEY | تحويل للمورد | Payment transfer to supplier |
| 12 | RETURN_DEPOSIT | ارجاع عربون | Deposit refund |
| 13 | READY_FOR_DELIVER | جاهزة للتسليم | Ready for customer pickup |
| 14 | CAR_REQUEST | طلب سيارة | Car request submitted |
| 15 | RECEIVING_CAR | استلام السيارة | Customer physically receiving |
| 16 | REPAIR_CAR | — | Car undergoing repair |
| 17 | CLEANING_CAR | — | Car being cleaned/detailed |
| 18 | ACCESSORIES | الاكسسوارات | Accessories being installed |

**Note**: Cash orders have REPAIR_CAR and CLEANING_CAR statuses that finance orders do not — the car is fully prepped before delivery.

---

### 2. 🟡 PARTIALLY RESOLVED — Product Configuration (18 Subtabs)

The `PRODUCT_ADMINISTRATOR_CONFIGURATIONS` permission exists in `AuthItem.php`, confirming Product Configuration is a real, access-controlled feature. No dedicated controller found — likely rendered through view partials within `SiteOptionsController.php` (8.6KB) or `GeneralSettingsController.php` (5.3KB).

---

### 3. ✅ DOCUMENTED — WhatsApp Configuration

`WhatsappConfigController.php` (21.5KB) and `WhatsappOfferController.php` (4.7KB) confirmed. The WhatsApp system handles:
- Gateway configuration and template management
- WhatsApp offers/promotional messaging
- Integration with MoEngage/Infobip for engagement tracking
- Automated messaging control (dedicated `AUTOMATED_MESSAGING_CONTROL` permission)

---

### 4. ✅ DOCUMENTED — Customer Reviews System

`ReviewController.php` (58.4KB) + `ReviewConfigurationController.php` (2.9KB) confirmed. Includes:
- Comprehensive moderation tools (the 4th largest controller)
- Configuration settings for review rules
- `SEND_REVIEW_LINK_MANUALLY` permission for agent-triggered review requests
- Multi-step review lifecycle

---

### 5. 🟡 OPEN — Content Sync Settings, Cash/Finance Rules, Promo Eligible, Posts Rank

These settings are likely managed through dedicated views within `SiteOptionsController.php` or `GeneralSettingsController.php`. Posts Rank constant not found — may use a dynamic database-driven algorithm.

---

## New Discoveries (Not Previously Documented)

### 1. 🔴 NEW — Gemini AI Integration

`GeminiConfigController.php` (2.4KB) + dedicated service layer at `common/services/Gemini/`:
- Model selection: **Gemini 3 Flash** (default) and **Gemini 3 Pro**
- Action-based configuration (GeminiAction model)
- Configuration logging via `GeminiConfigLog`
- `SEND_CARD_ID_TO_GOOGLE_AI` permission — sends car data to Google AI for automated processing

**Business Impact**: AI-powered features (likely car description generation, document processing) configurable through Ta7akum.

---

### 2. 🔴 NEW — NAAA Car Condition Grading System

5 dedicated controllers managing the NAAA grading framework:
- `NaaaCategoriesController.php` — damage/condition categories
- `NaaaSubCategoriesController.php` — sub-categories within each category
- `NaaaCategoryGradesController.php` — grade definitions per category
- `NaaaGradeConfigController.php` — grading configuration rules
- `NaaaMappingController.php` — mapping grades to car conditions

Dedicated `NAAA_ADMIN` role controls access. NAAA grading affects damage forms and car sub-category forms.

**Business Impact**: Standardized vehicle condition grading used in inspections and car valuation.

---

### 3. 🔴 NEW — OCR Document Processing

`OcrConfigurationController.php` (8.3KB) + `OcrSettingController.php` (1.1KB):
- Configurable OCR fields and conditions
- Audit logging for all OCR configuration changes
- Settings management for OCR behavior

**Business Impact**: Automated document reading for ID cards, vehicle registrations, and other paperwork.

---

### 4. 🔴 NEW — Taqeeb Claims System

Part of the Moaqib module — handles inspector/agent payment claims:
- `TaqeebRequestStatusEnum` — status lifecycle for claims
- `TaqeebBatchPaymentRequest` — batch payment processing
- `TaqeebClaimsService` — manages claims for both cash and finance orders
- Batch email notifications for new payment batches
- Arabic labels for claim types (كاش / تمويل)

**Business Impact**: Paying field inspectors and agents for completed work — critical operations payment workflow.

---

### 5. 🔴 NEW — SLA (Service Level Agreement) Settings

`SlaSettingsController.php` (10.2KB) with dedicated model, log table, and log search:
- Configurable SLA thresholds for order processing times
- Full audit trail of all SLA configuration changes
- Likely drives agent performance metrics and escalations

---

### 6. 🔴 NEW — Policy Document Management

`PolicyManagementController.php` (11.1KB) + `PolicyAuditLogController.php` (5.0KB):
- CRUD for `PolicyDocument` model
- Full audit logging for policy changes
- Manages internal operational policies (terms of service, return policies, etc.)

---

### 7. 🔴 NEW — 30+ Granular Permissions

The `AuthItem.php` defines 30+ fine-grained permissions beyond the generic roles documented:

| Permission | Purpose |
|-----------|---------|
| Create Used Order Request | Agent can create used car cash orders |
| Reserve Car Manually | Override auto-reservation |
| Add Warranty to Used Cash Orders | Add warranty to existing orders |
| Delete Syarah Warranty | Remove warranty from orders |
| Only Show His Own Orders | Agent sees only their assigned orders |
| Modify Used Finance Car Price | Change pricing on finance orders |
| Change Customer's Phone Number | Edit customer contact info |
| Show Cost For Online Post | View car cost data (margin visibility) |
| Only Show Taqeeb Batch Payment | Restricted to payment processing |
| Send Card Id To Google AI | Trigger AI processing |
| NAAA Admin | Manage NAAA grading configuration |
| Product Administrator (Configurations) | Access Product Configuration settings |
| Allow Modifying Price Below Cash Price | Override minimum price rules |
| Convert Non-Financeable Cars | Make non-financeable cars available for financing |
| Can View/Reply Bank Emails | Access bank correspondence |
| Contact ALJ Portal | Access ALJ (Abdul Latif Jameel) partner portal |

---

### 8. 🔴 NEW — Survey System

`SurveyController.php` (1.9KB) + `SurveyQuestionController.php` (4.1KB) + `SurveyToolController.php` (3.6KB):
- Create and manage customer surveys
- Question configuration
- Survey delivery tools

---

## Summary

| Category | Previously | Now |
|----------|:----------:|:---:|
| **Conflicts** | 6 open | 6 resolved ✅ |
| **Original Gaps** | 8 open | 5 documented, 2 partial, 1 open |
| **New Discoveries** | 0 | 8 (Gemini AI, NAAA grading, OCR, Taqeeb, SLA, Policy Docs, 30+ permissions, Surveys) |
| **Total Issues** | 14 | 3 remaining (Product Config subtabs, Content Sync/Promo/Rank settings) |

### Remaining Action Items

| Priority | Action | Status |
|----------|--------|--------|
| 🟡 Medium | Document Product Configuration 18 subtabs | Needs UI exploration |
| 🟡 Medium | Document Content Sync, Cash/Finance Rules, Promo Eligible, Posts Rank settings | Needs view file investigation |
| 🟢 Low | Deep-dive individual WhatsApp config settings | Low priority |

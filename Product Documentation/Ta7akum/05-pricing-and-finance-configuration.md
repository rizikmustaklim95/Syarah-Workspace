# Ta7akum — Pricing & Finance Configuration

> **Audience**: Finance Teams, Pricing Analysts, Operations Managers  
> **Last Verified**: April 2026 (code-verified via CConfigurations, OnlineWarrantiesConfiguration models)

---

## Overview

Ta7akum centralizes all pricing logic, finance calculator parameters, registration fees, warranty packages, and Buy-Now-Pay-Later (BNPL) provider configurations in the **Configurations** section. These settings drive real-time pricing calculations across the entire Syarah platform — from the price displayed on a car listing to the finance calculator shown at checkout.

All configuration settings are stored as JSON in the `c_configurations` table, with each setting type representing a distinct pricing domain. Every change is audited with the user ID and timestamp.

---

## 1. Price Configurations

The core pricing parameters that affect every car listing.

### Key Settings

| Setting | Type | What It Controls |
|---------|------|-----------------|
| **Car Tax** | Decimal | The VAT percentage applied to car prices. Used in all price display calculations. |
| **Shipping Margin** | Integer | The profit margin added to base shipping costs. |
| **Price Discount** | Integer | Global discount rate applied to eligible listings. |
| **Autofeed Profit Rate** | Decimal | Profit margin automatically applied when dealer inventory is imported (autofeeding). |
| **New Down Payment (SAR)** | Number | Down payment amount for new cars in Saudi Riyals. |
| **New Down Payment (USD)** | Number | Down payment amount for new cars in US Dollars (for imported vehicles). |
| **Used Down Payment (SAR)** | Number | Down payment amount for used cars in Saudi Riyals. |
| **Used Down Payment (USD)** | Number | Down payment amount for used cars in US Dollars. |

### Registration Fee Configuration

Registration fees — the government fees charged when transferring car ownership — are configured **per plate shape** (Private, Taxi, Transport, Diplomatic, etc.). Each shape has:

- **Gov Price** — The base government fee. Must be a positive number.
- **Taqeeb Price** — The fee charged by Taqeeb (the field agent service that handles registration).

Separate tables exist for **New Cars** and **Used Cars**, since registration processes and costs differ by condition.

### Warranty Visibility

| Setting | What It Does |
|---------|-------------|
| **Hide 10-Day Warranty Status** | Enables or disables the system-wide toggle for hiding the 10-day warranty option from customers. |
| **Hide 10-Day Warranty** | When status is enabled, this value specifies the number of days to hide. |
| **Refund Expire Days** | The number of days after which a refund request expires. |

### ERPNext Integration IDs

| Setting | What It Does |
|---------|-------------|
| **ERPNext Registration ID** | The item ID in ERPNext for the registration fee line item. Used to automatically sync invoices. |
| **ERPNext Taqeeb ID** | The item ID in ERPNext for the Taqeeb service fee line item. |

---

## 2. Finance Calculator Configuration

These settings control the installment calculator shown on every car listing page. Customers use this calculator to estimate their monthly payments before applying for financing.

### New Car Finance Parameters

| Setting | What It Does |
|---------|-------------|
| **Installment Period** | Maximum number of monthly installments (1–60 months). |
| **First Payment** | Down payment percentage required upfront. |
| **Last Payment** | Final balloon payment percentage. |
| **Minimum Monthly Deduction** | The minimum monthly salary deduction required from the customer. |
| **Profit Rate (New)** | The annual profit rate (APR equivalent) used in installment calculations. |
| **Insurance (New)** | Insurance rate applied to new car financing. |
| **Our Profit Rate (New)** | Syarah's internal profit margin on new car finance deals. |

### Used Car Finance Parameters

The same structure applies to used cars but with separate values:
- Installment period, first/last payments, minimum deduction
- **Profit Rate (Used)** — Typically higher than new car rates
- **Insurance (Used)** — Insurance rate for used vehicles
- **Registration Fees (Used)** — Additional registration costs for used car transfers
- **Profit Margin (Used)** — Syarah's margin on used car finance deals
- **Price Type (Used)** — Whether to base calculations on the `base_price` or `drop_price` of the vehicle

### Used Car Price Adjustment

| Setting | What It Does |
|---------|-------------|
| **Increase Rate (Used)** | Percentage by which the used car price can be increased from the base price. |
| **Decrease Rate (Used)** | Percentage by which the used car price can be decreased from the base price. |

### Chinese Brand Special Parameters

Some Chinese car brands have different financing terms. Separate settings exist for:
- Chinese installment period
- Chinese first/last payment
- Chinese minimum monthly deduction
- Chinese profit rate, insurance, and Syarah profit rate

---

## 3. Warranty Packages

Warranty packages are a revenue driver and customer trust builder. Each warranty is configured independently and eligibility is determined by car condition, origin, and price range.

### Warranty Form Fields

| Field | Type | Required? | What It Does |
|-------|------|-----------|-------------|
| **Name (AR)** | Text | ✅ Yes | Arabic name displayed to customers. |
| **Name (EN)** | Text | No | English name. Falls back to Arabic if empty. |
| **Warranty Type** | Dropdown | ✅ Yes | Links to a Warranty Type category (used for city-level eligibility). |
| **Years** | Integer | ✅ Yes | Duration of warranty coverage. |
| **Years in Months** | Integer | No | More granular duration (e.g., 18 months = 1.5 years). |
| **Kilometers** | Integer | ✅ Yes | Maximum mileage covered. If 0, mileage is unlimited. |
| **Coverage** | Integer | ✅ Yes | Coverage amount in SAR. |
| **Cost** | Integer | ✅ Yes | Syarah's internal cost for providing this warranty. |
| **Price** | Integer | ✅ Yes | The price displayed and charged to the customer. |
| **Finance Price** | Integer | No | Special price when the warranty is bundled with a finance order. |
| **Car Condition** | Dropdown | ✅ Yes | New (1) or Used (2). |
| **Car Origin** | Dropdown | ✅ Yes | Saudi (1), Gulf/GCC (2), or Other/International (3). |
| **Status** | Dropdown | ✅ Yes | Active (1) or Inactive (2). Setting to Inactive automatically removes all attached warranty assignments. |
| **Default** | Toggle | No | Whether this is the default warranty offered for its category. |
| **Free Offer** | Toggle | ✅ Yes | Whether this warranty is given free of charge. When free, the displayed price is 0 but the original price shows as crossed-out. |
| **Free Offer on Finance Orders** | Toggle | No | Specifically makes the warranty free for finance orders only. |
| **Private Package** | Toggle | No | Makes the warranty available only for specific listings (via Private Package Rules). Also displays as free to the customer. |
| **Terms (AR/EN)** | Rich Text | No | Terms and conditions text, bilingual. If empty or only whitespace, stored as null. |

### Price Thresholds

| Field | What It Does |
|-------|-------------|
| **Order Amount Threshold Status** | Enables the threshold pricing feature. |
| **Order Amount Threshold** | When the total order amount exceeds this value, a different warranty price kicks in. |
| **Threshold Price** | The alternative warranty price for orders above the threshold. |
| **Min Price Included** | Minimum car sale price for this warranty to be eligible. |
| **Max Price Included** | Maximum car sale price for this warranty to be eligible. |

### Warranty Deactivation Side-Effect

When a warranty package's status is changed to Inactive (2), the system automatically:
1. Finds all `OnlineWarranties` records linked to this warranty.
2. **Deletes** them — meaning any car listing that was previously assigned this warranty loses it immediately.

This is a **critical and irreversible** side-effect. Always confirm with the team before deactivating a warranty package.

### Warranty Eligibility Logic

For a warranty to be offered on a specific car listing, all of the following must match:
- **Car Condition** matches (New vs. Used)
- **Car Origin** matches (Saudi, GCC, Other) or the warranty's origin is set to "Other" (catch-all)
- **Car Price** falls within the min/max price range (if configured)
- **City** is supported by the warranty type (for used cars only)
- **Status** is Active

---

## 4. Buy-Now-Pay-Later (BNPL) Provider Configurations

Ta7akum manages three BNPL providers: **Tamara**, **Tabby**, and **Amwal**. Each has its own configuration section with identical parameter structures.

### Common BNPL Settings (per provider)

| Setting | What It Does |
|---------|-------------|
| **Enabled** | Master kill-switch for the provider. |
| **Feature Flag** | Additional feature flag control (0 = off, 1 = on). |
| **Rule Mode** | Filter mode for eligible cars: "all" or specific rules. |
| **Min Price** | Minimum car price for BNPL eligibility. |
| **Max Price** | Maximum car price for BNPL eligibility. Max must be ≥ Min. |
| **Min Gross Margin** | Minimum gross margin percentage required (default: 14.5%). |
| **Car Condition** | Which condition qualifies: New, Used, or All. |
| **Ownership Status** | Which ownership types qualify (Syarah-owned, dealer, all). |
| **Hold Enabled** | Whether the car is temporarily reserved when BNPL is initiated. |
| **Hold Duration (Minutes)** | How long the car is held (5–60 minutes). Required when hold is enabled. |
| **Variable Fee (%)** | Percentage-based service fee (0–100%). |
| **Fixed Fee (SAR)** | Fixed fee charged per transaction. |
| **Variable Refundable (%)** | Percentage of the variable fee that is refundable on cancellation (0–100%). |
| **Display Order** | The rank in which this provider is shown in the checkout UI. |
| **ERP Cost Center** | ERPNext cost center for financial reporting. |
| **Supplier ERP ID** | ERPNext supplier reference. |
| **Customer ERP ID** | ERPNext customer reference. |
| **Picked Posts** | Specific car listing IDs eligible for this provider (empty = all eligible). |

### Amwal-Specific Settings

Amwal has additional tiered variable fee rates based on installment plan:
- **3-month fee** / **6-month fee** / **12-month fee** / **24-month fee**
- **Session Expiry Time** — How long a customer's Amwal session remains valid.

---

## 5. Additional Configuration Modules

### Customer Scoring Configuration

Defines the parameters for the internal customer scoring system used during finance order evaluation.

### Automated Messaging Control

Controls the automated WhatsApp/SMS messaging triggers per order type:
- **New Cash** — Enable/disable automated messages for new car cash orders.
- **Used Cash** — Enable/disable for used car cash orders.
- **New Finance** — Enable/disable for new car finance orders.
- **Used Finance** — Enable/disable for used car finance orders.

### SADAD Payment Settings

| Setting | What It Does |
|---------|-------------|
| **GoPay Status** | Enables/disables the GoPay payment gateway. |
| **SADAD Cash** | Enables SADAD payment for cash orders. |
| **SADAD Cash API** | Enables the API-based SADAD flow (vs. manual). |
| **SADAD Finance** | Enables SADAD payment for finance order application fees. |
| **Days Not Work** | Specific dates when SADAD payments are blocked (holidays, maintenance). |

### Escalation Settings

Configures time-based escalation rules. When an order stays in a particular status beyond the configured hours, it is automatically escalated to team leads.

### Customer Care Working Hours

Defines operating hours for the customer support team. Used by the system to determine when automated messages should be sent and when live support is available.

### Cars Feeding Rules

Controls the quality criteria for auto-fed dealer inventory:

| Setting | What It Does |
|---------|-------------|
| **Model** | Minimum model year for imported listings. |
| **Price** | Minimum price threshold. |
| **Status/Car Condition** | Which conditions to accept (New, Used, Both). |
| **Dealers Location** | Which dealer locations are accepted. |
| **Min Description Characters** | Minimum number of characters required for auto-approved listings. |
| **Min Active Images** | Minimum number of images required. |
| **Sync Images** | Whether images should sync with the specifications template. |

### SEO Meta Data

Bilingual (AR/EN) meta data for the platform's key pages:
- **Meta Title** — Homepage meta title (10–300 characters).
- **Meta Description** — Homepage meta description (30–360 characters).
- **Meta Title (Search)** — Search results page meta title.
- **Meta Description (Search)** — Search results page meta description.

---

## 6. Configuration Change Management

Every configuration change triggers:

1. **Cache Invalidation** — All site data caches are immediately cleared (`clearSiteDataCacheKeys`), ensuring the new values take effect across all servers within seconds.
2. **Audit Logging** — Finance installment and BNPL changes are specifically logged via dedicated behaviors (`FinanceInstallmentConfigLogBehavior`, `BNPLConfigLogBehavior`).
3. **Timestamp + User Tracking** — `record_update_date` and `record_update_by` are automatically set.

This ensures that pricing and finance changes are immediately effective and fully traceable.

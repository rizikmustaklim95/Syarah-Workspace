# Ta7akum — Pricing & Finance Configuration

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Ta7akum is the single source of truth for all pricing rules, fees, and finance calculator settings that customers see on Syarah.com. Changes made here immediately affect the customer experience — from displayed prices to estimated monthly payments.

---

## Pricing Rules & Fees

### Down Payment Configuration

Default down payment amounts are set separately by car condition and currency:

| Car Condition | Currency | Purpose |
|--------------|----------|---------|
| New Cars | SAR (Saudi Riyals) | Default deposit for new car purchases |
| New Cars | USD (US Dollars) | Deposit for imported new cars |
| Used Cars | SAR (Saudi Riyals) | Default deposit for used car purchases |
| Used Cars | USD (US Dollars) | Deposit for imported used cars |

### Car Registration & Processing Fees

Saudi license plates come in different number-letter configurations (shapes). Each shape has different government fees:

| Fee Type | What It Covers |
|----------|---------------|
| **Government Fee** | Official registration fee mandated by the government — varies by plate shape |
| **Taqeeb Fee** | Syarah's processing/service fee for handling the registration — varies by plate shape |

These fees are configured separately for **new cars** and **used cars**, giving the business flexibility to set different service charges based on car condition.

### Warranty Display Settings

| Setting | What It Controls |
|---------|-----------------|
| **Hide 10-Day Warranty Card** | Option to hide the warranty card for cars above a certain price threshold |
| **Refund Expiry Period** | Number of days after which a refund request automatically expires |

### Price Change Audit Trail

Every pricing configuration change is logged with:
- Who made the change
- What was changed (before and after values)
- When the change was made

This enables tracing pricing policy changes over time and ensuring accountability.

---

## Finance Calculator

### What Customers See

When a customer views a car on Syarah.com, the finance tab shows an **estimated monthly payment**. This estimate is calculated based on parameters configured in Ta7akum.

### Three Calculator Configurations

The finance calculator maintains separate settings for three car categories, reflecting the different financing terms available in the Saudi market:

| Category | Why Separate |
|----------|-------------|
| **New Cars (Non-Chinese Brands)** | Standard financing terms from Saudi banks |
| **New Cars (Chinese Brands)** | Different financing terms may apply to Chinese brand vehicles |
| **Used Cars** | Different risk profile leads to different rates and terms |

### Parameters for Each Category

| Parameter | What It Controls | Business Impact |
|-----------|-----------------|-----------------|
| **Installment Period** | Duration of financing (e.g., 60 months) | Longer periods = lower monthly payments |
| **First Payment %** | Required down payment as percentage | Higher % = more upfront, lower risk |
| **Last Payment** | Final balloon payment amount | Reduces monthly payment burden |
| **Minimum Monthly Deduction** | Minimum salary deduction threshold | Ensures customer can afford payments |
| **Profit Rate** | Bank/financier profit rate | Affects total cost of financing |
| **Insurance Rate** | Insurance cost as percentage | Added to monthly cost |
| **Syarah's Profit Rate** | Syarah's margin on financing | Revenue for Syarah |

### Additional Used Car Settings

Used cars have extra parameters because their pricing can be adjusted:

| Parameter | What It Does |
|-----------|-------------|
| **Price Type** | Whether to calculate based on "current price" (base) or "original price" (drop) |
| **Increase Rate** | Price markup percentage (0–100%) |
| **Decrease Rate** | Price markdown percentage (0–100%) |

---

## Payment Gateway: Saddad

**Saddad** is Saudi Arabia's national electronic bill payment system. Ta7akum configures how Syarah integrates with Saddad for:

| Configuration | What It Controls |
|--------------|-----------------|
| **Connection settings** | How Ta7akum connects to the Saddad network |
| **Invoice generation** | Rules for creating Saddad payment invoices |
| **Payment confirmation** | How confirmed payments are processed |
| **Error handling** | Retry policies when payments fail |

### How Saddad Works in Practice

1. Customer places an order on Syarah.com
2. A Saddad invoice is generated (or customer pays via other methods)
3. Customer pays through their bank's Saddad channel
4. Payment confirmed → order status updated in Ta7akum
5. ERPNext receives payment confirmation for financial reconciliation

---

## Arib Finance Integration

Arib is an external financing platform integrated with Syarah. Ta7akum configures:

| Setting | Purpose |
|---------|---------|
| **API connection** | How Ta7akum communicates with Arib's systems |
| **Data mapping** | Which car and customer fields are sent to Arib |
| **Synchronization** | How frequently data is exchanged |
| **Error handling** | What happens when the integration fails |

### Customer Impact

When a customer applies for financing on Syarah.com, the Arib integration:
1. Sends the application to Arib's financing network
2. Arib distributes to partner banks
3. Bank responses flow back through Arib → Ta7akum
4. Finance agent manages the application through to completion

---

## Service Packages

### Warranty Packages

Ta7akum defines the warranty options customers can choose during checkout:

| What's Configurable | Example |
|--------------------|---------|
| **Package name** | "12-Month Comprehensive Warranty" |
| **Duration** | 6 months, 12 months, etc. |
| **Coverage terms** | What's included (engine, transmission, etc.) |
| **Applicable car types** | New cars, used cars, or both |
| **Pricing** | Cost of the warranty package |

### Roadside Assistance Packages

Similar to warranties, roadside assistance packages are optional add-ons:

| What's Configurable | Example |
|--------------------|---------|
| **Package name** | "1-Year Premium Road Cover" |
| **Services included** | Towing, flat tire, battery jumpstart, fuel delivery |
| **Duration** | Coverage period |
| **Pricing** | Cost to the customer |

### How Packages Work

1. Operations team creates warranty and road service packages in Ta7akum
2. These packages appear as add-on options during checkout on Syarah.com
3. Customer selects desired packages
4. Package cost added to the total order amount
5. Package details recorded in the order for after-sales reference

---

## Edit Packages Prices

A dedicated tool for managing service package pricing:
- View all available packages and their current prices
- Update pricing in bulk
- Track price history

---

## Key Business Rules

1. **One active campaign** per car condition — Online campaigns (free registration/shipping) cannot overlap for the same car type
2. **Finance calculator transparency** — The same parameters visible to admins are used to calculate what customers see; no hidden adjustments
3. **Pricing audit** — All price configuration changes are logged for compliance and accountability
4. **ERPNext linkage** — Registration fees and Taqeeb fees are linked to ERPNext records for financial reconciliation

# Car Inspection Requests (Sell to Syarah)

> **What it is**: The admin side of the **"Sell Your Car to Syarah"** feature — where customers submit their car details when they want Syarah to buy their used car.

---

## Table of Contents

1. [What is "Sell to Syarah"?](#1-what-is-sell-to-syarah)
2. [The Customer Journey (What the Seller Sees)](#2-the-customer-journey-what-the-seller-sees)
3. [Eligibility Configuration (Config Flag)](#3-eligibility-configuration-config-flag)
4. [The Admin View (This Page)](#4-the-admin-view-this-page)
5. [Zoho ERP Integration](#5-zoho-erp-integration)
6. [Business Rules & Constraints](#6-business-rules--constraints)

---

## 1. What is "Sell to Syarah"?

Syarah doesn't only **sell** cars — it also **buys** them from individuals. The "Sell to Syarah" feature lets a car owner submit their car for evaluation, and if it meets certain criteria, a Syarah sourcing agent contacts them to negotiate a purchase.

This page shows all incoming **sell requests** submitted by customers through the website or mobile app.

---

## 2. The Customer Journey (What the Seller Sees)

The submission flow is a **2-step form**:

```
Step 1: Car Information
├── Make (brand)
├── Model
├── Trim/Extension (if available for the model)
├── Year
├── Mileage range
├── City
└── [Validate → Continue]

Step 2: Seller Information
├── Full Name (5-255 characters)
├── Phone Number (must start with 05, 10 digits)
├── OTP Verification (SMS code sent)
├── Asking Price (optional, 1 – 999,999,999 SAR)
└── [Submit → Create Request]
```

### Validation Rules

- **Phone format**: Must be a Saudi mobile number starting with `05` and exactly 10 digits
- **48-hour cooldown**: The same phone number **cannot submit a second request within 48 hours** of a previous successful submission. The customer sees: "لا يمكن تقديم اكثر من طلب لعرض السيارة خلال 48 ساعة" (Cannot submit more than one request within 48 hours)
- **Trim required conditionally**: If the selected model has trim/extension options in the database, the customer must choose one

---

## 3. Eligibility Configuration (Config Flag)

Not all sell requests are worth pursuing. The system uses a **config-based eligibility flag** (`zoho_flag`) to automatically determine which requests are "hot leads":

### The Formula

```
IF car age ≤ [configured max years]
AND mileage is in [configured mileage ranges]
AND city is in [configured cities list]
  → Flag = ELIGIBLE ✅ (zoho_flag = 1)
  → Automatically pushed to Zoho CRM as a new lead
ELSE
  → Flag = NOT ELIGIBLE ❌ (zoho_flag = 0)
  → Stays in the admin panel only
```

### What Admins Configure (Sell to Syarah Config page)

| Setting | Example | Purpose |
|---------|---------|---------|
| **Maximum car age** | 5 years | Only cars newer than `current year - 5` qualify |
| **Eligible mileage ranges** | Low, Medium | Which mileage brackets are accepted |
| **Eligible cities** | Riyadh, Jeddah, Dammam | Which cities Syarah operates buy-back in |

> These settings are stored as JSON in the `CConfigurations` table under `setting_type = 'sell_to_syarah_config'` and can be updated without code deployment.

---

## 4. The Admin View (This Page)

The Car Inspection Requests page shows a **grid of all sell submissions** with key information:

### What the Admin Sees Per Request

| Field | Description |
|-------|-------------|
| **Seller Name** | Full name of the person selling |
| **Phone** | Saudi mobile number |
| **Car** | Make + Model + Trim + Year |
| **Mileage** | Reported mileage range |
| **City** | Seller's city |
| **Asking Price** | What the seller wants (if provided) |
| **Zoho Flag** | ✅ Eligible / ❌ Not eligible |
| **Zoho ID** | CRM lead ID (if pushed to Zoho) |
| **Created At** | When the request was submitted |
| **Status** | Active = 1 |

### Admin Actions

- **View** — See full request details
- **Update** — Edit request information
- **Delete** — Remove the request

---

## 5. Zoho ERP Integration

When a request is flagged as eligible (`zoho_flag = 1`), the system automatically:

1. Converts the request into a **Zoho CRM lead** (`NewLead` action via ERP service)
2. Stores the Zoho CRM ID back on the request record (`third_party_id` field)
3. A sourcing agent is notified in Zoho CRM to follow up

### Data Sent to Zoho

| CRM Field | Source |
|-----------|--------|
| Seller Name | Customer's full name |
| Seller Mobile | Phone with country code (+966) |
| Source ID | 3 (= Sell to Syarah channel) |
| Car Make/Model/Trim | Selected car details |
| Year | Car year |
| Odometer Range | Reported mileage |
| City | Seller's city |
| Asking Price | What the seller wants |

---

## 6. Business Rules & Constraints

| Rule | Detail |
|------|--------|
| One request per 48 hours per phone | Prevents spam submissions |
| OTP verification required | Ensures phone number is real |
| Config-driven eligibility | Can expand/shrink eligible cities and car criteria without code changes |
| Auto-CRM push | Only eligible requests go to Zoho — reduces noise for sourcing team |
| Phone format locked to Saudi | Only `05XXXXXXXX` format accepted |

---

> **Parent**: [← Cars Admin](../README.md)

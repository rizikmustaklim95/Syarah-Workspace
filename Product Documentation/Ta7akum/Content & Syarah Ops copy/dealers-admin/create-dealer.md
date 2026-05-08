# Create Dealer

## What This Page Does

The **Create Dealer** page is the entry point for registering a new dealership in the Syarah platform. When the Content & Syarah Ops team onboards a new dealer — whether it's a traditional showroom, an OEM agency, an auction house, or an individuals seller — this form is used to capture all the required dealer information.

This page uses the same form as the Dealer Admin edit page, but with certain fields hidden (like location coordinates and image uploads, which are only available after the dealer is created).

---

## Where to Find It

**Ta7akum → Dealers Admin → Create Dealer**

Also accessible from the Dealer Admin list via the "Create" button.

---

## Who Can Access

| Role | Create Dealer |
|------|--------------|
| Admin / New Admin | ✅ |
| New Content | ✅ |
| New Sales / New Sales-Dealer | ✅ |
| Other Roles | ❌ |

---

## Step-by-Step: Creating a New Dealer

### Step 1 — Fill Basic Information

| Field | Required | Notes |
|-------|----------|-------|
| **Company Name** | ✅ | Arabic name of the dealership |
| **Dealer Type** | ✅ | Defaults to type ID 1 (معرض) for new records. Select from dropdown |
| **City** | ✅ | Must select a city first to enable the Area dropdown |
| **Area** | ❌ | Only appears if the selected city has areas defined |

### Step 2 — Fill Business Details

| Field | Notes |
|-------|-------|
| **ERP Supplier ID** | Leave empty if not yet created in ERPNext |
| **Tax Number** | Dealer's tax registration number |
| **Trade Name** | Official commercial registration name |
| **Email** | Contact email |
| **Address** | Physical address text |
| **Bio** | Descriptive text (shown on the dealer's Syarah.com profile) |
| **Domain Name** | Custom URL slug (e.g., "dealer-name" → syarah.com/dealer/dealer-name) |

### Step 3 — Configure Operational Settings

| Setting | Default for New Dealers | Notes |
|---------|------------------------|-------|
| **Show Online** | ❌ (unchecked) | Don't check until the dealer is fully set up |
| **Create Online Photographer** | ❌ | Enable if Syarah photographers will create listings |
| **Owned by Syarah** | ❌ | Check for Syarah-owned inventory entities |
| **Show Price with Tax** | ❌ | Check to display VAT-inclusive prices |
| **Is Individuals Dealer** | ❌ | For private seller entities |
| **Individuals** | ❌ | Secondary individuals flag |
| **Invoice Type** | Auto-calculated | Based on Owned by Syarah + Is Individuals Dealer |
| **Dealer Source Type** | — | Classification of how this dealer was acquired |
| **Reserve Now Button Only** | — | Whether to show only the reserve button |
| **Reserve Now Car Condition** | — | Which conditions allow the reserve button |
| **Enable Finance Email** | ❌ | Enable to send finance notifications |
| **Show Cash Bids** | ✅ | Enabled by default |
| **Show Installment Bids** | ✅ | Enabled by default |
| **Enable Hide Price** | No | Whether dealer can hide prices |
| **Show Syarah Cars** | Yes | Whether to show Syarah's cars alongside |
| **Have Installment** | Yes | Whether dealer supports installment |
| **Enable SOL Finance** | No | Syarah Online Finance program |
| **On Call Center** | No | Route calls through call center |
| **Remove Mileage** | No | Hide mileage from display |
| **Responsible Team** | — | Select the managing internal team |
| **Sales Agent** | — | Assign from active sales agents |
| **Repost Hour** | — | Auto-repost interval (2-48 hours) |
| **Automatic Repost** | ❌ | Enable automatic listing refresh |
| **Can Reserve New Cars** | ❌ | Enable new car reservation (irreversible once checked) |
| **Test Drive** | ❌ | Enable test drive feature |
| **Notes** | — | Internal operational notes |

### Step 4 — Save

Click **"اضافه"** (Add) to save. The system will redirect to the dealer's view page.

---

## Fields NOT Available on Create

These fields only appear when **editing** an existing dealer:

| Field | Why |
|-------|-----|
| **Status (Active/Inactive/On-Hold)** | New dealers inherit default status |
| **Location (Lat/Lng)** | Requires existing record to save coordinates |
| **"Get My Location" Button** | Only available in edit mode |
| **Dealer Image Upload** | Requires existing record for S3 upload endpoint |
| **Header OEM Image** | Only for OEM dealers in edit mode |
| **Logo OEM Image** | Only for OEM dealers in edit mode |

---

## After Creation Checklist

After creating a new dealer, the following steps should be completed:

1. ☐ **Add Phone Numbers** — Go to the dealer's phone section and add at least one active owner phone
2. ☐ **Upload Dealer Image** — Edit the dealer and upload a showroom photo
3. ☐ **Set Location** — Edit the dealer and set GPS coordinates (manually or via "Get My Location")
4. ☐ **Link to ERP** — If applicable, enter the ERPNext Supplier ID
5. ☐ **Enable Show Online** — Only after all information is complete, enable the "Show Online" checkbox to make the dealer visible on Syarah.com
6. ☐ **Assign Sales Agent** — Ensure a sales agent is assigned for follow-up

---

## Subscription Context

If the Create Dealer page is accessed from a subscription workflow (via URL parameter `subscrip_id`), the subscription ID is automatically linked to the new dealer record as a hidden field. Additional URL parameters can pre-fill:
- `company_name` — Pre-fills the company name field
- `city_id` — Pre-selects the city
- `type_id` — Pre-selects the dealer type

---

## Business Rules

1. **Default Type** — New dealers default to type ID 1 (معرض) if no type is specified
2. **Default Bids** — Cash and installment bids are both enabled by default
3. **No Images on Create** — Image uploads are only available after the record is saved (edit mode)
4. **No Status on Create** — Status field is hidden for new records; new dealers get the default system status
5. **Can Reserve New Cars is Permanent** — Once this checkbox is enabled for a dealer, it becomes permanently disabled (greyed out) and cannot be turned off
6. **Invoice Type Auto-Logic** — The invoice type field automatically adjusts when "Owned by Syarah" or "Is Individuals Dealer" is toggled. A warning banner informs the user of the automatic change

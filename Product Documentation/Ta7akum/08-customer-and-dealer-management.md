# Ta7akum — Customer & Dealer Management

> **Audience**: Operations, Onboarding, Support, Product, and Sales teams  
> **Last Verified**: April 2026 (against live codebase)  
> **Ta7akum Path**: Dealers Admin / Users Admin / Product Configuration

---

## Overview

This document covers every action, field, and business rule involved in managing **dealers** (business partners who supply inventory) and **customers** (end-users who buy or sell cars) on the Syarah platform through Ta7akum. It is the definitive operational reference for onboarding new dealers, managing existing relationships, handling customer accounts, and configuring business rules.

---

## Part 1 — Dealer Management

Dealer management is the most comprehensive module in Ta7akum. It covers the full lifecycle of a dealership partnership — from initial creation through daily operations to account deactivation.

### 1.1 Creating a New Dealer

**Ta7akum Path**: `Dealers Admin → Create`  
**Permission Required**: Content Approval role  
**URL**: `ta7akum.com/dealer/create`

When you create a new dealer, the following things happen automatically on save:

1. The dealer starts as **Inactive** — nothing is visible to customers until someone manually activates them.
2. An **ERPNext supplier record** is automatically created in the financial system so invoices and payments can be tracked from day one.
3. A **sales notification** is created to alert the sales team about the new partner.
4. If "Owned by Syarah" was checked, **VAT-inclusive pricing** is automatically enforced on all the dealer's car listings.

---

#### 1.1.1 Core Identity Fields

These are the basic details every dealer needs.

| # | Field | Required | Description |
|---|-------|----------|-------------|
| 1 | **Company Name** | Yes | The dealership's display name across Syarah's website, mobile app, and all internal systems. This is how the dealer appears everywhere. |
| 2 | **Dealer Type** | Yes | The category of dealership. Defaults to "Authorized" for new records. Options come from the Dealer Types database (see Section 1.5). Common types include Authorized (official brand dealers), Independent, Individual, and several others. |
| 3 | **City** | Yes | The dealer's primary city. **Important**: Changing a dealer's city on an existing dealer automatically updates the city on **all of their active car listings**. This is a bulk operation — make sure it's intentional. |
| 4 | **Area** | No | Sub-area within the city. This dropdown only appears if the selected city has defined sub-areas in the system. |
| 5 | **ERPNext Supplier ID** | Auto | This links to the dealer's financial record in ERPNext. When you create a new dealer, this is filled automatically — a supplier record is created in ERPNext behind the scenes. You generally do not need to edit this manually. |
| 6 | **Tax Number** | Yes | The dealer's official Saudi VAT registration number. Required for all dealers. |
| 7 | **Trade Name** | Yes | The dealer's official commercial registration name (as registered with the Ministry of Commerce). |
| 8 | **Email** | No | The dealer's primary contact email address. |
| 9 | **Address** | No | Physical street address of the dealership. |
| 10 | **Bio** | No | An "About Us" description for the dealer's profile page on Syarah. Supports longer text. |
| 11 | **Domain Name** | No | The dealer's own website URL, if they have one. |

---

#### 1.1.2 Checkboxes & Toggles

These are the most important controls on the form. Each checkbox switches on or off a specific business behavior that affects how the dealer operates on the platform.

---

**Show Online** — عرض السيارات على اونلاين

This is the **master visibility switch**. When checked, the dealer's cars can appear on the Syarah website and mobile app. When unchecked, none of their cars will be visible to customers, no matter what status individual car listings have.

Only users with Admin, New Admin, or New Content roles can toggle this — everyone else sees it as grayed out.

**When to use**: Check this when the dealer is fully onboarded and ready to have their inventory visible to customers. Leave unchecked for dealers still in setup, or dealers you want to temporarily hide without changing their account status.

---

**Photographer App Publishing** — يمكن اضافة السيارات على اونلاين من تطبيق المصورين

Controls whether Syarah's field photographers can add and publish car listings directly for this dealer using the Photographer mobile app.

When enabled, a photographer visiting this dealer's showroom can photograph a car and publish it straight to Syarah Online, skipping the manual listing creation process. When disabled, the online publishing flow is blocked for this dealer's cars.

**When to use**: Enable for dealers where Syarah's photography team handles listing creation — typically high-volume partnerships. Leave disabled for dealers who manage their own listings or use automated feeds.

---

**Owned by Syarah** — سيارات مملوكة لنا

Marks this dealer entity as holding **Syarah's own purchased inventory** — cars that Syarah bought and owns directly, not consignment or dealer-owned stock.

This is one of the most impactful checkboxes on the form because it triggers several automatic behaviors:

1. **VAT pricing is forced on**: Prices for this dealer's cars will always display inclusive of 15% VAT on the platform. This is a Saudi tax compliance requirement for Syarah-owned cars. You cannot manually turn this off once it's set.

2. **Ownership propagates to all listings**: When you check or uncheck this on an existing dealer, the system goes through every car listing under this dealer and updates them to reflect the new ownership status. This affects financial reports, order processing, and ERPNext records.

3. **Purchase date tracking begins**: The system automatically ensures purchase dates are requested for all cars under this dealer, since Syarah needs this for inventory aging and financial reporting.

4. **Invoice type changes**: Combined with the Profit Margin checkbox (below), this determines whether invoices are generated as "Taxable" or "Profit Margin."

**When to use**: Only check this for dealer entities that represent Syarah's own purchased inventory. Do NOT check for regular dealership partners.

---

**Show Price with Tax**

Controls whether car prices for this dealer display with VAT included on the website and app.

This is automatically turned on when "Owned by Syarah" is checked — but you can also manually enable it for partner dealers who prefer to show tax-inclusive pricing to customers.

**When to use**: For Syarah-owned dealers, this is auto-set (leave it). For partner dealers, check this if they want listed prices to already include the 15% VAT rather than showing pre-tax prices.

---

**Profit Margin Invoicing** — البيع بهامش ربح (خاص بمعرض مملوك افراد)

Marks this dealer as using the **profit margin invoicing scheme** — designed specifically for individual-owned dealer entities.

This interacts with "Owned by Syarah" to determine how invoices are generated:

| Owned by Syarah | Profit Margin | Resulting Invoice Type |
|-----------------|---------------|----------------------|
| Yes | No | **Taxable** (VAT on full price) |
| Yes | Yes | **Profit Margin** (VAT only on Syarah's margin) |
| No | Any | **Profit Margin** |

The form shows a warning banner in Arabic whenever these checkboxes cause the invoice type to change, reminding you to review before saving.

Additionally, toggling this affects the **SOL inspection review pipeline** — it enables or disables pending inspection reviews for the dealer's cars that have Mojaz appointments.

**When to use**: Check for dealer entities representing individual sellers where Syarah uses the profit margin taxation method. This is a finance/accounting decision — confirm with the finance team before setting.

---

**Individual Listed** — معروض أفراد

Marks this dealer's inventory as sourced from **individual sellers** rather than commercial dealership stock.

When you change this flag, the system automatically enables or disables any pending SOL inspection reviews for the dealer's cars that have Mojaz inspection appointments:
- Turning it ON → re-enables reviews that were disabled
- Turning it OFF → disables reviews that were pending

**When to use**: Check for dealer entities that act as aggregators of individual-seller cars. This is about the source of the cars, not the dealer type itself.

---

**Send Finance Applications** — إرسال طلبات التمويل

When checked, an additional email field appears where you enter the dealer's finance department email. Customer finance applications submitted for this dealer's cars will be forwarded to that email.

When unchecked, the email field is hidden and no finance application emails are sent to the dealer.

**When to use**: Enable for dealers who want to receive and process customer financing applications directly.

---

**Cash Quote Requests / Installment Quote Requests** — عروض الكاش / عروض التقسيط

These two checkboxes appear side by side under the section "Receiving Price Quote Requests."

| Checkbox | What it controls |
|----------|-----------------|
| Cash Quotes | Whether customers can request a **cash price quote** for this dealer's cars |
| Installment Quotes | Whether customers can request an **installment/financing price quote** for this dealer's cars |

Both are **enabled by default** for new dealers. When enabled, "Get a Quote" buttons appear on car listing pages. When disabled, the quote option is hidden for that payment type.

**When to use**: Both should normally stay enabled. Uncheck Cash Quotes if the dealer only works with financing, or uncheck Installment Quotes if the dealer only does cash sales.

---

**Always Active** — فعال دائماً

This acts as a **safety lock** preventing the dealer's car listings from being automatically deactivated. Normally, when a dealer's status is changed to Inactive or On Hold, the system automatically deactivates all of their active car listings — a mass operation that can take hundreds of cars offline instantly.

Checking "Always Active" prevents that from happening. Even if the dealer status changes, their car listings stay live.

**When to use**: Check for dealers where you want to change the dealer status (for internal tracking) without taking their car listings down. Use cautiously — there's usually a valid business reason to remove listings when a dealer is suspended.

---

**Automatic Repost**

Enables the system to automatically re-publish this dealer's car listings at regular intervals, keeping them "fresh" in search results.

Works together with the **Repost Hour** dropdown (see below) which sets how often — every 2, 4, 6, up to 48 hours.

**When to use**: Enable for dealers whose listings benefit from regular refresh cycles. The repost interval should match the dealer's inventory turnover.

---

**Can Reserve New Cars**

Allows customers to use the "Reserve Now" button on this dealer's new car listings.

> ⚠️ **This is a one-way toggle.** Once enabled, it **cannot be turned off** through the form. The checkbox becomes permanently grayed out. Make sure this is the right decision before checking it.

**When to use**: Enable when a new-car dealer is ready to accept online reservations. Only do this after the dealer has agreed to the reservation process and fulfillment workflow.

---

**Test Drive** — Activate the drive test

Enables the test drive booking feature for this dealer's cars. When checked, a text field appears where you can customize the call-to-action message. The default text is:

> "لحجز موعداً لتجربة القيادة" — "To book a test drive appointment"

You can change this text to anything relevant (max 200 characters).

**When to use**: Enable for dealers with physical showrooms who are willing to offer test drives.

---

#### 1.1.3 Dropdown Fields

| # | Field | Options | Description |
|---|-------|---------|-------------|
| 1 | **Invoice Type** | Taxable / Profit Margin / Netting | How invoices are generated for orders from this dealer. Auto-calculated based on the "Owned by Syarah" and "Profit Margin" checkboxes, but can be manually overridden. A warning banner appears when the system auto-changes this value. |
| 2 | **Dealer Source Type** | Dealer / Individual / Owned | Classifies the origin of the dealer's inventory. Required field. |
| 3 | **Reserve Now Button** | Multiple options | Controls which purchase buttons appear on car listing pages — "Reserve and Buy," "Reserve Only," etc. |
| 4 | **Reserve Now Car Condition** | None / All / Used / New | Limits the "Reserve Now" button to specific car condition types. |
| 5 | **Enable Hide Price** | Yes / No | When Yes, car prices are hidden from customers (shows "Contact for Price" instead). |
| 6 | **Show Syarah Cars** | Yes / No | Whether Syarah-owned cars appear in this dealer's inventory listings. |
| 7 | **Have Installment** | Yes / No | Whether the dealer offers installment/financing plans. When set to No, reveals the "Show Installment Box" sub-field. |
| 8 | **Show Installment Box** | Yes / No | Only visible when "Have Installment" is No. Controls whether the installment info section still shows despite the dealer not offering installments. |
| 9 | **Enable SOL Finance** | Yes / No | Enables Syarah Online Lending for this dealer. Changing this updates all the dealer's car listings and clears related caches. |
| 10 | **On Call Center** | Yes / No | Whether this dealer's sales inquiries are routed through Syarah's call center team. |
| 11 | **Remove Mileage** | Yes / No | Hides the mileage display on car listings when the value is zero. Mainly relevant for new cars. |
| 12 | **Responsible Team** | Sales / TeleSales | Which internal Syarah team manages this dealer's operations. Required. |
| 13 | **Sales Agent** | Active agents | Assigns a sales agent to this dealer. Only shows agents with Sales or Sales-Dealer roles. |
| 14 | **Repost Hour** | 2, 4, 6 … 48 hours | How often to automatically repost listings. Only relevant when "Automatic Repost" is enabled. |

---

#### 1.1.4 Other Fields

| Field | Description |
|-------|-------------|
| **Test Drive Text** | The CTA text for test drive booking. Default: "لحجز موعداً لتجربة القيادة". Max 200 characters. |
| **Notes** | Free-text internal notes about the dealer. Not visible to customers. |
| **Finance Email** | Only visible when "Send Finance Applications" is checked. The email where finance applications are forwarded. |

---

#### 1.1.5 Invoice Type Logic

The Invoice Type dropdown auto-fills based on two checkboxes. Here's the decision tree:

```
Is "Owned by Syarah" checked?
  ├── YES → Is "Profit Margin Invoicing" checked?
  │         ├── NO  → Invoice Type = Taxable
  │         └── YES → Invoice Type = Profit Margin
  └── NO  → Invoice Type = Profit Margin
```

You can always manually override the auto-selected invoice type before saving, but the form will show a warning banner when it auto-changes.

---

### 1.2 Editing an Existing Dealer

**Ta7akum Path**: `Dealers Admin → [select dealer] → Update`  
**Permission Required**: Content Approval role

The edit form is identical to the creation form **plus** the following additional fields:

| Field | Description |
|-------|-------------|
| **Status** | The dealer's account status. Three options: **Active** (fully operational), **Inactive** (disabled), **On Hold** (temporarily suspended). Changing status to On Hold automatically sends an SMS notification to the dealer's owner phone number(s). Changing to Inactive or On Hold (unless "Always Active" is checked) mass-deactivates all the dealer's car listings. |
| **Location (Lat/Lng)** | GPS coordinates for the dealership. Includes a "Get My Location" button that uses the browser's geolocation to auto-fill. |
| **Dealer Image** | Main thumbnail photo for the dealer's profile on Syarah. |
| **OEM Header Image** | Banner image — only appears for Authorized/OEM-type dealers. |
| **OEM Logo Image** | Brand logo — only appears for Authorized/OEM-type dealers. |

---

### 1.3 Viewing a Dealer Profile

**Ta7akum Path**: `Dealers Admin → [select dealer]`

The dealer detail view shows all the information at a glance plus these important sections:

| Section | What it shows |
|---------|--------------|
| **Car Counts** | Total cars, pending cars, posted cars, and photographed cars under this dealer. |
| **Dealer Phones** | A table of all registered phone numbers with their roles and contact types (see Section 1.4). |
| **Dealer Banks** | A table of all registered bank accounts with IBAN, status, and main account flag (see Section 1.6). |
| **View Log** | A link to the MongoDB change log showing every modification ever made to this dealer record — who changed what and when. |

Available actions from this page:

| Action | Description |
|--------|-------------|
| **Update** | Opens the edit form (requires Content Approval role). |
| **Add Mobile Numbers** | Opens the form to register a new phone number for this dealer. |
| **Add Bank Account** | Opens the form to register a new bank account. |
| **Delete** | Soft-delete — sets the dealer to inactive. A confirmation prompt is shown. |

---

### 1.4 Dealer Phones

**Ta7akum Path**: `Dealers Admin → [select dealer] → Add Mobile Numbers`

Each dealer can have multiple phone numbers, each with different purposes. When you add a phone number, you define these fields:

| Field | Required | Description |
|-------|----------|-------------|
| **Phone** | Yes | The phone number. The system automatically normalizes formats — if the number starts with `00966`, `966`, `0966`, or `+966`, it's converted to the standard `0...` format. |
| **Is Contact Number** | No | Whether this number appears as the dealer's main contact number on their Syarah listings. |
| **Bids Number** | No | Whether this number is used for receiving bid notifications from customers. |
| **Is Owner** | No | Whether this is the dealership owner's personal number. Important: On Hold status SMS notifications are sent to numbers marked as owner. |
| **Is Social** | No | Whether this number is used for social media and marketing communications. |
| **Contact Details** | No | Additional contact information or notes about this phone number. |
| **Active** | Yes | Whether this phone number is currently active. |
| **Phone Type** | No | The type of phone (references the phone types lookup table). |
| **SIM Expiry Date** | No | When the SIM card expires. Useful for tracking prepaid numbers. |
| **Dealer N Number** | No | Internal reference number for this phone line. |
| **Contact Type** | Yes | How this number can be used. Options: **Calls Only**, **WhatsApp Only**, **Calls AND WhatsApp**, **Landline**. |
| **Rank** | Yes | Priority ranking of this phone number (1 = highest). Used to determine which number is shown first to customers. The system enforces that no two phones for the same dealer can share the same rank. |

---

### 1.5 Dealer Types

**Ta7akum Path**: `Dealers Admin → Dealer Types`

Dealer types classify dealerships into categories. This is a simple lookup table:

| Field | Description |
|-------|-------------|
| **Name** | The type name, stored in both Arabic and English. The system automatically shows the English name when the interface language is English. |

Common dealer type values include Authorized (OEM brand dealer), Independent, Individual, and several specialized types (like Syarah Online Dealer type = 14, OEM type = 11). The type ID matters internally — for example, type 14 marks dealers created through the Syarah Online order flow, and type 11 designates OEM partnerships.

---

### 1.6 Dealer Banks

**Ta7akum Path**: `Dealers Admin → [select dealer] → Add Bank Account`

Each dealer can have multiple bank accounts registered. This is essential for processing payments and transfers.

| Field | Required | Description |
|-------|----------|-------------|
| **Bank Name** | Yes | Selected from the list of Saudi banks. The system references the Finance Banks database. |
| **Bank IBAN** | Yes | The dealer's International Bank Account Number. |
| **Status** | Yes | Active or Inactive. |
| **Main Account** | No | Whether this is the dealer's primary bank account. **Important**: Only one active bank account per dealer can be marked as the main account. If you try to set a second account as main while another active main account exists, you'll get an error: "Dealer Have Main Account and its Active." |

---

### 1.7 Dealer Automation Groups

**Ta7akum Path**: `Dealers Admin → Dealer Automation Groups`

Automation groups allow Syarah to automatically publish dealer car listings to social media channels. Each group connects to one or more social media accounts.

| Field | Required | Description |
|-------|----------|-------------|
| **Group Name** | Yes | Unique identifier for this automation group. |
| **Dealer** | Yes | Which dealer this group belongs to. |
| **Facebook ID** | No | Facebook page ID for auto-posting. Must be unique across all groups. |
| **Twitter ID** | No | Twitter account ID. Must be unique. |
| **Instagram ID** | No | Instagram account ID. Must be unique. |
| **Instagram Password** | No | Stored for automated posting authentication. |
| **Twitter API Keys** | No | Consumer Key, Consumer Secret, Access Token, and Token Secret for Twitter API access. |
| **Facebook Access Token** | No | Token for Facebook Graph API posting. |
| **Show Price** | No | Whether the car price is included in the automated social media posts. |
| **Auto Timing** | No | Comma-separated list of scheduled posting times. |
| **Status** | Yes | Active or Inactive. |

---

### 1.8 Dealer Automation Schedule

**Ta7akum Path**: `Dealers Admin → Dealer Automation Schedules`

This table shows the queue of car listings scheduled for automated social media posting. It's a read-only view — the system populates this automatically based on the automation group settings.

| Column | Description |
|--------|-------------|
| **Post ID** | The car listing being scheduled for auto-post. |
| **Dealer** | Which dealer the car belongs to (shows company name). |
| **Posted Number** | How many times this listing has been auto-posted. |
| **Schedule Time** | When the next auto-post is scheduled. |
| **Posted** | Whether the most recent scheduled post has been completed (True/False). |

---

### 1.9 Dealer Change Reasons

**Ta7akum Path**: `Dealers Admin → Change Reasons`

When certain dealer fields are changed (particularly status changes), the system can require a reason to be selected. This section manages those reason options.

| Field | Required | Description |
|-------|----------|-------------|
| **Reason** | Yes | The text of the change reason (max 255 characters). |
| **Is Active** | Yes | Whether this reason appears in dropdown lists when making changes. |

Timestamps (created and updated) are automatically tracked.

---

### 1.10 Dealer Packages

**Ta7akum Path**: `Dealers Admin → Dealer Packages`

Subscription packages define pricing tiers for dealer services on the platform.

| Column | Description |
|--------|-------------|
| **Name** | Package name. |
| **Month 1/3/6/12** | Standard pricing for each subscription duration. |
| **Month 1/3/6/12 Offer** | Promotional pricing for each duration (when offers are running). |
| **Rank** | The dealer tier this package is designed for. |
| **Status** | Active or Inactive. |

---

### 1.11 Dealer Index & Search

**Ta7akum Path**: `Dealers Admin`

The main dealer list page shows all dealers with search and filter capabilities. The columns displayed include dealer ID, company name, city, status, type, sales agent, and more.

Key features:
- **Sales agents dropdown**: The filter shows only users with "New Sales-Dealer" or "New Sales" roles.
- **Sales Report**: A dedicated sub-page accessible from the dealer index that shows dealer performance data with custom filters.

---

### 1.12 Deleting a Dealer

When you delete a dealer from the view page, it's a **soft delete** — the dealer's `active` flag is set to 0 (Inactive). The record remains in the database. This requires a POST request (button click with confirmation).

---

### 1.13 OEM Dealer Branches

For authorized brand dealers, individual physical branch locations are tracked:

| Field | Description |
|-------|-------------|
| **Parent dealer** | Which dealership this branch belongs to. |
| **Brand** | OEM brand (Toyota, Hyundai, BMW, etc.). |
| **Branch name** | Location identifier. |
| **Physical address** | Street address. |
| **City** | City location. |
| **GPS coordinates** | Map location for customer directions. |
| **Contact number** | Branch phone number. |
| **Status** | Active / Inactive. |

#### Branch Operating Hours

Each branch has configurable operating hours:

| Setting | Description |
|---------|-------------|
| **Day of week** | Sunday through Saturday. |
| **Opening time** | When the branch opens. |
| **Closing time** | When the branch closes. |
| **Closed flag** | Whether closed on a specific day. |
| **Special hours** | Holiday or Ramadan adjusted hours. |

Why branch data matters:
- **Customer directions**: Displays correct branch locations for showroom visits.
- **Delivery options**: Customers can choose to pick up from a specific branch.
- **Inventory sourcing**: Tracks which branch a car was sourced from.
- **Operating hours**: Ensures customers see accurate availability information.

---

## Part 2 — Customer Management

### 2.1 Users Admin

**Ta7akum Path**: `Users Admin`

The Users Admin section manages customer (end-user) accounts — the people who register on Syarah.com to buy or sell cars.

#### Customer Profile Fields

| Field | Description |
|-------|-------------|
| **Full Name** | Customer's full name. Must be 3–50 characters, supports Arabic and Latin characters. |
| **Phone Number** | Primary mobile number. Must start with `05` and be exactly 10 digits. The system normalizes format variants (00966, +966, 966, 0966 prefixes are all converted to the standard `0` prefix). |
| **Email** | Email address (max 50 characters). |
| **Status** | Account status — options include: **Active** (value 10), **Inactive** (0), **Blocked** (15), **Deleted** (20), and **Dealer Subscription Inactive** (25). |
| **City** | Customer's city. |
| **Contact Channels** | How the customer prefers to be contacted. Options: **Calls Only**, **Calls AND WhatsApp**. |
| **Source** | Where the customer registered from (Web, Mobile, iOS, Android, Dealer App, etc.). Auto-set on registration. |
| **Registration Date** | When the account was created. |
| **Last Login** | Most recent login timestamp. |
| **Order History** | Number of orders placed. |
| **Wishlist** | Number of saved/favorited cars. |
| **App Version** | Which version of the mobile app they're using. |
| **Verified** | Whether the customer has verified their phone number via OTP. |

#### Creating a Customer from Ta7akum

When creating a customer from the admin panel (scenario: `admin_create`), the required fields are: **Full Name**, **Phone Number**, **Password**, and **Status**. The phone number must be unique among active verified users — the system checks and blocks duplicate registrations.

On customer creation, the system automatically:
1. Records the registration timestamp.
2. Generates an authentication code.
3. Auto-accepts the latest published platform policies (Privacy, Terms, etc.) on behalf of the customer.

#### Editing a Customer

The edit form shows: **Full Name**, **Status**, and **Contact Channels**. These are the only fields editable from the admin panel.

---

### 2.2 Customer Scoring

**Ta7akum Path**: `Product Configuration → Customer Scoring`

Customer scoring assigns a quality score to each customer based on configurable factors. This score helps operations teams prioritize which customers get attention first.

#### Scoring Factors

Each scoring factor has these properties:

| Field | Description |
|-------|-------------|
| **Factor Code** | Unique identifier for this factor (max 50 characters). Must be unique per vehicle type. |
| **Factor Name** | Human-readable name (max 100 characters). |
| **Weight (%)** | How much this factor contributes to the overall score (0-100%). |
| **Data Type** | Whether the factor is **Numeric** (e.g., order count, days since registration) or **String** (e.g., city, source). |
| **Vehicle Type** | Whether this factor applies to **Used Cars** or **New Cars**. |
| **Active** | Whether this factor is currently used in score calculations. |
| **Display Order** | The order in which factors appear in the interface. |

#### Scoring Ranges

Each factor has configurable ranges that assign scores:

- For **Numeric** factors: ranges define score brackets (e.g., 0-5 orders = 10 points, 6-20 orders = 30 points).
- For **String** factors: specific values map to specific scores (e.g., source = "Web" = 20 points, source = "Referral" = 50 points).

All changes to scoring factors and ranges are logged with full audit trail (who changed what, when, and the old vs. new values). The scoring cache is automatically invalidated when any factor or range is modified, so changes take effect immediately.

---

## Part 3 — Referral Program Management

### 3.1 Referral Codes

Ta7akum manages the referral code system:

| Feature | Description |
|---------|-------------|
| **Code generation** | Create unique referral codes. |
| **Bulk generation** | Generate codes in batch (for affiliate partnerships). |
| **Code tracking** | Monitor which codes are active, used, or expired. |
| **Usage limits** | Configure how many times a code can be used. |

### 3.2 Referrer Rewards

Track and process referral reward claims:

| Field | Description |
|-------|-------------|
| **Referrer details** | Who shared the referral code. |
| **Buyer details** | Who used the code to make a purchase. |
| **Order information** | Which car was purchased. |
| **Reward amount** | How much each party earns. |
| **Status** | Pending / Approved / Rejected / Paid. |
| **Documents** | Bank details, ID verification for payout. |

### 3.3 Reward Processing Flow

```mermaid
graph TD
    A["Customer uses referral<br/>code during purchase"] --> B["Reward claim<br/>automatically created"]
    B --> C["Agent reviews claim<br/>and documents"]
    C --> D{"Documents valid?"}
    D -->|Yes| E["Reward approved<br/>Payment processed"]
    D -->|No| F["Claim rejected<br/>with reason"]
```

---

## Part 4 — Survey Tool

**Ta7akum Path**: `Survey Tool`

Post-interaction customer satisfaction tracking.

### Survey Types

| Survey Type | When Triggered |
|------------|----------------|
| **Post-Purchase** | After car delivery. |
| **Post-Service** | After warranty or roadside assistance use. |
| **NPS (Net Promoter Score)** | Periodic satisfaction check. |
| **Exit Survey** | When a customer cancels an order. |

### Survey Builder Features

| Feature | Description |
|---------|-------------|
| **Question types** | Rating (1–5), multiple choice, open text, NPS scale. |
| **Branching logic** | Show different follow-up questions based on answers. |
| **Delivery channel** | WhatsApp, SMS, email, in-app. |
| **Timing** | Configurable delay after the trigger event. |
| **Results dashboard** | Aggregate scores and trend analysis. |

---

## Part 5 — Policy Management

**Ta7akum Path**: `Policy Management`

Business policies that govern the platform:

| Policy Type | Purpose |
|------------|---------|
| **Return Policy** | Car return terms and conditions. |
| **Warranty Policy** | Coverage details and limitations. |
| **Privacy Policy** | Customer data handling (PDPL compliance). |
| **Delivery Policy** | Delivery timelines and liability. |
| **Payment Policy** | Accepted payment methods and refund rules. |
| **Inspection Standard** | NAAA grading methodology and standards. |

Each policy is maintained with:
- **Bilingual content** — Arabic and English versions.
- **Version control** — Policy version number tracking.
- **Effective dates** — When each version takes effect.
- **Status management** — Published / Draft / Archived.

When a new customer registers, the system automatically records their acceptance of all currently published policies. This provides compliance tracking for regulatory requirements.

---

## Quick Reference — Dealer Status Effects

| Status Change | What Happens |
|---------------|-------------|
| Active → Inactive | All dealer's car listings are mass-deactivated (unless "Always Active" is checked). |
| Active → On Hold | SMS sent to owner phone numbers. All listings mass-deactivated (unless "Always Active" is checked). |
| Inactive → Active | Listings must be individually re-activated — no automatic mass re-activation. |
| Any → Any | Change is logged in MongoDB with the admin user, timestamp, old value, and new value. |

---

## Quick Reference — Key Constants

| Constant | Value | Meaning |
|----------|-------|---------|
| Dealer Active | 1 | Fully operational |
| Dealer Inactive | 0 | Disabled |
| Dealer On Hold | 3 | Temporarily suspended |
| OEM Type ID | 11 | OEM/Authorized dealer |
| Syarah Online Dealer Type | 12 | Syarah Online partnerships |
| Type 14 | 14 | Created via Syarah Online Order flow |

---

## Quick Reference — Phone Contact Types

| Option | Description |
|--------|-------------|
| **Calls Only** | This number only accepts voice calls. |
| **WhatsApp Only** | This number only accepts WhatsApp messages. |
| **Calls AND WhatsApp** | Both calling and WhatsApp are available. |
| **Landline** | A fixed-line number (no mobile features). |

For **customer** contact channels, the options are more limited: **Calls Only** or **Calls AND WhatsApp** (no WhatsApp-only or Landline options).

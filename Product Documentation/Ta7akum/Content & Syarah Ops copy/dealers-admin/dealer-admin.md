# Dealer Admin

## What This Page Does

The **Dealer Admin** is the master management page for all car dealerships (معارض) registered in the Syarah platform. Every physical dealership, OEM showroom (وكالة), and virtual entity that lists cars on Syarah.com has a record here. Content & Syarah Ops staff use this page to create new dealers, update their information, manage their visibility on the website, and configure financial/operational settings.

---

## Where to Find It

**Ta7akum → Dealers Admin → Dealer Admin**

---

## Who Can Access

| Role | View | Create | Update | Delete |
|------|------|--------|--------|--------|
| Admin / New Admin | ✅ | ✅ | ✅ | ✅ |
| New Content | ✅ | ✅ | ✅ | ❌ |
| Sales Teams | ✅ | ✅ | ✅ (limited) | ❌ |
| Other Roles | ✅ | ❌ | ❌ | ❌ |

---

## What You See

### Dealer List Columns

| Column | Description |
|--------|-------------|
| **ID** | Unique dealer record number |
| **Company Name** | Arabic name of the dealership (الاسم التجاري) |
| **Type** | Dealer type (e.g., معرض، وكالة، مزاد) — see Dealers Types module |
| **City** | City where the dealer is located |
| **Area** | District/area within the city |
| **Status** | Current operational status (Active / Inactive / On-Hold) |
| **Show Online** | Whether the dealer's page is visible on Syarah.com |
| **Sales Agent** | Assigned Syarah sales agent |
| **Created Date** | When the dealer record was created |
| **Actions** | View, Edit, Sales Report |

---

## Dealer Statuses

| Value | Label (AR) | Label (EN) | Meaning |
|-------|-----------|-----------|---------|
| 0 | غير فعال | Inactive | Dealer is deactivated — cars won't show online |
| 1 | فعال | Active | Dealer is active and cars can appear online |
| 3 | موقوف | On-Hold | Dealer is temporarily suspended |

### On-Hold Behaviour
When a dealer status is changed to **On-Hold (3)**:
- A confirmation dialog appears warning: *"Due to suspending this dealer, an SMS will be sent to the dealer owner"*
- The SMS is sent to all active owner phone numbers registered for this dealer
- All the dealer's car listings remain in the database but are hidden from the website

---

## Dealer Form Fields

When creating or editing a dealer, the following fields are available:

### Basic Information

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Company Name** | Text | ✅ | Arabic name of the dealership |
| **Dealer Type** | Dropdown | ✅ | Selected from the Dealers Types module (معرض، وكالة، etc.) |
| **City** | Dropdown | ✅ | City selection — controls which areas appear |
| **Area** | Dropdown (dependent) | ❌ | Appears only after a city is selected; loads areas via AJAX |
| **ERP Supplier ID** | Text | ❌ | Links this dealer to an ERPNext supplier record |
| **Tax Number** | Text | ❌ | Dealer's tax registration number |
| **Trade Name** | Text | ❌ | Official trade/commercial name |
| **Email** | Text | ❌ | Dealer's contact email |
| **Address** | Text | ❌ | Physical address |
| **Bio** | Textarea | ❌ | Dealer description (shown on their Syarah.com profile page) |
| **Domain Name** | Text | ❌ | Custom URL slug for the dealer's page |

### Configuration Checkboxes & Dropdowns

| Field | AR Label | Type | Default | Description |
|-------|----------|------|---------|-------------|
| **Show Online** | عرض السيارات على اونلاين | Checkbox | ❌ | Controls dealer page & car visibility on Syarah.com. Only Admin, New Admin, or New Content can change this. ⚠️ This field does **not** affect any area outside of Syarah.com visibility |
| **Create Online Photographer** | يمكن اضافة السيارات على اونلاين من تطبيق المصورين | Checkbox | ❌ | When enabled, posts photographed by the Photographer App or inspected by the Inspection App for this dealer can be pushed to Pending Inventory for online publishing. ⚠️ This field does **not** affect any area outside of this permission gate |
| **Owned by Syarah** | مملوكة لسيارة | Checkbox | ❌ | Marks the dealer as a Syarah-owned inventory entity. Affects invoice type auto-calculation and ERP department routing |
| **Show Price with Tax** | عرض السعر شامل الضريبة | Checkbox | ❌ | Displays car prices inclusive of VAT on Syarah.com |
| **Is Individuals Dealer** | البيع بهامش ربح (خاص بمعرض مملوك افراد) | Checkbox | ❌ | See [detailed explanation below](#is-individuals-dealer-vs-individuals) |
| **Individuals** | معروض أفراد | Checkbox | ❌ | See [detailed explanation below](#is-individuals-dealer-vs-individuals) |
| **Invoice Type** | نوع الفاتورة | Dropdown | Auto-calculated | Options: Taxable (ضريبية), Profit Margin (هامش الربح), Netting (مقاصة). Auto-changes based on "Owned by Syarah" and "Is Individuals Dealer" checkboxes |
| **Dealer Source Type** | نوع مصدر المعرض | Dropdown | ❌ | Source classification of the dealer |
| **Reserve Now Button Only** | — | Dropdown | ❌ | Whether to show only the "Reserve Now" button (hiding other CTAs) |
| **Reserve Now Car Condition** | — | Dropdown | ❌ | Which car conditions allow the "Reserve Now" button |
| **Enable Finance Email** | إرسال طلبات التمويل | Checkbox | ❌ | See [detailed explanation below](#enable-finance-email-vs-enable-sol-finance) |
| **Finance Email** | البريد الالكتروني للتمويل | Text | ❌ | Email address for finance notifications (hidden until "Enable Finance Email" is checked) |
| **Show Cash Bids** | عروض الكاش | Checkbox | ✅ | Allows cash price quotes under "استقبال طلبات عروض الاسعار" |
| **Show Installment Bids** | عروض التقسيط | Checkbox | ✅ | Allows installment price quotes under "استقبال طلبات عروض الاسعار" |
| **Enable Hide Price** | إخفاء السعر | Dropdown | No | Allows the dealer to hide car prices on Syarah.com |
| **Status** | الحالة | Dropdown | — | Active / Inactive / On-Hold (only shown for existing dealers) |
| **Stay Active** | — | Checkbox | ❌ | Prevents automatic deactivation |
| **Show Syarah Cars** | — | Dropdown | Yes | Whether to show Syarah's own cars alongside the dealer's inventory |
| **Have Installment** | — | Dropdown | Yes | Whether dealer supports installment sales. If "No", shows the "Show Box" option |
| **Show Box** | — | Dropdown | — | Conditional field — only visible when "Have Installment" is "No" |
| **Enable SOL Finance** | — | Dropdown | No | See [detailed explanation below](#enable-finance-email-vs-enable-sol-finance) |
| **On Call Center** | — | Dropdown | No | Whether this dealer's calls are routed through the call center |
| **Remove Mileage** | — | Dropdown | No | Whether to hide mileage display for this dealer's cars |
| **Responsible Team** | — | Dropdown | — | Which internal Syarah team manages this dealer |
| **Sales Agent** | — | Dropdown | — | Assigned sales agent (filtered to users with 'New Sales-Dealer' or 'New Sales' role) |
| **Repost Hour** | — | Dropdown | — | Hours before automatic repost (2 to 48, in 2-hour increments) |
| **Automatic Repost** | — | Checkbox | ❌ | Enables automatic car listing repost |
| **Can Reserve New Cars** | — | Checkbox | ❌ | See [detailed explanation below](#can-reserve-new-cars) |
| **Notes** | ملاحظات | Textarea | ❌ | Internal notes about this dealer |
| **Test Drive** | — | Checkbox | ❌ | Activates the test drive feature. Default text: "لحجز موعداً لتجربة القيادة" |

---

## Key Fields — Detailed Explanations

### Is Individuals Dealer vs Individuals

These are **two separate flags** that serve different purposes:

| Field | DB Column | Purpose | Scope |
|-------|-----------|---------|-------|
| **البيع بهامش ربح (خاص بمعرض مملوك افراد)** | `is_individuals_dealer` | **Financial / Invoicing** | Backend — affects invoicing, ERP routing, finance order validation |
| **معروض أفراد** | `individuals` | **Display / Frontend** | Frontend — controls how cars are categorized on Syarah.com |

#### `is_individuals_dealer` — Profit Margin Sales Flag
This flag is specifically for **Syarah-owned dealers** that sell individual/private-seller vehicles on consignment. When enabled:

1. **Invoice Type** auto-switches to **Profit Margin (هامش الربح)** instead of Taxable
2. **ERP Department Routing** — Orders are routed to:
   - Finance orders → `Used Individuals Cars Finance - S`
   - Cash orders → `Used Individuals Cars Cash - S`
   - (Instead of: `Used Dealer Cars Finance - S` / `Used Owned Cars Cash - S`)
3. **Finance Order Validation** — Changes which validation rules apply during order processing (e.g., Aljabr Liltawheel financing has a specific validator for individual dealers)
4. **Document Type** — Affects which customer document types are required during order processing
5. **Moaqib Portal** — Routes the order differently in the logistics portal

#### `individuals` — Individual Sellers Display Flag
This flag controls how the dealer's cars are categorized on the **Syarah.com frontend**:

- When toggled **ON**: All the dealer's active posts are batch-updated to display under the "Individual Sellers" (أفراد) category
- When toggled **OFF**: Posts are moved back to the standard dealer category
- The change is applied via an afterSave hook that mass-updates all related `c_post_online` records

---

### Enable Finance Email vs Enable SOL Finance

These are **two different flags** with very different purposes:

| Field | AR Label | DB Column | Controls |
|-------|----------|-----------|----------|
| **Enable Finance Email** | إرسال طلبات التمويل | `enable_finance_email` | **Notification** — whether to send finance request notifications to the dealer's email |
| **Enable SOL Finance** | *(English-only label)* | `enable_finance` | **Financing Eligibility** — whether vehicles under this dealer accept SOL financing |

#### `enable_finance_email` — Finance Email Notifications
- When checked, a text field appears for entering the **finance email** address
- When a finance request is submitted for this dealer's cars, a notification email is sent to that address
- ⚠️ This does **NOT** determine whether vehicles accept financing — it's only a notification preference

#### `enable_finance` — Enable SOL Finance (The Actual Financing Gate)
- This is the flag that **determines whether used cars under this dealer are eligible for SOL financing**
- The system checks: `(!$post->is_new && $post->dealer && $post->dealer->enable_finance)` to determine if a used car can be financed
- When toggled, an afterSave hook recalculates finance equations (monthly installment, first payment, last payment, installment period) for all the dealer's active cars
- Changes are logged to track enable_finance toggling for audit

> **Summary:** `enable_finance` (Enable SOL Finance) = the financing eligibility gate. `enable_finance_email` (إرسال طلبات التمويل) = just email notifications.

---

### Can Reserve New Cars

| Field | DB Column | Purpose |
|-------|-----------|---------|
| **Can Reserve New Cars** | `can_reserve_new_cars` | Controls whether post reservation/ordering checks **ERP inventory quantity** instead of simple reservation |

When this flag is **enabled** for a dealer:

1. **ERP Quantity Check** — When a customer places an order/reservation on a car from this dealer, the system checks the available quantity from ERP rather than simply marking it as reserved
2. **Document Type Impact** — Affects the document type options available during order processing (both cash and finance orders use `!$order->post->dealer->can_reserve_new_cars` to determine document requirements)
3. **Irreversible** — Once enabled, this checkbox is **permanently locked** (disabled in the UI) and cannot be turned off. This is enforced in the form: `'disabled' => $model->can_reserve_new_cars == 1`
4. **Default**: `false` (added via migration `m250710_074527`)

> **In simple terms:** For dealers with this flag ON, the system doesn't just mark a car as "reserved" — it validates against actual ERP stock quantities before confirming the reservation.

---

### Invoice Type Auto-Calculation Logic

The invoice type changes automatically based on two checkboxes:

| Owned by Syarah | Is Individuals Dealer | Auto Invoice Type |
|----------------|----------------------|-------------------|
| ✅ | ❌ | Taxable (ضريبية) |
| ✅ | ✅ | Profit Margin (هامش الربح) |
| ❌ | Any | Profit Margin (هامش الربح) |

A warning banner appears: *"Based on the property update, the invoice type has been automatically changed to [type]. You can manually adjust it before saving."*

---

### Location Fields (Edit Only)

These fields appear only when editing an existing dealer (not on create):

| Field | Description |
|-------|-------------|
| **Location Latitude** | GPS latitude coordinate |
| **Location Longitude** | GPS longitude coordinate |
| **"Get My Location" Button** | Auto-fills lat/lng using the browser's geolocation API |

### Image Uploads (Edit Only)

| Image Type | When Visible | Description |
|------------|-------------|-------------|
| **Dealer Image** | Always (on edit) | Main dealer showroom photo. Uploading replaces the old image |
| **Header OEM Image** | Only for OEM (وكالة) type dealers | Banner/header image for the agency page |
| **Logo OEM Image** | Only for OEM (وكالة) type dealers | Logo image for the agency |

**Accepted formats:** JPG, GIF, JPEG, PNG, JFIF, WebP

Images are uploaded directly to **Amazon S3** via async AJAX upload.

---

## Sales Report

Available from the dealer list via the "Sales Report" action button. This generates a report of all sales activities for the selected dealer.

---

## What Happens When You Save

### Creating a New Dealer
1. Dealer record is created in `c_dealer` table
2. Dealer type defaults to ID 1 if not specified
3. Show Cash Bids and Show Installment Bids default to enabled
4. If created from a subscription context, the subscription ID is linked

### Updating an Existing Dealer
1. All form fields are saved to the database
2. If images are changed, old images are replaced on S3
3. If `enable_finance` is toggled, finance equations are recalculated for all dealer posts
4. If `individuals` is toggled, all posts are batch-updated for display category
5. CRM cache is invalidated for the dealer
6. If status changes to "On-Hold", the SMS warning is triggered
7. If the dealer is linked to ERP, relevant ERP data may be synced

---

## Connected Systems

| System | Integration |
|--------|-------------|
| **Dealers Types Module** | Provides the type dropdown values |
| **Cities Admin / Areas** | Provides city and area dropdown values |
| **ERP (ERPNext)** | Linked via ERP Supplier ID for financial operations. `can_reserve_new_cars` checks ERP quantity. `is_individuals_dealer` routes to specific ERP departments |
| **Amazon S3** | All dealer images are stored and served from S3 |
| **SMS Gateway** | On-Hold status triggers SMS notification to dealer owners |
| **CRM Cache** | Dealer updates invalidate cached CRM data |
| **Syarah.com** | `show_online` controls dealer page visibility. `individuals` controls display category |
| **Moaqib Portal** | `is_individuals_dealer` affects logistics order routing |
| **Inspection App / Photographer App** | `create_online_photographer` gates whether posts from these apps can go online |

---

## Business Rules

1. **City-Area Dependency** — Selecting a city dynamically loads available areas via AJAX. Area field is hidden if no areas exist for the selected city
2. **OEM-Only Fields** — Header image and logo image uploads only appear for dealers with type = OEM (وكالة, type_id = Constants::OEM_TYPE)
3. **SOL Finance Logic** — When `enable_finance` (Enable SOL Finance) is set to Yes, the system calculates monthly installment, first payment, last payment, and installment period for all the dealer's active used cars. This is the **actual financing eligibility gate** — not the `enable_finance_email` checkbox
4. **Irrevocable Reserve** — The `can_reserve_new_cars` checkbox, once enabled, is permanently locked (disabled) and cannot be turned off. It switches the reservation logic from simple post-level reservation to ERP quantity-based validation
5. **Minimum Phone Requirement** — A dealer cannot be set to active without at least one active phone number (enforced in phone deletion validation)
6. **Disabled Type** — Dealer type ID 14 is disabled in the dropdown and cannot be selected for new dealers
7. **`show_online` / `create_online_photographer`** — These fields are purely operational flags. `show_online` gates Syarah.com visibility; `create_online_photographer` gates whether mobile apps (Photographer/Inspection) can push posts online. Neither affects any other business area

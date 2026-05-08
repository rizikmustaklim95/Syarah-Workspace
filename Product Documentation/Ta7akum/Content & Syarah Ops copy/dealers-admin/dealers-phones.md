# Dealers Phones

## What This Page Does

The **Dealers Phones** section manages all phone numbers associated with dealerships in the Syarah platform. Each dealer can have multiple phone numbers with different purposes — owner contact, sales line, customer service, or landline. These phone numbers are critical because they appear on Syarah.com for customer contact, are used for call center routing, and receive system SMS notifications (e.g., when a dealer is put on hold).

Phone numbers are managed from within the **Dealer Admin** form (not as a separate page), but they are documented here as a distinct functional module due to their importance and complex validation rules.

---

## Where to Find It

**Ta7akum → Dealers Admin → Dealer Admin → (Select a Dealer) → Phone Numbers Section**

Phones are also accessible via the dealer's create/edit form as inline records.

---

## Phone Number Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| **Phone** | Text (numeric) | ✅ | The phone number itself (Saudi format) |
| **Dealer ID** | Hidden | ✅ | Auto-linked to the parent dealer record |
| **Is Contact Number** | Integer | ✅ | Whether this phone appears as a contact number on Syarah.com |
| **Is Owner** | Integer | ✅ | Whether this phone belongs to the dealer owner (flag = 1) |
| **Contact Type** | Dropdown | ✅ | Type of contact channel (see Contact Types below) |
| **Active** | Boolean | — | Whether the phone number is currently active |
| **Is Social** | Boolean | ❌ | Whether this is a social media contact number (WhatsApp, etc.) |
| **Phone Type** | Dropdown | ❌ | Links to `PhoneType` reference table |
| **Dealer N Number** | Text | ❌ | Alternative national number format (must be exactly 10 digits) |
| **Contact Details** | Text | ❌ | Additional details about this contact (max 25 characters) |
| **SIM Expiry Date** | Date | ❌ | Expiration date of the SIM card |
| **Bids Number** | Integer | ❌ | Number associated with bid/quote routing |
| **Rank** | Integer | ❌ | Display order ranking |

---

## Contact Types

| Value | Type | Phone Prefix Required |
|-------|------|-----------------------|
| 1 | Mobile (Owner) | Must start with `05` |
| 2 | Mobile (Sales) | Must start with `05` |
| 3 | Mobile (Customer Service) | Must start with `05` |
| 4 | Landline | Must start with `01`, `92`, or `80` |

---

## Phone Validation Rules

### Format Validation
1. **Length:** 9 to 10 digits
2. **Digits only:** No letters or special characters
3. **Arabic numeral conversion:** Arabic numerals (٠١٢٣٤٥٦٧٨٩) are automatically converted to English format

### Prefix Normalisation
The system automatically strips international prefixes before saving:

| Input Format | Normalised To |
|--------------|---------------|
| `00966xxxxxxx` | `0xxxxxxx` |
| `966xxxxxxx` | `0xxxxxxx` |
| `0966xxxxxxx` | `0xxxxxxx` |
| `+966xxxxxxx` | `0xxxxxxx` |

### Contact Type Validation
- **Contact types 1, 2, 3** (mobile): Phone must start with `05`
- **Contact type 4** (landline): Phone must start with `01`, `92`, or `80`

---

## Deletion Protection

A critical business rule prevents the last active phone from being deleted:

> **"المعرض ليس لديه رقم فعال اخر، يرجى اضافه رقم جديد قبل حذف الحالي"**
> *(The dealer has no other active number. Please add a new number before deleting the current one.)*

This validation fires when:
- The phone is being deactivated (`active = 0`)
- The deletion flag is set (`delete = true`)
- The dealer has only 1 or 0 remaining active phones

---

## Owner Phones Display

On the dealer form, all **active owner phones** (`is_owner = 1, active = 1`) are displayed at the top of the form as a concatenated string (separated by `/`).

These are the numbers that receive the SMS notification when a dealer is put on hold.

---

## Audit Trail

Phone number changes are logged in:
- **MongoDB Specified Log** (`MongoSpecifiedLog`) — detailed field-level changes
- **MongoDB Log** (`MongoLog`) — general change log

Logged fields include: `phone`, `is_contact_number`, `dealer_id`, `is_owner`, `contact_type`, `is_social`, `bids_number`, `rank`

---

## Business Rules

1. **At Least One Active Phone** — A dealer must always have at least one active phone number. The system blocks deletion/deactivation of the last one
2. **Automatic Prefix Stripping** — International Saudi prefixes (966, 00966, +966) are automatically normalised to local format (0xx)
3. **Contact Type Determines Prefix** — Mobile types require `05` prefix; landline requires `01`/`92`/`80`
4. **Timestamps** — Every phone record tracks its `updated_at` timestamp automatically on both insert and update
5. **Owner Flag for SMS** — Only phones marked as `is_owner = 1` receive system SMS notifications about the dealer's status changes

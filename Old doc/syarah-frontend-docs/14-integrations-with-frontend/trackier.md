# Trackier — Affiliate Marketing Platform

> **Platform**: [Trackier](https://trackier.com) — Affiliate marketing management  
> **Used by**: Marketing team (Murhaf, Partnership Manager)  
> **Affiliate Portal**: `syarah.trackier.com`  
> **API Endpoint**: `syarah.trackier.co/acquisition`

---

## What Trackier Does

Trackier powers Syarah's **affiliate marketing program**. Influencers, bloggers, and partners earn commissions by referring car buyers. It handles:

- **Affiliate registration** — via `syarah.trackier.com/register.html`
- **Referral tracking** — each affiliate gets a unique ID linked to referral codes
- **Conversion attribution** — backend sends order completions to Trackier's API

---

## Integration Architecture

```
Affiliate visits syarah.com/network
        │
        ▼
Clicks "Register" → syarah.trackier.com/register.html
        │
        ▼
Gets approved → receives Trackier affiliate_id
        │
        ▼
Admin creates referral codes in Ta7akum (linked to affiliate_id)
        │
        ▼
Affiliate shares code → buyer uses it on syarah.com
        │
        ▼
Order completed → Backend POSTs to syarah.trackier.co/acquisition
        │
        ▼
Trackier credits the affiliate → logged in MongoTrackierLog
```

---

## Frontend Integration

### Affiliate Page (`/network`)

**Path**: `src/pages/affiliate/AffiliateComponents/`

5 page sections, all with CTA buttons linking to Trackier registration:

| Component | CTA Link |
|-----------|----------|
| `AffSection1.tsx` (Hero) | `https://syarah.trackier.com/register.html` |
| `AffSection2.tsx` (Benefits) | `https://syarah.trackier.com/register.html` |
| `AffSection3.tsx` (How it works) | `https://syarah.trackier.com/register.html` (×2 links) |
| `AffSection5.tsx` (Bottom CTA) | `https://syarah.trackier.com/register.html` |

- Uses `useFullPageData(PageNamesEnum.PAGE_NAME__AFFILIATE)` for SSR data
- Bilingual via `useTranslation(["web_affiliate_program"])`
- Registration URL is **hardcoded** in all 5 files

> **Note**: No Trackier SDK/pixel is installed on the frontend. Trackier integration is backend-only (server-to-server API conversion postback).

---

## Backend Integration

### Configuration

**File**: `common/config/params.php`

```php
'AffiliateTrackier' => [
    'api_key' => '***',
    'api_url' => 'https://syarah.trackier.co/acquisition'
]
```

### Conversion Sending

**File**: `common/models/OrderCarOnline.php` (lines ~1691–1708)

When an order is completed with a referral code that has a Trackier `affiliate_id`:
1. Reads API key and URL from `AffiliateTrackier` params
2. Sends POST to `https://syarah.trackier.co/acquisition`
3. Logs the full request/response to MongoDB

### API Logging (MongoDB)

**Model**: `common/models/MongoTrackierLog.php`  
**Collection**: `mongo_trackier_log`

| Field | Description |
|-------|-------------|
| `url` | Trackier API URL called |
| `request_body` | JSON body sent |
| `response_status` | HTTP status returned |
| `response_body` | Full response |
| `order_id` | Syarah order ID |
| `referral_code_id` | Referral code that triggered it |
| `created_at` | Timestamp |

### Referral Code Model

**Model**: `common/models/OrderCarOnlineReferralCode.php`

| Field | Label | Description |
|-------|-------|-------------|
| `affiliate_id` | "Trackier - Aff ID" | Affiliate's ID in Trackier (integer, 1–999,999,999) |

---

## Admin Panel (Ta7akum)

### Campaign Referral Code Management

**Admin URL**: `ta7akum.com/campaign-referral-code/index`  
**Controller**: `CampaignReferralCodeController.php`

#### Bulk Code Generation

| Method | Description |
|--------|-------------|
| **Manual range** | Set `start_code_number`, `code_number`, code pattern, and `start_affiliate_id` — codes auto-assign incrementing Trackier IDs |
| **CSV upload** | Upload Excel/CSV with code and affiliate_id columns |

Each referral code is linked to a Trackier affiliate via `affiliate_id`, enabling conversion attribution when the code is redeemed.

---

## Two Trackier Domains

| Domain | Purpose |
|--------|---------|
| `syarah.trackier.com` | Affiliate portal (registration, dashboard, reports) |
| `syarah.trackier.co` | API endpoint (conversion postbacks via `/acquisition`) |

---

## Codebase Reference

### Backend (`syarah` repo)

| File | Purpose |
|------|---------|
| `common/config/params.php` | `AffiliateTrackier` config |
| `common/models/OrderCarOnline.php` | Sends conversion to Trackier |
| `common/models/MongoTrackierLog.php` | MongoDB logging model |
| `common/models/OrderCarOnlineReferralCode.php` | Referral code with `affiliate_id` |
| `dashboard/controllers/CampaignReferralCodeController.php` | Admin CRUD for referral codes |
| `dashboard/views/campaign-referral-code/bulk_referral_codes.php` | Bulk code generation view |

### Frontend (`syarah_react` repo)

| File | Purpose |
|------|---------|
| `src/pages/affiliate/AffiliateComponents/AffSection1/` | Hero with Trackier registration link |
| `src/pages/affiliate/AffiliateComponents/AffSection2/` | Benefits with registration link |
| `src/pages/affiliate/AffiliateComponents/AffSection3/` | How-it-works with registration links |
| `src/pages/affiliate/AffiliateComponents/AffSection5/` | Bottom CTA with registration link |

---

> **See also**: [Affiliate Program (customer-facing page)](../../08-marketing-surfaces/affiliate-program.md) · [Marketing Features Walkthrough](../../../ta7akum-docs/marketing-features-walkthrough.md)

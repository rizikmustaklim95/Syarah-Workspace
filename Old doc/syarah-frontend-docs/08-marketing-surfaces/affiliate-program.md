# Affiliate Program

> **URLs**: `/network`, `/تسويق_بالعمولة`  
> **What the customer sees**: Syarah's **affiliate marketing program** — earn commissions by referring car buyers.  
> **Powered by**: [Trackier](https://trackier.com) (affiliate marketing platform)

---

## Program Details

| Aspect | Description |
|--------|-------------|
| **Who** | Influencers, bloggers, and partners |
| **How** | Get a unique affiliate link, share it, earn on sales |
| **Tracking** | Clicks and conversions tracked per affiliate via Trackier |
| **Payout** | Commission per completed sale |
| **Registration** | All CTAs link to `https://syarah.trackier.com/register.html` |

---

## Page Structure

The affiliate page is built from 5 React sections (`src/pages/affiliate/AffiliateComponents/`):

| Section | Component | Content |
|---------|-----------|---------|
| Hero | `AffSection1.tsx` | Program headline, intro text, register CTA |
| Benefits | `AffSection2.tsx` | Why join, register CTA |
| How It Works | `AffSection3.tsx` | Step-by-step guide, register CTAs (×2) |
| (Section 4) | `AffSection4.tsx` | Additional content |
| Bottom CTA | `AffSection5.tsx` | Final registration CTA |

- SSR with `affiliateFullPageData` for SEO
- Bilingual via `useTranslation(["web_affiliate_program"])`
- Image URL served from backend API

---

## Trackier Integration

The affiliate program is fully powered by **Trackier**:

| Touchpoint | How Trackier is used |
|------------|---------------------|
| **Registration** | All "Register" buttons link to `syarah.trackier.com/register.html` |
| **Affiliate IDs** | Each affiliate gets a Trackier ID, linked to referral codes in Ta7akum |
| **Conversion tracking** | Backend sends order completions to `syarah.trackier.co/acquisition` |
| **Logging** | All API calls logged in MongoDB (`mongo_trackier_log`) |

> **Full integration details**: [Trackier Integration Doc](../14-integrations-with-frontend/trackier.md)

---

## Dual URL

Available in both Arabic (`/تسويق_بالعمولة`) and English (`/network`) — same page, different URLs for localization.

---

> **Parent**: [← Marketing Surfaces](../README.md)

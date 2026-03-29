# URL Shortener Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The URL Shortener Service creates **short, trackable links** for use in SMS messages, WhatsApp notifications, and marketing campaigns. Instead of sending a customer a 100-character URL, it generates a short link like `s.syarah.com/x3k`.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | SMS messages have character limits — short URLs save space and look cleaner |
| **Who uses it?** | Notifications Service (OTP/SMS), Marketing team (campaigns) |
| **What problem does it solve?** | Long URLs in SMS are ugly, eat character limits, and can't be tracked — short URLs solve all three |

---

## Key Features

| Feature | Description |
|---------|-------------|
| **Short URL generation** | Creates concise, memorable short links |
| **Click tracking** | Records when and how many times a link is clicked |
| **Custom slugs** | Optional custom short codes for branded campaigns |
| **Redirect** | Seamlessly redirects to the original long URL |

---

## Common Use Cases

| Use Case | Example |
|----------|---------|
| **OTP verification links** | `s.syarah.com/verify123` → verification page |
| **Car listing share** | `s.syarah.com/toyota2024` → specific car listing |
| **Marketing campaigns** | `s.syarah.com/eid-sale` → campaign landing page |
| **Payment links** | `s.syarah.com/pay-xyz` → payment page |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Analytics** | Click data enables campaign performance measurement |
| **SMS cost savings** | Shorter URLs = fewer SMS characters = lower cost when SMS segments are reduced |
| **Reliability** | Critical dependency for notifications — if down, SMS links don't work |

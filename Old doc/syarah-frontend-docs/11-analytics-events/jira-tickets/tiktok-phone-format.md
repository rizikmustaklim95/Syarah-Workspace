# TikTok Ads — Phone Number Invalid Format

---

## TITLE: [Frontend] Add Phone Number (E.164 Format) to TikTok-Tracked Events (Web)

### Description
> As the marketing team, we need phone number sent in E.164 format on all TikTok-tracked events so that TikTok can match users for attribution and conversion tracking.

TikTok reports "Phone number is not valid in your event data." Currently none of the affected events send the phone number. When the user is logged in, we have their phone — it needs to be added as a `phone` parameter in E.164 format (e.g., `+966512345678`).

**Affected events and current params:**

| TikTok Event | Our Event | Has `phone`? | Has `user_id`? |
|---|---|---|---|
| View Content | `view_post` | ❌ | ❌ |
| Search | `search` | ❌ | ❌ |
| Add to Wishlist | `add_favorite` | ❌ | ❌ |
| Login | `user_login` | ❌ | ✅ |
| Complete Registration | `user_signup` | ❌ | ✅ |
| Add to Cart | `checkout` / `book_car` | ❌ | ❌ |
| Contact | `online_contact` | ❌ | ❌ |
| Submit Form | `cash_form_submit` / `finance_form_submit` | ❌ | ❌ |
| Initiate Checkout | `checkout` | ❌ | ❌ |

**Required format:** E.164 — `+966XXXXXXXXX` (no spaces, no dashes, includes country code)

Must NOT send placeholder values like `null`, `undefined`, `000-000-0000`

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Frontend** | All events listed above — add `phone` parameter to dataLayer / GTM |

### UAC
- [ ] All 9 events above include `phone` in E.164 format when user is logged in
- [ ] Phone is NOT sent when user is not logged in
- [ ] Phone is NOT sent as `null`, `undefined`, empty, or placeholder values
- [ ] Format verified: starts with `+966`, followed by 9 digits, no spaces or dashes
- [ ] Verified on TikTok Ads Events Manager — phone validation error resolved

### Out of Scope
- Mobile app (TikTok tracking is via Adjust on mobile)
- Adding new events
- Fixing the event_id deduplication issue (separate ticket)

### Dependencies
- None

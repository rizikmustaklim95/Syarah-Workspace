# Adjust Purchase Event — Missing user_id

---

## TITLE: [Mobile] Fix Missing user_id on Adjust Purchase Events (App)

### Description
> As the marketing team, we need `user_id` sent with purchase events on Adjust so that revenue data is correctly attributed back to advertising platforms.

The `cash_order_submit` (purchase) event fires on Adjust but `user_id` is missing. This means ad platforms (Google, TikTok, Meta, etc.) cannot match conversions to the users they brought in, causing inaccurate ROAS reporting.

**Affected event:** `cash_order_submit`

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | Adjust SDK adapter in KMP analytics layer — `user_id` not sent as session parameter |

### UAC
- [ ] All purchase events on Adjust include `user_id` when user is logged in
- [ ] Verified on Adjust dashboard that `user_id` appears on test purchase events
- [ ] Verified on both iOS and Android
- [ ] No regression on existing Adjust event tracking

### Out of Scope
- Non-purchase events on Adjust
- Web-side ad attribution

### Dependencies
- None

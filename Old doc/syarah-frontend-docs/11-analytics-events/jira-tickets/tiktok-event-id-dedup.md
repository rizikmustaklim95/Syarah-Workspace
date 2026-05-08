# TikTok Ads — Event ID Deduplication Investigation

---

## TITLE: [Frontend] Investigate TikTok Event ID Deduplication Mismatch (Web)

### Description
> As the marketing team, we need the TikTok event_id deduplication issue investigated on web so that conversions are not double-counted.

TikTok reports <80% dedup rate on 4 events. Browser pixel and server Events API are sending mismatched `event_id` values for the same user action.

**Event Mapping:**

| TikTok Event | Our Event(s) |
|---|---|
| Submit Form | `cash_form_submit`, `finance_form_submit`, `online_contact` |
| View Content | `car_view` |
| Purchase | `cash_order_submit`, `finance_order_submit`, `tamara_order_submit`, `amwal_order_submit`, `tabby_order_submit` |
| Add to Cart | `checkout`, `book_car` |

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Frontend** | TikTok Pixel (loaded via GTM) |
| **Backend** | TikTok server-side Events API |

### UAC
- [ ] Root cause of event_id mismatch is identified
- [ ] Event mapping between TikTok and our events is confirmed
- [ ] Fix proposed and documented
- [ ] After fix: dedup rate ≥ 80% on TikTok Ads dashboard for all 4 events

### Out of Scope
- Mobile app TikTok tracking (separate ticket)
- Adding new TikTok events

### Dependencies
- GTM container access (from Reham)
- TikTok Ads Events Manager access

---

## TITLE: [Mobile] Investigate TikTok Event ID Deduplication Mismatch (App)

### Description
> As the marketing team, we need to verify whether TikTok events on the mobile app are causing duplicate conversions alongside server events.

Check if Adjust forwards events to TikTok and whether those overlap with server-side Events API, causing double-counting on the same 4 events.

**Event Mapping:**

| TikTok Event | Our Event(s) |
|---|---|
| Submit Form | `cash_form_submit`, `finance_form_submit`, `online_contact` |
| View Content | `car_view` |
| Purchase | `cash_order_submit`, `finance_order_submit`, `tamara_order_submit`, `amwal_order_submit`, `tabby_order_submit` |
| Add to Cart | `checkout`, `book_car` |

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | Adjust SDK — TikTok event forwarding |

### UAC
- [ ] Confirmed whether Adjust forwards events to TikTok
- [ ] If yes — identified which events and whether `event_id` is included
- [ ] Checked for overlap with server-side Events API
- [ ] Findings documented and fix proposed

### Out of Scope
- Web/GTM investigation (separate ticket)
- Adding new events to Adjust

### Dependencies
- Adjust dashboard access
- TikTok Ads Events Manager access

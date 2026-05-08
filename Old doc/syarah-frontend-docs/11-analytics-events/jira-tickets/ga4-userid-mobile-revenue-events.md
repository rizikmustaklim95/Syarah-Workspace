# GA4 user_id Missing on Key Mobile Events

---

## TITLE: [Mobile] Add user_id to GA4 Events Affecting Revenue & Attribution

### Description
> As the marketing team, we need `user_id` added to specific GA4 events on mobile so that revenue, conversion, and attribution data can be tied to individual users.

These events fire on GA4 but `user_id` is missing, breaking user-level reporting and attribution.

**Affected events:**
- `cash_form_submit`
- `sell_car_appointment_select`
- `sell_car_appointment_book`
- `sell_car_started`

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | GA4 (Firebase) event mappers for the 4 listed events — iOS and Android |

### UAC
- [ ] `cash_form_submit` includes `user_id` on iOS and Android
- [ ] `sell_car_appointment_select` includes `user_id` on iOS and Android
- [ ] `sell_car_appointment_book` includes `user_id` on iOS and Android
- [ ] `sell_car_started` includes `user_id` on iOS and Android
- [ ] `user_id` is omitted when user is not logged in (not sent as empty/null)
- [ ] Verified on GA4 DebugView for both platforms

### Out of Scope
- Web GA4 events
- Other mobile events not listed above

### Dependencies
- None

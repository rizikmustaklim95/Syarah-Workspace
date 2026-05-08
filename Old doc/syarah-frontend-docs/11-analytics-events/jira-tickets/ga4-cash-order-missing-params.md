# GA4 cash_order_submit — Empty Parameter Values

---

## TITLE: [Frontend] Fix cash_order_submit Empty Parameters on GA4 (Web)

### Description
> As the marketing team, we need `cash_order_submit` parameters to always have values so that revenue and conversion data is complete in GA4.

The event has the correct parameters defined, but `payment_status`, `response_code`, and `response_message` may be empty at the time the event fires. This results in incomplete data in GA4.

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Frontend** | `cash_order_submit` event — parameters sent with empty values |

### UAC
- [ ] `payment_status` is populated on every `cash_order_submit` event
- [ ] `response_code` is populated on every `cash_order_submit` event
- [ ] `response_message` is populated on every `cash_order_submit` event
- [ ] If a value is genuinely unavailable, a fallback value is sent (e.g., "unknown") instead of empty
- [ ] Verified on GA4 DebugView

### Out of Scope
- Mobile app (separate ticket)
- Adding new parameters

### Dependencies
- None

---

## TITLE: [Mobile] Fix cash_order_submit Empty Parameters on GA4 (App)

### Description
> As the marketing team, we need `cash_order_submit` parameters to always have values on iOS and Android so that revenue and conversion data is complete in GA4.

The event has the correct parameters defined, but `payment_status`, `response_code`, and `response_message` may be empty at the time the event fires. This results in incomplete data in GA4.

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | `cash_order_submit` event mapper — iOS and Android |

### UAC
- [ ] `payment_status` is populated on every `cash_order_submit` on iOS
- [ ] `payment_status` is populated on every `cash_order_submit` on Android
- [ ] `response_code` is populated on both platforms
- [ ] `response_message` is populated on both platforms
- [ ] If a value is genuinely unavailable, a fallback value is sent instead of empty
- [ ] Verified on GA4 DebugView for both platforms

### Out of Scope
- Web (separate ticket)
- Adding new parameters

### Dependencies
- None

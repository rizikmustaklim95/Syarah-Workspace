# GA4 tamara_order_submit — Late Timestamp / Missing Parameters

---

## TITLE: [Frontend] Investigate tamara_order_submit Late Timestamp on GA4 (Web)

### Description
> As the marketing team, we need `tamara_order_submit` to fire at the correct time with all parameters so that GA4 receives valid conversion data.

The `tamara_order_submit` event reaches GA4 too late — GA4 returns the error: **"The timestamp you shared is too late. This could be because you haven't specified a timezone."** Because the event arrives late, the parameters are not being sent/received correctly.

This likely happens because the Tamara payment flow redirects the user to Tamara's external page, and by the time the user returns to Syarah, the event fires with a stale or missing timestamp.

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Frontend** | `tamara_order_submit` event — fires too late after Tamara redirect, timestamp/timezone issue |

### UAC
- [ ] Root cause of the late timestamp identified and documented
- [ ] Confirmed whether the issue is timezone, redirect delay, or event firing logic
- [ ] Identified which parameters are missing/empty due to late firing
- [ ] Fix proposed and documented

### Out of Scope
- Mobile app (separate ticket)
- Other order events (cash, finance)

### Dependencies
- None

---

## TITLE: [Mobile] Investigate tamara_order_submit Late Timestamp on GA4 (App)

### Description
> As the marketing team, we need `tamara_order_submit` to fire at the correct time with all parameters on iOS and Android so that GA4 receives valid conversion data.

The `tamara_order_submit` event reaches GA4 too late — GA4 returns the error: **"The timestamp you shared is too late. This could be because you haven't specified a timezone."** Because the event arrives late, the parameters are not being sent/received correctly.

On mobile, the Tamara flow opens an in-app browser/webview. The event may fire too late when the user returns to the app.

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | `tamara_order_submit` event in KMP analytics layer — iOS and Android |

### UAC
- [ ] Root cause of the late timestamp identified on both iOS and Android
- [ ] Confirmed whether the issue is timezone, webview return delay, or event firing logic
- [ ] Identified which parameters are missing/empty due to late firing
- [ ] Fix proposed and documented

### Out of Scope
- Web (separate ticket)
- Other order events (cash, finance)

### Dependencies
- None

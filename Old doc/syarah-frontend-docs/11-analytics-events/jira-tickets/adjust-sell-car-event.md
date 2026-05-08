# Adjust — Missing Sell Your Car Event

---

## TITLE: [Mobile] Add sell_car_appointment_book Event to Adjust

### Description
> As the marketing team, we need the Sell Your Car completion event tracked on Adjust so that we can attribute sell-car leads to advertising campaigns.

The `sell_car_appointment_book` event (user completes the sell-car flow and submits the final form) is not sent to Adjust. It needs to fire with event token `pqkid3`.

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | Adjust adapter — add `sell_car_appointment_book` with event token `pqkid3` |

### UAC
- [ ] `sell_car_appointment_book` fires on Adjust when user completes the sell-car form on iOS
- [ ] `sell_car_appointment_book` fires on Adjust when user completes the sell-car form on Android
- [ ] Event token `pqkid3` is used
- [ ] Verified on Adjust dashboard that the event appears with correct data

### Out of Scope
- Other sell-car events (started, details, contact)
- Web tracking

### Dependencies
- None

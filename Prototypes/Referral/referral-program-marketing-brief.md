# Referral Program Enhancement — Marketing Brief

**From:** Product Team · **Date:** April 20, 2026

---

## What Are We Doing?

We're rebuilding the referral program experience from the ground up. The current referral code is hidden deep inside order tracking, customers can't track their rewards, and Finance spends hours every week on manual payouts. We're fixing all of this.

---

## What Will Change for the Customer?

### Before
- Referral code is buried inside order tracking (3 taps deep)
- Can only copy the code — no sharing buttons
- No idea if their reward is being processed
- Support agent has to call them to collect bank details
- No notifications at any stage

### After
- **Referral Hub** — one tap from "My Account" to see everything
- **Share buttons** — WhatsApp, SMS, and more with a pre-written message
- **Reward tracker** — see exactly where each reward stands (Pending → Eligible → Requested → Paid)
- **Bank certificate upload** — customer uploads their bank certificate from the app; we extract the IBAN and National ID automatically
- **"Request Payout" button** — customer initiates their own payout (no more waiting for agents)
- **5 notifications** — from "someone used your code" all the way to "money transferred to your account"

---

## Important Rule: 10-Day Return Window

Since Syarah offers a 10-day return policy, the referral reward does **not** become eligible until 10 days after delivery — and only if the car is not returned. This protects us from paying out rewards on returned vehicles.

---

## How Payouts Will Work

```
Customer earns reward
    → 10-day return window passes
        → Customer taps "Request Payout" in the app
            → Request appears in ERPNext
                → Accounting team approves and processes payment
                    → Customer receives money in their bank account
```

> **Key change:** The customer requests their own payout. We no longer manually chase customers for bank details or process payouts through Excel.

---

## What Marketing Will See in Ta7akum

### New Dashboard (Marketing → Referral Program)
- **Funnel:** Active codes → Codes used → Orders completed → Rewards paid
- **Conversion rate:** How many code uses actually resulted in delivered orders
- **Top referrers:** Ranked by conversions and earnings
- **Program cost:** Total SAR paid out
- **Payout speed:** Average days from eligibility to payment

### Enhanced Reward List
- All 6 reward statuses visible (was 3)
- New column showing if the customer uploaded their bank certificate
- Return window countdown for pending rewards
- Payout request timestamp

### New Code Performance View
- Per-code analytics: how many times shared, used, and converted
- Helps identify which referrers are most effective

---

## Questions for Marketing (Please Confirm)

> [!IMPORTANT]
> We need answers to these questions before we finalize the design:

1. **Eligibility scope** — We're assuming the referral code will only work for **cash orders on used cars**. Can you confirm?

2. **Code types** — What's the difference between the referral code that all users can share vs. the code that appears after a cash purchase? Are these the same code, or two different code types with different rules?

3. **Referee reward** — What exactly does the friend (referee) get when they use the referrer's code? Is it a cash discount on the car price? A fixed amount or percentage?

4. **BNPL / Finance orders** — Currently, promo codes only work on cash orders. What should happen if the referee tries to use a referral code on a BNPL or finance order? Should it be blocked, or do we need to support it?

5. **Ta7akum dashboard** — We've proposed a dashboard with funnel metrics, reward tracking, and code performance analytics (see section above). What specifically do you need to see? Any metrics or views we're missing?

---

## What Accounting Needs to Decide

> [!IMPORTANT]
> **Action required from Marketing:** Please coordinate with the Accounting team to confirm the following before we start building the payout module:

1. **Approval workflow** — We propose: Accountant creates a payout batch → Finance Manager approves → payments are processed automatically. Is this acceptable?

2. **Expense account** — Which GL account should referral payouts be charged to? A new "Referral Rewards Expense" account, or the existing marketing expense account?

3. **Batch frequency** — Should payouts be batched daily or weekly?

4. **Journal entries** — One summarized entry per batch, or one entry per individual reward?

5. **Compliance** — Is the bank certificate (with extracted National ID) sufficient for financial compliance, or do they need additional KYC documentation?

These answers directly impact how we build the ERPNext integration. We cannot finalize the technical design without them.

---

*Questions? Reach out to Rizik (Product).*

# Referral Program — Phase 1 PRD

**Owner:** Rizik · **Date:** April 20, 2026 · **Status:** Draft

---

## 1. Executive Summary

**Problem:** Our referral program exists but barely works. The referral code is buried 3 levels deep in a WebView, customers have zero visibility into their reward status, support agents manually call customers to collect IBAN numbers, and Finance processes payouts through Excel exports. There are no notifications, no self-service, and no way for a customer to request their own payout.

**Solution:** Build a native Referral Hub inside the Account screen, let customers upload their bank certificate (auto-extracting IBAN + National ID), enable user-initiated payout requests, automate Finance processing through ERPNext, and keep customers informed with 5 lifecycle notifications.

**Key Design Decisions:**
- **10-day return window** — reward only becomes eligible after the buyer's return period expires (no payouts on returned cars)
- **File-only IBAN** — no manual text entry; customer uploads bank certificate, system extracts IBAN + National ID via OCR
- **User-initiated payouts** — customer presses "Request Payout" in the app; replaces the agent-driven process entirely
- **Ta7akum = customer APIs + marketing analytics. ERPNext = payout processing.** No separate "backend."

---

## 2. What Changes

### For the Customer

| Today | After Phase 1 |
|-------|---------------|
| Referral code buried in order tracking WebView | **Referral Hub** — one tap from Account menu |
| Copy button only | **Native share sheet** — WhatsApp, SMS, Twitter/X |
| No reward visibility | **Reward tracker** with 5 status states |
| No way to request payout | **"Request Payout" button** per eligible reward |
| Support agent calls to collect IBAN | **Bank certificate upload** with auto-extraction |
| Zero notifications | **5 lifecycle notifications** (code used → reward paid) |
| No understanding of program rules | **"How it works"** 4-step guide |

### For Marketing (Ta7akum)

| Today | After Phase 1 |
|-------|---------------|
| Basic reward list (3 statuses) | **6 status states** + bank certificate column + payout request timestamp |
| No funnel visibility | **Referral Dashboard** — shares → usage → delivery → payout funnel |
| No per-code analytics | **Code Performance** view — conversion rates per code |

### For Finance (ERPNext)

| Today | After Phase 1 |
|-------|---------------|
| Excel export + manual bank transfers | **Referral Payout Batch** — batch approval + auto-OPR creation |
| Agent-collected IBAN (error-prone) | **Verified IBAN** extracted from bank certificate with National ID |
| No referral-specific reporting | **Referral Reward doctype** with full audit trail |

---

## 3. Workflows

### 3.1 Referral Lifecycle

```mermaid
graph TD
    A["Customer shares code"] --> B["Friend uses code at checkout"]
    B --> C["Order confirmed"]
    C --> D["🔔 N1: 'Someone used your code!'"]
    D --> E{"Car delivered?"}
    E -->|No| F["⏳ PENDING"]
    E -->|Yes| G["📅 10-day return window"]
    G --> H{"Returned?"}
    H -->|Yes| I["❌ CANCELLED"]
    H -->|"No return in 10 days"| J["✅ ELIGIBLE"]
    J --> K["🔔 N2: 'You earned 500 SAR!'"]
    K --> L{"Certificate uploaded?"}
    L -->|No| M["🔔 N3: 'Upload certificate'"]
    M --> N["Upload bank certificate → OCR"]
    L -->|Yes| O["Customer taps 'Request Payout'"]
    N --> O
    O --> P["📨 REQUESTED"]
    P --> Q["Accountant approves batch in ERPNext"]
    Q --> R["🔔 N4: 'Reward approved'"]
    R --> S["OPR payment processed"]
    S --> T["✅ PAID"]
    T --> U["🔔 N5: '500 SAR transferred!'"]

    style I fill:#FEE2E2,color:#991B1B
    style J fill:#D1FAE5,color:#065F46
    style T fill:#D1FAE5,color:#065F46
```

### 3.2 Reward States

```mermaid
stateDiagram-v2
    [*] --> Pending : Code used + order confirmed
    Pending --> Eligible : Delivered + 10 days passed
    Eligible --> Requested : Customer requests payout
    Requested --> Approved : Accountant approves batch
    Approved --> Paid : Payment completed
    Pending --> Cancelled : Order cancelled / car returned
```

| State | Arabic | Who Triggers | Next Action |
|-------|--------|-------------|-------------|
| Pending | بانتظار التسليم | System | Wait for delivery + 10 days |
| Eligible | مؤهلة للصرف | System | Customer requests payout |
| Requested | طلب صرف | Customer | Accountant reviews |
| Approved | تمت الموافقة | Finance | Payment processes |
| Paid | مدفوعة | System | Done |
| Cancelled | ملغية | System | Done |

### 3.3 Payout Request → ERPNext Processing

This is the flow the **Accounting team must approve** before we build it.

```mermaid
sequenceDiagram
    participant APP as 📱 Customer
    participant T7 as Ta7akum
    participant SYNC as Sync Job (15 min)
    participant ERP as ERPNext
    participant ACC as Accountant
    participant MGR as Finance Manager
    participant BANK as Bank

    APP->>T7: "Request Payout" (reward #123)
    T7->>T7: Status → Requested

    SYNC->>ERP: Create Referral Reward doctype

    ACC->>ERP: Create Payout Batch (select rewards)
    ACC->>ERP: Submit batch
    MGR->>ERP: Approve batch
    ERP->>ERP: Auto-create OPR per reward
    ERP->>T7: Webhook → "Approved"
    T7->>APP: 🔔 N4

    ACC->>BANK: Export SARIE file → bank portal
    ACC->>ERP: Mark OPRs as Paid
    ERP->>T7: Webhook → "Paid"
    T7->>APP: 🔔 N5
```

**ERPNext doctypes needed:**

| Doctype | Purpose | Key Fields |
|---------|---------|------------|
| **Referral Reward** | One record per reward, synced from MySQL | customer, referee, amount, IBAN, National ID, certificate (attached), status, order ref |
| **Referral Payout Batch** | Groups rewards for batch payment | date, rewards (child table), total amount, status (Draft → Submitted → Approved → Processed) |

**Approval workflow:** Accountant submits → Finance Manager approves → OPRs auto-created → Accountant processes payments.

> [!WARNING]
> **For Accounting team:** Please confirm (1) which GL expense account to use, (2) whether each batch should generate one Journal Entry or one per reward, and (3) the approval workflow above.

### 3.4 Bank Certificate Upload (OCR)

No manual IBAN entry. Customer uploads their bank certificate; system extracts the data.

```mermaid
graph TD
    A["Customer taps 'Upload Certificate'"] --> B{"Camera or File?"}
    B -->|Camera| C["📷 Capture photo"]
    B -->|File| D["📁 Select PDF/JPG/PNG"]
    C --> E["OCR extracts IBAN + National ID"]
    D --> E
    E --> F{"Extraction OK?"}
    F -->|No| G["Error → retry"]
    F -->|Yes| H["Preview: IBAN + ID + Bank Name"]
    H --> I["Customer confirms"]
    I --> J["Validate IBAN via SingleView"]
    J --> K["✅ Saved (encrypted)"]
    G --> A
```

---

## 4. Notifications

| # | When | Channel | Taps → Opens | Message |
|---|------|---------|-------------|---------|
| N1 | Code used | Push | Referral Hub | أحد أصدقائك استخدم كود الإحالة! 🎉 |
| N2 | Reward eligible (after 10 days) | Push + SMS + WhatsApp | Eligible tab | مبروك! كسبت {AMT} ر.س من إحالتك |
| N3 | No certificate (24h after N2) | Push + SMS | Bank details section | ارفع شهادة الآيبان لاستلام المكافأة |
| N4 | Approved | Push + SMS | Reward detail | تمت الموافقة وسيتم تحويلها قريباً |
| N5 | Paid | Push + SMS + WhatsApp | Paid tab | ✅ تم تحويل {AMT} ر.س لحسابك |

**Deep links:** `syarah://referral-hub`, `?tab=eligible`, `?section=bank-details`, `?reward={id}`, `?tab=paid`

---

## 5. Operations

### Marketing (Ta7akum)

**Dashboard** — new screen under Marketing → Referral Program:

| Metric | What it shows |
|--------|---------------|
| Active codes / Codes used / Orders completed | Funnel |
| Conversion rate | Delivered ÷ Used |
| Rewards by status | Eligible / Requested / Approved / Paid / Cancelled |
| Total SAR paid | Program cost |
| Avg. payout cycle | Days from eligible → paid |
| Top referrers | Ranked by conversions |

**Reward list** — enhanced existing screen:
- Status column: 6 states (was 3)
- New columns: Bank Certificate (✅/❌), Payout Requested date, Return Window countdown
- Reward detail: embedded certificate preview + extracted IBAN + National ID

**Code Performance** — new per-code analytics view: shares, usage, conversions, earnings.

### Finance (ERPNext)

The Accounting team's workflow:
1. **Review**: Open Referral Payout Batch → see all "Requested" rewards with IBAN, certificate, amount
2. **Approve**: Submit batch → Finance Manager approves
3. **Pay**: System auto-creates OPRs → Accountant exports SARIE file → uploads to bank → marks as Paid
4. **Track**: Dashboard showing pending, approved, paid totals + average cycle time

---

## 6. Success Metrics

| Metric | Now | Target |
|--------|-----|--------|
| Code sharing rate | ~5% | 15%+ |
| Payout cycle | 30–60 days | < 7 days |
| "Where's my reward?" tickets | ~30% of contacts | < 5% |
| Finance payout workload | ~4 hrs/week | < 30 min/week |
| Referral conversions | Baseline TBD | +50% |

**North Star:** Referral-Attributed Revenue (SAR/month)

---

## 7. Delivery Plan

| Sprint | Scope | Duration |
|--------|-------|----------|
| **Sprint 1** | Foundation — ERPNext doctypes + sync job, bank certificate API + OCR, referral APIs, database migrations, 10-day window job | 2 weeks |
| **Sprint 2** | Referral Hub — native KMP screen (code/share/stats/rewards/certificate upload/payout request), Account entry point, deep links, web redesign | 2 weeks |
| **Sprint 3** | Automation — notifications N1–N5, ERPNext webhooks, OPR auto-creation, Ta7akum dashboard + reward list enhancements, analytics | 2 weeks |

---

## 8. Open Questions

**Marketing — Scope & Eligibility (Blocking):**
1. Referral code eligibility — confirm: **cash orders on used cars only**?
2. What's the difference between the referral code all users can share vs. the code shown after a cash purchase? Same code or different types?
3. What does the referee (friend) get when they use the code? Cash discount? Fixed or percentage?
4. Promo codes currently only work on cash orders. What happens if the referee uses the code on a **BNPL or finance order**? Block it, or support it?
5. Share message copy AR + EN?
6. Hub visible to all users or post-purchase only?
7. What exactly does Marketing need to see in Ta7akum? Any metrics or views missing from our proposal?

**Accounting (Blocking):** (1) GL account for referral expenses? (2) One JE per batch or per reward? (3) 2-level approval (Accountant → Manager) OK? (4) Batch frequency — daily or weekly? (5) Bank certificate + National ID sufficient for compliance?

**Engineering:** (1) OCR service — Google Vision, AWS Textract, or other? (2) Is the 10-day return window configurable? (3) Webhook on monolith or microservice?

---

## Appendix

**Interactive Prototype:** `Product Documentation/Referral/referral-hub-prototype-v1.html`
Demonstrates: Account → Referral Hub navigation, code sharing, reward tracker, payout request modal, bank certificate upload, share sheet.

*Ta7akum = customer-facing APIs + marketing analytics. ERPNext = payout processing. Native KMP + web = customer experience.*

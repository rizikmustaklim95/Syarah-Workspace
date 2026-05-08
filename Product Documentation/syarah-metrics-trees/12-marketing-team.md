# 📢 Marketing Team — Metric Tree

> **Focus Metric**: Traffic Quality & Campaign ROI
> **Ladder**: Higher-quality traffic → More purchase-intent sessions → More orders → Revenue
> **Platform**: Ta7akum

---

## How This Team Affects Revenue

Marketing drives the **top of the funnel** — the raw traffic that enters the Shopping Team's conversion machine. But not all traffic is equal. High-intent users who match available inventory convert at much higher rates. Marketing's job is to attract the *right* users through the *right* channels at the *right* cost.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Channel Inputs"]
        SEM["SEM/Google Ads"]
        SOCIAL["Social Media Ads\n(TikTok, Meta, Snapchat)"]
        REFERRAL_PROG["Referral Program"]
        EMAIL_SMS["Email/SMS Campaigns\n(MoEngage)"]
        BANNERS["Ta7akum Banners &\nLanding Pages"]
        CAMPAIGNS["Promotional Campaigns\n(Popup Ads, Coupons)"]
    end

    subgraph L2["L2 — Traffic Quality"]
        SESSIONS_PAID["Paid Sessions"]
        CPC["Cost per Click"]
        CTR["Ad Click-Through Rate"]
        BOUNCE_RATE["Landing Page Bounce Rate"]
        INTENT_SCORE["Traffic Intent Score\n(Sessions with Browse Events)"]
        REENGAGEMENT["Re-engagement Rate\n(Returning Users)"]
    end

    subgraph L1["L1 — Outcomes"]
        TRAFFIC_VOLUME["Qualified Traffic Volume"]
        CAC["Customer Acquisition Cost"]
        CAMPAIGN_ROI["Campaign ROI"]
    end

    subgraph NSM["Focus Metric"]
        MKT_FM["Traffic Quality\n& Campaign ROI"]
    end

    SEM --> SESSIONS_PAID
    SOCIAL --> SESSIONS_PAID
    REFERRAL_PROG --> SESSIONS_PAID
    EMAIL_SMS --> REENGAGEMENT
    BANNERS --> CTR
    CAMPAIGNS --> CTR

    SESSIONS_PAID --> TRAFFIC_VOLUME
    CPC --> CAC
    CTR --> TRAFFIC_VOLUME
    BOUNCE_RATE --> INTENT_SCORE
    INTENT_SCORE --> TRAFFIC_VOLUME
    REENGAGEMENT --> TRAFFIC_VOLUME

    TRAFFIC_VOLUME --> MKT_FM
    CAC --> MKT_FM
    CAMPAIGN_ROI --> MKT_FM
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Qualified Traffic Volume** | Monthly sessions with ≥1 browse event | — | 🔴 |
| **Customer Acquisition Cost** | Total spend / new customers acquired | — | 🔴 |
| **Campaign ROI** | Revenue attributed / campaign spend | — | 🔴 |
| **Landing Page Bounce Rate** | % single-page sessions from ads | — | 🟡 |
| **Re-engagement Rate** | % users returning within 30 days | — | 🟡 |

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| **→ Shopping** | Traffic volume & quality | Direct input to shopping funnel |
| SEO | Organic vs. paid mix | Cost efficiency |
| Content | Car photos for ad creatives | Ad quality affects CTR |
| Purchasing | Inventory highlights for campaigns | "New arrivals" and segment-specific ads |

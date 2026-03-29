# Marketing Team -- Metric Tree

> **Focus Metric**: Monthly Qualified Sessions (sessions with at least 1 browse event from paid channels)
> **Guardrail**: Customer Acquisition Cost (don't overspend to drive volume)
> **Owner**: Marketing Team Lead
> **Ladder**: Higher-quality traffic -> More purchase-intent sessions -> More orders -> More retained 5-star orders -> North Star
> **Platform**: Ta7akum

---

## How This Team Affects the North Star

Marketing drives the **top of the funnel** -- the raw traffic that enters the Shopping Team's conversion machine. But not all traffic is equal. High-intent users who match available inventory convert at much higher rates. Marketing's job is to attract the *right* users through the *right* channels at the *right* cost.

Monthly Qualified Sessions measures traffic that demonstrates real purchase intent (at least one browse event), filtering out low-quality clicks. More qualified sessions feed the Shopping Team's funnel, which produces orders, which -- when retained past the 10-day trial and rated 5 stars -- become the North Star.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 -- Channel Inputs"]
        SEM["SEM/Google Ads"]
        SOCIAL["Social Media Ads\n(TikTok, Meta, Snapchat)"]
        REFERRAL_PROG["Referral Program"]
        EMAIL_SMS["Email/SMS Campaigns\n(MoEngage)"]
        BANNERS["Ta7akum Banners &\nLanding Pages"]
        CAMPAIGNS["Promotional Campaigns\n(Popup Ads, Coupons)"]
    end

    subgraph L2["L2 -- Traffic Quality"]
        SESSIONS_PAID["Paid Sessions"]
        CPC["Cost per Click"]
        CTR["Ad Click-Through Rate"]
        BOUNCE_RATE["Landing Page Bounce Rate"]
        INTENT_SCORE["Traffic Intent Score\n(Sessions with Browse Events)"]
        REENGAGEMENT["Re-engagement Rate\n(Returning Users)"]
        REFERRAL_SESSIONS["Referral-Driven Sessions"]
        RETARGETING_CR["Retargeting Conversion Rate"]
    end

    subgraph L1["L1 -- Outcomes"]
        TRAFFIC_VOLUME["Qualified Traffic Volume\n(Monthly Qualified Sessions)"]
        CAC["Customer Acquisition Cost\n(GUARDRAIL)"]
        CAMPAIGN_ROI["Campaign ROI"]
    end

    subgraph NSM["North Star Connection"]
        MKT_FM["Monthly Qualified Sessions\n(FOCUS METRIC)"]
        NS["Monthly Retained 5-Star Orders\n(NORTH STAR)"]
    end

    SEM --> SESSIONS_PAID
    SOCIAL --> SESSIONS_PAID
    REFERRAL_PROG --> REFERRAL_SESSIONS
    EMAIL_SMS --> REENGAGEMENT
    BANNERS --> CTR
    CAMPAIGNS --> CTR

    SESSIONS_PAID --> TRAFFIC_VOLUME
    CPC --> CAC
    CTR --> TRAFFIC_VOLUME
    BOUNCE_RATE --> INTENT_SCORE
    INTENT_SCORE --> TRAFFIC_VOLUME
    REENGAGEMENT --> TRAFFIC_VOLUME
    REFERRAL_SESSIONS --> TRAFFIC_VOLUME
    RETARGETING_CR --> TRAFFIC_VOLUME

    TRAFFIC_VOLUME --> MKT_FM
    CAC --> MKT_FM
    CAMPAIGN_ROI --> MKT_FM

    MKT_FM --> NS
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Monthly Qualified Sessions** | Sessions with at least 1 browse event from paid channels | -- | RED |
| **Customer Acquisition Cost** | Total spend / new customers acquired (GUARDRAIL) | -- | RED |
| **Campaign ROI** | Revenue attributed / campaign spend | -- | RED |
| **Landing Page Bounce Rate** | % single-page sessions from ads | -- | YELLOW |
| **Re-engagement Rate** | % users returning within 30 days | -- | YELLOW |
| **Referral-Driven Sessions** | Sessions originating from referral program links | -- | YELLOW |
| **Retargeting Conversion Rate** | % of retargeted users who return and complete a browse event | -- | YELLOW |

---

## Bridging Formula

```
Monthly Total Orders = (Organic Sessions + **Paid Sessions**) x Session->View CR x View->Checkout CR x Checkout->Order CR
                        (SEO)              (MARKETING)          (Shopping)         (Shopping)          (Shopping)

Marketing owns: Paid Sessions (the qualified subset = Monthly Qualified Sessions)

North Star connection:
  Monthly Retained 5-Star Orders = Monthly Total Orders x Retention Rate x 5-Star Rating Rate
  Marketing's Paid Sessions feed -> Monthly Total Orders (the volume lever)
```

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| **-> Shopping** | Traffic volume & quality | Direct input to shopping funnel -- Marketing's qualified sessions are Shopping's raw material |
| **<- SEO** | Organic vs. paid mix | Cost efficiency -- higher organic share reduces paid dependency and lowers blended CAC |
| **<- Content** | Car photos for ad creatives | Ad quality affects CTR -- better creatives from real inventory photos drive higher click rates |
| **<- Purchasing** | Inventory highlights for campaigns | "New arrivals" and segment-specific ads -- campaigns aligned to actual stock convert better |

---

## Additional Tracking

### Referral Program Effectiveness
- Referral-driven session volume (how many sessions come through referral links)
- Referral session qualification rate (% of referral sessions with browse events)
- Referral-to-order conversion rate vs. paid channel conversion rate
- Cost per referral acquisition vs. paid CAC

### Retargeting Performance
- Retargeting audience size (users who browsed but did not order)
- Retargeting conversion rate (% who return and place an order)
- Retargeting cost per re-engaged session vs. fresh acquisition cost
- Time-to-return (avg days between first browse and retargeted return visit)

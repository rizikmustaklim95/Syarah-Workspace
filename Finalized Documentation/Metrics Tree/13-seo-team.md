# SEO Team -- Metric Tree

> **Focus Metric**: Monthly Organic Sessions
> **Guardrail**: Organic Bounce Rate (traffic must be relevant, not just high volume)
> **Owner**: SEO Team Lead
> **Ladder**: Higher rankings -> More free, high-intent traffic -> More orders -> More retained 5-star orders -> North Star
> **Platforms**: Ta7akum, Syarah.com

---

## How This Team Affects the North Star

SEO drives **free, high-intent traffic** -- users who are actively searching for cars to buy. Unlike paid traffic, organic visitors have zero acquisition cost and often higher purchase intent. SEO's work on metadata, structured data, sitemaps, and content optimization directly increases the volume of these users entering the shopping funnel.

Every organic session that enters the funnel has the same downstream path to the North Star as a paid session, but at zero marginal cost. This makes SEO a leverage multiplier: growing organic sessions reduces blended CAC (Marketing's guardrail) while feeding the same Shopping Team conversion machine that produces orders, which -- when retained and rated 5 stars -- become the North Star.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 -- Technical Inputs"]
        META_QUALITY["SEO Metadata Quality\n(Title, Description, H1)"]
        STRUCTURED_DATA["Structured Data\n(Schema.org/Vehicle)"]
        SITEMAP["Sitemap Health & Coverage"]
        URL_STRUCTURE["SEO-Friendly URL Structure"]
        PAGE_SPEED_SEO["Core Web Vitals"]
        INTERNAL_LINKS["Internal Linking Strategy"]
        INDEXATION["Indexation Rate\n(Indexed / Total Pages)"]
    end

    subgraph L2["L2 -- Search Visibility"]
        KEYWORD_RANKINGS["Target Keyword Rankings"]
        SERP_CTR["SERP Click-Through Rate"]
        ORGANIC_IMPRESSIONS["Organic Impressions"]
        FEATURED_SNIPPETS["Featured Snippet Captures"]
        LOCAL_SEO["Local Search Visibility\n(City-Specific Pages)"]
    end

    subgraph L1["L1 -- Outcomes"]
        ORGANIC_SESSIONS["Monthly Organic Sessions\n(FOCUS METRIC)"]
        ORGANIC_SHARE["Organic vs. Paid Traffic Mix"]
        ORGANIC_CR["Organic Traffic Conversion Rate"]
        ORGANIC_BOUNCE["Organic Bounce Rate\n(GUARDRAIL)"]
    end

    subgraph NSM["North Star Connection"]
        SEO_FM["Monthly Organic Sessions\n(FOCUS METRIC)"]
        NS["Monthly Retained 5-Star Orders\n(NORTH STAR)"]
    end

    META_QUALITY --> KEYWORD_RANKINGS
    STRUCTURED_DATA --> FEATURED_SNIPPETS
    SITEMAP --> INDEXATION
    URL_STRUCTURE --> KEYWORD_RANKINGS
    PAGE_SPEED_SEO --> KEYWORD_RANKINGS
    INTERNAL_LINKS --> KEYWORD_RANKINGS
    INDEXATION --> ORGANIC_IMPRESSIONS

    KEYWORD_RANKINGS --> ORGANIC_SESSIONS
    SERP_CTR --> ORGANIC_SESSIONS
    ORGANIC_IMPRESSIONS --> ORGANIC_SESSIONS
    FEATURED_SNIPPETS --> ORGANIC_SESSIONS
    LOCAL_SEO --> ORGANIC_SESSIONS

    ORGANIC_SESSIONS --> SEO_FM
    ORGANIC_SHARE --> SEO_FM
    ORGANIC_CR --> SEO_FM
    ORGANIC_BOUNCE --> SEO_FM

    SEO_FM --> NS
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Monthly Organic Sessions** | Sessions from organic search per month | -- | RED |
| **Target Keyword Rankings** | Number of keywords in top 10 results | -- | RED |
| **Organic vs. Paid Mix** | % of total traffic from organic | -- | YELLOW |
| **Indexation Rate** | % of site pages indexed by Google | >= 95% | YELLOW |
| **Core Web Vitals** | LCP, FID, CLS scores | All green | YELLOW |
| **Organic Conversion Rate** | % organic sessions resulting in order | -- | YELLOW |
| **Organic Bounce Rate** | % single-page organic sessions (GUARDRAIL) | -- | YELLOW |

---

## Bridging Formula

```
Monthly Total Orders = (**Organic Sessions** + Paid Sessions) x Session->View CR x View->Checkout CR x Checkout->Order CR
                        (SEO)                  (Marketing)       (Shopping)         (Shopping)          (Shopping)

SEO owns: Organic Sessions (the free, high-intent traffic volume)

North Star connection:
  Monthly Retained 5-Star Orders = Monthly Total Orders x Retention Rate x 5-Star Rating Rate
  SEO's Organic Sessions feed -> Monthly Total Orders (the volume lever, at zero marginal cost)
```

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| **-> Shopping** | Organic traffic volume | Free sessions into the funnel -- zero acquisition cost traffic for Shopping to convert |
| **<- Marketing** | Organic vs. paid budget balance | SEO reduces paid dependency -- higher organic share lowers blended CAC |
| **<- Content** | Listing content quality | Rich descriptions = better rankings -- unique, detailed listing text improves page authority |
| **<- Shopping Team** | Page speed, technical infrastructure | Core Web Vitals affect rankings -- site performance is an SEO ranking factor |

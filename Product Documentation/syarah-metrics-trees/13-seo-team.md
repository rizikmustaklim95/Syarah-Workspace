# 🔍 SEO Team — Metric Tree

> **Focus Metric**: Organic Traffic & Keyword Rankings
> **Ladder**: Higher rankings → More free, high-intent traffic → More orders → Revenue
> **Platforms**: Ta7akum, Syarah.com

---

## How This Team Affects Revenue

SEO drives **free, high-intent traffic** — users who are actively searching for cars to buy. Unlike paid traffic, organic visitors have zero acquisition cost and often higher purchase intent. SEO's work on metadata, structured data, sitemaps, and content optimization directly increases the volume of these users entering the shopping funnel.

---

## Metric Tree

```mermaid
graph BT
    subgraph L3["L3 — Technical Inputs"]
        META_QUALITY["SEO Metadata Quality\n(Title, Description, H1)"]
        STRUCTURED_DATA["Structured Data\n(Schema.org/Vehicle)"]
        SITEMAP["Sitemap Health & Coverage"]
        URL_STRUCTURE["SEO-Friendly URL Structure"]
        PAGE_SPEED_SEO["Core Web Vitals"]
        INTERNAL_LINKS["Internal Linking Strategy"]
        INDEXATION["Indexation Rate\n(Indexed / Total Pages)"]
    end

    subgraph L2["L2 — Search Visibility"]
        KEYWORD_RANKINGS["Target Keyword Rankings"]
        SERP_CTR["SERP Click-Through Rate"]
        ORGANIC_IMPRESSIONS["Organic Impressions"]
        FEATURED_SNIPPETS["Featured Snippet Captures"]
        LOCAL_SEO["Local Search Visibility\n(City-Specific Pages)"]
    end

    subgraph L1["L1 — Outcomes"]
        ORGANIC_SESSIONS["Organic Sessions"]
        ORGANIC_SHARE["Organic vs. Paid Traffic Mix"]
        ORGANIC_CR["Organic Traffic Conversion Rate"]
    end

    subgraph NSM["Focus Metric"]
        SEO_FM["Organic Traffic &\nKeyword Rankings"]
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
```

---

## KPIs

| KPI | Definition | Target | Priority |
|-----|-----------|--------|:--------:|
| **Organic Sessions** | Monthly sessions from organic search | — | 🔴 |
| **Target Keyword Rankings** | # keywords in top 10 results | — | 🔴 |
| **Organic vs. Paid Mix** | % of total traffic from organic | — | 🟡 |
| **Indexation Rate** | % of site pages indexed by Google | ≥ 95% | 🟡 |
| **Core Web Vitals** | LCP, FID, CLS scores | All green | 🟡 |
| **Organic Conversion Rate** | % organic sessions resulting in order | — | 🟡 |

---

## Cross-Team Dependencies

| From/To Team | Relationship | Impact |
|-------------|-------------|--------|
| **→ Shopping** | Organic traffic volume | Free sessions into the funnel |
| Marketing | Organic vs. paid budget balance | SEO reduces paid dependency |
| Content | Listing content quality | Rich descriptions = better rankings |
| Shopping Team | Page speed, technical infrastructure | Core Web Vitals affect rankings |

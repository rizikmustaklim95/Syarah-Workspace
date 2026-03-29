# Search Service

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026 (code-verified via Syarah MCP)
> **Team**: SE Team

---

## What It Does

The Search Service powers **car search and filtering** on Syarah.com and the KMP mobile app. It acts as a bridge between Syarah's platforms and **Typesense** — a fast, typo-tolerant search engine.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Provides fast, relevant car search results instead of slow database queries |
| **Who uses it?** | Syarah.com frontend, KMP mobile app |
| **What problem does it solve?** | Sub-second search with typo tolerance, faceted filtering, and relevance ranking |

---

## How Search Works

```mermaid
graph LR
    USER["👤 Customer"] --> FE["🖥️ Syarah.com / KMP"]
    FE --> SS["🔎 Search Service"]
    SS --> TS["⚡ Typesense"]
    TS --> SS
    SS --> FE
    FE --> USER
```

| Step | What Happens |
|------|-------------|
| 1 | Customer types a search query or applies filters |
| 2 | Frontend sends request to Search Service |
| 3 | Search Service queries Typesense with configured ranking and filters |
| 4 | Typesense returns matched car results |
| 5 | Search Service formats and returns results to frontend |

---

## Search Capabilities

| Feature | Description |
|---------|-------------|
| **Text search** | Search by make, model, year, or any car attribute |
| **Typo tolerance** | Handles spelling mistakes (e.g., "Toyata" → "Toyota") |
| **Faceted filtering** | Filter by price, make, model, year, fuel type, etc. |
| **Relevance ranking** | Most relevant results appear first |
| **Fast response** | Sub-second results via Typesense indexing |

---

## Relationship to Unbxd

> [!NOTE]
> Syarah.com also uses **Unbxd** as a search/discovery platform (documented in Frontend docs). The Search Service (Typesense) and Unbxd serve complementary roles — Typesense for core car catalog search, Unbxd for product discovery and recommendations.

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Data freshness** | Search index must be synced when cars are added/sold/modified |
| **Relevance tuning** | Search ranking can be configured for business priorities |
| **Performance** | Typesense provides millisecond-level response times |

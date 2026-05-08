# Elastic Search

> **What it is**: Manage the **Elasticsearch index** that powers car search on the Syarah platform — re-indexing, search tuning, and diagnostics.

---

## What Gets Managed

| Action | Description |
|--------|-------------|
| **Re-index** | Rebuild the search index from the database (after bulk updates) |
| **Index Status** | Check if the index is healthy and up to date |
| **Search Tuning** | Adjust relevance scoring and boost rules |
| **Synonym Management** | Add search synonyms ("SUV" = "جيب") |
| **Stop Words** | Words excluded from search processing |

---

## Why This Matters

- Elasticsearch powers the **primary car search** experience
- If the index is stale, new listings won't appear in search results
- Search tuning affects which cars appear first for given queries

---

> **Parent**: [← Site Settings](../README.md)

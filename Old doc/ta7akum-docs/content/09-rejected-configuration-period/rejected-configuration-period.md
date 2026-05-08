# Rejected Configuration Period

> **What it is**: Configure **how long rejected car posts remain visible** in the system before they're archived.

---

## What This Controls

When a car listing is rejected (failed photo review, incomplete info, policy violation), it doesn't disappear immediately. It stays visible for a **configurable period** so the content team can:
- Re-review if the decision is disputed
- Give the dealer time to fix and resubmit
- Maintain a recent history for reference

### The Configuration

| Setting | Stored As | Purpose |
|---------|-----------|---------|
| **Period** | `period_rejected_post` in system configurations | Number of days rejected posts remain visible |

After this period, rejected posts are **archived** — still in the database but no longer shown in active views.

---

## How It Works

```
Post rejected → Timer starts
    │
    ├── Within period → Visible in "Deleted & Rejected" view
    │                    → Dealer can fix and resubmit
    │
    └── After period expires → Archived
                                → Only visible via direct search
```

---

> **Parent**: [← Content](../README.md)

---
title: "How to Contribute to This Wiki"
author: Syarah Engineering
created: 2026-04-05
updated: 2026-04-05
category: process
tags:
  - wiki
  - guide
  - getting-started
---

# How to Contribute to This Wiki

This wiki is Syarah's shared knowledge base — business processes, technical architecture, runbooks, and everything in between. Every team member can read it; managers can write to it directly from AI sessions via the MCP.

---

## Two Ways to Contribute

### 1. Via MCP (AI-Assisted)

During any Claude / AI session connected to Syarah MCP, tell the agent:

> "Save this to the docs" or "Document this finding"

The agent will use `docs_write` to commit the article to Bitbucket, add it to the index, and auto-deploy the site. You don't need to touch git.

### 2. Manual (Git)

Clone the repo, create a `.md` file under `content/`, and push:

```
git clone git@bitbucket.org:syarah/docs.git
cd docs/content
# Create your article under the right section
git add . && git commit -m "docs: add my article" && git push
```

---

## Article Format

Every article should have YAML frontmatter at the top:

```yaml
---
title: "Your Article Title"
author: Your Name
created: 2026-04-05
updated: 2026-04-05
category: technical    # business | technical | process
tags:
  - payments
  - integration
  - api
---
```

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Human-readable title |
| `author` | Yes | Your name (auto-filled by MCP) |
| `created` | Yes | Creation date (auto-filled by MCP) |
| `updated` | Yes | Last update date (auto-updated by MCP) |
| `category` | Yes | `business`, `technical`, or `process` |
| `tags` | Recommended | Comma-separated or YAML list — helps discovery |

---

## Tags — Make Your Article Discoverable

Tags help others find your article. Use specific, lowercase tags:

**Good tags:**
`payments`, `inspection`, `kubernetes`, `mobile-app`, `erp`, `api`, `debugging`, `runbook`

**Bad tags:**
`important`, `misc`, `stuff`, `new`

Tags appear as chips at the top of each article and are indexed on the tags page.

---

## Writing Tips

### Use Clear Structure

```markdown
# Main Title (from frontmatter)

Brief intro paragraph — what is this about and who is it for?

## Section 1
Content...

## Section 2
Content...

## See Also
- Links to related docs
```

### Use Tables for Comparisons

```markdown
| Environment | Host | Port | Notes |
|-------------|------|------|-------|
| Production  | 10.0.1.5 | 3307 | Read-only |
| QA          | 10.0.1.6 | 3308 | Full access |
```

### Use Admonitions for Callouts

```markdown
!!! warning "Production Access"
    Always confirm with the team lead before running queries on production.

!!! tip "Pro Tip"
    Use `db_query` with `env="qa"` for safe exploration.

!!! info
    This service was migrated from monolith in Q3 2025.
```

---

## Diagrams — Mermaid is Supported

This wiki renders [Mermaid](https://mermaid.js.org/) diagrams natively. Use them to explain flows, architecture, and relationships.

### Flowchart

```mermaid
flowchart LR
    A[User Request] --> B{Auth Check}
    B -->|Valid| C[API Gateway]
    B -->|Invalid| D[401 Error]
    C --> E[Microservice]
    E --> F[(Database)]
    F --> E
    E --> C
    C --> A
```

### Sequence Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant A as API
    participant D as Database
    participant N as Notification Service

    U->>A: Place Order
    A->>D: Save Order
    D-->>A: Order ID
    A->>N: Send Confirmation
    N-->>U: SMS + Email
    A-->>U: Order Confirmed
```

### Architecture Diagram

```mermaid
graph TB
    subgraph Frontend
        Web[Syarah.com]
        App[Mobile App]
        Ops[Syarah Ops]
    end

    subgraph Backend
        GW[API Gateway]
        Auth[Auth Service]
        Orders[Order Service]
        Inspect[Inspection Service]
    end

    subgraph Data
        MySQL[(MySQL)]
        Mongo[(MongoDB)]
        Redis[(Redis)]
    end

    Web --> GW
    App --> GW
    Ops --> GW
    GW --> Auth
    GW --> Orders
    GW --> Inspect
    Orders --> MySQL
    Inspect --> MySQL
    Orders --> Mongo
    GW --> Redis
```

### Entity Relationship

```mermaid
erDiagram
    POST ||--o{ ORDER : "has"
    ORDER ||--o{ INSPECTION : "requires"
    INSPECTION ||--o{ DAMAGE : "reports"
    USER ||--o{ ORDER : "places"
    USER {
        int id
        string name
        string email
    }
    POST {
        int id
        string title
        decimal price
    }
```

---

## Section Guide

| Section | What goes here | Example |
|---------|---------------|---------|
| `Finalized Documentation/<Product>` | Business docs — how products work, user flows | "KMP Mobile App Platform Overview" |
| `Technical Documentation/<Topic>` | Architecture, APIs, infra, debugging guides | "Payment Gateway Integration" |
| `Process Documentation/<Topic>` | Runbooks, workflows, onboarding | "New Developer Onboarding" |

---

## Keep It Useful

- **Write for the next person**, not just yourself
- **Update, don't duplicate** — if a doc exists, append to it
- **Link to related docs** — cross-references make the wiki stronger
- **No sensitive data** — never include credentials, keys, or internal IPs
- **Date your findings** — what's true today may change tomorrow
